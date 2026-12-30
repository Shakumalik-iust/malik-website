import ast,base64,csv,io,json,math,tempfile,zipfile
from pathlib import Path
import equation_forge as forge
def constant(node):
 if isinstance(node,ast.Constant) and type(node.value) in (int,float):value=float(node.value)
 elif isinstance(node,ast.UnaryOp) and isinstance(node.op,(ast.UAdd,ast.USub)):value=constant(node.operand)*(-1 if isinstance(node.op,ast.USub) else 1)
 elif isinstance(node,ast.BinOp) and isinstance(node.op,(ast.Add,ast.Sub,ast.Mult,ast.Div)):
  a,b=constant(node.left),constant(node.right)
  if isinstance(node.op,ast.Add):value=a+b
  elif isinstance(node.op,ast.Sub):value=a-b
  elif isinstance(node.op,ast.Mult):value=a*b
  else:value=a/b
 else:raise ValueError('Use numeric constants in function defaults, or specify parameters in the Parameters box.')
 if not math.isfinite(value):raise ValueError('Defaults must be finite numbers.')
 return value

def prepare_source(m):
 source=m['source']
 if not isinstance(source,str) or len(source)>16000:raise ValueError('Keep the function below 16,000 characters.')
 tree=ast.parse(source)
 if len(tree.body)!=1 or not isinstance(tree.body[0],ast.FunctionDef):raise ValueError('Enter one Python function. Put imports and simulation loops outside the model.')
 fn=tree.body[0]
 if fn.decorator_list:raise ValueError('Decorators are unsupported.')
 params=dict(m.get('parameters',{}));defaults={arg.arg:constant(value) for arg,value in zip(fn.args.args[-len(fn.args.defaults):],fn.args.defaults)} if fn.args.defaults else {}
 defaults.update(params);fn.args.defaults=[];fn.returns=None
 for arg in fn.args.args:arg.annotation=None
 ast.fix_missing_locations(tree)
 mode=m.get('mode','ode');state=m.get('state') or None
 return ast.unparse(tree),defaults,fn.name

def compile_design(m):
 source,params,name=prepare_source(m);state=m.get('state') or None
 return forge.from_source(source,state=state,parameters=params,outputs=m.get('outputs') if not state else None,mode=m.get('mode','ode'),dt=float(m['dt']),solver=m.get('solver','euler'),fixed=forge.FixedPoint(int(m['width']),int(m['fraction']),overflow='wrap',rounding=m['rounding']))

def floating_model(m):
 source,params,name=prepare_source(m);tree=ast.parse(source)
 allowed={'abs':abs,'min':min,'max':max,'sum':sum,'len':len,'float':float,'int':int,'list':list,'tuple':tuple}
 def limited_range(*args):
  r=range(*args)
  if len(r)>10000:raise ValueError('Use at most 10,000 iterations per range in this interactive preview.')
  return r
 allowed['range']=limited_range
 for node in ast.walk(tree):
  if isinstance(node,(ast.Import,ast.ImportFrom,ast.While,ast.With,ast.AsyncFunctionDef,ast.Global,ast.Nonlocal,ast.ClassDef,ast.Lambda)):raise ValueError('Use a numerical function without imports, while loops or external side effects in this interactive preview.')
  if isinstance(node,ast.Name) and node.id.startswith('__'):raise ValueError('Private Python internals are not available.')
  if isinstance(node,ast.Attribute) and (not isinstance(node.value,ast.Name) or node.value.id!='math' or node.attr.startswith('_')):raise ValueError('Only public math module attributes are available in this preview.')
  if isinstance(node,ast.Call):
   if isinstance(node.func,ast.Name) and node.func.id not in allowed:raise ValueError('Unsupported numerical helper call '+node.func.id)
   if not isinstance(node.func,(ast.Name,ast.Attribute)):raise ValueError('Unsupported callable expression.')
 namespace={'__builtins__':allowed,'math':math}
 exec(compile(tree,'browser_model.py','exec'),namespace)
 return forge.Model(namespace[name],state=m.get('state') or None,parameters=params,outputs=m.get('outputs'),mode=m.get('mode','ode'),dt=float(m['dt']),solver=m.get('solver','euler'),max_steps=5000)


def calculate(m,phase):
 inputs=m.get('inputs',{});steps=int(m['steps'])
 d=floating_model(m) if phase=='floating' else compile_design(m)
 ref=d.simulate_float(inputs,steps=steps)
 payload={'names':list(ref.names),'time':list(ref.time),'reference':ref.values,'method':m.get('solver','euler') if m['mode']=='ode' else 'Direct state updates','library_version':forge.__version__}
 if phase=='floating':return payload,d,ref,None,None
 fx=d.build_fixed().simulate(inputs,steps=steps);check=d.validate(ref,fx,atol=float(m['atol']),rtol=float(m.get('rtol',0)))
 bound=float(m['bound'])
 if not math.isfinite(bound) or bound<=0:raise ValueError('The state-magnitude bound must be positive.')
 behavior={'finite_values':all(math.isfinite(v) for rows in (ref.values,fx.values) for row in rows for v in row),'within_selected_bound':all(abs(v)<=bound for rows in (ref.values,fx.values) for row in rows for v in row)}
 payload.update(fixed=fx.values,validation=check.summary(),behavior=behavior,accepted=check.passed and all(behavior.values()))
 engine,_=d._prepare(inputs,steps)
 payload['fixed_source']=d.build_fixed().source(inputs,steps=steps)
 return payload,d,ref,fx,check

def archive_python(m,results,d,ref,fx):
 out=io.BytesIO();e,_=d._prepare(m.get('inputs',{}),int(m['steps']))
 with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
  z.writestr('original_model.py',m['source']);z.writestr('reference_model.py',d._reference_source(e));z.writestr('fixed_model.py',results['fixed_source']);z.writestr('configuration.json',json.dumps(m,indent=2));z.writestr('report.json',json.dumps({k:v for k,v in results.items() if k not in ('reference','fixed','time','fixed_source')},indent=2))
  for name,sim in [('floating.csv',ref),('fixed.csv',fx)]:
   s=io.StringIO();writer=csv.writer(s);writer.writerow(['time',*sim.names]);writer.writerows([t,*row] for t,row in zip(sim.time,sim.values));z.writestr(name,s.getvalue())
 return out.getvalue()


def dispatch(request_json):
    request=json.loads(request_json)
    path=request['path'];model=request['model']
    results,d,ref,fx,check=calculate(model,'floating' if path=='floating' else 'fixed')
    if path=='python':
        binary=archive_python(model,results,d,ref,fx)
        return json.dumps({'binary':base64.b64encode(binary).decode(),'type':'application/zip'})
    if path=='verilog':
        if not results['accepted']:raise ValueError('Acceptance checks must pass before optional code generation.')
        with tempfile.TemporaryDirectory() as temp:
            export=d.export_hdl(Path(temp)/'design',validation=check,languages=('verilog',))
            out=io.BytesIO()
            with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
                for file in export.directory.rglob('*'):
                    if file.is_file() and '__pycache__' not in file.parts:z.write(file,file.relative_to(export.directory))
            return json.dumps({'binary':base64.b64encode(out.getvalue()).decode(),'type':'application/zip'})
    if path not in ('floating','fixed'):raise ValueError('Unknown operation.')
    return json.dumps({'payload':results},allow_nan=False)

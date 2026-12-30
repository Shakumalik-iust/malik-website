'use strict';
let ready=null;
const progress=message=>self.postMessage({type:'progress',message});
async function checkedFetch(path){const response=await fetch(new URL(path,self.location.href));if(!response.ok)throw Error('Unable to load '+path+' ('+response.status+'). Please retry.');return response}
async function initialise(){
 if(!ready)ready=(async()=>{
  progress('Loading Python on your device. The first run downloads about 14 MB…');
  importScripts('runtime/pyodide.js');
  const python=await loadPyodide({indexURL:new URL('runtime/',self.location.href).href});
  progress('Python is ready. Loading Equation Forge 0.5…');
  const [wheel,engine]=await Promise.all([checkedFetch('equation_forge_fpga-0.5.0-py3-none-any.whl'),checkedFetch('lab_engine.py')]);
  python.FS.writeFile('/tmp/forge.whl',new Uint8Array(await wheel.arrayBuffer()));
  python.FS.writeFile('/home/pyodide/lab_engine.py',await engine.text());
  await python.runPythonAsync('import zipfile, sys\nwith zipfile.ZipFile("/tmp/forge.whl") as archive:\n    archive.extractall("/home/pyodide/forge")\nsys.path.insert(0,"/home/pyodide/forge")\nimport lab_engine');
  progress('Python and Equation Forge are ready. Running your model…');
  return python;
 })().catch(error=>{ready=null;throw error});
 return ready;
}
let queue=Promise.resolve();
self.onmessage=event=>{const request=event.data;queue=queue.then(async()=>{
 try{
  const python=await initialise();
  progress(request.path==='floating'?'Simulating your floating-point Python function…':request.path==='fixed'?'Generating and simulating fixed-point Python…':'Preparing your requested files…');
  python.globals.set('_lab_request',JSON.stringify(request));
  const result=JSON.parse(await python.runPythonAsync('lab_engine.dispatch(_lab_request)'));
  self.postMessage({id:request.id,result});
 }catch(error){self.postMessage({id:request.id,error:String(error.message||error).slice(-6000)})}
})};

const $=id=>document.getElementById(id);
let selectedFile=null, installPrompt=null, angle=0, objectUrl=null;
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
$("toStudio").addEventListener("click",()=>$("studio").scrollIntoView({behavior:"smooth"}));
$("howBtn").addEventListener("click",()=>toast("Choose a model you own, preview the concept, then export your selected file."));
$("uploadBtn").addEventListener("click",()=>{$("modelFile").click();});
$("modelFile").addEventListener("change",e=>{
  const f=e.target.files&&e.target.files[0]; if(!f)return;
  const ext=f.name.toLowerCase().split(".").pop();
  if(!["glb","gltf"].includes(ext)){toast("Please choose a .glb or .gltf model.");e.target.value="";return;}
  selectedFile=f;$("fileInfo").textContent=`Selected: ${f.name} · ${(f.size/1024/1024).toFixed(2)} MB`;
  $("exportBtn").disabled=false;$("clearBtn").disabled=false;toast("Model file selected locally.");
});
$("exportBtn").addEventListener("click",()=>{
  if(!selectedFile)return;
  const url=URL.createObjectURL(selectedFile);const a=document.createElement("a");a.href=url;a.download=selectedFile.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  toast("Export started. Check your Files downloads.");
});
$("clearBtn").addEventListener("click",()=>{
  selectedFile=null;$("modelFile").value="";$("fileInfo").textContent="No model selected";$("exportBtn").disabled=true;$("clearBtn").disabled=true;toast("Selection cleared.");
});
$("rotateBtn").addEventListener("click",()=>{angle+=45;$("preview").querySelector(".warrior").style.transform=`rotateY(${angle}deg) rotateZ(${Math.sin(angle*Math.PI/180)*2}deg)`;});
$("resetBtn").addEventListener("click",()=>{angle=0;$("preview").querySelector(".warrior").style.transform="none";});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installBtn").hidden=false;});
$("installBtn").addEventListener("click",async()=>{if(!installPrompt){toast("On iPhone: Share → Add to Home Screen.");return;}installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installBtn").hidden=true;});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}

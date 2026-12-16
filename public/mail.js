/* Temp email: "Copy email" button and inbox */
(()=>{
let data=null,box=null,msg="";
const key=()=>"msp_mail_addr";
const cur=()=>{if(!data)return"";const a=localStorage.getItem(key());return data.boxes.some(b=>b.addr===a)?a:(data.boxes[0]||{}).addr||""};
async function api(body){
 const ss=gS("msp_sess");if(!ss)return null;
 const r=await fetch("/api/mail",{method:body?"POST":"GET",cache:"no-store",headers:{"x-session":ss,"content-type":"application/json"},body:body?JSON.stringify(body):undefined});
 const j=await r.json().catch(()=>({}));
 if(!r.ok){if(r.status===401||r.status===403)data=null;throw new Error(j.error||"Error "+r.status)}
 return data=j;
}
const show=()=>{const h=document.querySelector("#cNum .nhead");if(h)h.classList.toggle("mailon",!!data)};
async function create(){
 const w=()=>Array.from({length:6},()=>"abcdefghijklmnopqrstuvwxyz"[Math.random()*26|0]).join("");
 const a=w()+"."+w()+(10+(Math.random()*9990|0))+"@"+data.domains[0];
 await api({addr:a});localStorage.setItem(key(),a);return a;
}
async function refresh(){try{await api()}catch(e){msg=e.message}show();draw()}
function flash(t){const s=document.querySelector("#mailBox span");if(!s)return;s.textContent=t;setTimeout(()=>{if(s.isConnected)s.textContent="Copy email"},1400)}
const btn="padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);font-size:13px;font-weight:700";
function draw(){
 if(!box||!data)return;
 const a=cur(),list=data.mails.filter(m=>m.addr===a);
 box.firstChild.innerHTML=`<h3 style="margin:0 0 8px">Temp email</h3><div style="word-break:break-all;margin-bottom:8px">${esc(a||"No address yet")}</div>`+
 `<div style="display:flex;gap:6px;margin-bottom:8px">${["copy","new","refresh","close"].map(x=>`<button data-m="${x}" style="${btn};flex:1">${x[0].toUpperCase()+x.slice(1)}</button>`).join("")}</div>`+
 (msg?`<div style="margin-bottom:6px">${esc(msg)}</div>`:"")+
 (list.length?list.map(m=>`<div style="border-top:1px solid var(--line);padding:8px 0"><b>${esc(m.subject||"(no subject)")}</b><div style="font-size:11px;opacity:.6">${esc(m.frm||"")}</div>${m.otp?`<button data-m="otp" data-v="${esc(m.otp)}" style="${btn};margin:6px 0">Copy ${esc(m.otp)}</button>`:""}<div style="font-size:12px;white-space:pre-wrap;word-break:break-word">${esc(String(m.body||"").slice(0,800))}</div></div>`).join(""):`<div style="opacity:.6">No emails yet</div>`);
}
function open(){
 box=document.createElement("div");
 box.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:14px";
 box.innerHTML='<div style="width:100%;max-width:420px;max-height:80vh;overflow:auto;background:var(--bg);color:var(--text);border:1px solid var(--line);border-radius:18px;padding:14px"></div>';
 document.body.appendChild(box);msg="";draw();refresh();
}
document.addEventListener("click",async e=>{
 const m=e.target.closest("[data-m]");
 try{
  if(m){const x=m.dataset.m;msg="";
   if(x==="close"){box.remove();box=null;return}
   if(x==="copy"&&cur())msg=await copyText(cur())?"Copied":"Copy failed";
   if(x==="otp")msg=await copyText(m.dataset.v)?"Copied":"Copy failed";
   if(x==="new")await create();
   if(x==="refresh")await api();
   draw();return}
  if(box&&e.target===box){box.remove();box=null;return}
  if(!e.target.closest("#mailBox")||!data)return;
  if(e.target.closest(".mopen"))return open();
  const a=cur()||await create();
  flash(await copyText(a)?"Copied ✓":"Tap again");
 }catch(err){msg=err.message;draw();flash("Failed")}
},true);
setTimeout(refresh,1500);
setInterval(()=>{if(!document.hidden&&(box||!data))refresh();else show()},10000);
new MutationObserver(show).observe(document.body,{childList:true,subtree:true});
})();

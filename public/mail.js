/* Temp email: "Copy email" button and inbox */
(()=>{
let data=null,box=null,msg="",hist=false,tap=null;
const css=document.createElement("style");
css.textContent=`#cNum .nhead .nbx{grid-template-columns:repeat(2,1fr)!important}
#cNum .nhead .nbx .nb{width:100%!important;height:100%!important;font-size:22px!important;animation:btnPop .6s ease backwards}
#cNum .nhead .nbx .nb:last-child{animation-delay:.15s}
#cNum #mailBox{padding-left:4px!important;padding-right:28px!important}
#cNum #mailBox span{font-size:12px!important}
#cNum #mailBox{touch-action:manipulation;-webkit-user-select:none;user-select:none}
#cNum #mailBox em{font-size:9px!important;line-height:1.2!important;white-space:normal!important;overflow:visible!important;word-break:break-all;max-width:100%}
@keyframes btnPop{0%{opacity:0;transform:scale(.4)}70%{opacity:1;transform:scale(1.1)}100%{opacity:1;transform:none}}
@keyframes btnSpin{to{transform:rotate(360deg)}}
#loadNum.spin{animation:btnSpin .7s linear 2!important}`;
document.head.appendChild(css);
document.addEventListener("click",e=>{const b=e.target.closest("#nclear");if(b)b.querySelector("svg").animate([{transform:"rotate(0deg)"},{transform:"rotate(720deg)"}],{duration:1200,easing:"ease-in-out"})},true);
const who=()=>gS("msp_sess")?gS("msp_who"):"";
const key=()=>"msp_mail_addr:"+who();
const cur=()=>{if(!data)return"";const a=localStorage.getItem(key());return data.boxes.some(b=>b.addr===a)?a:(data.boxes[0]||{}).addr||""};
async function api(body){
 const ss=gS("msp_sess");if(!ss)return null;
 const owner=who(),a=localStorage.getItem(key());
 const r=await fetch("/api/mail"+(a?"?addr="+encodeURIComponent(a):""),{method:body?"POST":"GET",cache:"no-store",headers:{"x-session":ss,"content-type":"application/json"},body:body?JSON.stringify(body):undefined});
 const j=await r.json().catch(()=>({}));
 if(!r.ok){if(r.status===401||r.status===403)data=null;throw new Error(j.error||"Error "+r.status)}
 if(owner!==who())return null; // account changed while loading
 j.who=owner;return data=j;
}
/* after logout or account switch, forget the previous account's history */
function guard(){
 if(!data||data.who===who())return;
 data=null;msg="";hist=false;
 if(tap){clearTimeout(tap.timer);tap=null}
 if(box){box.remove();box=null}
}
const show=()=>{guard();const h=document.querySelector("#cNum .nhead");if(h)h.classList.toggle("mailon",!!data);
 const em=document.querySelector("#mailBox em"),t=(tap?tap.a:cur())||"Tap to copy";
 if(em&&em.textContent!==t)em.textContent=t;
};
const newAddr=()=>{
 const w=()=>Array.from({length:6},()=>"abcdefghijklmnopqrstuvwxyz"[Math.random()*26|0]).join("");
 return w()+"."+w()+(10+(Math.random()*9990|0))+"@"+data.domains[0];
};
async function create(a=newAddr()){
 await api({addr:a});localStorage.setItem(key(),a);show();return a;
}
/* one tap: copy a new address. two quick taps: open the inbox */
async function tapCopy(){
 if(tap){ // second tap: drop the new address, put the old one back
  clearTimeout(tap.timer);tap=null;const old=cur();show();open();
  if(old)await copyText(old);
  return;
 }
 const t=tap={a:newAddr()};
 const copied=copyText(t.a); // must start inside the tap, or iPhone blocks it
 show();
 t.timer=setTimeout(async()=>{
  try{await create(t.a);flash(await copied?"Copied ✓":"Tap again")}
  catch(err){msg=err.message;flash("Failed")}
  if(tap===t)tap=null;
  show();draw();
 },350);
}
async function refresh(){try{await api()}catch(e){msg=e.message}show();draw()}
function flash(t){const s=document.querySelector("#mailBox span");if(!s)return;s.textContent=t;setTimeout(()=>{if(s.isConnected)s.textContent="Copy email"},1400)}
const btn="padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);font-size:13px;font-weight:700";
function draw(){
 if(!box||!data)return;
 const a=cur(),list=data.mails.filter(m=>m.addr===a);
 box.firstChild.innerHTML=`<h3 style="margin:0 0 8px">Temp email</h3><div style="word-break:break-all;margin-bottom:8px">${esc(a||"No address yet")}</div>`+
 `<div style="display:flex;gap:6px;margin-bottom:8px">${["copy","new","history","refresh","close"].map(x=>`<button data-m="${x}" style="${btn};flex:1;padding:10px 2px;font-size:11.5px">${x[0].toUpperCase()+x.slice(1)}</button>`).join("")}</div>`+
 (msg?`<div style="margin-bottom:6px">${esc(msg)}</div>`:"")+
 (hist?`<b>History</b>`+data.boxes.map(b=>`<button data-m="pick" data-v="${esc(b.addr)}" style="${btn};display:block;width:100%;margin-top:6px;text-align:left;word-break:break-all">${b.addr===a?"✓ ":""}${esc(b.addr)}<small style="display:block;opacity:.6">${new Date(b.at).toLocaleString("en-GB",{timeZone:"Asia/Dhaka"})} · ${b.n||0} email${b.n===1?"":"s"}</small></button>`).join(""):list.length?list.map(m=>`<div style="border-top:1px solid var(--line);padding:8px 0"><b>${esc(m.subject||"(no subject)")}</b><div style="font-size:11px;opacity:.6">${esc(m.frm||"")}</div>${m.otp?`<button data-m="otp" data-v="${esc(m.otp)}" style="${btn};margin:6px 0">Copy ${esc(m.otp)}</button>`:""}<div style="font-size:12px;white-space:pre-wrap;word-break:break-word">${esc(String(m.body||"").slice(0,800))}</div></div>`).join(""):`<div style="opacity:.6">No emails yet</div>`);
}
function open(){
 box=document.createElement("div");
 box.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);display:flex;align-items:center;justify-content:center;padding:14px";
 box.innerHTML='<div style="width:100%;max-width:420px;max-height:80vh;overflow:auto;background:#17120e;color:#fff;--text:#fff;--line:rgba(255,255,255,.18);--card:rgba(255,255,255,.08);border:1px solid var(--line);border-radius:18px;padding:14px"></div>';
 document.body.appendChild(box);msg="";hist=false;draw();refresh();
}
document.addEventListener("click",async e=>{
 guard();
 const m=e.target.closest("[data-m]");
 try{
  if(m){const x=m.dataset.m;msg="";
   if(x==="close"){box.remove();box=null;return}
   if(x==="copy"&&cur())msg=await copyText(cur())?"Copied":"Copy failed";
   if(x==="otp")msg=await copyText(m.dataset.v)?"Copied":"Copy failed";
   if(x==="new"){await create();hist=false}
   if(x==="history"){hist=!hist;if(hist)await api()}
   if(x==="pick"){localStorage.setItem(key(),m.dataset.v);show();hist=false;msg=await copyText(m.dataset.v)?"Copied":"";await api()}
   if(x==="refresh")await api();
   draw();return}
  if(box&&e.target===box){box.remove();box=null;return}
  if(!e.target.closest("#mailBox")||!data)return;
  if(e.target.closest(".mopen"))return open();
  await tapCopy();
 }catch(err){msg=err.message;draw();flash("Failed")}
},true);
setTimeout(refresh,1500);
setInterval(()=>{if(!document.hidden&&(box||!data))refresh();else show()},10000);
new MutationObserver(show).observe(document.body,{childList:true,subtree:true});
})();

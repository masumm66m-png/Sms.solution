/* Temp email: "Copy email" button and inbox */
(()=>{
let data=null,box=null,msg="",hist=false,tap=null;
let err="";let otp=null,note="",noteTimer=0,lastCopy=0,lastPoll=0,lastTap=0;
const css=document.createElement("style");
css.textContent=`#cNum .nhead .nbx{grid-template-columns:repeat(2,1fr)!important}
#cNum .nhead .nbx .nb{width:100%!important;height:100%!important;font-size:22px!important;animation:btnPop .6s ease backwards}
#cNum .nhead .nbx .nb:last-child{animation-delay:.15s}
#cNum #mailBox{padding-left:4px!important;padding-right:28px!important}
#cNum #mailBox span{font-size:12px!important}
#cNum #mailBox.hasotp{background:#16a34a!important;border-color:#16a34a!important}
#cNum #mailBox.hasotp span,#cNum #mailBox.hasotp em,#cNum #mailBox.hasotp .mopen{color:#fff!important;opacity:1}
#cNum #mailBox.hasotp span{font-size:19px!important;letter-spacing:1px}
#cNum #mailBox{touch-action:manipulation;-webkit-user-select:none;user-select:none}
#cNum #mailBox em{font-size:9px!important;line-height:1.2!important;white-space:normal!important;overflow:visible!important;word-break:break-all;max-width:100%}
@keyframes btnPop{0%{opacity:0;transform:scale(.4)}70%{opacity:1;transform:scale(1.1)}100%{opacity:1;transform:none}}
@keyframes btnSpin{to{transform:rotate(360deg)}}
#loadNum.spin{animation:btnSpin .7s linear 2!important}`;
document.head.appendChild(css);
document.addEventListener("click",e=>{const b=e.target.closest("#nclear");if(b)b.querySelector("svg").animate([{transform:"rotate(0deg)"},{transform:"rotate(720deg)"}],{duration:1200,easing:"ease-in-out"})},true);
const who=()=>gS("msp_sess")?gS("msp_who"):"";
const key=()=>"msp_mail_addr:"+who();
// empty addresses expire after 1 hour (same rule as the server)
const alive=b=>b.n>0||Date.now()-b.at<36e5;
const cur=()=>{if(!data)return"";const a=localStorage.getItem(key()),list=data.boxes.filter(alive);
 if(a)return list.some(b=>b.addr===a)?a:"";
 return(list[0]||{}).addr||""};
async function api(body){
 const ss=gS("msp_sess");if(!ss)return null;
 const owner=who(),a=box?localStorage.getItem(key()):"";lastPoll=Date.now();
 const r=await fetch("/api/mail"+(a?"?addr="+encodeURIComponent(a):""),{method:body?"POST":"GET",cache:"no-store",headers:{"x-session":ss,"content-type":"application/json"},body:body?JSON.stringify(body):undefined});
 const j=await r.json().catch(()=>({}));
 if(!r.ok){if(r.status===401||r.status===403)data=null;err=r.status===401?"":(j.error||"Error "+r.status);throw new Error(j.error||"Error "+r.status)}
 if(owner!==who())return null; // account changed while loading
 err="";j.who=owner;data=j;checkOtp();return j;
}
/* after logout or account switch, forget the previous account's history */
function guard(){
 if(!data||data.who===who())return;
 data=null;msg="";hist=false;otp=null;note="";lastCopy=0;
 if(tap){clearTimeout(tap.timer);tap=null}
 if(box){box.remove();box=null}
}
/* a new code from any of this account's addresses shows on the button for 20 seconds */
function checkOtp(){
 const k="msp_mail_seen:"+who(),saved=localStorage.getItem(k),seen=Number(saved)||0;
 const top=data.mails.reduce((n,m)=>Math.max(n,m.id),seen);
 localStorage.setItem(k,String(top));
 if(saved===null)return; // first run on this device: don't show old codes
 const m=data.mails.filter(m=>m.otp&&m.id>seen&&Date.now()-m.at<6e5).sort((x,y)=>y.id-x.id)[0];
 if(!m)return;
 const o=otp={code:m.otp};
 setTimeout(()=>{if(otp===o){otp=null;show()}},20000);
 show();
}
const set=(el,t)=>{if(el&&el.textContent!==t)el.textContent=t};
const show=()=>{guard();const h=document.querySelector("#cNum .nhead");if(h)h.classList.toggle("mailon",!!data||!!err);
 const b=document.querySelector("#mailBox");if(b)b.classList.toggle("hasotp",!!otp);
 set(document.querySelector("#mailBox span"),note||(otp?otp.code:(!data&&err?"Mail: "+err:"Copy email")));
 set(document.querySelector("#mailBox em"),!data&&err?"Tap to retry":otp?"Tap to copy OTP":(tap?tap.a:cur())||"Tap to copy");
};
const FIRST="adam alex amy anna ava ben beth cara chad cole dana dean drew ella emma eric evan gina grace hank ivy jack jake jane jay jill joel john josh kate kyle lara leah leo liam lily lisa lucy luke mark mia mike nina noah nora owen paul rose ruby ryan sam sara sean seth tara tina toby tyler zoe".split(" ");
const LAST="adams allen baker bell brown burns carter clark cole cook cruz davis diaz evans ford fox gray green hall hart hayes hill hunt james jones kelly king lane lee long marsh miller moore nash owens page parks price reed reid ross scott shaw smith stone tate wade walsh ward webb west white wood young".split(" ");
const pick=l=>l[Math.random()*l.length|0];
const newAddr=()=>pick(FIRST)+"."+pick(LAST)+(100+(Math.random()*900|0))+"@"+data.domains[0];
async function create(a=newAddr()){
 await api({addr:a});localStorage.setItem(key(),a);show();return a;
}
/* one tap: copy the current address. two quick taps: change to a new one and copy it */
async function tapCopy(){
 const twice=Date.now()-lastTap<400;lastTap=Date.now();
 if(tap)return; // a new address is still being saved
 const old=cur();lastCopy=Date.now();
 if(old&&!twice){const ok=await copyText(old);flash(ok?"Copied ✓":"Tap again");return}
 lastTap=0;
 const t=tap={a:newAddr()};
 const copied=copyText(t.a); // must start inside the tap, or iPhone blocks it
 show();
 try{await create(t.a);flash(await copied?"New ✓":"Tap again")}
 catch(err){msg=err.message;flash("Failed")}
 if(tap===t)tap=null;
 show();draw();
}
async function refresh(){try{await api()}catch(e){msg=e.message;if(!err&&gS("msp_sess"))err="offline"}show();draw()}
function flash(t){note=t;clearTimeout(noteTimer);noteTimer=setTimeout(()=>{note="";show()},1400);show()}
const btn="padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);font-size:13px;font-weight:700";
let openId=0,drawn="",drawnBox=null;
const htmls={};
const link=t=>esc(t).replace(/https?:\/\/[^\s<>"']+?(?=[.,;:!?)\]]*(?:\s|$|&lt;|&gt;|&quot;))/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer" style="color:#60a5fa;text-decoration:underline">${u}</a>`);
/* email HTML runs in a sandbox without scripts; links open in a new tab */
const frame=h=>`<iframe sandbox="allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer" title="Email" style="width:100%;height:55vh;border:0;border-radius:10px;background:#fff;margin-top:6px" srcdoc="${esc(`<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none';img-src https: data:;style-src 'unsafe-inline'"><meta name="viewport" content="width=device-width,initial-scale=1"><base target="_blank"><style>body{margin:8px;font-family:system-ui;word-break:break-word}img{max-width:100%;height:auto}</style>`+h)}"></iframe>`;
const mailCard=m=>{const on=m.id===openId,h=htmls[m.id];
 return `<div style="border:1px solid var(--line);border-radius:12px;background:var(--card);padding:10px;margin-top:8px"><div data-m="open" data-v="${m.id}" role="button" style="cursor:pointer;display:flex;gap:8px"><div style="flex:1;min-width:0;word-break:break-word"><b>${esc(m.subject||"(no subject)")}</b><div style="font-size:11px;opacity:.6">${esc(m.frm||"")} · ${new Date(m.at).toLocaleString("en-GB",{timeZone:"Asia/Dhaka"})}</div></div><span>${on?"▲":"▼"}</span></div>${m.otp?`<button data-m="otp" data-v="${esc(m.otp)}" style="${btn};margin-top:6px">Copy ${esc(m.otp)}</button>`:""}${!on?"":h===undefined?`<div style="opacity:.6;margin-top:6px">Loading…</div>`:h?frame(h):`<div style="font-size:12px;white-space:pre-wrap;word-break:break-word;margin-top:6px">${link(String(m.body||""))}</div>`}</div>`};
async function openMail(id){
 openId=openId===id?0:id;draw();
 if(!openId||htmls[id]!==undefined)return;
 const r=await fetch("/api/mail?id="+id,{cache:"no-store",headers:{"x-session":gS("msp_sess")}});
 if(!r.ok){openId=0;throw new Error("Could not load email")}
 htmls[id]=(await r.json()).html||"";draw();
}
function draw(){
 if(!box||!data)return;
 const a=cur(),list=data.mails.filter(m=>m.addr===a);
 const out=`<h3 style="margin:0 0 8px">Temp email</h3><div style="word-break:break-all;margin-bottom:8px">${esc(a||"No address yet")}</div>`+
 `<div style="display:flex;gap:6px;margin-bottom:8px">${["copy","new","history","refresh","close"].map(x=>`<button data-m="${x}" style="${btn};flex:1;padding:10px 2px;font-size:11.5px">${x[0].toUpperCase()+x.slice(1)}</button>`).join("")}</div>`+
 (msg?`<div style="margin-bottom:6px">${esc(msg)}</div>`:"")+
 (hist?`<b>History</b>`+data.boxes.filter(alive).map(b=>`<button data-m="pick" data-v="${esc(b.addr)}" style="${btn};display:flex;align-items:center;gap:8px;width:100%;margin-top:6px;text-align:left;word-break:break-all"><span style="flex:1;min-width:0">${b.addr===a?"✓ ":""}${esc(b.addr)}<small style="display:block;opacity:.6">${new Date(b.at).toLocaleString("en-GB",{timeZone:"Asia/Dhaka"})}</small></span>${b.n?`<span style="flex:none;min-width:24px;height:24px;padding:0 6px;box-sizing:border-box;border-radius:12px;background:#16a34a;color:#fff;font-size:12px;line-height:24px;text-align:center">${b.n}</span>`:""}</button>`).join(""):list.length?list.map(mailCard).join(""):`<div style="opacity:.6">No emails yet</div>`);
 if(out!==drawn||box!==drawnBox){box.firstChild.innerHTML=out;drawn=out;drawnBox=box} // no rewrite on each poll, so an open email stays put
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
   if(x==="open"){await openMail(Number(m.dataset.v));return}
   if(x==="history"){hist=!hist;if(hist)await api()}
   if(x==="pick"){localStorage.setItem(key(),m.dataset.v);show();hist=false;msg=await copyText(m.dataset.v)?"Copied":"";await api()}
   if(x==="refresh")await api();
   draw();return}
  if(box&&e.target===box){box.remove();box=null;return}
  if(!e.target.closest("#mailBox"))return;
  if(!data){await refresh();return}
  if(e.target.closest(".mopen"))return open();
  if(otp){ // code on the button: tap copies it
   flash(await copyText(otp.code)?"Copied ✓":"Tap again");return;
  }
  await tapCopy();
 }catch(err){msg=err.message;draw();flash("Failed")}
},true);
setTimeout(refresh,1500);
// check every 4s for 5 minutes after copying an address (or with the inbox open), otherwise every 15s
setInterval(()=>{
 const fast=box||Date.now()-lastCopy<3e5;
 if(!document.hidden&&Date.now()-lastPoll>=(fast?4000:15000))refresh();else show();
},1000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh()});
new MutationObserver(show).observe(document.body,{childList:true,subtree:true});
})();

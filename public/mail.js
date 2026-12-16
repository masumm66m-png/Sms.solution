<!DOCTYPE html>
<html lang="en" data-skin="amber">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>SMS Solution</title>
<meta name="theme-color" content="#0a0204">
<script>try{var __s=localStorage.getItem("msp_skin");if(/^(ruby|rose|amber|emerald|ocean|violet|slate|lavender|mint)$/.test(__s))document.documentElement.dataset.skin=__s}catch(e){}</script>
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="64x64" href="/icons/favicon-64.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta name="apple-mobile-web-app-title" content="SMS Solution">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500;700;800&display=swap">
<style>
:root{--bg:#f4f6fb;--card:#fff;--text:#14182b;--muted:#6b7390;--line:#e4e8f2;--accent:#4a5af0;--accent2:#e8ebfe;--ok:#16a34a;--warn:#d97706;--warnbg:#fef3c7;
box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0e1120;--card:#171b30;--text:#eef0fa;--muted:#8f98b8;--line:#262c48;--accent:#6676ff;--accent2:#20265a;--warnbg:#3a2c0b;--warn:#fbbf24}}
:root[data-theme="dark"]{--bg:#0e1120;--card:#171b30;--text:#eef0fa;--muted:#8f98b8;--line:#262c48;--accent:#6676ff;--accent2:#20265a;--warnbg:#3a2c0b;--warn:#fbbf24}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
.wrap{max-width:720px;margin:0 auto;padding:20px 16px 40px}
header{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
h1{font-size:22px;margin:0;letter-spacing:-.3px}
.sub{color:var(--muted);font-size:13px;margin-top:2px}
.live{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ok);background:var(--card);border:1px solid var(--line);padding:6px 10px;border-radius:999px}
.dot{width:8px;height:8px;border-radius:50%;background:var(--ok)}
.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:16px}
@media(min-width:560px){.stats{grid-template-columns:repeat(4,1fr)}}
.stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
.stat b{display:block;font-size:20px;margin-top:4px}
.stat span{font-size:12px;color:var(--muted)}
.bar{display:flex;gap:8px;margin-bottom:14px}
.bar input{flex:1;min-width:0;padding:11px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--text);font-size:15px}
.note{background:var(--warnbg);color:var(--warn);font-size:12.5px;border-radius:12px;padding:10px 12px;margin-bottom:16px}
.msg{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:10px}
.top{display:flex;justify-content:space-between;align-items:center;gap:8px}
.cli{font-weight:600;display:flex;align-items:center;gap:8px}
.ico{width:30px;height:30px;border-radius:9px;background:var(--accent2);color:var(--accent);display:grid;place-items:center;font-weight:700;font-size:14px}
.time{font-size:12px;color:var(--muted)}
.code{display:flex;align-items:center;justify-content:space-between;margin:12px 0;background:var(--accent2);border-radius:12px;padding:10px 12px}
.code strong{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:24px;letter-spacing:3px;color:var(--accent)}
button{border:0;background:var(--accent);color:#fff;border-radius:10px;padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer}
.text{font-size:13.5px;color:var(--muted);margin-bottom:10px}
.meta{display:flex;flex-wrap:wrap;gap:6px}
.tag{font-size:11.5px;padding:4px 9px;border-radius:999px;border:1px solid var(--line);color:var(--muted)}
.tag.pend{color:var(--warn);border-color:var(--warn)}
.row{display:flex;gap:8px;align-items:center}.ghost{background:var(--card);color:var(--text);border:1px solid var(--line)}.err{background:#fee2e2;color:#b91c1c;font-size:13px;border-radius:12px;padding:10px 12px;margin-bottom:14px}.sw{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--muted)}[hidden]{display:none!important}.login{min-height:80vh;display:grid;place-items:center}.lcard{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:26px 22px;width:100%;max-width:380px}.lcard input{width:100%;padding:13px 14px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:16px;margin:16px 0 12px}.lcard button{width:100%;padding:12px}.ghost{background:var(--card);color:var(--text);border:1px solid var(--line)}.err{background:#fee2e2;color:#b91c1c;font-size:13px;border-radius:12px;padding:10px 12px;margin-bottom:14px}.panel{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:16px}.dates{display:grid;grid-template-columns:1fr 1fr;gap:10px}.dates label{font-size:12px;color:var(--muted);display:block}.dates input{width:100%;margin-top:4px;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:15px}.chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.chips button{background:var(--accent2);color:var(--accent);padding:6px 12px;font-size:12.5px}.row{display:flex;gap:8px;align-items:center}.row .grow{flex:1}.prog{font-size:13px;color:var(--muted);margin-bottom:12px}.more{width:100%;margin-top:6px}.tabs{display:flex;gap:6px;margin-bottom:14px}.tabs button{flex:1;background:var(--card);color:var(--text);border:1px solid var(--line)}.tabs button.on{background:var(--accent);color:#fff;border-color:var(--accent)}.nrow{display:flex;justify-content:space-between;gap:8px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:11px 14px;margin-bottom:8px}.nrow b{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:15px}.nrow small{display:block;color:var(--muted);font-size:12px;margin-top:3px}.panel{padding:10px 12px}.dates{gap:8px}.dates label{font-size:11px}.dates input{padding:6px 8px;font-size:14px;height:34px;min-width:0;border-radius:8px}.chips{margin:10px 0}.chips button{padding:5px 10px;font-size:12px}.seg{display:flex;gap:4px;flex:1}.seg button{flex:1;background:var(--card);color:var(--text);border:1px solid var(--line);padding:6px 0;font-size:12.5px}.seg button.on{background:var(--accent);color:#fff;border-color:var(--accent)}.empty{text-align:center;color:var(--muted);padding:30px}

html,body{height:100%}
.wrap{height:100%;padding:10px 14px 0;display:flex;flex-direction:column}
#app{flex:1;min-height:0;flex-direction:column}#app:not([hidden]){display:flex}
#top{flex:none}
#app[data-tab="msg"] #top{flex:0 0 50%;min-height:0;overflow-y:auto}
#body{flex:1;min-height:0;overflow-y:auto;padding:2px 0 28px;-webkit-overflow-scrolling:touch}
header{margin-bottom:6px}h1{font-size:18px}.sub{font-size:11px}
header .ghost,.bar .ghost{padding:6px 10px;font-size:12px}
.tabs{margin-bottom:6px}.tabs button{padding:6px 0;font-size:13px}
.stats{grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:6px}#nstats{grid-template-columns:repeat(4,1fr)}
.stat{padding:6px 8px;border-radius:10px;min-width:0}.stat span{font-size:10px}
.stat b{font-size:15px;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.panel{padding:8px 10px;margin-bottom:6px}
.dates{grid-template-columns:1fr 1fr auto;align-items:end}.dates button{height:34px;padding:0 14px}
.chips{margin:6px 0;gap:6px}.chips button{flex:1;padding:6px 4px}
.bar{margin-bottom:4px}.bar input{padding:8px 12px;font-size:14px}
.prog{font-size:11px;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.grp{background:var(--card);border:1px solid var(--line);border-radius:14px;margin-bottom:8px;overflow:hidden}
.grp>summary{font-weight:600;padding:12px 14px}
.sub{border-top:1px solid var(--line)}.sub>summary{padding:10px 14px 10px 22px;font-size:14px;font-weight:500}
summary{display:flex;align-items:center;gap:8px;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
summary::before{content:"\25B8";color:var(--muted);font-size:12px}
details[open]>summary::before{content:"\25BE"}
summary>span:first-child{flex:1;min-width:0}summary small{color:var(--muted);font-weight:400;margin-left:4px}
.cnt{font-size:12px;padding:2px 9px;border-radius:999px;background:var(--accent2);color:var(--accent);font-weight:600}
.grp .nrow{margin:0;border:0;border-top:1px solid var(--line);border-radius:0;background:transparent;padding:9px 14px 9px 22px}
.nrow>div:first-child{min-width:0}.nrow i{font-style:normal;color:var(--accent)}.nrow i.off{opacity:.12}
.acts{display:flex;gap:6px;align-items:center;flex:none}.acts button{padding:6px 10px;font-size:12px}
.grp .more{width:calc(100% - 28px);margin:6px 14px 10px}

.brand{font-family:"Sora",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;display:flex;align-items:center;gap:8px}
.logo{width:34px;height:34px;border-radius:24%;display:block;flex:none;box-shadow:0 3px 10px rgba(74,90,240,.35)}
.logo svg{width:100%;height:100%;display:block}
.wmk{height:22px;width:auto;display:block;flex:none;overflow:visible;color:var(--text)}
.wm{font-size:17px;font-weight:800;letter-spacing:-.4px;line-height:1.1}
.wm b{background:linear-gradient(90deg,var(--accent),#12c6ee);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}
.wm i{font-style:normal;font-size:.5em;font-weight:600;letter-spacing:.4px;opacity:.7;margin-right:3px}
.lcard .brand{flex-direction:column;gap:12px;text-align:center}
.lcard .logo{width:76px;height:76px;box-shadow:0 8px 22px rgba(74,90,240,.4)}
.lcard .wmk{height:40px;max-width:100%}
.lcard .wm{font-size:28px}.lcard .wm i{display:block;margin:0 0 -3px;font-size:12px;letter-spacing:1px}
.lcard .sub{text-align:center;margin-top:10px;font-size:13px}
.nacc{margin-top:16px;text-align:center;font-size:12px;color:var(--muted)}.nacc a{display:inline-flex;align-items:center;gap:5px;margin-left:3px;color:var(--text);font-weight:600;text-decoration:none;vertical-align:middle}.nacc a span{border-bottom:1px solid var(--line)}
header>div>.sub{margin:4px 0 0 42px;border-top:0}
.stats{grid-template-columns:1.25fr 1fr 1fr}
.s-today{grid-row:span 2;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(135deg,var(--accent),#12c6ee);border-color:transparent;color:#fff;padding:8px 12px}
.s-today span{color:rgba(255,255,255,.85);font-size:11px}
.s-today b{font-size:36px;line-height:1.1;margin-top:2px}
.s-pay{grid-column:span 2}
.panel{padding:6px 8px;margin-bottom:6px;border-radius:12px}
.dates{gap:6px;grid-template-columns:1fr 1fr auto}
.dates label{font-size:9px}
.dates input{height:24px;padding:2px 6px;font-size:11px;border-radius:7px;margin-top:2px}
.dates button{height:24px;padding:0 12px;font-size:11px;border-radius:7px}
.chips{margin:5px 0;gap:4px}.chips button{padding:3px 2px;font-size:10.5px;border-radius:7px}
.panel .row{gap:6px}.panel .row .sub{font-size:10px}
.seg{gap:3px}.seg button{padding:3px 0;font-size:10.5px;border-radius:7px}
.panel .row>.ghost{padding:3px 9px;font-size:11px;border-radius:7px}
.msg{padding:10px 12px;border-radius:14px}
.cli{font-size:12px;gap:6px}.ico{width:22px;height:22px;border-radius:7px;font-size:11px}
.code{margin:8px 0;padding:6px 10px;border-radius:10px}.code strong{font-size:17px;letter-spacing:2px}
.code button{padding:4px 10px;font-size:11px;border-radius:8px}

.stats{grid-template-columns:1.3fr 1fr}
.s-today{grid-row:auto}
.stat em{display:block;font-style:normal;font-size:12px;margin-top:2px;color:var(--muted);white-space:nowrap}
.s-today em{color:rgba(255,255,255,.92)}
.s-week b{font-size:24px}
#prog{font-size:12px;font-weight:600;color:var(--text)}
.code strong{font-size:14px;letter-spacing:1.5px}
.code button{padding:9px 20px;font-size:14px;border-radius:10px}
#nstats{grid-template-columns:repeat(4,1fr)}
.cn{font-weight:800;color:#4ade80}.cn.hi{color:#f87171}
.rg{border-top:1px solid var(--line)}
.rg>summary{padding:9px 14px 9px 22px;font-size:13px;font-weight:600;background:var(--bg)}
.rg .nrow{padding-left:30px}
.grp .nrow.c1{box-shadow:inset 0 0 0 2px #22c55e;border-radius:10px}
.grp .nrow.c2{box-shadow:inset 0 0 0 2px #ef4444;border-radius:10px}
.acts .clr{padding:6px 9px}
.grp .nrow{display:grid;grid-template-columns:1fr auto;align-items:center;row-gap:3px;padding:8px 14px}
.grp .nrow small{grid-column:1/-1;margin:0;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* ===== Liquid Glass ===== */
:root{--page:radial-gradient(55% 38% at 12% 0%,#bfdcff 0,transparent 65%),radial-gradient(48% 38% at 100% 18%,#dccfff 0,transparent 65%),radial-gradient(60% 45% at 25% 100%,#b6ecff 0,transparent 65%),radial-gradient(40% 30% at 100% 100%,#c8dcff 0,transparent 65%),#eef1fb;--card:rgba(255,255,255,.5);--bg:rgba(255,255,255,.38);--line:rgba(255,255,255,.7);--text:#12152b;--muted:#586080;--accent2:rgba(74,90,240,.14);--gsh:0 8px 28px rgba(50,60,130,.13),inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.3)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--page:radial-gradient(55% 38% at 12% 0%,#1f4d8f 0,transparent 65%),radial-gradient(48% 38% at 100% 18%,#2f2a86 0,transparent 65%),radial-gradient(60% 45% at 25% 100%,#0f5f7a 0,transparent 65%),#0b0d1c;--card:rgba(255,255,255,.08);--bg:rgba(255,255,255,.06);--line:rgba(255,255,255,.16);--text:#f1f3ff;--muted:#a3abc9;--accent2:rgba(102,118,255,.2);--gsh:0 8px 28px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.18),inset 0 -1px 0 rgba(255,255,255,.04)}}
:root[data-theme="dark"]{--page:radial-gradient(55% 38% at 12% 0%,#1f4d8f 0,transparent 65%),radial-gradient(48% 38% at 100% 18%,#2f2a86 0,transparent 65%),radial-gradient(60% 45% at 25% 100%,#0f5f7a 0,transparent 65%),#0b0d1c;--card:rgba(255,255,255,.08);--bg:rgba(255,255,255,.06);--line:rgba(255,255,255,.16);--text:#f1f3ff;--muted:#a3abc9;--accent2:rgba(102,118,255,.2);--gsh:0 8px 28px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.18),inset 0 -1px 0 rgba(255,255,255,.04)}
body{background:var(--page);background-attachment:fixed}
.stat,.panel,.msg,.grp,.lcard,.live,.tabs button,header .ghost{-webkit-backdrop-filter:blur(24px) saturate(185%);backdrop-filter:blur(24px) saturate(185%);box-shadow:var(--gsh)}
.panel,.msg,.grp,.lcard{border-radius:22px}.stat{border-radius:18px}
button,.ghost,.tabs button,.seg button,.chips button,.dates button{border-radius:999px}
.bar input{border-radius:999px;background:var(--card);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-shadow:var(--gsh)}
.dates input{background:var(--bg);border-color:var(--line)}
.tabs button.on,.seg button.on{background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0) 60%),var(--accent);box-shadow:0 4px 14px rgba(74,90,240,.4),inset 0 1px 0 rgba(255,255,255,.55);border-color:transparent;color:#fff}
.s-today{background:linear-gradient(135deg,rgba(100,76,250,.95),rgba(61,123,246,.9) 55%,rgba(18,198,238,.85));box-shadow:0 12px 32px rgba(74,90,240,.4),inset 0 1px 0 rgba(255,255,255,.55)}
.panel{padding:5px 8px}.dates{gap:5px}.dates label{font-size:8px;line-height:1}.dates input{height:20px;padding:0 5px;font-size:10px;border-radius:7px;margin-top:1px}.dates button{height:20px;padding:0 10px;font-size:10px}
.panel .row>#refresh{height:32px;min-width:48px;padding:0 18px;font-size:20px;line-height:1}
.msg{padding:8px 12px;margin-bottom:8px}.time{font-size:10px}
.code{cursor:pointer;margin:6px 0;padding:5px 12px;border-radius:14px;background:var(--accent2);border:1px solid var(--line);user-select:none;-webkit-tap-highlight-color:transparent;transition:background .2s}
.code strong{font-size:19px;letter-spacing:2.5px}.code .hint{font-size:10px;color:var(--muted)}
.code.done{background:rgba(34,197,94,.22)}.code.done .hint{color:var(--ok);font-weight:700}
.text{font-size:11px;line-height:1.3;margin-bottom:5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.meta{gap:4px}.tag{font-size:10px;padding:1px 7px;border:0;background:rgba(127,130,170,.16)}.tag.pend{background:var(--warnbg)}
.cn{font-size:12px;color:#16a34a}.cn.hi{color:#ef4444}
.tdy{font-weight:800;font-size:15px;min-width:30px;text-align:center;padding:2px 10px;border-radius:999px;color:#fff;background:linear-gradient(135deg,#22c55e,#16a34a);box-shadow:0 3px 10px rgba(34,197,94,.4)}
.tdy.hi{background:linear-gradient(135deg,#f87171,#dc2626);box-shadow:0 3px 10px rgba(239,68,68,.4)}
.tdy.z{background:var(--accent2);color:var(--muted);box-shadow:none}
#nstats{grid-template-columns:repeat(3,1fr)}#nstats .s-today{grid-column:1/-1;padding:10px 14px}#nstats .s-today b{font-size:40px}
#nstats .stat:not(.s-today){padding:4px 8px}#nstats .stat:not(.s-today) b{font-size:13px}
.welcome{font-size:17px;font-weight:800;text-align:center;margin-top:14px;letter-spacing:-.2px}.lcard .welcome+.sub{margin-top:4px}
/* single-line number rows */
.grp .nrow{grid-template-columns:auto minmax(0,1fr) auto;column-gap:8px;row-gap:0;padding:6px 10px;min-height:38px}
.grp .nrow>b{order:1;font-size:13px;white-space:nowrap}
.grp .nrow small{order:2;grid-column:auto;font-size:10px;min-width:0}
.grp .nrow .acts{order:3;gap:4px;flex-wrap:nowrap}
.acts button{white-space:nowrap;padding:4px 8px;font-size:11px;min-width:54px;text-align:center}
.acts .clr{min-width:0;width:24px;padding:4px 0}
.acts .clr[hidden]{display:inline-block!important;visibility:hidden}
.acts .tdy{font-size:13px;min-width:26px;padding:1px 8px}

/* ===== v2 tweaks ===== */
#app[data-tab="msg"] #top{flex:none;overflow:visible}
.wrap{padding-top:6px}
header{margin-bottom:3px}
.tabs{margin-bottom:4px}
.stats{gap:5px;margin-bottom:4px}
.stat{position:relative;padding:5px 9px}
.stat span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s-today{padding:5px 10px}.s-today b{font-size:26px}
.s-week b{font-size:20px}
.stat em{font-size:10.5px;margin-top:0}
.rst{position:absolute;top:4px;right:4px;width:20px;height:20px;padding:0;font-size:12px;line-height:1;border-radius:50%;background:rgba(127,130,170,.25);color:var(--text);box-shadow:none;display:grid;place-items:center}
.s-week.rng span{padding-right:22px;color:var(--accent);font-weight:700}
.panel{margin-bottom:4px}
.chips{margin:4px 0}
.bar{align-items:center;gap:10px;margin-bottom:2px}
.sw{white-space:nowrap;font-size:12px;cursor:pointer;color:var(--text)}
.sw input{width:17px;height:17px;margin:0;accent-color:var(--accent)}
.nopts{gap:16px;padding:2px 2px 8px}
.prog{margin-bottom:2px}
#nstats{grid-template-columns:1.1fr 1fr 1fr}
#nstats .s-today{grid-column:1;grid-row:1/3;padding:6px 10px}
#nstats .s-today b{font-size:28px}
#nstats .stat:not(.s-today){padding:4px 8px}
.mrow{display:flex;align-items:center;gap:10px;margin:6px 0 5px}
.mrow .text{flex:1;min-width:0;display:block;-webkit-line-clamp:unset;overflow:visible;margin:0;font-size:12px;line-height:1.35;overflow-wrap:anywhere}
.code{display:inline-flex;flex:none;margin:0;padding:5px 12px}
.code.fail{background:rgba(239,68,68,.22)}
.nrow.cn2 b{font-size:14px}
.rr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 10px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:9px 12px;margin-bottom:8px;box-shadow:var(--gsh);-webkit-backdrop-filter:blur(24px) saturate(185%);backdrop-filter:blur(24px) saturate(185%)}
.rr .rn{min-width:0;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rr .rn small{color:var(--muted)}
.rr .cnt small{font-size:10px;font-weight:400;margin-left:3px;opacity:.8}
.rq{grid-column:1/-1;display:flex;gap:8px;align-items:center}
.rq input{width:64px;height:32px;padding:0 8px;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:14px;text-align:center}
.rq button{flex:1;height:32px;padding:0 14px;font-size:13px}
.rres{margin-bottom:10px;padding:10px 12px}
.rres b{font-size:13px}.rres pre{margin:6px 0;font:12px ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-all;max-height:140px;overflow:auto}
.rres .acts2{display:flex;gap:8px;align-items:center}.rres small{color:var(--muted)}
.ok{background:rgba(34,197,94,.18);color:#15803d;font-size:13px;border-radius:12px;padding:10px 12px;margin-bottom:10px}
.rt{font-size:11px;font-weight:700;color:var(--accent);white-space:nowrap}
.rg>summary .rt{margin-right:2px}
.rr{grid-template-columns:minmax(0,1fr) auto auto;gap:8px;padding:5px 10px;border-radius:14px;margin-bottom:6px;min-height:38px}
.rr .rn{font-size:13px}.rr .rn small{font-size:10px}
.rr button{height:28px;padding:0 14px;font-size:12px}
#qm,#am{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:16px;background:rgba(10,12,30,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
#am{z-index:80}
.qbox{width:100%;max-width:310px;border-radius:22px;padding:16px;background:#fff;color:#12152b;box-shadow:0 20px 50px rgba(0,0,0,.35)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .qbox{background:#1b1f3a;color:#f1f3ff}}
:root[data-theme="dark"] .qbox{background:#1b1f3a;color:#f1f3ff}
.qbox h3{margin:0 0 2px;font-size:16px}.qbox .qs{font-size:12px;color:var(--muted);margin-bottom:12px}
.qbox input{width:100%;height:42px;border-radius:12px;border:1px solid rgba(127,130,170,.4);background:transparent;color:inherit;font-size:18px;text-align:center}
.qbox .qe{color:#ef4444;font-size:12px;min-height:16px;margin:6px 0}
.qa{display:flex;gap:8px}.qa button{flex:1;height:38px}
#swm{position:fixed;top:12px;right:14px;z-index:5;padding:7px 12px;font-size:12.5px}
#lp{margin-top:0}#who{font-size:12.5px;font-weight:600;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#app[data-mode=user] #ru{display:none}
#adm{position:fixed;inset:0;z-index:2;overflow-y:auto;background:var(--bg);color:var(--text);padding:16px 14px}.adm{max-width:720px;margin:0 auto}
.adm header{margin-bottom:14px}.adm input{width:100%;padding:11px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:15px;margin-bottom:8px}.adm .panel button{width:100%}
/* ---- v3 overrides ---- */
.dates{display:grid;grid-template-columns:96px 96px auto;column-gap:14px;justify-content:start;align-items:end}
.dates input{height:18px;font-size:9.5px;padding:0 4px;width:100%;min-width:0}
.dates label{font-size:8px}.dates button{height:18px;padding:0 10px;font-size:10px}
.pw{position:relative}.pw input{padding-right:44px;width:100%}
.eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);margin-top:-6px;width:34px;height:34px;padding:0;background:transparent;color:var(--muted);border:0;display:flex;align-items:center;justify-content:center;box-shadow:none}
.cta{display:block;text-align:center;text-decoration:none;margin-top:10px;padding:11px 14px;border-radius:12px;font-weight:600;font-size:14px;color:var(--text)}
.cta.sm{display:inline-flex;margin:0;padding:6px 9px;font-size:13px;border-radius:10px;line-height:1}
#who{display:inline-flex;align-items:center;font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;background:var(--accent2);color:var(--accent);border:1px solid var(--line);max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:.1px}
.rbar{gap:6px;align-items:center}.rbar input{flex:0 1 38%;min-width:0;padding:6px 10px;font-size:13px}
.rbar button{height:32px;padding:0 12px;font-size:12.5px;border-radius:999px;white-space:nowrap}
.ydy,.tdy{flex:none;min-width:22px;text-align:center;font-size:11px;font-weight:700;padding:2px 5px;border-radius:7px}
.ydy{background:var(--accent2);color:var(--muted)}.ydy.z{opacity:.45}
.grp .nrow{padding:6px 8px;column-gap:6px}.grp .nrow>b{font-size:12.5px;letter-spacing:-.2px;overflow:visible}
.grp .nrow .acts{gap:3px}.acts button{min-width:0;padding:4px 6px;font-size:10.5px}.acts .clr{width:20px}
.grp .nrow small{display:none}
/* ---- v4 overrides ---- */
.dates{grid-template-columns:1fr 1fr auto;column-gap:12px;justify-content:stretch}
.fi{position:relative;margin:0 0 12px}.fi:first-child{margin-top:16px}
.fi input{width:100%;margin:0;padding-left:42px}.fi.pw input{padding-right:46px}
.fi .ic{position:absolute;left:14px;top:50%;transform:translateY(-50%);display:flex;color:var(--muted);pointer-events:none}
#eye{position:absolute;left:auto;right:6px;top:50%;transform:translateY(-50%);margin:0!important;width:36px!important;height:36px;padding:0;background:transparent!important;color:var(--muted);border:0;box-shadow:none!important;display:flex;align-items:center;justify-content:center}
header>div:first-child{min-width:0;flex:0 1 auto}.wm{min-width:0}
header .row{flex:none;gap:6px}
#who{max-width:none;overflow:visible;text-overflow:clip;flex:none}
#out{width:36px;height:34px;padding:0;display:flex;align-items:center;justify-content:center}
.rbar input{flex:1 1 auto}
#rsearch,#rreload{flex:none;width:36px;height:34px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:999px}
.rbar{gap:6px}.rbar input{flex:1 1 0;min-width:0}
.rr.cr .rn small.rmemo{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rr.cr{grid-template-columns:minmax(0,1fr) auto}.rr.cr .rn{white-space:normal}.rr.cr .rn small{display:block;margin-top:1px}
.grp .nrow{grid-template-columns:minmax(0,1fr) auto;column-gap:8px}
.grp .nrow>b{font-size:14px;letter-spacing:-.1px}
.grp .nrow .acts{gap:5px}.acts button{padding:5px 10px;font-size:11px}.acts .clr{width:22px;padding:5px 0}
.ydy,.tdy{min-width:26px}

/* ---- administration ---- */
.adm{max-width:980px}
.adm .sub{border-top:0}
.tbl{overflow-x:auto;-webkit-overflow-scrolling:touch;background:var(--card);border:1px solid var(--line);border-radius:14px;margin-bottom:12px}
.tbl table{border-collapse:separate;border-spacing:0;width:100%;white-space:nowrap}
.tbl th,.tbl td{padding:8px 12px;text-align:left;border-bottom:1px solid var(--line);font-size:13px;vertical-align:middle}
.tbl th{font-size:11px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.4px}
.tbl tbody tr:last-child td{border-bottom:0}
.tbl .u{position:sticky;left:0;background:var(--card);z-index:1;font-weight:700;border-right:1px solid var(--line)}
.tbl td.u{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px}
.tbl tr.off td{opacity:.5}.tbl tr.off td.ac{opacity:1}
.tbl .ac{display:flex;gap:5px;justify-content:flex-end;border-bottom:0}.tbl td.ac{border-bottom:1px solid var(--line)}
.tbl tbody tr:last-child td.ac{border-bottom:0}
.tbl .ac button{padding:5px 10px;font-size:11.5px;width:auto}
.adm .lim,.adm .pct{width:84px;margin:0;padding:6px 8px;font-size:14px;border-radius:8px;text-align:center}
.adm .lim.ok,.adm .pct.ok{border-color:#22c55e}

/* ===== Themes (liquid glass) ===== */
html[data-skin="ruby"]:root{color-scheme:dark;--page:radial-gradient(60% 42% at 8% 0%,rgba(255,45,79,.30) 0,transparent 65%),radial-gradient(55% 45% at 100% 100%,rgba(255,107,61,.24) 0,transparent 65%),#000;--card:rgba(255,255,255,.07);--bg:rgba(255,255,255,.05);--line:rgba(255,255,255,.18);--text:#f7f4f5;--muted:#c9a9b0;--accent:#ff3d5a;--accent2:rgba(255,45,79,.2);--tg:linear-gradient(135deg,#ff5a6e,#d4183a 60%,#ff7a3d);--glow:rgba(255,45,79,.42);--g1:#ffd0d6;--g2:#ff4d6a;--g3:#ff8a3d;--qbg:#1a0a0e;--chip:rgba(0,0,0,.55);--gsh:0 8px 28px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2),inset 0 -1px 0 rgba(255,255,255,.04)}
html[data-skin="rose"]:root{color-scheme:dark;--page:radial-gradient(60% 42% at 8% 0%,rgba(255,79,154,.30) 0,transparent 65%),radial-gradient(55% 45% at 100% 100%,rgba(255,154,122,.24) 0,transparent 65%),#000;--card:rgba(255,255,255,.07);--bg:rgba(255,255,255,.05);--line:rgba(255,255,255,.18);--text:#f7f4f5;--muted:#c9a9bd;--accent:#ff4f9a;--accent2:rgba(255,79,154,.2);--tg:linear-gradient(135deg,#ff7ab4,#e0408f 60%,#ff9a7a);--glow:rgba(255,79,154,.42);--g1:#ffd6e8;--g2:#ff6aa8;--g3:#ff9a7a;--qbg:#1a0a15;--chip:rgba(0,0,0,.55);--gsh:0 8px 28px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2),inset 0 -1px 0 rgba(255,255,255,.04)}
html[data-skin="amber"]:root{color-scheme:dark;--page:radial-gradient(60% 42% at 8% 0%,rgba(255,184,31,.30) 0,transparent 65%),radial-gradient(55% 45% at 100% 100%,rgba(255,106,0,.24) 0,transparent 65%),#000;--card:rgba(255,255,255,.07);--bg:rgba(255,255,255,.05);--line:rgba(255,255,255,.18);--text:#f7f4f5;--muted:#c9b48a;--accent:#e8890c;--accent2:rgba(255,184,31,.2);--tg:linear-gradient(135deg,#ffa31a,#e8590c 70%,#d9480f);--glow:rgba(255,184,31,.42);--g1:#ffe9b0;--g2:#ffb81f;--g3:#ff7a1f;--qbg:#1a1205;--chip:rgba(0,0,0,.55);--gsh:0 8px 28px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2),inset 0 -1px 0 rgba(255,255,255,.04)}
html[data-skin="emerald"]:root{color-scheme:dark;--page:radial-gradient(60% 42% at 8% 0%,rgba(25,229,138,.30) 0,transparent 65%),radial-gradient(55% 45% at 100% 100%,rgba(10,165,168,.24) 0,transparent 65%),#000;--card:rgba(255,255,255,.07);--bg:rgba(255,255,255,.05);--line:rgba(255,255,255,.18);--text:#f7f4f5;--muted:#9cc9b5;--accent:#10a86e;--accent2:rgba(25,229,138,.2);--tg:linear-gradient(135deg,#2bd68f,#0f9d6c 60%,#0a8f94);--glow:rgba(25,229,138,.42);--g1:#c9ffe8;--g2:#2eeaa0;--g3:#1fc8c8;--qbg:#04150e;--chip:rgba(0,0,0,.55);--gsh:0 8px 28px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2),inset 0 -1px 0 rgba(255,255,255,.04)}
html[data-skin="ocean"]:root{color-scheme:dark;--page:radial-gradient(60% 42% at 8% 0%,rgba(34,195,238,.30) 0,transparent 65%),radial-gradient(55% 45% at 100% 100%,rgba(58,91,255,.24) 0,transparent 65%),#000;--card:rgba(255,255,255,.07);--bg:rgba(255,255,255,.05);--line:rgba(255,255,255,.18);--text:#f7f4f5;--muted:#9fbad0;--accent:#2f86ff;--accent2:rgba(34,195,238,.2);--tg:linear-gradient(135deg,#34a8ff,#2f6bff 60%,#4a4cff);--glow:rgba(34,195,238,.42);--g1:#cdeeff;--g2:#34c8ff;--g3:#5a8bff;--qbg:#04121f;--chip:rgba(0,0,0,.55);--gsh:0 8px 28px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2),inset 0 -1px 0 rgba(255,255,255,.04)}
html[data-skin="violet"]:root{color-scheme:dark;--page:radial-gradient(60% 42% at 8% 0%,rgba(160,92,255,.30) 0,transparent 65%),radial-gradient(55% 45% at 100% 100%,rgba(74,76,255,.24) 0,transparent 65%),#000;--card:rgba(255,255,255,.07);--bg:rgba(255,255,255,.05);--line:rgba(255,255,255,.18);--text:#f7f4f5;--muted:#b5a8d6;--accent:#8d5cff;--accent2:rgba(160,92,255,.2);--tg:linear-gradient(135deg,#a67bff,#6b4cff 60%,#4a4cff);--glow:rgba(160,92,255,.42);--g1:#e6d9ff;--g2:#a06bff;--g3:#6b8bff;--qbg:#0d0719;--chip:rgba(0,0,0,.55);--gsh:0 8px 28px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2),inset 0 -1px 0 rgba(255,255,255,.04)}
html[data-skin="slate"]:root{color-scheme:dark;--page:radial-gradient(60% 42% at 8% 0%,rgba(170,178,197,.30) 0,transparent 65%),radial-gradient(55% 45% at 100% 100%,rgba(74,111,165,.24) 0,transparent 65%),#000;--card:rgba(255,255,255,.07);--bg:rgba(255,255,255,.05);--line:rgba(255,255,255,.18);--text:#f7f4f5;--muted:#a9b0c2;--accent:#6b7a99;--accent2:rgba(170,178,197,.2);--tg:linear-gradient(135deg,#8896b3,#5a6a8a 60%,#3d4b68);--glow:rgba(170,178,197,.42);--g1:#eef1f8;--g2:#b4bcd0;--g3:#8d9ab8;--qbg:#0b0d12;--chip:rgba(0,0,0,.55);--gsh:0 8px 28px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2),inset 0 -1px 0 rgba(255,255,255,.04)}
html[data-skin="lavender"]:root{color-scheme:light;--page:radial-gradient(60% 42% at 8% 0%,rgba(182,156,255,.65) 0,transparent 65%),radial-gradient(55% 45% at 100% 100%,rgba(255,179,224,.6) 0,transparent 65%),#f6f2ff;--card:rgba(255,255,255,.62);--bg:rgba(255,255,255,.5);--line:rgba(255,255,255,.95);--text:#26194d;--muted:#5a4a8a;--accent:#7c5cff;--accent2:rgba(182,156,255,.3);--tg:linear-gradient(135deg,#9b7bff,#7c5cff 55%,#c05ce6);--glow:rgba(182,156,255,.55);--g1:#7c5cff;--g2:#9b5cf0;--g3:#d054c8;--qbg:#f6f2ff;--qtx:#26194d;--chip:rgba(255,255,255,.75);--gsh:0 8px 28px rgba(60,50,120,.14),inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.3)}
html[data-skin="mint"]:root{color-scheme:light;--page:radial-gradient(60% 42% at 8% 0%,rgba(143,232,200,.65) 0,transparent 65%),radial-gradient(55% 45% at 100% 100%,rgba(159,212,255,.6) 0,transparent 65%),#f2fbf8;--card:rgba(255,255,255,.62);--bg:rgba(255,255,255,.5);--line:rgba(255,255,255,.95);--text:#10332b;--muted:#3e6b5d;--accent:#13a57a;--accent2:rgba(143,232,200,.3);--tg:linear-gradient(135deg,#2fc99a,#13a57a 55%,#2f8fe0);--glow:rgba(143,232,200,.55);--g1:#0f8f6a;--g2:#13a57a;--g3:#2f8fe0;--qbg:#f2fbf8;--qtx:#10332b;--chip:rgba(255,255,255,.75);--gsh:0 8px 28px rgba(60,50,120,.14),inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.3)}
html[data-skin]:root{--qtx:var(--text)}
html[data-skin="lavender"]:root,html[data-skin="mint"]:root{--qtx:var(--text)}
html[data-skin] .qbox,html[data-skin] .pbox{background:var(--qbg);color:var(--text)}
html[data-skin] .s-today{background:var(--tg);box-shadow:0 12px 32px var(--glow),inset 0 1px 0 rgba(255,255,255,.55)}
html[data-skin] .tabs button.on,html[data-skin] .seg button.on,html[data-skin] .atabs button.on{background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,0) 60%),var(--accent);box-shadow:0 4px 14px var(--glow),inset 0 1px 0 rgba(255,255,255,.5);border-color:transparent;color:#fff}
html[data-skin] .logo{box-shadow:0 3px 12px var(--glow)}
html[data-skin] .lcard .logo{box-shadow:0 8px 22px var(--glow)}
html[data-skin] .logo svg g{fill:var(--accent)}
html[data-skin] .wm b{background:linear-gradient(90deg,var(--g2),var(--g3));-webkit-background-clip:text;background-clip:text}
html[data-skin] #gBg stop:nth-child(1),html[data-skin] #wg stop:nth-child(1){stop-color:var(--g2)}
html[data-skin] #wg stop:nth-child(2){stop-color:var(--g3)}
html[data-skin] #gBg stop:nth-child(2),html[data-skin] #wg stop:nth-child(3){stop-color:var(--g3)}
html[data-skin] .rt,html[data-skin] .s-week.rng span{color:var(--g2)}
html[data-skin] .adm .lim.ok,html[data-skin] .adm .pct.ok{border-color:var(--accent)}
/* username chip */
html[data-skin] #who{cursor:pointer;gap:6px;padding:5px 12px 5px 9px;border:1.5px solid transparent;background:linear-gradient(var(--chip),var(--chip)) padding-box,var(--tg) border-box;box-shadow:0 0 16px var(--glow);color:var(--text);-webkit-tap-highlight-color:transparent;user-select:none}
html[data-skin] #who .wn{background:linear-gradient(90deg,var(--g1),var(--g2),var(--g3));-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;font-weight:800}
html[data-skin="lavender"] #who .wn,html[data-skin="mint"] #who .wn{background:linear-gradient(90deg,var(--g1),var(--g2),var(--g3));-webkit-background-clip:text;background-clip:text}
#who svg{flex:none;color:var(--g2,var(--accent))}
#who .chev{opacity:.7}
/* profile sheet */
#pm{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#pm[hidden]{display:none}
.pbox{width:100%;max-width:520px;max-height:90vh;overflow-y:auto;-webkit-overflow-scrolling:touch;border-radius:26px 26px 0 0;padding:14px 14px calc(18px + env(safe-area-inset-bottom,0px));border:1px solid var(--line);border-bottom:0;box-shadow:var(--gsh),0 -12px 40px rgba(0,0,0,.4);background-image:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.03))}
.phd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
.phd b{font-size:16px;background:linear-gradient(90deg,var(--g1),var(--g2),var(--g3));-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.phd small{display:block;color:var(--muted);font-size:11px}
.phd .ghost{width:34px;height:34px;padding:0;display:grid;place-items:center;font-size:16px}
.ptabs{display:flex;gap:6px;margin-bottom:12px}
.ptabs button{flex:1;padding:8px 0;font-size:13px;background:var(--card);color:var(--text);border:1px solid var(--line);box-shadow:none}
.ptabs button.on{background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,0) 60%),var(--accent);color:#fff;border-color:transparent;box-shadow:0 4px 14px var(--glow),inset 0 1px 0 rgba(255,255,255,.5)}
.psum{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
.psum div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:7px 8px;box-shadow:var(--gsh);min-width:0}
.psum span{display:block;font-size:10px;color:var(--muted)}.psum b{display:block;font-size:14px;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.psum .s-pending b{color:#f59e0b}.psum .s-success b{color:#22c55e}.psum .s-rejected b{color:#ef4444}
.wk{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:10px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:10px 12px;margin-bottom:8px;box-shadow:var(--gsh)}
.wk b{font-size:14px}.wk small{display:block;color:var(--muted);font-size:11px;margin-top:1px}
.wk .wv{text-align:right}
.pill{display:inline-block;font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;white-space:nowrap}
.pill.pending{color:#f59e0b;background:rgba(245,158,11,.16)}
.pill.success{color:#22c55e;background:rgba(34,197,94,.16)}
.pill.rejected{color:#ef4444;background:rgba(239,68,68,.16)}
.pbox .hint{font-size:11px;color:var(--muted);margin:2px 2px 10px}
.pbox input{width:100%;height:42px;border-radius:14px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:15px;padding:0 14px;margin-bottom:8px}
.pbox .go{width:100%;height:42px;font-size:14px;margin-top:2px}
.pbox .ok,.pbox .err{margin:8px 0 0}
.wl{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px 10px;margin-bottom:6px}
.wl b{font-size:13px}.wl small{display:block;color:var(--muted);font-size:10.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl .wr{text-align:right}.wl .wr b{display:block;margin-bottom:2px}
.ph{font-size:12px;font-weight:700;margin:14px 2px 6px;color:var(--muted);text-transform:uppercase;letter-spacing:.4px}
.dots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.dot2{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:16px;background:var(--card);color:var(--text);border:1.5px solid var(--line);font-size:12.5px;font-weight:600;box-shadow:none;text-align:left}
.dot2 i{flex:none;width:20px;height:20px;border-radius:50%;box-shadow:inset 0 1px 0 rgba(255,255,255,.6)}
.dot2.on{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent2)}
/* admin: wallet */
.atabs{display:flex;gap:6px;margin:0 0 12px}
.atabs button{flex:1;padding:8px 6px;font-size:13px;background:var(--card);color:var(--text);border:1px solid var(--line)}
.adm .tbl input.sm{width:110px;margin:0;padding:6px 8px;font-size:13px;border-radius:8px}
.adm .tbl input.sm.n{width:76px;text-align:center}
.adm input[type=checkbox]{width:20px;height:20px;margin:0;padding:0;accent-color:var(--accent)}
.adm .stb{display:inline-flex;gap:4px}
.adm .stb button{padding:5px 9px;font-size:11.5px;width:auto}
.adm .stb button.cur{outline:2px solid var(--accent);outline-offset:1px}
.adm .stb .g{background:#16a34a}.adm .stb .r{background:#dc2626}.adm .stb .p{background:#d97706}
.adm select{background:var(--bg);color:var(--text);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font-size:15px;width:100%;margin-bottom:8px}
.pbox select{width:100%;height:42px;border-radius:14px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:15px;padding:0 12px;margin-bottom:8px}
.psv{display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:6px}
.psv b{font-size:14px}.psv small{display:block;color:var(--muted);font-size:13px;margin-top:2px;word-break:break-all}
.pbox .go.ghost{margin-top:6px}
.adm textarea{width:100%;padding:11px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:15px;margin-bottom:8px;font-family:inherit;resize:vertical}
#ntlist td.m{white-space:pre-wrap;min-width:200px;max-width:300px}
#bell{position:relative;display:inline-grid;place-items:center;padding:6px 9px}
#bell[hidden]{display:none}
#bdg{position:absolute;top:-5px;right:-5px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#ef4444;color:#fff;font-size:10px;font-weight:700;display:grid;place-items:center;line-height:1}
#bdg[hidden]{display:none}
#nm{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#nm[hidden]{display:none}
html[data-skin] #nm .pbox{background:var(--qbg);color:var(--text)}
.nt{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:8px}
.nt.new{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent2)}
.nt .nth{display:flex;justify-content:space-between;gap:8px;align-items:baseline;margin-bottom:4px}
.nt .nth b{font-size:12px;color:var(--accent)}.nt .nth small{color:var(--muted);font-size:11px}
.nt .ntx{font-size:14px;white-space:pre-wrap;word-break:break-word}
.nt .ghost{margin-top:8px;padding:4px 10px;font-size:11.5px}
.pbox .nall{width:100%;margin-bottom:8px}
/* top bar (user): logo+name shrink first, bell and profile chip keep their size */
header>div:first-child{flex:1 1 0;min-width:0}
header .brand{min-width:0}
header .logo{flex:none}
header .wmk{flex:0 1 auto;min-width:0;max-width:100%}
header .row{flex:0 1 auto;min-width:0;gap:8px;margin-left:10px;justify-content:flex-end}
#bell{flex:none;width:38px;height:36px;padding:0}
header #who{flex:0 1 auto;min-width:0;max-width:46vw;overflow:hidden}
header #who .wn{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
header #who svg{flex:none}
.pout{width:100%;height:42px;margin-top:18px;border-radius:14px;background:#dc2626;color:#fff;font-size:14px;font-weight:700}
.nt:not(.new){opacity:.72}
.nt .ghost{margin-top:8px}
.wk .wnote{grid-column:1/-1;margin:-2px 0 0;padding-top:6px;border-top:1px dashed var(--line);color:var(--muted);font-size:12px;word-break:break-word}
.adm .nb{display:flex;gap:5px;align-items:center;min-width:240px}
.adm .nb input{margin:0;padding:6px 8px;font-size:13px;min-width:0}
.adm .nb button{width:auto;padding:5px 10px;font-size:11.5px}

/* ---- filter, sound, today sheet, range clear ---- */
#flt{margin-bottom:4px}
#fbtn{height:32px;padding:0 14px;font-size:13px}
#fbtn.act,#fbtn[aria-expanded="true"]{box-shadow:0 0 0 2px var(--accent),var(--gsh)}
#snd{width:34px;height:34px;padding:0;display:grid;place-items:center;flex:none}
#snd.off{opacity:.6}
.tdy[data-td]{cursor:pointer;-webkit-tap-highlight-color:transparent}
.rclr{width:24px;height:24px;padding:0;display:grid;place-items:center;font-size:11px;flex:none;margin-left:2px}
#tm{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#tm[hidden]{display:none}
html[data-skin] #tm .pbox{background:var(--qbg);color:var(--text)}
#tmList .text{-webkit-line-clamp:unset;display:block}
#tmList .empty{text-align:center;color:var(--muted);padding:18px 0}

/* ---- pull to refresh ---- */
#body{overscroll-behavior-y:contain}
#ptr{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 6px);width:40px;height:40px;margin-left:-20px;border-radius:50%;display:grid;place-items:center;z-index:65;pointer-events:none;opacity:0;transform:translateY(-60px);color:var(--accent);background:var(--card);border:1px solid var(--line);box-shadow:var(--gsh);-webkit-backdrop-filter:blur(24px) saturate(185%);backdrop-filter:blur(24px) saturate(185%);transition:transform .25s ease,opacity .2s ease}
#ptr.drag{transition:none}
#ptr svg{width:20px;height:20px;display:block}
#ptr.spin svg{animation:ptrs .8s linear infinite}
@keyframes ptrs{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){#ptr.spin svg{animation-duration:2s}}

/* admin table fix: opaque sticky column + proper action cell */
:root{--opq:#f3f6fd}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--opq:#151a33}}
:root[data-theme="dark"]{--opq:#151a33}
html[data-skin]:root{--opq:var(--qbg)}
#adm{overflow-x:hidden}
.tbl th.u,.tbl td.u{background:var(--opq);position:sticky;left:0;z-index:2;box-shadow:6px 0 10px -6px rgba(0,0,0,.25)}
.tbl td.ac{display:table-cell;text-align:right;white-space:nowrap}
.tbl td.ac button{margin-left:5px}.tbl td.ac button:first-child{margin-left:0}

/* header layout: logo + buttons on line 1, status on its own single line */
#top>header{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"brand row" "sub sub";align-items:center;row-gap:6px}
#top>header>div:first-child{display:contents}
#top>header .brand{grid-area:brand;min-width:0}
#top>header>div>.sub{grid-area:sub;margin:0 0 0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px;min-width:0}
#top>header .row{grid-area:row;margin-left:8px}

/* compact auto-refresh row */
#cMsg .panel{padding:4px 8px;border-radius:16px;margin-bottom:6px}
#cMsg .panel>.row{gap:4px;flex-wrap:nowrap}
#cMsg .panel>.row>.sub{font-size:10px;margin:0;padding:0;border:0;flex:none}
#cMsg .panel>.row .seg{flex:0 0 auto;gap:2px;margin-right:2px}
#cMsg .panel>.row .seg button{flex:none;height:24px;padding:0 9px;font-size:10.5px;line-height:1}
#cMsg .panel>.row>.ghost{flex:none;height:24px;padding:0 10px;font-size:10.5px;line-height:1}
#cMsg .panel>.row>#refresh{height:24px;min-width:30px;padding:0 8px;font-size:15px}

.prog:empty{display:none}

/* floating glass tab bar */
#app>.tabs{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:50;display:flex;gap:0;width:min(340px,calc(100% - 28px));margin:0;padding:4px;border-radius:999px;background:var(--card);border:1px solid var(--line);box-shadow:0 12px 32px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.35);-webkit-backdrop-filter:blur(28px) saturate(190%);backdrop-filter:blur(28px) saturate(190%)}
#app>.tabs button,#app>.tabs button.on{position:relative;z-index:1;flex:1;background:none!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:7px 0;font-size:13px;font-weight:600;color:var(--text)}
#app>.tabs button.on{color:#fff!important}
#app>.tabs .ind{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/3);border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0) 60%),var(--accent);box-shadow:0 4px 14px var(--glow,rgba(74,90,240,.4)),inset 0 1px 0 rgba(255,255,255,.5);transition:transform .5s cubic-bezier(.34,1.45,.64,1)}
#body{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))}
@media (prefers-reduced-motion:reduce){#app>.tabs .ind{transition:none}}
@media (prefers-reduced-transparency:reduce){#app>.tabs{background:var(--opq);-webkit-backdrop-filter:none;backdrop-filter:none}}

/* ===== liquid glass pass ===== */
:root{--sa:.3}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--sa:.13}}
:root[data-theme="dark"]{--sa:.13}
html[data-skin]:root{--sa:.13}
html[data-skin="lavender"]:root,html[data-skin="mint"]:root{--sa:.35}
.wrap{position:relative;z-index:1}
/* lighter blur on lists, strong blur only on tab bar and sheets */
.stat,.panel,.msg,.grp,.live,.rr,header .ghost,.bar input{-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
html.scrolling .stat,html.scrolling .panel,html.scrolling .msg,html.scrolling .grp,html.scrolling .rr{-webkit-backdrop-filter:none;backdrop-filter:none}
/* specular streak (moves with scroll) */
#app .msg,#app .stat,#app .rr,#app .grp,#app .panel{position:relative;overflow:hidden}
#app .msg::after,#app .stat::after,#app .rr::after,#app .grp::after,#app .panel::after{content:"";position:absolute;left:-50%;top:0;width:200%;height:42%;pointer-events:none;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,var(--sa)) 48%,transparent 66%);transform:translateX(calc(var(--sx,0)*1px))}
#app>.tabs::after{content:"";position:absolute;left:0;top:0;width:100%;height:50%;border-radius:999px;pointer-events:none;z-index:2;background:linear-gradient(105deg,transparent 25%,rgba(255,255,255,var(--sa)) 48%,transparent 70%);background-size:220% 100%;background-position:calc(var(--sx,0)*1%) 0}
/* drifting blobs */
.blobs{position:fixed;inset:0;overflow:hidden;z-index:0;pointer-events:none}
.blob{position:absolute;width:min(75vmax,520px);height:min(75vmax,520px);border-radius:50%;opacity:.4;will-change:transform}
.blob.a{left:-25%;top:-12%;background:radial-gradient(circle,var(--accent) 0,transparent 66%);animation:bd1 55s ease-in-out infinite alternate}
.blob.b{right:-30%;top:32%;background:radial-gradient(circle,var(--g2,#a58bff) 0,transparent 66%);animation:bd2 63s ease-in-out infinite alternate}
.blob.c{left:5%;bottom:-25%;background:radial-gradient(circle,var(--g3,#12c6ee) 0,transparent 66%);animation:bd3 70s ease-in-out infinite alternate}
@keyframes bd1{to{transform:translate(35vw,28vh) scale(1.15)}}
@keyframes bd2{to{transform:translate(-32vw,-22vh) scale(1.2)}}
@keyframes bd3{to{transform:translate(30vw,-26vh) scale(.9)}}
html.scrolling .blob{animation-play-state:paused}
/* springs, fades, sheets */
@keyframes springIn{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
@keyframes xfade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.xf{animation:xfade .3s ease-out}
@keyframes sheetUp{from{transform:translateY(70px);opacity:0}to{transform:none;opacity:1}}
@keyframes popIn{from{transform:scale(.9);opacity:0}to{transform:none;opacity:1}}
@keyframes bdIn{from{opacity:0}to{opacity:1}}
#pm:not([hidden]),#nm:not([hidden]),#tm:not([hidden]),#qm:not([hidden]){animation:bdIn .25s ease-out}
#pm:not([hidden])>.pbox,#nm:not([hidden])>.pbox,#tm:not([hidden])>.pbox{animation:sheetUp .5s cubic-bezier(.34,1.45,.64,1)}
#qm:not([hidden])>.qbox{animation:popIn .45s cubic-bezier(.34,1.56,.64,1)}
/* skeleton loading */
.skl{position:relative;overflow:hidden;background:var(--card);border:1px solid var(--line);border-radius:18px;margin-bottom:8px;height:78px;padding:13px 14px}
.skl.sm{height:54px}.skl.st{height:72px;margin-bottom:0}
.skl i{display:block;height:9px;border-radius:6px;background:rgba(128,136,170,.28);margin-bottom:10px}
.skl i:nth-child(1){width:35%}.skl i:nth-child(2){width:88%}.skl i:nth-child(3){width:55%;margin:0}
.skl.sm i:nth-child(3){display:none}.skl.st i:nth-child(2){width:60%}
.skl::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,var(--sa)) 50%,transparent 70%);transform:translateX(-100%);animation:shm 1.4s linear infinite}
@keyframes shm{to{transform:translateX(100%)}}
/* accessibility fallbacks */
@media (prefers-reduced-transparency:reduce){
 html:root:not([data-x]),html[data-skin]:root{--card:var(--opq);--bg:var(--opq)}
 *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
 .blobs{display:none}#app .msg::after,#app .stat::after,#app .rr::after,#app .grp::after,#app .panel::after,#app>.tabs::after{display:none}
}
@media (prefers-reduced-motion:reduce){
 *,*::before,*::after{animation:none!important;transition:none!important}
 .blobs{display:none}
}
/* admin: no animated blobs or blur layers (they made the dashboard freeze) */
html.isadm .blobs{display:none!important}
html.isadm *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html.isadm body{background-attachment:scroll}
html.isadm #adm{background:var(--opq);overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
/* performance: static background, no per-card blur, no scroll-driven restyling */
.blob{animation:none!important;will-change:auto}
.stat,.panel,.msg,.grp,.live,.rr,.lcard,header .ghost,.bar input{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.skl::after{animation:none!important;display:none}
#app .msg::after,#app .stat::after,#app .rr::after,#app .grp::after,#app .panel::after{display:none}
/* compact search bar + row checkboxes */
#cMsg .bar input{height:30px;padding:0 12px;font-size:13px;box-sizing:border-box}
#cMsg .panel>.row>.sw{flex:none;gap:3px;font-size:10.5px;line-height:1}
#cMsg .panel>.row>.sw input{width:14px;height:14px}
#cMsg .panel>.row>.sw.cl{margin-right:auto}

/* ---- day divider inside a range: slim, matte glass capsule ---- */
.rg .dsep{display:flex;justify-content:center;padding:2px 14px 1px;border-top:1px solid var(--line)}
.rg summary+.dsep{border-top:0}
.rg .dsep span{position:relative;display:inline-flex;align-items:center;gap:3px;white-space:nowrap;padding:0 7px;border-radius:999px;font-size:9px;line-height:1.35;font-weight:700;color:var(--text);letter-spacing:.2px;overflow:hidden;
 background:rgba(255,255,255,.07);
 border:1px solid rgba(255,255,255,.12);
 -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
@media (prefers-color-scheme:light){:root:not([data-theme="dark"]) .rg .dsep span{background:rgba(20,24,43,.05);border-color:rgba(20,24,43,.10);box-shadow:inset 0 1px 0 rgba(255,255,255,.6)}}
:root[data-theme="light"] .rg .dsep span{background:rgba(20,24,43,.05);border-color:rgba(20,24,43,.10);box-shadow:inset 0 1px 0 rgba(255,255,255,.6)}
.rg .dsep i,.rg .dsep u{position:relative;font-style:normal;text-decoration:none;font-weight:700}
.rg .dsep u{opacity:.7;font-weight:600}
.rg .dsep em{position:relative;font-style:normal;font-weight:700;opacity:.8}
.rg .dsep em::before{content:"\00b7\00a0"}

/* ---- CLI Search (Numbers tab + popup) ---- */
#cNum .nbar #cliBtn{width:auto;min-width:0;max-width:none;flex:none;height:36px;padding:0 12px;font-size:12.5px;font-weight:700;border-radius:12px;white-space:nowrap}
#cNum .nbar .sbx{flex:1 1 0;min-width:0}
@media (max-width:380px){#cNum .nbar #cliBtn{height:32px;padding:0 9px;font-size:12px}}
#cm{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#cm[hidden]{display:none}
html[data-skin] #cm .pbox{background:var(--qbg);color:var(--text)}
#cm:not([hidden]){animation:bdIn .25s ease-out}
#cm:not([hidden])>.pbox{animation:sheetUp .5s cubic-bezier(.34,1.45,.64,1)}
#cm .pbox{min-height:46vh}
.cmbar{display:flex;gap:6px;align-items:center;margin-bottom:6px}
.cmbar input{flex:1 1 0;min-width:0;margin-bottom:0!important}
.cmbar button{flex:none;height:42px;padding:0 16px;border-radius:14px;font-size:13.5px}
.cmbar2{display:flex;gap:6px;align-items:center;margin-bottom:8px}
.cmbar2 input{flex:1 1 0;min-width:0;width:auto;margin-bottom:0!important;padding:0 11px;font-size:14px}
.cmbar2 .cmic{flex:none;width:42px;height:42px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:14px}
#cm .rr.cr{grid-template-columns:minmax(0,1fr);gap:6px;padding:8px 10px}
#cm .rr.cr .acts{display:flex;gap:6px}
#cm .rr.cr .acts button{flex:1 1 0;min-width:0;height:30px;padding:0 6px;font-size:12px;white-space:nowrap;border-radius:11px}
#cm .rr.cr .acts button:disabled{opacity:.45}
.nrow .acts .tdy{white-space:nowrap}
#cm .prog{margin:4px 2px 8px}
</style>
<style>
.ulink{color:var(--accent);font-weight:600;text-decoration:none}
.umo{position:fixed;inset:0;z-index:999;display:flex;align-items:flex-end;justify-content:center}
.umc{color:var(--text);width:100%;max-width:560px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;border:1px solid var(--line);-webkit-overflow-scrolling:touch}
.umh{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid var(--line);position:sticky;top:0;background:inherit;z-index:2}
.uma{width:42px;height:42px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;font-weight:700;font-size:18px;flex:none}
.umt{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;align-items:flex-start}.umt b{font-size:17px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bdg{font-size:11.5px;font-weight:600;padding:2px 9px;border-radius:999px;border:1px solid transparent}
.bdg.ok{background:rgba(34,197,94,.16);color:#22c55e;border-color:rgba(34,197,94,.35)}.bdg.wait{background:rgba(245,158,11,.16);color:#f59e0b;border-color:rgba(245,158,11,.35)}.bdg.off{background:rgba(239,68,68,.16);color:#ef4444;border-color:rgba(239,68,68,.35)}
.umh .ghost{width:38px;height:38px;padding:0;border-radius:50%;flex:none}
.umb{padding:6px 16px 22px}.umb h4{margin:18px 2px 8px;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:700}
.umst{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}.umst>div{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:10px 6px;text-align:center}.umst small{display:block;font-size:11px;color:var(--muted);margin-bottom:3px}.umst b{font-size:17px}
.umcard{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:4px 12px}
.umcard .umr:last-child{border-bottom:0}.umr{display:flex;align-items:center;gap:8px;padding:11px 0;border-bottom:1px solid var(--line);font-size:13px}
.umk{flex:none;width:112px;color:var(--muted);font-size:12.5px}.umv{flex:1;min-width:0;word-break:break-all;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px}
.umi{display:flex;gap:6px;flex:none}.pill{padding:5px 11px;font-size:12px;border-radius:999px;background:var(--card);color:var(--text);border:1px solid var(--line)}
.umhint{font-size:12.5px;color:var(--muted);line-height:1.45;margin:8px 2px 0}.umcard .umhint{margin:8px 0 0}
.umg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.umg label{font-size:12px;color:var(--muted);display:block}
.umcard input,.umg input{width:100%;margin-top:4px;padding:11px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:15px;min-width:0}
.umcard .wide,.umcard button.wide{width:100%;padding:12px;margin:6px 0 10px;border-radius:12px;font-size:14px}
.umr2{display:flex;gap:8px;align-items:center;margin:10px 0}.umr2 input{flex:1;margin:0}.umr2 button{flex:none;padding:11px 18px;border-radius:10px}
.umdt{margin-top:12px}.umdt summary{cursor:pointer;font-size:13px;color:var(--accent);padding:6px 2px;list-style:none}.umdt summary::-webkit-details-marker{display:none}.umdt summary:before{content:"\25B8  "}.umdt[open] summary:before{content:"\25BE  "}
.umfoot{display:flex;gap:8px;flex-wrap:wrap}.umfoot button{flex:1;min-width:100px;padding:11px 8px;border-radius:12px;font-size:13.5px}.ghost.dng{color:#ef4444;border-color:rgba(239,68,68,.45)}
.umwk{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:12px;margin-bottom:10px}.umwh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:10px;font-size:13px}.umwh span{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px;color:var(--muted)}
.umwk .stb{display:flex;gap:6px;margin-bottom:8px}.umwk .stb button{flex:1;padding:8px 0;font-size:12.5px;border-radius:10px;border:1px solid var(--line);background:transparent;color:var(--text)}
.umwk .stb button.cur{background:var(--accent);color:#fff;border-color:var(--accent)}.umwk .stb button.g.cur{background:#16a34a;border-color:#16a34a}.umwk .stb button.r.cur{background:#dc2626;border-color:#dc2626}
.umwk .nb{display:flex;gap:6px}.umwk .nb input{flex:1;min-width:0;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:14px}.umwk .nb button{flex:none;padding:9px 14px;border-radius:10px}
@media(min-width:600px){.umo{align-items:center}.umc{border-radius:22px;max-height:88vh}}
.addbtn{width:100%;padding:13px;font-size:14.5px;font-weight:600;border-radius:12px}
.sec{display:flex;align-items:baseline;gap:8px;margin:16px 2px 6px;font-size:14px}.sec .cnt{font-size:12px;color:var(--muted)}
#aum{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55)}
#aum[hidden]{display:none}
#aum .pbox{background:var(--qbg,var(--card))}
@media(min-width:600px){#aum{align-items:center}#aum .pbox{border-radius:22px;border-bottom:1px solid var(--line)}}
.stg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.stc{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:10px 4px;text-align:center}
.stc small{display:block;font-size:11px;color:var(--muted);margin-bottom:3px}.stc b{display:block;font-size:20px;line-height:1.15}
.stc span{display:block;font-size:12px;color:var(--muted);margin-top:3px;font-variant-numeric:tabular-nums}
.adm .tbl td.sc{text-align:center;white-space:nowrap}.adm .tbl th.sc{text-align:center}
.adm .tbl td.sc b{display:block;font-size:14px}.adm .tbl td.sc small{display:block;font-size:11px;color:var(--muted)}
.adm .tbl tr.tot td{font-weight:700;border-top:2px solid var(--line)}
/* ---- v5: star + note, one-line number rows ---- */
.grp .nrow{display:grid;grid-template-columns:max-content minmax(0,1fr) max-content;column-gap:6px;align-items:center;padding:6px 8px;min-height:38px}
.grp .nrow>b{order:1;grid-column:1;font-size:13.5px;letter-spacing:0;white-space:nowrap;overflow:visible}
.grp .nrow .nnote{order:2;grid-column:2;min-width:0;max-width:100%;justify-self:start;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10.5px;font-weight:700;line-height:1.55;color:#d97706;background:rgba(250,204,21,.22);border-radius:7px;padding:0;text-indent:6px;cursor:pointer}
.grp .nrow .nnote::after{content:"";display:inline-block;width:6px}
.grp .nrow .nnote:empty{display:none}
.grp .nrow .acts{order:3;grid-column:3;justify-self:end;gap:3px;flex-wrap:nowrap}
.acts .star{min-width:0;width:24px;padding:4px 0;font-size:14px;line-height:1.1;color:var(--muted)}
.acts .star.on{color:#f59e0b;background:rgba(250,204,21,.24);border-color:rgba(245,158,11,.6)}
#starF.on{color:#f59e0b;background:rgba(250,204,21,.24);border-color:rgba(245,158,11,.6)}
#sm{position:fixed;inset:0;z-index:61;display:grid;place-items:center;padding:16px;background:rgba(10,12,30,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
#sm .qbox input{font-size:16px;text-align:left;padding:0 12px;letter-spacing:.3px}
#sm .scnt{font-size:11px;color:var(--muted);text-align:right;margin:4px 2px 10px}
#sm .qa{flex-wrap:wrap}#sm .qa #smd{flex:1 1 100%;color:#ef4444;margin-top:2px;order:3}
@media (max-width:600px){
 .grp .nrow{padding:6px 6px;column-gap:4px}
 .grp .nrow>b{font-size:12.5px;letter-spacing:-.2px}
 .grp .nrow .nnote{font-size:10px}
 .grp .nrow .acts{gap:2px}
 .acts button{padding:4px 4px;font-size:10px}
 .acts .star{width:20px;font-size:13px}.acts .clr{width:18px;padding:4px 0}
 .acts .clr[hidden]{display:none!important}
 .ydy,.tdy{min-width:18px;padding:2px 2px;font-size:10px}
}
@media (max-width:379px){
 .grp .nrow{padding:6px 4px;column-gap:3px}
 .grp .nrow .acts{gap:1px}
 .acts button{padding:4px 3px;font-size:9.5px}
 .acts .star{width:18px}.acts .clr{width:16px}
 .ydy,.tdy{min-width:16px;padding:2px 1px;font-size:9.5px}
}
}
}

/* copy button with count + colour steps */
.acts .cpb{min-width:66px;padding:5px 10px;font-weight:700;color:var(--text);background:var(--card);border:1px solid var(--line)}
.acts .cpb.k1{background:#22c55e;border-color:#22c55e;color:#fff}
.acts .cpb.k2{background:#3b82f6;border-color:#3b82f6;color:#fff}
.acts .cpb.k3{background:#f59e0b;border-color:#f59e0b;color:#fff}
.acts .cpb.k4{background:#ef4444;border-color:#ef4444;color:#fff}
.acts .cpb.k5{background:#8b5cf6;border-color:#8b5cf6;color:#fff}
/* OTP in note slot */
.grp .nrow .nnote.otp{color:#fff;background:linear-gradient(135deg,#22c55e,#16a34a);font-size:12px;font-weight:800;letter-spacing:1px}
/* numbers: search row (input + search icon) */
#cNum .nbar{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:6px;margin-bottom:6px}
#cNum .nbar input#nq{flex:1 1 0;min-width:0;width:auto;height:36px;padding:0 12px;font-size:13px;box-sizing:border-box}
/* numbers: 5 equal boxes in the free row under the stat tiles */
#cNum .nbx{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:0 0 6px;width:auto}
#cNum .nb{flex:none;width:100%;height:34px;min-width:0;max-width:none;margin:0;padding:0;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;font-size:15px;font-weight:800;line-height:1;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text)}
#cNum .nb.on{color:#fff;background:linear-gradient(135deg,var(--accent),var(--accent2b,var(--accent)));border-color:transparent;box-shadow:0 3px 10px color-mix(in srgb,var(--accent) 45%,transparent)}
#cNum #starF.on{color:#fff;background:linear-gradient(135deg,var(--accent),var(--accent2b,var(--accent)));border-color:transparent;box-shadow:0 3px 10px color-mix(in srgb,var(--accent) 45%,transparent)}
#cNum .nbar #nsearch{width:36px;height:36px;min-width:36px;max-width:36px;flex:none;border-radius:12px}
@media (max-width:380px){#cNum .nb{height:30px;font-size:13px}#cNum .nbx{gap:4px}#cNum #nsearch{width:32px;height:32px;min-width:32px;max-width:32px}#cNum .nbar input#nq{height:32px;font-size:12px}}
/* copy button: bigger, with count / OTP, colour steps, and a clear cross */
.acts .cpb{min-width:78px;height:30px;padding:0 14px;font-size:13px;font-weight:800;color:var(--text);background:var(--card);border:1px solid var(--line);border-radius:10px}
.acts .cpb.k1{background:#22c55e;border-color:#22c55e;color:#fff}
.acts .cpb.k2{background:#3b82f6;border-color:#3b82f6;color:#fff}
.acts .cpb.k3{background:#f59e0b;border-color:#f59e0b;color:#fff}
.acts .cpb.k4{background:#ef4444;border-color:#ef4444;color:#fff}
.acts .cpb.k5{background:#8b5cf6;border-color:#8b5cf6;color:#fff}
.acts .cpb.otpb{background:linear-gradient(135deg,#22c55e,#16a34a);border-color:transparent;color:#fff;letter-spacing:1.5px;font-size:14px}
.acts .cpb .cn{font-size:9px;font-weight:600;opacity:.6;margin-left:3px;vertical-align:super;line-height:0}
.acts .cpx{width:24px;min-width:24px;height:24px;padding:0;font-size:11px;border-radius:8px;line-height:1}
.acts .cpx[hidden]{display:inline-block!important;visibility:hidden}

/* ===== v6: numbers header layout (5 buttons in the free space), copy button, country code ===== */
#cNum .nhead{display:grid;grid-template-columns:1.1fr 1fr 1fr;grid-auto-rows:auto;gap:5px;margin:0 0 5px;align-items:stretch}
#cNum .nhead #nstats{display:contents}
#cNum .nhead .nbx{grid-column:2/4;grid-row:2;margin:0;gap:5px;align-self:stretch}
#cNum .nhead .nbx .nb{height:100%;min-height:32px;border-radius:12px;font-size:14px}
#cNum .nhead #nstats .s-today{grid-column:1;grid-row:1/3}
#cNum .bar.nbar{margin-bottom:4px}
.rcc{font-style:normal;font-weight:900;color:var(--g2,var(--accent));letter-spacing:.2px;margin-right:2px;text-shadow:0 0 12px var(--glow,transparent)}
.acts .cpb{width:86px;min-width:86px;max-width:86px;flex:none;padding:0 6px;overflow:hidden;white-space:nowrap;text-align:center;box-sizing:border-box}
.acts .cpb .cn{color:#fff!important;opacity:.75;font-weight:700}

/* ===== v6: admin search ===== */
.asrch{margin:10px 0 4px}
.asrch input{width:100%;box-sizing:border-box;height:40px;margin:0;padding:0 16px;border-radius:999px;font-size:14px;color:var(--text);background-color:var(--card)}
#aUsersWrap.srch>.sec,#aUsersWrap.srch>.tbl,#aUsersWrap.srch>#alim{display:none}
.srcard{border:1px solid var(--line);background-color:var(--card);border-radius:18px;padding:10px 12px 6px;margin:10px 0}
.srcard .srh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px}
.srcard .srh .ulink{font-weight:800;font-size:15px}
.srcard .umcard{border:0;background:transparent;box-shadow:none;padding:0}
@media (max-width:380px){#cNum .nhead .nbx .nb{min-height:30px;font-size:13px}.acts .cpb{width:80px;min-width:80px;max-width:80px}}
/* copied-count buttons: keep the glass look, only a faint colour tint (18%) */
.acts .cpb.k1{background:linear-gradient(color-mix(in srgb,#3b82f6 18%,transparent),color-mix(in srgb,#3b82f6 18%,transparent)),var(--card);border-color:color-mix(in srgb,#3b82f6 35%,transparent);color:var(--text)}.acts .cpb.k1 .cn{color:#3b82f6!important;opacity:1}
.acts .cpb.k2{background:linear-gradient(color-mix(in srgb,#f59e0b 18%,transparent),color-mix(in srgb,#f59e0b 18%,transparent)),var(--card);border-color:color-mix(in srgb,#f59e0b 35%,transparent);color:var(--text)}.acts .cpb.k2 .cn{color:#f59e0b!important;opacity:1}
.acts .cpb.k3{background:linear-gradient(color-mix(in srgb,#ef4444 18%,transparent),color-mix(in srgb,#ef4444 18%,transparent)),var(--card);border-color:color-mix(in srgb,#ef4444 35%,transparent);color:var(--text)}.acts .cpb.k3 .cn{color:#ef4444!important;opacity:1}
.acts .cpb.k4{background:linear-gradient(color-mix(in srgb,#8b5cf6 18%,transparent),color-mix(in srgb,#8b5cf6 18%,transparent)),var(--card);border-color:color-mix(in srgb,#8b5cf6 35%,transparent);color:var(--text)}.acts .cpb.k4 .cn{color:#8b5cf6!important;opacity:1}
.acts .cpb.k5{background:linear-gradient(color-mix(in srgb,#06b6d4 18%,transparent),color-mix(in srgb,#06b6d4 18%,transparent)),var(--card);border-color:color-mix(in srgb,#06b6d4 35%,transparent);color:var(--text)}.acts .cpb.k5 .cn{color:#06b6d4!important;opacity:1}
.acts .cpb.k6{background:linear-gradient(color-mix(in srgb,#ec4899 18%,transparent),color-mix(in srgb,#ec4899 18%,transparent)),var(--card);border-color:color-mix(in srgb,#ec4899 35%,transparent);color:var(--text)}.acts .cpb.k6 .cn{color:#ec4899!important;opacity:1}
.acts .cpb.k7{background:linear-gradient(color-mix(in srgb,#f97316 18%,transparent),color-mix(in srgb,#f97316 18%,transparent)),var(--card);border-color:color-mix(in srgb,#f97316 35%,transparent);color:var(--text)}.acts .cpb.k7 .cn{color:#f97316!important;opacity:1}
.acts .cpb.k8{background:linear-gradient(color-mix(in srgb,#6366f1 18%,transparent),color-mix(in srgb,#6366f1 18%,transparent)),var(--card);border-color:color-mix(in srgb,#6366f1 35%,transparent);color:var(--text)}.acts .cpb.k8 .cn{color:#6366f1!important;opacity:1}
.acts .cpb.k9{background:linear-gradient(color-mix(in srgb,#eab308 18%,transparent),color-mix(in srgb,#eab308 18%,transparent)),var(--card);border-color:color-mix(in srgb,#eab308 35%,transparent);color:var(--text)}.acts .cpb.k9 .cn{color:#eab308!important;opacity:1}
.acts .cpb.k10{background:linear-gradient(color-mix(in srgb,#94a3b8 18%,transparent),color-mix(in srgb,#94a3b8 18%,transparent)),var(--card);border-color:color-mix(in srgb,#94a3b8 35%,transparent);color:var(--text)}.acts .cpb.k10 .cn{color:#94a3b8!important;opacity:1}
.acts .cpb.otpb{background:linear-gradient(color-mix(in srgb,#22c55e 32%,transparent),color-mix(in srgb,#22c55e 32%,transparent)),var(--card);border-color:color-mix(in srgb,#22c55e 55%,transparent);color:var(--text);text-shadow:none}
@property --p{syntax:"<percentage>";inherits:false;initial-value:100%}
@keyframes otpring{from{--p:100%}to{--p:0%}}
.acts .cpb.otpb{position:relative}
.acts .cpb.otpb::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:2px;box-sizing:border-box;pointer-events:none;background:conic-gradient(from 0deg,#22c55e var(--p),transparent 0);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:otpring 30s linear var(--d,0s) forwards}
/* numbers: one glass bar for all buttons, search icon inside the search box */
#cNum .nhead .nbpanel{grid-column:2/4;grid-row:2;margin:0;padding:4px 5px;border-radius:16px;align-self:stretch;display:flex}
#cNum .nhead .nbpanel .nbx{flex:1;margin:0;gap:5px}
#cNum .nhead .nbpanel .nbx .nb{height:100%;min-height:30px;border-radius:11px}
#cNum .nbar .sbx{position:relative;flex:1 1 0;min-width:0}
#cNum .nbar .sbx .sic{position:absolute;left:12px;top:50%;transform:translateY(-50%);opacity:.6;pointer-events:none;color:var(--muted)}
#cNum .nbar .sbx input#nq{width:100%;padding-left:34px}
#cNum .nbar #nclear{width:36px;height:36px;min-width:36px;max-width:36px;flex:none;border-radius:12px}
@media (max-width:380px){#cNum #nclear{width:32px;height:32px;min-width:32px;max-width:32px}}

/* ===== v7: sleek OTP ring, numbers header tiles, password note ===== */
@property --op{syntax:"<percentage>";inherits:true;initial-value:100%}
@property --oc{syntax:"<color>";inherits:true;initial-value:#22c55e}
@keyframes otpring2{0%{--op:100%;--oc:#22c55e}60%{--oc:#22c55e}80%{--oc:#f59e0b}100%{--op:0%;--oc:#ef4444}}
.acts .cpb.otpb{animation:otpring2 30s linear var(--d,0s) forwards;font-weight:900;letter-spacing:1px;font-variant-numeric:tabular-nums;border-color:color-mix(in srgb,var(--oc) 70%,transparent);box-shadow:0 0 12px -2px var(--oc),inset 0 0 9px -3px var(--oc);text-shadow:0 0 8px color-mix(in srgb,var(--oc) 65%,transparent)}
.acts .cpb.otpb::after{padding:1.5px;background:conic-gradient(from 0deg,var(--oc) 0,var(--oc) var(--op),transparent calc(var(--op) + .8%));animation:none}
.grp .nrow .nnote{-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.grp .nrow .nnote.cpd{color:#fff;background:#22c55e}
#cNum #nstats .s-num b{font-size:19px;font-weight:900;line-height:1.1;letter-spacing:-.3px}
#cNum #nstats .s-num em{display:block;font-style:normal;font-size:10px;font-weight:500;line-height:1.15;margin-top:1px;opacity:.5}
#cNum #nstats .s-pw{cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:background-color .2s,border-color .2s}
#cNum #nstats .s-pw{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden;box-sizing:border-box}
#cNum #nstats .s-pw span{font-size:13px;font-weight:800;line-height:1.2;color:var(--accent);white-space:nowrap;overflow:hidden;text-overflow:clip;max-width:100%}
#cNum #nstats .s-pw em{display:block;font-style:normal;font-size:9px;font-weight:500;line-height:1.2;margin-top:1px;opacity:.45;white-space:nowrap;color:var(--text)}
#cNum #nstats .s-pw.empty span{opacity:.45}
#cNum #nstats .s-pw.ok{border-color:#22c55e;background-image:linear-gradient(color-mix(in srgb,#22c55e 22%,transparent),color-mix(in srgb,#22c55e 22%,transparent))}
#cNum #nstats .s-pw.ok span{color:#16a34a}
#cNum #nstats .s-pw.bad{border-color:#ef4444}#cNum #nstats .s-pw.bad span{color:#ef4444}
#pwm{position:fixed;inset:0;z-index:61;display:grid;place-items:center;padding:16px;background:rgba(10,12,30,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
#pwm[hidden]{display:none!important}
#pwm .qbox input{font-size:15px;text-align:left;padding:0 12px;letter-spacing:.3px;height:38px;flex:1;min-width:0}
#pwm #pwl{display:grid;gap:8px;margin-bottom:12px}#pwm .pwr{display:flex;align-items:center;gap:10px}
#pwm .pwrd{flex:none;width:22px;height:22px;padding:0;border-radius:50%;border:2px solid rgba(127,130,170,.6);background:transparent;position:relative}
#pwm .pwrd.on{border-color:#22c55e}#pwm .pwrd.on::after{content:"";position:absolute;inset:3px;border-radius:50%;background:#22c55e}

#optPlus,#optCC,.hopt{display:none!important}
#nlist details[open]>summary .hopt{display:inline-flex!important;gap:8px;margin-left:auto;margin-right:8px}
.hopt b{min-width:42px;padding:5px 10px;border:1px solid var(--line);border-radius:11px;background:var(--card);color:var(--muted);text-align:center;font-size:14px;font-weight:800}
.hopt b.on{background:var(--accent);border-color:transparent;color:#fff}
#loadNum{display:none!important}
#cNum .nhead .nbpanel .nbx{display:flex}
#cNum .nhead .nbpanel .nbx .nb{flex:1 1 0;max-width:none;width:auto;font-size:18px}
#cNum .nbar #nq::-webkit-search-cancel-button{display:none}
#cNum .nbar .sbx input#nq{padding-right:38px}
#nx{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:30px;height:30px;padding:0;border:0;background:none;color:var(--muted);font-size:16px}
#mailBox{position:relative}
#cNum #mailBox{padding-right:34px}
#mailBox .mopen{position:absolute;right:4px;top:50%;transform:translateY(-50%);padding:6px 8px;font-style:normal;font-size:16px;color:var(--accent)}
#cNum .nhead .nbpanel{grid-column:2}
#cNum #nstats .s-num{grid-column:2;grid-row:1}
#cNum #nstats #pwBox{grid-column:3;grid-row:1/3}
#cNum .nhead.mailon #nstats #pwBox{grid-row:1}
#cNum #nstats #mailBox{display:none;grid-column:3;grid-row:2}
#cNum .nhead.mailon #nstats #mailBox{display:flex}

/* ---- admin: sub tabs, lamix list, ranked stats, popup edit ---- */
.usubs{display:flex;gap:6px;margin:0 0 12px}
.usubs button{flex:1;padding:8px 6px;font-size:13px;background:var(--card);color:var(--text);border:1px solid var(--line)}
.usubs button.on{background:var(--accent);color:#fff;border-color:transparent}
#uLam .panel input{height:42px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--text);font-size:15px;padding:0 12px}
.adm .tbl th.rk,.adm .tbl td.rk{width:34px;text-align:center;color:var(--muted);font-variant-numeric:tabular-nums}
.stsec .stmore{width:100%;margin:-4px 0 14px}
/* ---- popups: page behind stays still, popup content scrolls ---- */
.pbox,.umc,.qbox{overscroll-behavior:contain}
#adm,#body{scrollbar-gutter:stable}
html:has(.umo,#aum:not([hidden]),#pm:not([hidden]),#nm:not([hidden]),#tm:not([hidden]),#cm:not([hidden]),#qm:not([hidden]),#sm:not([hidden]),#pwm:not([hidden])) :is(#adm,#body,body){overflow:hidden!important}

/* ---- v6: user info rows, upstream list, stats columns ---- */
.umr{display:block;padding:7px 0;border-bottom:0}
.umk{display:block;width:auto;margin:0 0 4px 2px;font-size:12px;color:var(--muted)}
.umbx{display:flex;align-items:center;gap:8px;height:44px;box-sizing:border-box;padding:0 6px 0 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}
.umbx .umv{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;word-break:normal}
.umbx .umi{flex:none}
.umbx .pill{min-width:56px;text-align:center;cursor:pointer}
.umbx input.umei{flex:1;min-width:0;width:auto;height:100%;margin:0!important;padding:0!important;border:0!important;background:transparent!important;border-radius:0!important;font-size:14px!important;color:var(--text)}
.lmtbl{border:1px solid var(--line);background:var(--card);border-radius:14px;overflow:hidden;margin-bottom:12px}
.lmrow{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line)}
.lmrow:last-child{border-bottom:0}
.lmrow .lmn{flex:1;min-width:0;font-weight:600;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lmrow .lmr{flex:none;display:flex;align-items:center;gap:6px}
.lmrow .pill{cursor:pointer}
.lmrow.off .lmn{opacity:.55}
.lmrow.empty{justify-content:center;color:var(--muted);font-size:13px}
.stcols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:start;margin-top:10px}
.stcol{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:8px 6px;min-width:0}
.stcol h5{margin:0 0 4px;font-size:12px;text-align:center;color:var(--muted);font-weight:700}
.strow{display:flex;gap:5px;align-items:center;padding:6px 2px;border-top:1px solid var(--line)}
.strow .rk{flex:none;width:16px;font-size:10.5px;color:var(--muted);text-align:center}
.strow .sn{flex:1;min-width:0}
.strow .sn b{display:block;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.strow .sn small{display:block;font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.strow.off .sn b{opacity:.55}
.stcol .stnone{padding:10px 2px;text-align:center;font-size:12px;color:var(--muted);border-top:1px solid var(--line)}
.stcol .stmore{width:100%;margin-top:6px;padding:7px 4px;font-size:11.5px}

/* ---- v7: stats capsules (select one period) ---- */
button.stc{font:inherit;color:var(--text);cursor:pointer;border-radius:22px;-webkit-tap-highlight-color:transparent;transition:background .15s,color .15s,border-color .15s}
button.stc.on{background:var(--accent);color:#fff;border-color:transparent;box-shadow:0 4px 14px var(--glow,rgba(0,0,0,.2))}
html[data-skin] button.stc.on{background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,0) 60%),var(--accent)}
button.stc.on small,button.stc.on span{color:rgba(255,255,255,.85)}
.stlist1{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:2px 12px;margin-top:12px}
.stlist1 .strow{padding:10px 2px;gap:10px}
.stlist1 .strow:first-child{border-top:0}
.stlist1 .strow .rk{width:22px;font-size:12px}
.stlist1 .strow .sn b{font-size:14px}
.stlist1 .strow .sp{flex:none;font-weight:700;font-size:14px;font-variant-numeric:tabular-nums}
.stlist1 .stnone{border-top:0}
.stsecs>.stmore,#stsecs>.stmore{width:100%;margin-top:8px}

/* ===== no zoom (focus auto-zoom, double-tap, pinch) ===== */
html{touch-action:manipulation;-webkit-text-size-adjust:100%;text-size-adjust:100%}
input,select,textarea,button{touch-action:manipulation}

/* ===== slim tab bar: original look, only the stray streak line removed ===== */
#app>.tabs::after{display:none!important}
#app>.tabs{overflow:hidden}
#app>.tabs button,#app>.tabs button.on{padding:7px 0;font-size:13px}
#body{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))}

/* ===== CLI search: slimmer boxes ===== */
.cmbar2{gap:6px;margin-bottom:6px}
#cm .cmbar2 input{height:34px;padding:0 14px;border-radius:999px;font-size:14px;line-height:34px;-webkit-appearance:none;appearance:none}
#cm .cmbar2 input::-webkit-search-cancel-button{-webkit-appearance:none;display:none}
#cm .cmbar2 .cmic{width:34px;height:34px;border-radius:50%}
#cm .cmbar2 .cmic svg{width:16px;height:16px}
</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id="gBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b4cff"/><stop offset="1" stop-color="#12c6ee"/></linearGradient><linearGradient id="wg" gradientUnits="userSpaceOnUse" x1="208" y1="0" x2="385" y2="0"><stop offset="0" stop-color="#6b4cff"/><stop offset=".5" stop-color="#3d7bf6"/><stop offset="1" stop-color="#12c6ee"/></linearGradient></defs></svg>
<div class="wrap">
<div class="login" id="login"><div class="lcard">
<div class="brand"><span class="logo"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5.4" fill="url(#gBg)"/><rect x="3.8" y="4.8" width="16.4" height="12" rx="5" fill="#fff"/><path d="M10.5 16.2L7 20.6L7.8 16.2Z" fill="#fff"/><g fill="#4f5bf2"><circle cx="8.4" cy="10.8" r="1.15"/><circle cx="12" cy="10.8" r="1.15"/><circle cx="15.6" cy="10.8" r="1.15"/></g></svg></span><div class="wm"><b data-site-name>SMS Solution</b></div></div><div class="welcome">Welcome to <span data-site-name>SMS Solution</span></div><div class="sub" id="lsub">Sign in with username</div>
<div id="fUser"><div class="fi"><span class="ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg></span><input id="lu" type="text" placeholder="Username" autocomplete="username" autocapitalize="off" spellcheck="false"></div><div class="fi pw"><span class="ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span><input id="lp" type="password" placeholder="Password" autocomplete="current-password"><button type="button" class="eye" id="eye" aria-label="Show password"></button></div><div class="fi" id="fPhone" hidden><span class="ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></span><input id="lph" type="tel" inputmode="tel" placeholder="Phone number" autocomplete="tel" spellcheck="false"></div></div>
<div id="lerr"></div>
<button id="go">Log in</button>
<div class="nacc" style="margin-bottom:8px"><span id="signq">New user?</span> <a href="#" id="tosign">Sign up</a></div>
<div class="nacc">No access? <a id="tg" href="#" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="#2AABEE" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg><span>Contact admin</span></a></div>
</div></div>

<div id="app" hidden data-tab="msg">
<div id="top">
<header>
<div><div class="brand"><span class="logo"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5.4" fill="url(#gBg)"/><rect x="3.8" y="4.8" width="16.4" height="12" rx="5" fill="#fff"/><path d="M10.5 16.2L7 20.6L7.8 16.2Z" fill="#fff"/><g fill="#4f5bf2"><circle cx="8.4" cy="10.8" r="1.15"/><circle cx="12" cy="10.8" r="1.15"/><circle cx="15.6" cy="10.8" r="1.15"/></g></svg></span><div class="wm"><b data-site-name>SMS Solution</b></div></div><div class="sub" id="sub">&nbsp;</div></div>
<div class="row"><button class="ghost" id="snd" type="button"></button><button class="ghost" id="bell" title="Notices" aria-label="Notices" hidden><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg><span id="bdg" hidden></span></button><span id="who" role="button" tabindex="0" aria-haspopup="dialog" title="My account" hidden></span></div>
</header>
<div class="tabs"><button class="on" data-t="msg">Messages</button><button data-t="num">Numbers</button><button data-t="req">Request</button></div>
<div id="cMsg">
<div class="stats" id="stats"></div>
<div class="panel" title="Day runs 6:00 AM to 6:00 AM Bangladesh time">
<div id="flt" hidden>
<div class="dates">
<div><label for="from">From (BD time)</label><input type="date" id="from"></div>
<div><label for="to">To (BD time)</label><input type="date" id="to"></div>
<button id="apply">Show</button>
</div>
<div class="chips"><button data-r="0">Today</button><button data-r="1">Yesterday</button><button data-r="7">7 days</button><button data-r="30">30 days</button></div>
</div>
<div class="row"><span class="sub">Auto</span><div class="seg" id="auto"><button data-s="0">Off</button><button data-s="5">5s</button><button class="on" data-s="10">10s</button></div><button class="ghost" id="stop" hidden>Stop</button><label class="sw"><input type="checkbox" id="numOnly">Numbers</label><label class="sw cl"><input type="checkbox" id="cliOnly">CLI</label><button class="ghost" id="fbtn" aria-expanded="false" aria-controls="flt">Filter</button><button class="ghost" id="refresh">&#8635;</button></div>
</div>
<div class="bar"><input id="q" type="search" placeholder="Search code, number, sender…"></div>
<div class="prog" id="prog"></div>
<div id="err"></div>
</div>
<div id="cNum" hidden>
<div class="nhead"><div class="stats" id="nstats"></div>
<div class="panel nbpanel"><div class="nbtns nbx"><button class="ghost nb" id="starF" title="Starred only" aria-label="Starred only">&#9733;</button><button class="ghost nb tg on" id="optPlus" aria-pressed="true" title="Show plus sign">+</button><button class="ghost nb tg on" id="optCC" aria-pressed="true" title="Show country code">CC</button><button class="ghost nb" id="starSync" title="Sync stars, notes, password note and copied marks to the cloud" aria-label="Sync to cloud">&#9729;</button><button class="ghost nb" id="loadNum" title="Reload" aria-label="Reload">&#8635;</button></div></div></div>
<div class="bar nbar"><div class="sbx"><svg class="sic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><input id="nq" type="search" placeholder="Search number, country, note…"><button type="button" id="nx" aria-label="Clear search">&#10005;</button></div><button class="ghost nb" id="cliBtn" title="CLI Search" aria-label="CLI Search">CLI Search</button><button class="ghost nb" id="nclear" title="Reload" aria-label="Reload"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg></button></div>
<div class="prog" id="nprog"></div><div id="nerr"></div>
</div>
<div id="cReq" hidden>
<div class="bar rbar"><input id="rq" type="search" placeholder="Range…" enterkeyhint="search" aria-label="Search range"><button id="rsearch" title="Search" aria-label="Search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button><button class="ghost" id="rreload" title="Reload" aria-label="Reload"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg></button></div>
<div class="prog" id="rprog"></div><div id="rerr"></div>
</div>
</div>
<div id="body"><div id="list"></div><div id="nlist" hidden></div><div id="rlist" hidden></div></div>
</div>
</div>
<div id="adm" hidden><div class="adm">
<header><div><div class="brand"><span class="logo"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5.4" fill="url(#gBg)"/><rect x="3.8" y="4.8" width="16.4" height="12" rx="5" fill="#fff"/><path d="M10.5 16.2L7 20.6L7.8 16.2Z" fill="#fff"/><g fill="#4f5bf2"><circle cx="8.4" cy="10.8" r="1.15"/><circle cx="12" cy="10.8" r="1.15"/><circle cx="15.6" cy="10.8" r="1.15"/></g></svg></span><div class="wm"><b data-site-name>SMS Solution</b></div></div><div class="sub" id="asub">Admin dashboard</div></div><button class="ghost" id="aout">Log out</button></header>
<div class="atabs"><button class="on" data-at="u">Users</button><button data-at="s">Stats</button><button data-at="n">Notices</button></div>
<div id="aUsersWrap">
<div class="usubs"><button class="on" data-us="c">Current users</button><button data-us="l">Upstream users</button></div>
<div id="uCur">
<button id="addBtn" class="addbtn">+ Add or update user</button>
<div class="asrch"><input id="asq" type="search" placeholder="Search any user info: name, phone, password, API key…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></div><div id="asr"></div>
<div id="aerrTop" style="margin-top:8px"></div>
<div class="sub" id="alim" style="margin:8px 2px"></div>
<div class="sec"><b>Pending users</b><span class="cnt" id="pcnt"></span></div>
<div class="tbl"><table><thead><tr><th class="u">User</th><th>Status</th><th>Requested</th></tr></thead><tbody id="plist"></tbody></table></div>
<div class="sec"><b>Users</b><span class="cnt" id="ucnt"></span></div>
<div class="tbl"><table><thead><tr><th class="u">User</th><th>Status</th></tr></thead><tbody id="alist"></tbody></table></div>
</div>
<div id="uLam" hidden>
<div class="panel"><b>Existing upstream users</b><div class="sub" id="lmsub" style="margin:2px 0 8px">Users found on the upstream panel with your admin API key. Tap Create user to make a website account for one.</div>
<input id="lmq" type="search" placeholder="Search upstream users" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%;margin-bottom:8px">
<button class="ghost" id="lmref">Refresh</button><div id="lmerr" style="margin-top:8px"></div></div>
<div class="sec"><b>Upstream users</b><span class="cnt" id="lmcnt"></span></div>
<div class="lmtbl" id="lmlist"></div>
</div>
</div>
<div id="aNt" hidden>
<div class="panel"><b>Send a notice</b><div class="sub" style="margin:2px 0 8px">Users see it under the bell button. Send it to everyone or to one user.</div>
<select id="ntto" aria-label="Send to"></select>
<textarea id="nttx" maxlength="500" rows="4" placeholder="Write your message (max 500 characters)"></textarea>
<button id="ntsend">Send notice</button><div id="nterr" style="margin-top:8px"></div></div>
<div class="tbl"><table><thead><tr><th class="u">To</th><th>Message</th><th>Sent</th><th></th></tr></thead><tbody id="ntlist"></tbody></table></div>
</div>
<div id="aSt" hidden>
<div class="panel"><b>Admin totals</b><div class="sub" id="stsub" style="margin:2px 0 4px">Total SMS and income, all users.</div>
<div class="stg" id="stadm"></div>
<button class="ghost" id="stref" style="margin-top:10px">Refresh</button><div id="sterr" style="margin-top:8px"></div></div>
<div id="stsecs"></div>
</div>
</div></div>
<div id="aum" hidden><div class="pbox" role="dialog" aria-modal="true" aria-label="Add or update user">
<div class="phd"><div><b>Add or update user</b></div><button class="ghost" id="aumx" aria-label="Close">&#10005;</button></div>
<input id="au" placeholder="Username (same as upstream panel client)" autocapitalize="off" autocomplete="off" spellcheck="false"><input id="ap" placeholder="Password (leave empty to keep)" autocomplete="off"><input id="aph" type="tel" inputmode="tel" placeholder="Phone number (leave empty to keep)" autocomplete="off"><input id="ak" placeholder="upstream panel API key (optional, can add later)" autocomplete="off" spellcheck="false"><input id="al" type="number" min="0" max="100000" inputmode="numeric" placeholder="Daily request limit (default 100)"><input id="ar" type="number" min="1" max="100" step="1" inputmode="numeric" placeholder="Payout % of rate (default 75)">
<button id="asave" class="go">Save user</button><div id="aerr"></div>
</div></div>
<div id="pm" hidden><div class="pbox" role="dialog" aria-modal="true" aria-label="My account">
<div class="phd"><div><b id="pmn"></b><small>My account</small></div><button class="ghost" id="pmx" aria-label="Close">&#10005;</button></div>
<div class="ptabs"><button class="on" data-p="inc">Income</button><button data-p="ac">Account</button><button data-p="th">Theme</button></div>
<div id="pInc"></div><div id="pAc" hidden></div><div id="pTh" hidden></div>
<button class="pout" id="pout">Log out</button>
</div></div>
<div id="nm" hidden><div class="pbox" role="dialog" aria-modal="true" aria-label="Notices">
<div class="phd"><div><b>Notices</b><small>Messages from the admin</small></div><button class="ghost" id="nmx" aria-label="Close">&#10005;</button></div>
<div id="nlistU"></div></div></div>
<div id="tm" hidden><div class="pbox" role="dialog" aria-modal="true" aria-label="Messages today">
<div class="phd"><div><b id="tmn"></b><small id="tms"></small></div><button class="ghost" id="tmx" aria-label="Close">&#10005;</button></div>
<div id="tmList"></div></div></div>
<div id="cm" hidden><div class="pbox" role="dialog" aria-modal="true" aria-label="CLI Search">
<div class="phd"><div><b>CLI Search</b><small>Find the ranges that run a sender</small></div><button class="ghost" id="cmx" aria-label="Close">&#10005;</button></div>
<div class="cmbar2"><input id="cmq" type="search" placeholder="CLI…" enterkeyhint="search" autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="Search CLI"><input id="amq" type="search" placeholder="Range…" enterkeyhint="search" autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="Search ranges" hidden><button id="cmgo" class="cmic" title="Search" aria-label="Search"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button><button id="cmrl" class="ghost cmic" title="Reload (clear)" aria-label="Reload and clear"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg></button></div>
<div class="prog" id="cmprog"></div><div id="cmerr"></div><div id="cmlist"></div><div class="prog" id="amprog"></div><div id="amerr"></div><div id="amlist"></div></div></div>
<div id="sm" hidden><div class="qbox" role="dialog" aria-modal="true" aria-label="Star number"><h3>&#9733; Star number</h3><div class="qs" id="sms"></div><input id="smi" type="text" placeholder="Note" autocomplete="off" autocapitalize="none" enterkeyhint="done"><div class="scnt" id="smc">0</div><div class="qa"><button class="ghost" id="smx">Cancel</button><button id="smok">Save</button><button class="ghost" id="smd" hidden>Remove star</button></div></div></div>
<div id="pwm" hidden><div class="qbox" role="dialog" aria-modal="true" aria-label="Notes"><h3>Copy note</h3><div class="qs">Tap the circle to choose which note gets copied. Saved to your cloud.</div><div id="pwl"></div><div class="qa"><button class="ghost" id="pwx">Cancel</button><button id="pwok">Save</button></div></div></div>
<div id="qm" hidden><div class="qbox"><h3 id="qt"></h3><div class="qs" id="qs"></div><input id="qn" type="number" min="1" inputmode="numeric"><div class="qe" id="qe"></div><div class="qa"><button class="ghost" id="qc">Cancel</button><button id="qok">Confirm</button></div></div></div>
<div id="am" hidden><div class="qbox"><h3 id="amt"></h3><div class="qs" id="ams"></div><input id="amn" type="number" min="1" max="500" inputmode="numeric" placeholder="How many?"><div class="qe" id="ame"></div><div class="qa"><button class="ghost" id="amc">Cancel</button><button id="amok">Allocate</button></div></div></div>
<script>
const API="/api/messages";
/* Stay logged in: one retry on a 401 (a short server hiccup must not log you out) and pick up renewed login tokens. */
const _fetch=window.fetch.bind(window);
window.fetch=async(url,init)=>{
 let r=await _fetch(url,init);
 const api=typeof url==="string"&&url.startsWith("/api/")&&url!=="/api/auth";
 if(r.status===401&&api){await new Promise(x=>setTimeout(x,1200));r=await _fetch(url,init)}
 try{const n=r.headers.get("x-session-renew");if(n&&gS("msp_sess"))sS("msp_sess",n)}catch(e){}
 return r;
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const dmy=s=>s.split("-").reverse().join("-");
const startOf=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(Date.UTC(y,m-1,d,0,0,0,0))};
const endOf=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(Date.UTC(y,m-1,d,23,59,59,999))};
const bdf=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",day:"2-digit",month:"short",hour:"numeric",minute:"2-digit",second:"2-digit",hour12:true});
const fmt=t=>bdf.format(new Date(/(Z|[+-]\d\d:?\d\d)$/i.test(t)?t:t+"Z"))+" BD";
const codeOf=c=>(String(c).match(/\b\d{4,8}\b/)||[""])[0];
let weekMsgs=[],all=[],todayMsgs=[],todayCount=0,running=false,cancel=false,stopped=false,shown=15,LIMIT=1000,label="",custom=false;

async function call(params,path){
 const ss=gS("msp_sess");
 const url="/api/u/"+(path||"messages")+"?"+params;
 for(let t=0;t<4;t++){
  const r=await fetch(url,{cache:"no-store",headers:ss?{"x-session":ss}:{}});
  if(r.status===429){await sleep(3000);continue}
  return r;
 }
 throw new Error("Too many requests (limit 40/min). Wait a minute and try again.");
}
async function fetchRange(from,to,onProg){
 const out=[],seen=new Set();let cur=new Date(to);
 for(let p=0;p<400;p++){
  if(cancel){stopped=true;break}
  if(p>0)await sleep(1100);
  const q=()=>"from="+encodeURIComponent(from.toISOString())+"&to="+encodeURIComponent(cur.toISOString())+"&limit="+LIMIT;
  let r=await call(q());
  if(!r.ok&&LIMIT>10&&p===0&&(r.status===400||r.status===422)){LIMIT=LIMIT>100?100:10;r=await call(q())}
  if(r.status===401)throw new Error("AUTH");
  if(!r.ok)throw new Error("Server returned "+r.status);
  const recs=(await r.json()).records||[];
  if(!recs.length)break;
  let fresh=0;
  for(const m of recs){const k=m.time+"|"+m.number+"|"+m.content;if(!seen.has(k)){seen.add(k);out.push(m);fresh++}}
  if(onProg)onProg(out.length);
  const next=new Date(Math.min(...recs.map(m=>new Date(m.time).getTime()))-1);
  if(!fresh||next<=from)break;
  cur=next;
 }
 out.sort((a,b)=>new Date(b.time)-new Date(a.time));
 return out;
}
function show(app){$("login").hidden=app;$("app").hidden=!app;$("adm").hidden=true;document.documentElement.classList.remove("isadm")}
function busy(b){running=b;$("apply").disabled=b;$("refresh").disabled=b;$("stop").hidden=!b}
function stats(){
 const sum=a=>a.reduce((t,m)=>t+(parseFloat(m.payout)||0),0);
 const card=(k,l,a,x)=>`<div class="stat ${k}">${x||""}<span>${l}</span><b>${a.length}</b><em>Payout $${sum(a).toFixed(4)}</em></div>`;
 $("stats").innerHTML=card("s-today","Today",todayMsgs)+(custom
  ?card("s-week rng",esc(label),all,'<button class="rst" data-rst="1" title="Back to this week">&#8634;</button>')
  :card("s-week","Since "+DAYN[WSTART]+" "+dmy(mondayKey()).slice(0,5),weekMsgs));
}
const selText=()=>"";
let WSTART=1;const DAYN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const mondayKey=()=>{const t=todayKey(),[y,m,d]=t.split("-").map(Number),wd=new Date(Date.UTC(y,m-1,d)).getUTCDay();return shiftKey(t,-(((wd-WSTART+7)%7)||7))};
function render(){
 const q=$("q").value.toLowerCase();
 const items=q?all.filter(m=>JSON.stringify(m).toLowerCase().includes(q)):all;
 if($("numOnly").checked){
  const cn=Object.entries(countBy(items)).sort((a,b)=>b[1]-a[1]);
  $("list").innerHTML=cn.length?cn.map(([n,c])=>`<div class="nrow"><b>+${esc(n)}</b><span class="cnt">${c} SMS</span></div>`).join(""):'<div class="empty">No messages in these dates.</div>';
  return;
 }
 if($("cliOnly").checked){
  const cc={};for(const m of items){const k=m.cli||"?";cc[k]=(cc[k]||0)+1}
  const cl=Object.entries(cc).sort((a,b)=>b[1]-a[1]);
  $("list").innerHTML=cl.length?cl.map(([n,c])=>`<div class="nrow"><b>${esc(n)}</b><span class="cnt">${c} SMS</span></div>`).join(""):'<div class="empty">No messages in these dates.</div>';
  return;
 }
 const part=items.slice(0,shown),tc=countBy(todayMsgs),rc=countBy(all);
 $("list").innerHTML=(part.length?part.map(m=>{const c=codeOf(m.content);return `<div class="msg">
 <div class="top"><div class="cli"><div class="ico">${esc((m.cli||"?")[0])}</div>${esc(m.cli)}</div><div class="time">${fmt(m.time)}</div></div>
 <div class="mrow"><div class="text">${esc(m.content)}</div>${c?`<div class="code" data-c="${esc(c)}" role="button" tabindex="0" title="Copy OTP"><strong>${esc(c)}</strong></div>`:""}</div>
 <div class="meta"><span class="tag">+${esc(m.number)} · <b class="cn${(tc[m.number]||0)>=30?" hi":""}">${tc[m.number]||0}</b></span>${(rc[m.number]||0)!==(tc[m.number]||0)?`<span class="tag">${rc[m.number]||0} in range</span>`:""}<span class="tag">${esc(m.range)}</span><span class="tag">$${esc(m.payout)}</span>${m.status==="pending"?"":`<span class="tag pend">${esc(m.status)}</span>`}</div></div>`}).join(""):'<div class="empty">No messages in these dates.</div>')
 +(items.length>shown?`<button class="ghost more" id="more">See more (${items.length-shown} left)</button>`:"");
}
async function run(withToday){
 if(running)return;
 const f=$("from").value,t=$("to").value;
 if(!f||!t||f>t){$("err").innerHTML='<div class="err">Pick a valid range: From cannot be after To.</div>';return}
 $("err").innerHTML="";cancel=false;stopped=false;busy(true);shown=15;
 try{
  const td=todayKey(),mk=mondayKey(),isToday=f===td&&t===td,inWeek=f>=mk&&t<=td,ds=startOf(td);let got=false;
  if(withToday){
   $("prog").textContent="Loading this week…";
   const wk=await fetchRange(startOf(mk),endOf(td),n=>$("prog").textContent="Loading this week… "+n);
   weekMsgs=wk;todayMsgs=wk.filter(m=>new Date(m.time)>=ds);todayCount=todayMsgs.length;otpScan(todayMsgs,true);
   if(inWeek){const fs=startOf(f),te=endOf(t);all=wk.filter(m=>{const x=new Date(m.time);return x>=fs&&x<=te});got=true}
  }else if(isToday){
   $("prog").textContent="Loading today…";
   const today=await fetchRange(ds,endOf(td),n=>$("prog").textContent="Loading today… "+n);
   weekMsgs=weekMsgs.filter(m=>new Date(m.time)<ds).concat(today);
   todayCount=today.length;todayMsgs=today;all=today;got=true;otpScan(today,false);
  }
  if(!got){
   if(withToday)await sleep(1100);
   all=await fetchRange(startOf(f),endOf(t),n=>$("prog").textContent="Loading… "+n+" messages");
  }
  label=f===t?dmy(f):dmy(f)+" to "+dmy(t);custom=!(f===td&&t===td);$("fbtn").classList.toggle("act",custom);
  $("sub").textContent="Updated "+new Date().toLocaleTimeString([],{timeZone:"Asia/Dhaka"})+" BD";
  $("prog").textContent=stopped?"Stopped early. Showing "+all.length+" messages loaded so far.":selText();
  stats();render();nstats();nrender();
 }catch(e){
  if(e.message==="AUTH"){logout("Password was rejected. Please log in again.");return}
  $("prog").textContent="";
  $("err").innerHTML='<div class="err">'+esc(e instanceof TypeError?"Could not reach the server. Check your connection.":e.message)+'</div>';
 }finally{busy(false);if(wantNums||(!nums.length&&gS("msp_role")==="user")){numsCache();setTimeout(loadNums,0)}}
}
function logout(msg){
 ruser="";
 sS("msp_sess","");sS("msp_role","");sS("msp_who","");$("who").hidden=true;$("bell").hidden=true;$("nm").hidden=true;$("tm").hidden=true;NT=null;$("pm").hidden=true;W=null;AW=null;delete $("app").dataset.mode;
 cancel=true;setAuto(0);all=[];todayMsgs=[];todayCount=0;nums=[];ASG={};weekMsgs=[];custom=false;rr=[];rres="";cmres=[];cmseq++;amOn=false;amres=[];amseq++;amctx=null;$("am").hidden=true;$("amq").hidden=true;$("amq").value="";$("cmq").value="";$("amlist").innerHTML="";$("amprog").textContent="";$("amerr").innerHTML="";$("cm").hidden=true;$("cmq").value="";$("cmlist").innerHTML="";$("cmprog").textContent="";$("cmerr").innerHTML="";$("rq").value="";rrender();show(false);
 $("lerr").innerHTML=msg?'<div class="err">'+esc(msg)+'</div>':"";
}
const gS=k=>{try{return localStorage.getItem(k)||""}catch(e){return ""}},sS=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}};
let SIGN=false;
function setSign(v){SIGN=v;$("go").textContent=v?"Sign up":"Log in";$("tosign").textContent=v?"Log in":"Sign up";$("signq").textContent=v?"Already have an account?":"New user?";$("lp").autocomplete=v?"new-password":"current-password";$("fPhone").hidden=!v;$("lerr").innerHTML=""}
async function signUp(){
 const u=$("lu").value.trim(),pw=$("lp").value,ph=$("lph").value.trim();if(!u||!pw)return;
 if(!ph){$("lerr").innerHTML='<div class="err">Enter your phone number.</div>';return}
 $("lerr").innerHTML="";$("go").disabled=true;
 try{
  const r=await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"signup",username:u,password:pw,phone:ph}),cache:"no-store"});
  let j={};try{j=await r.json()}catch(e){}
  if(!r.ok){$("lerr").innerHTML='<div class="err">'+esc(j.error||"Could not sign up.")+'</div>';return}
  $("lp").value="";$("lph").value="";setSign(false);$("lerr").innerHTML='<div class="ok">Account created. Wait for the admin to approve it, then log in.</div>';
 }catch(e){$("lerr").innerHTML='<div class="err">Could not reach the server. Check your connection.</div>'}
 finally{$("go").disabled=false}
}
async function loginUser(){
 if(SIGN)return signUp();
 const u=$("lu").value.trim(),pw=$("lp").value;if(!u||!pw)return;
 $("lerr").innerHTML="";$("go").disabled=true;
 try{
  const r=await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:u,password:pw}),cache:"no-store"});
  let j={};try{j=await r.json()}catch(e){}
  if(!r.ok){$("lerr").innerHTML='<div class="err">'+esc(j.error==="not_configured"?"Login is not set up yet. Tell the admin.":j.error==="pending"?"Your account is waiting for admin approval. Please contact admin.":"Invalid username or password.")+'</div>';return}
  $("lp").value="";sS("msp_sess",j.token);sS("msp_role",j.role);sS("msp_who",j.username);enter();
 }catch(e){$("lerr").innerHTML='<div class="err">Could not reach the server. Check your connection.</div>'}
 finally{$("go").disabled=false}
}
function enter(){
 if(gS("msp_role")==="admin"){$("login").hidden=true;$("app").hidden=true;$("adm").hidden=false;document.documentElement.classList.add("isadm");aload();return}
 const w=gS("msp_who");$("app").dataset.mode="user";$("who").innerHTML=WHOI+'<span class="wn">'+esc(w)+'</span>'+CHEV;$("who").hidden=false;$("bell").hidden=false;ruser=w;mkInit();start();nload();
}
async function acall(body){
 const r=await fetch("/api/admin",{method:body?"POST":"GET",headers:{"x-session":gS("msp_sess"),"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined,cache:"no-store"});
 let j={};try{j=await r.json()}catch(e){}
 if(r.status===401){logout("Session expired. Please log in again.");throw new Error("AUTH")}
 if(!r.ok)throw new Error(j.error||"Failed");return j;
}
let LIM=100;
const erBox=(id,e)=>{if(e.message!=="AUTH")$(id).innerHTML='<div class="err">'+esc(e.message)+'</div>'};
async function aload(){
 try{
  const j=await acall();LIM=j.defaultLimit||100;const RT=j.defaultRate||75;
  $("asub").textContent="Admin"+" \u00b7 "+j.me;
  $("alim").textContent="New users start at "+LIM+" numbers per day and "+RT+"% payout. Change a user's limit or Payout % in its box; it saves automatically. Payout % is the share of the payout the user gets.";
  $("ar").placeholder="Payout % of rate (default "+RT+")";
  $("al").placeholder="Daily request limit (default "+LIM+")";
  const stT=u=>{const s=u.status||"active";return s==="pending"?"Pending":s==="approved"?"Approved \u2013 needs API key":u.disabled?"Disabled":"Active"};
  const isAct=u=>(u.status||"active")==="active";
  const byName=(a,b)=>a.username.localeCompare(b.username);
  const all=j.users||[];
  const pend=all.filter(u=>!isAct(u)).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)||byName(a,b));
  const act=all.filter(isAct).sort(byName);
  const lnk=u=>`<a href="#" class="ulink" data-open="${esc(u.username)}">${esc(u.username)}</a>`;
  $("pcnt").textContent=pend.length?"("+pend.length+")":"";
  $("ucnt").textContent="("+act.length+")";
  $("plist").innerHTML=pend.map(u=>`<tr><td class="u">${lnk(u)}</td><td>${esc(stT(u))}</td><td>${u.createdAt?new Date(u.createdAt).toLocaleDateString([],{timeZone:"Asia/Dhaka",day:"2-digit",month:"short"}):"\u2014"}</td></tr>`).join("")||'<tr><td colspan="3" class="empty">No pending users.</td></tr>';
  $("alist").innerHTML=act.map(u=>`<tr class="${u.disabled?"off":""}"><td class="u">${lnk(u)}</td><td>${esc(stT(u))}</td></tr>`).join("")||'<tr><td colspan="2" class="empty">No users yet.</td></tr>';
 }catch(e){erBox("aerrTop",e)}
}
const todayKey=()=>{const n=new Date();return n.getUTCFullYear()+"-"+pad(n.getUTCMonth()+1)+"-"+pad(n.getUTCDate())};
const shiftKey=(k,d)=>{const[y,m,dd]=k.split("-").map(Number);const n=new Date(Date.UTC(y,m-1,dd+d));return n.getUTCFullYear()+"-"+pad(n.getUTCMonth()+1)+"-"+pad(n.getUTCDate())};
function setRange(daysBack){
 const t=todayKey();
 const to=daysBack===1?shiftKey(t,-1):t;
 const from=daysBack===0?t:daysBack===1?shiftKey(t,-1):shiftKey(t,-(daysBack-1));
 $("from").value=from;$("to").value=to;
}
function start(){show(true);setRange(0);stats();run(true);setAuto(10)}
const fOK=()=>{const f=$("from").value,t=$("to").value;return !!f&&!!t&&f<=t};
function fclose(){$("flt").hidden=true;$("fbtn").setAttribute("aria-expanded","false")}
$("fbtn").onclick=()=>{const h=$("flt").hidden;$("flt").hidden=!h;$("fbtn").setAttribute("aria-expanded",h?"true":"false")};
$("apply").onclick=()=>{run(false);if(fOK())fclose()};
$("refresh").onclick=()=>run(true);
$("stop").onclick=()=>{cancel=true};
$("q").oninput=()=>{shown=15;render()};
$("numOnly").onchange=()=>{if($("numOnly").checked)$("cliOnly").checked=false;$("body").scrollTop=0;render()};
$("cliOnly").onchange=()=>{if($("cliOnly").checked)$("numOnly").checked=false;$("body").scrollTop=0;render()};
$("stats").addEventListener("click",e=>{
 if(!e.target.closest("[data-rst]")||running)return;
 const td=todayKey();custom=false;setRange(0);shown=15;
 all=todayMsgs.slice();label=dmy(td);
 $("err").innerHTML="";$("prog").textContent=selText();
 stats();render();
});
document.querySelector(".chips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||running)return;setRange(+b.dataset.r);run(false);fclose()});
$("list").addEventListener("click",async e=>{
 if(e.target.id==="more"){shown+=15;render();return}
 const b=e.target.closest(".code[data-c]");if(!b)return;
 const ok=await copyText(b.dataset.c);
 b.classList.add(ok?"done":"fail");
 setTimeout(()=>b.classList.remove("done","fail"),1200);
});

const CC=Object.fromEntries("1 United States / Canada|7 Russia / Kazakhstan|20 Egypt|27 South Africa|30 Greece|31 Netherlands|32 Belgium|33 France|34 Spain|36 Hungary|39 Italy|40 Romania|41 Switzerland|43 Austria|44 United Kingdom|45 Denmark|46 Sweden|47 Norway|48 Poland|49 Germany|51 Peru|52 Mexico|53 Cuba|54 Argentina|55 Brazil|56 Chile|57 Colombia|58 Venezuela|60 Malaysia|61 Australia|62 Indonesia|63 Philippines|64 New Zealand|65 Singapore|66 Thailand|81 Japan|82 South Korea|84 Vietnam|86 China|90 Turkey|91 India|92 Pakistan|93 Afghanistan|94 Sri Lanka|95 Myanmar|98 Iran|211 South Sudan|212 Morocco|213 Algeria|216 Tunisia|218 Libya|220 Gambia|221 Senegal|222 Mauritania|223 Mali|224 Guinea|225 Ivory Coast|226 Burkina Faso|227 Niger|228 Togo|229 Benin|230 Mauritius|231 Liberia|232 Sierra Leone|233 Ghana|234 Nigeria|235 Chad|236 Central African Republic|237 Cameroon|238 Cape Verde|239 Sao Tome and Principe|240 Equatorial Guinea|241 Gabon|242 Congo|243 DR Congo|244 Angola|245 Guinea-Bissau|248 Seychelles|249 Sudan|250 Rwanda|251 Ethiopia|252 Somalia|253 Djibouti|254 Kenya|255 Tanzania|256 Uganda|257 Burundi|258 Mozambique|260 Zambia|261 Madagascar|262 Reunion|263 Zimbabwe|264 Namibia|265 Malawi|266 Lesotho|267 Botswana|268 Eswatini|269 Comoros|351 Portugal|352 Luxembourg|353 Ireland|354 Iceland|355 Albania|356 Malta|357 Cyprus|358 Finland|359 Bulgaria|370 Lithuania|371 Latvia|372 Estonia|373 Moldova|374 Armenia|375 Belarus|376 Andorra|380 Ukraine|381 Serbia|382 Montenegro|383 Kosovo|385 Croatia|386 Slovenia|387 Bosnia and Herzegovina|389 North Macedonia|420 Czechia|421 Slovakia|423 Liechtenstein|501 Belize|502 Guatemala|503 El Salvador|504 Honduras|505 Nicaragua|506 Costa Rica|507 Panama|509 Haiti|591 Bolivia|592 Guyana|593 Ecuador|595 Paraguay|597 Suriname|598 Uruguay|670 Timor-Leste|673 Brunei|675 Papua New Guinea|679 Fiji|852 Hong Kong|853 Macau|855 Cambodia|856 Laos|880 Bangladesh|886 Taiwan|960 Maldives|961 Lebanon|962 Jordan|963 Syria|964 Iraq|965 Kuwait|966 Saudi Arabia|967 Yemen|968 Oman|970 Palestine|971 United Arab Emirates|972 Israel|973 Bahrain|974 Qatar|975 Bhutan|976 Mongolia|977 Nepal|992 Tajikistan|993 Turkmenistan|994 Azerbaijan|995 Georgia|996 Kyrgyzstan|998 Uzbekistan".split("|").map(x=>{const i=x.indexOf(" ");return[x.slice(0,i),x.slice(i+1)]}));
const ccOf=n=>{n=String(n);for(let l=1;l<4;l++){const c=n.slice(0,l);if(CC[c])return{code:c,name:CC[c]}}return{code:"",name:"Other"}};
const countBy=a=>{const m={};for(const x of a)m[x.number]=(m[x.number]||0)+1;return m};
let nums=[],RM={},RN={};
/* ---- assigned dates (Worker keeps them in KV; upstream panel gives none) ---- */
let ASG={};
const dhk=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"});
const dlb=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",day:"numeric",month:"short"});
const dayOf=ms=>ms?dhk.format(new Date(ms)):"";
const dayLabel=k=>{if(!k)return"Earlier";const t=Date.now(),a=dayOf(t),b=dayOf(t-864e5);if(k===a)return"Today";if(k===b)return"Yesterday";const[y,m,d]=k.split("-").map(Number);return dlb.format(new Date(Date.UTC(y,m-1,d,12)))};
const nDay=n=>dayOf(ASG[n.number]);
const tmf=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Dhaka",hour:"numeric",minute:"2-digit",hour12:true});
const tmTxt=ms=>tmf.format(new Date(ms));
const agoTxt=ms=>{const s=Math.max(0,Math.floor((Date.now()-ms)/1000));if(s<60)return"just now";const m=Math.floor(s/60);if(m<60)return m+" min ago";const hr=Math.floor(m/60);if(hr<24)return hr+" hr ago";const d=Math.floor(hr/24);return d+(d===1?" day ago":" days ago")};
async function asgCall(body){
 const r=await fetch("/api/assigned",{method:body?"POST":"GET",headers:{"x-session":gS("msp_sess"),"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined,cache:"no-store"});
 if(!r.ok)throw new Error("asg "+r.status);
 return (await r.json()).map||{};
}
async function loadAsg(){
 try{ASG=await asgCall({numbers:nums.map(n=>n.number)});nrender()}catch(e){}
}
async function loadRanges(){try{const r=await call("","ranges");if(!r.ok)return;const j=await r.json();RM={};for(const x of j.ranges||[])RM[x.id]=x.prefix&&!String(x.name).includes(x.prefix)?x.name+" "+x.prefix:x.name}catch(e){}}
const rname=(n,mr)=>RM[n.rangeId]||mr[n.number]||n.range||"Other";
const rshown={},openG=new Set();
let cstate={};try{cstate=JSON.parse(localStorage.getItem("msp_cp")||"{}")||{}}catch(e){cstate={}}
const saveC=()=>{try{localStorage.setItem("msp_cp",JSON.stringify(cstate))}catch(e){}mkDirty()};
/* ---- stars + notes (and copy colours): saved in the browser instantly, sent to the server at most every 2 hours ---- */
let stars={};try{stars=JSON.parse(localStorage.getItem("msp_stars")||"{}")||{}}catch(e){stars={}}
let pws=["","","","",""],nsel=0,pwn="";
try{const o=JSON.parse(localStorage.getItem("msp_pws")||"null");if(o&&Array.isArray(o.a)){pws=[0,1,2,3,4].map(i=>String(o.a[i]||""));nsel=Math.min(4,Math.max(0,o.s|0))}else{pws[0]=localStorage.getItem("msp_pw")||""}}catch(e){}
pwn=pws[nsel]||"";
const pwStore=()=>{pwn=pws[nsel]||"";try{localStorage.setItem("msp_pws",JSON.stringify({a:pws,s:nsel}));localStorage.setItem("msp_pw",pwn)}catch(e){}};
let mk={mod:0,push:0,pull:0,dirty:false,u:""};try{Object.assign(mk,JSON.parse(localStorage.getItem("msp_mk")||"{}"))}catch(e){}
const MK_EVERY=2*3600e3;
const saveMk=()=>{try{localStorage.setItem("msp_mk",JSON.stringify(mk))}catch(e){}};
const saveSt=()=>{try{localStorage.setItem("msp_stars",JSON.stringify(stars))}catch(e){}mkDirty()};
function mkDirty(){mk.mod=Date.now();mk.dirty=true;saveMk()}
async function mkPush(){const m=Date.now();mk.mod=m;await mkApi({stars,colors:cstate,pw:pwn,pws,psel:nsel,mod:m});mk.dirty=false;mk.push=Date.now();saveMk()}
async function mkApi(body){
 const r=await fetch("/api/marks",{method:body?"POST":"GET",headers:{"x-session":gS("msp_sess"),"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined,cache:"no-store"});
 if(!r.ok)throw new Error("marks "+r.status);
 return r.json();
}
let mkBusy=false;
async function mkTick(first){
 /* auto-sync is OFF: nothing is pushed automatically. Cloud data is only pulled once at start, and only if there are no unsynced local changes. */
 if(!first||mk.dirty||mkBusy||gS("msp_role")!=="user"||!gS("msp_sess"))return;
 mkBusy=true;
 try{
  const j=await mkApi();mk.pull=Date.now();
  if((j.mod||0)>mk.mod){
   stars=j.stars||{};cstate=j.colors||{};mk.mod=j.mod;if(Array.isArray(j.pws)){pws=[0,1,2,3,4].map(i=>String(j.pws[i]||""));nsel=Math.min(4,Math.max(0,j.psel|0))}else if(typeof j.pw==="string"){pws=["","","","",""];pws[0]=j.pw;nsel=0}pwStore();
   try{localStorage.setItem("msp_stars",JSON.stringify(stars));localStorage.setItem("msp_cp",JSON.stringify(cstate));}catch(e){}
   pwPaint();
   if(typeof nums!=="undefined"&&nums.length&&!$("nlist").hidden)nrender();
  }
  saveMk();
 }catch(e){}finally{mkBusy=false}
}
function mkInit(){
 const w=gS("msp_who");
 if(mk.u&&mk.u!==w){stars={};cstate={};pws=["","","","",""];nsel=0;pwn="";mk={mod:0,push:0,pull:0,dirty:false,u:w};try{localStorage.setItem("msp_stars","{}");localStorage.setItem("msp_cp","{}");localStorage.setItem("msp_pw","");localStorage.removeItem("msp_pws")}catch(e){}saveMk()}
 else if(!mk.u){mk.u=w;if(Object.keys(stars).length||Object.keys(cstate).length||pwn){mk.mod=Date.now();mk.dirty=true}saveMk()}
 mkTick(true);
}
function mkFlush(){/* auto-sync off: sync only happens when the Sync button is pressed */}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){try{const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();return ok}catch(x){return false}}}
async function apiErr(r){
 if(r.status===401)throw new Error("AUTH");
 if(r.ok)return;
 let c="";try{c=(await r.json()).error}catch(e){}
 if(c==="module_disabled"||c==="extended_api_disabled")throw new Error("Your account doesn't have the Extended API turned on, so this list isn't available. Ask your panel admin or provider to enable it.");
 throw new Error("Server returned "+r.status+(c?" ("+c+")":""));
}
function fail(e,p,er){
 if(e.message==="AUTH"){logout("Password was rejected. Please log in again.");return}
 $(p).textContent="";
 $(er).innerHTML='<div class="err">'+esc(e instanceof TypeError?"Could not reach the server. Check your connection.":e.message)+'</div>';
}
function grp(items,getC,getR){
 const m=new Map();
 for(const x of items){
  const c=getC(x),k=c.code||"x";let g=m.get(k);
  if(!g){g={name:c.name,code:c.code,ranges:new Map()};m.set(k,g)}
  const rn=getR(x);let r=g.ranges.get(rn);if(!r){r=[];g.ranges.set(rn,r)}r.push(x);
 }
 return[...m.values()].sort((a,b)=>(a.code?0:1)-(b.code?0:1)||a.name.localeCompare(b.name));
}
const head=(g,k,n,q)=>`<details class="grp" data-k="${esc(k)}"${q||openG.has(k)?" open":""}><summary><span>${esc(g.name)}${g.code?` <small>+${g.code}</small>`:""}</span><span class="hopt"><b data-o="optPlus" class="${optPlus?"on":""}">+</b><b data-o="optCC" class="${optCC?"on":""}">CC</b></span><span class="cnt">${n}</span></summary>`;
function nstats(){
 const mr={};for(const m of weekMsgs)mr[m.number]=m.range;
 const cs=new Set(nums.map(n=>n._c.code)).size,rs=new Set(nums.map(n=>rname(n,mr))).size;
 const pay=todayMsgs.reduce((t,m)=>t+(parseFloat(m.payout)||0),0);
 $("nstats").innerHTML=`<div class="stat s-today"><span>Today's total</span><b>${todayMsgs.length}</b><em>Payout $${pay.toFixed(4)}</em></div>`+`<div class="stat s-num"><span>Numbers</span><b>${nums.length}</b><em>${rs} ${rs===1?"range":"ranges"}</em></div>`+`<div class="stat s-pw${pwn?"":" empty"}" id="pwBox" role="button" tabindex="0" title="Tap to copy \u00b7 double tap to edit"><span>Copy note</span><em>Double tap to edit</em></div>`+`<div class="stat s-pw" id="mailBox" role="button" tabindex="0"><span>Copy email</span><em>Tap to copy</em><i class="mopen">&#9776;</i></div>`;
}
let optPlus=localStorage.getItem("msp_optplus")!=="0",optCC=localStorage.getItem("msp_optcc")!=="0";
const numTxt=(c,loc)=>{
 const P=`<i class="pc${optPlus?"":" off"}">+</i>`;
 if(!c)return P+esc(loc);
 return P+`<i class="pc${optCC?"":" off"}">${esc(c)}</i> ${esc(loc)}`;
};
let yc={};
const cpLvl=k=>k>=10?10:k;
const cpTxt=(k,o)=>o?o.c:(k?`Copy <sup class="cn">${k>10?"10+":k}</sup>`:"Copy");
const nrow=(n,tc,rc)=>{const tn=tc[n.number]||0,yn=yc[n.number]||0,c=n._c.code,loc=n.number.slice(c.length),info=[n.plan].filter(Boolean).join(" · ");const sr=stars[n.number],k=cstate[n.number]||0,o=otpNow(n.number);return `<div class="nrow"><b>${numTxt(c,loc)}</b><span class="nnote" data-note="${esc(n.number)}" title="Tap to copy note">${sr?esc(sr.n):""}</span><div class="acts"><button class="ghost star${sr?" on":""}" data-star="${esc(n.number)}" title="Star + note" aria-label="Star">${sr?"\u2605":"\u2606"}</button><span class="ydy${yn?"":" z"}" title="Yesterday">${yn}</span><span class="tdy${(NLIM[n.number]?tn>=NLIM[n.number]:tn>=30)?" hi":tn?"":" z"}" title="Today" data-td="${esc(n.number)}" role="button" tabindex="0">${tn}${NLIM[n.number]?"/"+NLIM[n.number]:""}</span>${n.status!=="active"?`<span class="tag pend">${esc(n.status)}</span>`:""}<button class="cpb${o?" otpb":(k?" k"+cpLvl(k):"")}" data-cp="${esc(n.number)}" title="Copy number"${o?` data-ok="${esc(o.k)}"`:""}${o?` style="--d:-${((Date.now()-o.t)/1000).toFixed(2)}s"`:""}>${cpTxt(k,o)}</button><button class="ghost cpx" data-cpx="${esc(n.number)}" title="Clear" aria-label="Clear"${(k||o)?"":" hidden"}>&#10005;</button></div><small>${esc(info)}</small></div>`};
/* ---- OTP shown in the note slot for 30 seconds ---- */
const OTP_MS=30000;let otpMap={};
const otpNow=n=>{const o=otpMap[n];return o&&Date.now()-o.t<OTP_MS?o:null};
const otpGone=new Set();
function otpScan(msgs,initial){
 let ch=false;const now=Date.now();
 for(const m of msgs){const c=codeOf(m.content);if(!c)continue;const t=new Date(m.time).getTime();
  if(initial&&now-t>OTP_MS)continue;
  if(now-t>OTP_MS)continue;
  const kk=keyOf(m);if(otpGone.has(kk))continue;const o=otpMap[m.number];if(!o||o.k!==kk){otpMap[m.number]={c,t:now,k:kk};ch=true}}
 if(ch)otpPaint()
}
function otpPaint(){
 document.querySelectorAll("#nlist .nrow").forEach(r=>{
  const bt=r.querySelector("button.cpb");if(!bt)return;const n=bt.dataset.cp,o=otpNow(n),k=cstate[n]||0,x=r.querySelector(".cpx");
  /* the ring only (re)starts when a NEW code arrives; other rings keep running smoothly */
  if(o&&bt.dataset.ok!==o.k){bt.className="cpb";void bt.offsetWidth;bt.style.setProperty("--d","-"+((Date.now()-o.t)/1000).toFixed(2)+"s");bt.dataset.ok=o.k}
  else if(!o){bt.style.removeProperty("--d");delete bt.dataset.ok}
  bt.className="cpb"+(o?" otpb":(k?" k"+cpLvl(k):""));bt.innerHTML=cpTxt(k,o);
  if(x)x.hidden=!(o||k);
 });
}
setInterval(()=>{let ex=false;for(const n in otpMap){if(Date.now()-otpMap[n].t>=OTP_MS){delete otpMap[n];ex=true}}if(ex)otpPaint()},2000);
let starOnly=false;
function starCnt(){const c=nums.filter(n=>stars[n.number]).length;$("starF").textContent="\u2605"+(c?" "+c:"");$("starF").classList.toggle("on",starOnly)}

const optSet=()=>{$("optPlus").classList.toggle("on",optPlus);$("optPlus").setAttribute("aria-pressed",optPlus);$("optCC").classList.toggle("on",optCC);$("optCC").setAttribute("aria-pressed",optCC)};optSet();
$("nclear").onclick=()=>$("loadNum").click();
$("nx").onclick=()=>{$("nq").value="";nrender()};
$("nlist").addEventListener("click",e=>{const o=e.target.closest(".hopt b");if(o){e.preventDefault();e.stopPropagation();$(o.dataset.o).click()}},true);
$("optPlus").onclick=()=>{optPlus=!optPlus;localStorage.setItem("msp_optplus",optPlus?"1":"0");optSet();nrender()};
$("optCC").onclick=()=>{optCC=!optCC;localStorage.setItem("msp_optcc",optCC?"1":"0");optSet();nrender()};
$("starSync").onclick=async()=>{
 const b=$("starSync");if(b.disabled||gS("msp_role")!=="user"){return}
 b.disabled=true;const t=b.innerHTML;b.innerHTML="\u2026";
 try{await mkPush();b.innerHTML="\u2713"}
 catch(e){b.innerHTML="!"}
 setTimeout(()=>{b.innerHTML=t;b.disabled=false},1800);
};

/* ---- copy note: 5 notes, one is selected. Tap = copy selected, double tap = edit all ---- */
function pwPaint(){const b=$("pwBox");if(b)b.classList.toggle("empty",!pwn)}
function pwFlash(t,cls){const b=$("pwBox");if(!b)return;const sp=b.querySelector("span");if(!sp)return;sp.textContent=t;b.classList.add(cls||"ok");
 clearTimeout(pwFlash.t);pwFlash.t=setTimeout(()=>{if(sp.isConnected)sp.textContent="Copy note";b.classList.remove("ok","bad")},1200)}
let pwTmp=0;
function pwOpen(){
 pwTmp=nsel;
 $("pwl").innerHTML=pws.map((v,i)=>`<div class="pwr"><button type="button" class="pwrd${i===pwTmp?" on":""}" data-i="${i}" aria-label="Select note ${i+1}"></button><input type="text" class="pwin" data-i="${i}" maxlength="1000" placeholder="Note ${i+1}" value="${esc(v)}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done"></div>`).join("");
 $("pwm").hidden=false;
 setTimeout(()=>{const i=$("pwl").querySelector('.pwin[data-i="'+pwTmp+'"]');if(i){i.focus();i.select()}},50)}
function pwClose(){$("pwm").hidden=true}
async function pwSave(){
 pws=[...$("pwl").querySelectorAll(".pwin")].map(i=>i.value.trim());nsel=pwTmp;
 pwStore();mkDirty();pwClose();pwPaint();
 if(gS("msp_role")!=="user"){pwFlash("Saved");return}
 try{await mkPush();pwFlash("Saved")}catch(e){pwFlash("Failed","bad")}
}
let pwTap=0;
async function pwTapped(){
 if(!pwn){pwOpen();return}
 const now=Date.now();
 if(now-pwTap<350){pwTap=0;pwOpen();return}
 pwTap=now;
 const ok=await copyText(pwn);
 pwFlash(ok?"Copied":"Failed",ok?"ok":"bad");
}
$("nstats").addEventListener("click",e=>{if(e.target.closest("#pwBox"))pwTapped()});
$("nstats").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.closest&&e.target.closest("#pwBox")){e.preventDefault();pwTapped()}});
$("pwok").onclick=pwSave;$("pwx").onclick=pwClose;
$("pwl").addEventListener("click",e=>{const r=e.target.closest(".pwrd");if(!r)return;pwTmp=+r.dataset.i;$("pwl").querySelectorAll(".pwrd").forEach(x=>x.classList.toggle("on",x===r))});
$("pwl").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("pwin")){e.preventDefault();pwSave()}else if(e.key==="Escape")pwClose()});
$("pwm").addEventListener("click",e=>{if(e.target===$("pwm"))pwClose()});
let smN="";
const smClean=v=>String(v).replace(/\s+/g," ").trim();
function smCnt(){$("smc").textContent=[...$("smi").value].length}
function starOpen(n){smN=n;const r=stars[n];$("sms").textContent="+"+n;$("smi").value=r?r.n:"";$("smd").hidden=!r;$("smok").textContent=r?"Save":"Star it";smCnt();$("sm").hidden=false;setTimeout(()=>$("smi").focus(),50)}
function smClose(){$("sm").hidden=true;smN=""}
function starRow(n){
 const rows=new Set();document.querySelectorAll("#nlist [data-star]").forEach(x=>{if(x.dataset.star===n)rows.add(x.closest(".nrow"))});
 const r=stars[n];
 rows.forEach(w=>{const b=w.querySelector("button.star"),t=w.querySelector(".nnote");if(b){b.classList.toggle("on",!!r);b.textContent=r?"\u2605":"\u2606"}if(t)t.textContent=r?r.n:""});
 if(starOnly&&!r)nrender();else starCnt();
}
function smSave(){if(!smN)return;stars[smN]={n:smClean($("smi").value),t:Date.now()};saveSt();const n=smN;smClose();starRow(n)}
$("smi").addEventListener("input",smCnt);
$("smi").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();smSave()}else if(e.key==="Escape")smClose()});
$("smok").onclick=smSave;$("smx").onclick=smClose;
$("smd").onclick=()=>{if(!smN)return;const n=smN;delete stars[n];saveSt();smClose();starRow(n)};
$("sm").addEventListener("click",e=>{if(e.target===$("sm"))smClose()});
$("starF").onclick=()=>{starOnly=!starOnly;nrender()};
const rateTag=l=>{const v=l.map(n=>parseFloat(n.payoutRate)).filter(x=>x>0);if(!v.length)return"";const a=Math.min(...v),b=Math.max(...v);return`<span class="rt">$${a.toFixed(4)}${b>a?"\u2013"+b.toFixed(4):""}</span>`};
/* per-number SMS limit of a range (the panel memo "10 per num"), learned by the worker */
let RMEMO={},NLIM={};
const mkey=v=>String(v==null?"":v).toLowerCase().replace(/[^a-z0-9]/g,"");
const memoFor=rn=>{const k=mkey(rn);if(RMEMO[k])return RMEMO[k];for(const kk in RMEMO){if(kk.length>=6&&k.startsWith(kk))return RMEMO[kk]}return 0};
async function loadMemo(){
 try{
  const r=await fetch("/api/rangememo",{cache:"no-store",headers:{"x-session":gS("msp_sess")}});
  if(!r.ok)return;
  const j=await r.json();RMEMO=j.memo||{};nrender();
 }catch(e){}
}
function nrender(){
 const mr={};for(const m of weekMsgs)mr[m.number]=m.range;
 NLIM={};{const lc={};for(const n of nums){const rn=rname(n,mr);if(!(rn in lc))lc[rn]=memoFor(rn);if(lc[rn])NLIM[n.number]=lc[rn]}}
 const q=$("nq").value.trim().toLowerCase(),qo=q||starOnly;
 const items=(q||starOnly?nums.filter(n=>(!starOnly||stars[n.number])&&(!q||(n.number+" "+rname(n,mr)+" "+(n.plan||"")+" "+n._c.name+" +"+n._c.code+" "+(stars[n.number]?stars[n.number].n:"")).toLowerCase().includes(q))):nums);
 starCnt();
 const tc=countBy(todayMsgs),rc=countBy(all);
 {const y0=Date.parse(todayKey()+"T00:00:00Z");yc=countBy(weekMsgs.filter(m=>{const t=new Date(m.time).getTime();return t>=y0-864e5&&t<y0}))}
 const gs=grp(items,n=>n._c,n=>rname(n,mr));
 $("nlist").innerHTML=gs.length?gs.map(g=>{
  const gk="n|"+g.code,total=[...g.ranges.values()].reduce((t,a)=>t+a.length,0);
  return head(g,gk,total,qo)+[...g.ranges.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([rn,list])=>{
   const rk=gk+"|"+rn,lim=rshown[rk]||100;RN[rk]=list.map(n=>n.number);
   return `<details class="rg" data-k="${esc(rk)}"${qo||openG.has(rk)?" open":""}><summary><span>${g.code?`<i class="rcc">+${esc(g.code)}</i> `:""}${esc(rn)}</span>${rateTag(list)}<span class="cnt">${list.length}</span><button class="ghost rclr" data-rclr="1" title="Reset copy counts in this range" aria-label="Reset copy counts in this range"${list.some(n=>cstate[n.number])?"":" hidden"}>&#10005;</button></summary>`
    +dayRows(list.slice().sort((a,b)=>(ASG[b.number]||0)-(ASG[a.number]||0)),lim,list,nrow,tc,rc)
    +(list.length>lim?`<button class="ghost more" data-more="${esc(rk)}">Show more (${list.length-lim} left)</button>`:"")+`</details>`;
  }).join("")+`</details>`;
 }).join(""):'<div class="empty">'+(starOnly?"No starred numbers yet. Tap \u2606 on a number.":"No numbers to show.")+'</div>';
}

function dayRows(sorted,lim,full,nrow,tc,rc){
 // a batch = numbers assigned together (timestamps within 10s); every batch gets its own divider
 const bt=[];let prev=null;
 for(const n of full.slice().sort((a,b)=>(ASG[b.number]||0)-(ASG[a.number]||0))){
  const t=ASG[n.number]||0;
  if(!t){continue}
  if(prev===null||prev-t>10000)bt.push({t,c:0});
  bt[bt.length-1].c++;prev=t;
 }
 const bOf=t=>{for(const b of bt)if(t<=b.t&&b.t-t<=10000)return b;return null};
 let out="",last=null;
 for(const n of sorted.slice(0,lim)){
  const t=ASG[n.number]||0,b=t?bOf(t):null;
  if(b&&b!==last){
   out+=`<div class="dsep"><span>${esc(dayLabel(dayOf(b.t)))} <i>${esc(tmTxt(b.t))}</i> <u>${esc(agoTxt(b.t))}</u> <em>${b.c}</em></span></div>`;last=b}
  out+=nrow(n,tc,rc);
 }
 return out;
}
let wantNums=false;
const NK=()=>"msp_nums:"+gS("msp_who");
function numsCache(){
 try{const c=JSON.parse(localStorage.getItem(NK())||"null");
  if(c&&Array.isArray(c.n)&&c.n.length){nums=c.n.map(n=>(n._c=ccOf(n.number),n));nstats();nrender();asgCall().then(m=>{ASG=m;nrender()}).catch(()=>{});return true}}catch(e){}
 return false;
}
function numsSave(){
 try{const t=JSON.stringify({at:Date.now(),n:nums},(k,v)=>k==="_c"?undefined:v);if(t.length<3e6)localStorage.setItem(NK(),t);else localStorage.removeItem(NK())}catch(e){}
}
async function loadNums(){
 if(running){wantNums=true;if(!nums.length)$("nprog").textContent="Loading numbers\u2026";return}
 wantNums=false;
 busy(true);$("nerr").innerHTML="";let after="",acc=[];
 if(!nums.length)$("nprog").textContent="Loading numbers\u2026";
 try{
  const rp=loadRanges();
  for(let p=0;p<200;p++){
   if(p>0)await sleep(1100);
   const r=await call("limit=500"+(after?"&after="+encodeURIComponent(after):""),"numbers");
   await apiErr(r);
   const j=await r.json();
   acc=acc.concat((j.records||[]).map(n=>(n._c=ccOf(n.number),n)));
   $("nprog").textContent="Loading numbers\u2026 "+acc.length;
   if(!j.nextCursor)break;
   after=j.nextCursor;
  }
  await rp;
  nums=acc;numsSave();
  $("nprog").textContent="Done. "+nums.length+" numbers.";
  nstats();nrender();
  loadAsg();loadMemo();
 }catch(e){fail(e,"nprog","nerr")}finally{busy(false)}
}
(function(){const tb=document.querySelector(".tabs");$("app").appendChild(tb);const ind=document.createElement("span");ind.className="ind";tb.insertBefore(ind,tb.firstChild);
 tb.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const i=[...tb.querySelectorAll("button")].indexOf(b);ind.style.transform="translateX("+i*100+"%)"})})();
document.querySelector(".tabs").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const t=b.dataset.t;
 document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("on",x===b));
 $("app").dataset.tab=t;
 for(const[k,c,l]of[["msg","cMsg","list"],["num","cNum","nlist"],["req","cReq","rlist"]]){$(c).hidden=t!==k;$(l).hidden=t!==k}
 $("body").scrollTop=0;
 if(t==="num"&&!nums.length){numsCache();loadNums()}
 if(t==="req"&&ruser&&!rr.length&&!rbusy){rload()}
});
$("loadNum").onclick=()=>{otpMap={};otpPaint();loadNums()};
$("nq").oninput=nrender;
function onToggle(e){
 const d=e.target;if(!d.dataset||!d.dataset.k)return;
 if($("nq").value)return;
 d.open?openG.add(d.dataset.k):openG.delete(d.dataset.k);
}
$("nlist").addEventListener("toggle",onToggle,true);
$("nlist").addEventListener("click",async e=>{
 const nt=e.target.closest(".nnote[data-note]");
 if(nt){const sr=stars[nt.dataset.note];if(!sr||!sr.n||nt.dataset.busy)return;nt.dataset.busy="1";const ok=await copyText(sr.n);nt.textContent=ok?"Copied":"Failed";nt.classList.add("cpd");
  setTimeout(()=>{const s2=stars[nt.dataset.note];nt.textContent=s2?s2.n:"";nt.classList.remove("cpd");delete nt.dataset.busy},900);return}
 const sb=e.target.closest("[data-star]");if(sb){starOpen(sb.dataset.star);return}
 const td=e.target.closest("[data-td]");if(td){tmOpen(td.dataset.td);return}
 const rx=e.target.closest("[data-rclr]");if(rx){e.preventDefault();rclr(rx);return}
 const m=e.target.closest("[data-more]");
 if(m){rshown[m.dataset.more]=(rshown[m.dataset.more]||100)+100;nrender();return}
 const cx=e.target.closest("button[data-cpx]");
 if(cx){const n=cx.dataset.cpx,r=cx.closest(".nrow"),bt=r.querySelector("button.cpb");
  if(otpNow(n)){otpGone.add(otpMap[n].k);delete otpMap[n]}else{delete cstate[n];saveC();syncRx(cx.closest("details.rg"))}
  const o=otpNow(n),k=cstate[n]||0;
  if(bt){bt.className="cpb"+(o?" otpb":(k?" k"+cpLvl(k):""));bt.innerHTML=cpTxt(k,o)}
  cx.hidden=!(o||k);return}
 const b=e.target.closest("button[data-cp]");if(!b)return;
 const n=b.dataset.cp,ot=otpNow(n);
 if(ot){
  const ok=await copyText(ot.c);
  b.textContent=ok?"Copied":"Failed";
  setTimeout(()=>{const o2=otpNow(n),k2=cstate[n]||0;b.className="cpb"+(o2?" otpb":(k2?" k"+cpLvl(k2):""));b.innerHTML=cpTxt(k2,o2)},900);
  return;
 }
 const cc=ccOf(n).code,t=(!cc||optCC)?(optPlus?"+":"")+n:n.slice(cc.length);
 const ok=await copyText(t);
 if(ok){cstate[n]=(cstate[n]||0)+1;saveC();const k=cstate[n];syncRx(b.closest("details.rg"));b.className="cpb k"+cpLvl(k);b.innerHTML=cpTxt(k,null);const x=b.parentNode.querySelector(".cpx");if(x)x.hidden=false}
 else{b.textContent="Failed";setTimeout(()=>{b.innerHTML=cpTxt(cstate[n]||0,null)},1200)}
});


/* ===== Request numbers ===== */
let rr=[],ruser="",rmax=30,rbusy=false,rres="",qctx=null,cmode=false,cres=[],cbusy=false,cseq=0,cmseq=0,cmbusy=false,cmres=[],amOn=false,amseq=0,ambusy=false,amres=[],amctx=null;
const RERR={user_not_found:"Username not found. Check it and try again.",username_required:"Enter your username first.",none_available:"No numbers are available in that range right now.",not_configured:"Request service is not set up yet. Tell the admin.",rate_limited:"Too many requests. Wait a minute and try again.",bad_request:"Invalid request.",upstream:"The panel could not be reached. Try again shortly.",cli_not_configured:"CLI search is not configured.",alloc_off:"Range allocation is not enabled for your account.",alloc_not_configured:"Range allocation is not set up yet. Tell the admin.",cli_upstream:"The CLI search failed. Try again shortly."};
async function rcall(url,init){
 let r;try{r=await fetch(url,init||{cache:"no-store"})}catch(e){throw new Error("Could not reach the server. Check your connection.")}
 let j={};try{j=await r.json()}catch(e){}
 if(r.status===401){logout("Session expired. Please log in again.");throw new Error("Session expired")}
 if(j.error==="daily_limit")throw new Error("Daily limit: you used "+j.used+" of "+j.limit+" numbers today ("+Math.max(0,j.limit-j.used)+" left). Contact admin to reset.");
 if(!r.ok)throw new Error((j.error==="cli_upstream"&&j.msg)||RERR[j.error]||"Request failed ("+r.status+")");
 return j;
}
const rrate=x=>x.rmin?"$"+x.rmin+(x.rmax&&x.rmax!==x.rmin?"\u2013"+x.rmax:""):"\u2014";
async function rload(keep){
 const u=gS("msp_who");
 if(!u)return;
 if(rbusy)return;rbusy=true;$("rreload").disabled=true;$("rsearch").disabled=true;
 if(!keep){$("rerr").innerHTML="";rres=""}
 $("rprog").textContent="Loading ranges…";
 try{
  const j=await rcall("/api/request",{cache:"no-store",headers:{"x-session":gS("msp_sess")}});
  rr=j.ranges||[];rmax=j.max||30;ruser=j.username||u;
  rused=j.used||0;rlimit=j.limit||100;
  $("rprog").textContent=rr.length+" ranges · up to "+rmax+" per request · "+rused+"/"+rlimit+" used today";
 }catch(e){
  rr=[];$("rprog").textContent="";
  $("rerr").innerHTML='<div class="err">'+esc(e.message)+'</div>';
 }finally{rbusy=false;$("rreload").disabled=false;$("rsearch").disabled=false;rrender()}
}
function rrender(){
 const q=rterm;
 const items=q?rr.filter(x=>(x.name+" "+x.prefix).toLowerCase().includes(q)):rr;
 $("rlist").innerHTML=rres+(items.length?items.map(x=>`<div class="rr"><div class="rn"><b>${esc(x.name)}</b> <small>+${esc(x.prefix)} · ${x.free} free</small></div><span class="rt">${esc(rrate(x))}</span><button data-req="${esc(x.id)}">Request</button></div>`).join(""):(rr.length?'<div class="empty">No matching ranges.</div>':""));
}
let rused=0,rlimit=100,rterm="";
/* ---- CLI search (Numbers tab popup) ---- */
const rkey=s=>String(s==null?"":s).toLowerCase().replace(/[^a-z0-9]/g,"");
const CMON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function cparse(v){
 if(v==null||v==="")return null;
 if(typeof v==="number")return new Date(v<1e12?v*1000:v);
 const s=String(v).trim().replace(/\s*(UTC|GMT)$/i,"");
 if(/^\d{9,13}$/.test(s)){const n=+s;return new Date(n<1e12?n*1000:n)}
 const t=/^\d{4}-\d\d-\d\d[ T]\d\d:\d\d(:\d\d)?(\.\d+)?$/.test(s)?s.replace(" ","T")+"Z":s;
 const d=new Date(t);return isNaN(d)?null:d;
}
function cago(d){const s=Math.max(0,Math.round((Date.now()-d.getTime())/1000));if(s<60)return s+"s ago";if(s<3600)return Math.floor(s/60)+"m ago";if(s<86400)return Math.floor(s/3600)+"hr ago";return Math.floor(s/86400)+"d ago"}
function ctime(v){
 const d=cparse(v);if(!d)return (v!==""&&v!=null&&typeof v!=="object")?String(v).slice(0,40):"Time unknown";
 const b=new Date(d.getTime()+6*3600e3);let h=b.getUTCHours();const ap=h>=12?"PM":"AM";h=h%12||12;
 return b.getUTCDate()+" "+CMON[b.getUTCMonth()]+", "+h+":"+String(b.getUTCMinutes()).padStart(2,"0")+" "+ap+" \u00b7 "+cago(d);
}
const CTK=/time|seen|date|last|updated|created|stamp|^ts$|_ts$|ts$|^at$|_at$|At$/i;
function cfind(o,skip){
 const ks=Object.keys(o).filter(k=>k!==skip);
 const num=v=>typeof v==="number"?(v>1e9&&v<4e12):/^\d{9,13}$/.test(String(v).trim());
 for(const k of ks){const v=o[k];if(v==null||v===""||typeof v==="object")continue;if(CTK.test(k)&&(typeof v==="number"||/^\d+$/.test(String(v).trim())?num(v):cparse(v)))return v}
 for(const k of ks){const v=o[k];if(v==null||v===""||typeof v==="object")continue;if(typeof v==="string"&&/^\d{4}-\d\d-\d\d[ T]\d\d:\d\d/.test(v.trim())&&cparse(v))return v;if(typeof v==="number"&&num(v))return v}
 for(const k of ks){const v=o[k];if(v&&typeof v==="object"&&!Array.isArray(v)){const f=cfind(v,"");if(f!=="")return f}}
 for(const k of ks){const v=o[k];if(typeof v==="string"&&v.trim()&&/^(last|time|seen|updated)/i.test(k))return v}
 return "";
}
function ctoItems(data){
 let list=Array.isArray(data)?data:(data&&(data.rows||data.data||data.results||data.ranges))||[];
 if(!Array.isArray(list))list=[];
 const pk=(o,ks)=>{for(const k of ks){if(o[k]!=null&&o[k]!=="")return k}return ""};
 return list.map(it=>{
  if(it==null)return null;
  if(typeof it!=="object")return{range:String(it),last:"",extra:""};
  const rk=pk(it,["range","prefix","number","name","cli"]);
  let last="";const tk=pk(it,["lastSeen","last_seen","lastseen","last","time","timestamp","updated_at"]);
  if(tk)last=it[tk];if(last===""||typeof last==="object")last=cfind(it,rk);
  let extra="";try{extra=JSON.stringify(it).slice(0,90)}catch(e){}
  return{range:rk?String(it[rk]):"",last,extra};
 }).filter(x=>x&&x.range);
}
const CRATES={};
function cmemo(name){const x=CRATES[rkey(name)];return x&&x.memo?x.memo:""}
function cinfo(name){const x=CRATES[rkey(name)];return x?[x.rate?"$"+x.rate:"",x.perNum?x.perNum+" SMS per number":""].filter(Boolean).join(" \u00b7 "):""}
async function cmRates(names,my){
 names=[...new Set(names)].filter(n=>!CRATES[rkey(n)]).slice(0,40);
 if(!names.length)return;
 try{
  const j=await rcall("/api/cli-rates",{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json","x-session":gS("msp_sess")},body:JSON.stringify({names})});
  const rt=j.rates||{};
  for(const n in rt)CRATES[rkey(n)]=rt[n];
  if(my!==cmseq)return;
  document.querySelectorAll("#cmlist [data-rinfo]").forEach(el=>{el.textContent=cinfo(el.dataset.rinfo)});
  document.querySelectorAll("#cmlist [data-rmemo]").forEach(el=>{el.textContent=cmemo(el.dataset.rmemo)});
 }catch(e){/* rates are optional */}
}
function cmBtn(){$("cmgo").disabled=cmbusy||ambusy}
function cmOpen(){$("cm").hidden=false;$("amq").hidden=!amOn;amInit();setTimeout(()=>$("cmq").focus(),60)}
function cmClose(){$("cm").hidden=true}
function cmRender(){
 const idx=new Map();
 rr.forEach(x=>{const k=rkey(x.name);if(k&&!idx.has(k))idx.set(k,x)});
 rr.forEach(x=>{const k=rkey(x.prefix);if(k&&!idx.has(k))idx.set(k,x)});
 $("cmlist").innerHTML=cmres.length?cmres.map(it=>{
  const x=idx.get(rkey(it.range));
  return `<div class="rr cr"><div class="rn"><b>${esc(it.range)}</b><small>${esc(ctime(it.last))}${it.last===""&&it.extra?" \u00b7 "+esc(it.extra):""}</small><small class="rinfo" data-rinfo="${esc(it.range)}">${esc(cinfo(it.range))}</small><small class="rmemo" data-rmemo="${esc(it.range)}">${esc(cmemo(it.range))}</small></div><div class="acts"><button class="ghost" data-ccopy="${esc(it.range)}">Copy range</button>`+(x?`<button data-creq="${esc(x.id)}">Request</button>`:`<button disabled title="Not in your request list">Request</button>`)+(amOn?`<button class="ghost" data-cpanel="${esc(it.range)}">Add to Panel</button>`:"")+`</div></div>`;
 }).join(""):'<div class="empty">No ranges found for this sender.</div>';
}
async function cliSearch(cli){
 if(cmbusy)return;
 cmbusy=true;cmBtn();$("cmerr").innerHTML="";$("cmlist").innerHTML="";
 $("cmprog").textContent="Searching CLI\u2026";const my=++cmseq;
 try{
  const j=await rcall("/api/cli-search?cli="+encodeURIComponent(cli),{cache:"no-store",headers:{"x-session":gS("msp_sess")}});
  if(my!==cmseq)return;
  cmres=ctoItems(j);
  if(!rr.length&&!rbusy&&gS("msp_who"))await rload(true);
  if(my!==cmseq)return;
  $("cmprog").textContent=cmres.length+" range"+(cmres.length===1?"":"s")+" running "+cli;
  cmRender();
  cmRates(cmres.map(x=>x.range),my);
 }catch(e){
  if(my!==cmseq)return;
  cmres=[];$("cmprog").textContent="";
  $("cmerr").innerHTML='<div class="err">'+esc(e.message)+'</div>';
 }finally{cmbusy=false;cmBtn()}
}
function cmGo(){
 const c=$("cmq").value.trim(),a=amOn?$("amq").value.trim():"";
 if(!c&&!a){(amOn&&!$("amq").hidden&&document.activeElement===$("amq")?$("amq"):$("cmq")).focus();return}
 if(c&&!a){$("amlist").innerHTML="";$("amerr").innerHTML="";$("amprog").textContent="";amres=[]}
 if(a&&!c){$("cmlist").innerHTML="";$("cmerr").innerHTML="";$("cmprog").textContent="";cmres=[]}
 if(c)cliSearch(c);
 if(a)amGo();
}
/* typing in one box clears only the other box's text; old results stay until Search is pressed */
$("cmq").addEventListener("input",()=>{if($("cmq").value)$("amq").value=""});
$("amq").addEventListener("input",()=>{if($("amq").value)$("cmq").value=""});
function cmReset(){
 $("cmq").value="";$("amq").value="";
 cmseq++;amseq++;cmres=[];amres=[];
 $("cmprog").textContent="";$("cmerr").innerHTML="";$("cmlist").innerHTML="";
 $("amprog").textContent="";$("amerr").innerHTML="";$("amlist").innerHTML="";
 $("cmq").focus();
}
$("cliBtn").onclick=cmOpen;
$("cmx").onclick=cmClose;
$("cm").addEventListener("click",e=>{if(e.target===$("cm"))cmClose()});
$("cmgo").onclick=cmGo;
$("cmrl").onclick=cmReset;
$("cmq").addEventListener("keydown",e=>{if(e.key==="Enter")cmGo()});

/* ===== Add ranges (allocate) inside the CLI popup. Admin decides who sees it. ===== */
async function amInit(){
 try{
  const j=await rcall("/api/allocate?status=1",{cache:"no-store",headers:{"x-session":gS("msp_sess")}});
  amOn=!!j.enabled;
 }catch(e){return}
 $("amq").hidden=!amOn;
}
function amShow(rows){
 amres=rows;
 $("amprog").textContent=amres.length+" range"+(amres.length===1?"":"s")+" found";
 $("amlist").innerHTML=amres.length?amres.map((x,i)=>`<div class="rr cr"><div class="rn"><b>${esc(x.name)}</b><small>${esc([x.rate?"$"+x.rate:"",x.perNum?x.perNum+" SMS per number":""].filter(Boolean).join(" \u00b7 "))}</small>${x.memo?`<small class="rmemo">${esc(x.memo)}</small>`:""}</div><div class="acts"><button data-areq="${i}">Add to Panel</button></div></div>`).join(""):'<div class="empty">No ranges found.</div>';
}
async function amGo(){
 const v=$("amq").value.trim();if(!v){$("amq").focus();return}
 if(ambusy)return;
 ambusy=true;cmBtn();$("amerr").innerHTML="";$("amlist").innerHTML="";$("amprog").textContent="Searching ranges\u2026";const my=++amseq;
 try{
  const j=await rcall("/api/allocate?q="+encodeURIComponent(v),{cache:"no-store",headers:{"x-session":gS("msp_sess")}});
  if(my!==amseq)return;
  amShow(j.rows||[]);
 }catch(e){
  if(my!==amseq)return;
  amres=[];$("amprog").textContent="";$("amerr").innerHTML='<div class="err">'+esc(e.message)+'</div>';
 }finally{ambusy=false;cmBtn()}
}
/* "Add to Panel" on a CLI result: search that range inside the panel list, then ask for the quantity. */
let apbusy=false;
async function cpanelAdd(btn,range){
 if(apbusy||ambusy)return;
 apbusy=true;const o=btn.textContent;btn.disabled=true;btn.textContent="Searching\u2026";$("cmerr").innerHTML="";
 try{
  const j=await rcall("/api/allocate?q="+encodeURIComponent(range),{cache:"no-store",headers:{"x-session":gS("msp_sess")}});
  const rows=j.rows||[],k=rkey(range);
  const hit=rows.find(r=>rkey(r.name)===k)||rows.find(r=>rkey(r.prefix)===k)||(rows.length===1?rows[0]:null);
  if(hit){amres=[hit];amOpen(0)}
  else if(rows.length){amShow(rows);$("amerr").innerHTML="";$("amprog").textContent=rows.length+" ranges found \u2014 pick the exact one"}
  else $("cmerr").innerHTML='<div class="err">'+esc("Range not found in the panel: "+range)+'</div>';
 }catch(e){$("cmerr").innerHTML='<div class="err">'+esc(e.message)+'</div>'}
 finally{apbusy=false;btn.disabled=false;btn.textContent=o}
}
function amClose(){if(ambusy)return;$("am").hidden=true;amctx=null}
function amOpen(i){
 const x=amres[i];if(!x)return;
 amctx={name:x.name,info:[x.rate?"Rate $"+x.rate:"",x.perNum?x.perNum+" SMS per number":""].filter(Boolean).join(" \u00b7 ")};$("amt").textContent=x.name;$("ams").textContent=(amctx.info?amctx.info+" \u00b7 ":"")+"Max 500 per request";
 $("amn").value="";$("ame").textContent="";$("am").hidden=false;setTimeout(()=>$("amn").focus(),50);
}
async function amDo(){
 if(!amctx||ambusy)return;
 const n=Number($("amn").value);
 if(!Number.isInteger(n)||n<1||n>500){$("ame").textContent="Enter a quantity from 1 to 500.";return}
 const name=amctx.name;
 ambusy=true;cmBtn();$("amok").disabled=true;$("amc").disabled=true;$("amn").disabled=true;$("ame").textContent="";$("ams").textContent="Allocating\u2026 this can take up to a minute.";
 let ok=false;
 try{
  const j=await rcall("/api/allocate",{method:"POST",headers:{"Content-Type":"application/json","x-session":gS("msp_sess")},body:JSON.stringify({range:name,amount:n})});
  ok=true;
  $("amerr").innerHTML="";
  $("amprog").textContent="\u2713 "+j.allocated+" number"+(j.allocated===1?"":"s")+" allocated from "+name;
 }catch(e){$("ame").textContent=e.message}
 finally{ambusy=false;cmBtn();$("amok").disabled=false;$("amc").disabled=false;$("amn").disabled=false;$("ams").textContent=(amctx&&amctx.info?amctx.info+" \u00b7 ":"")+"Max 500 per request"}
 if(ok){$("am").hidden=true;amctx=null;if(gS("msp_who"))rload(true).catch(()=>{})}
}
$("amq").addEventListener("keydown",e=>{if(e.key==="Enter")cmGo()});
$("amlist").addEventListener("click",e=>{const b=e.target.closest("[data-areq]");if(b)amOpen(Number(b.dataset.areq))});
$("amc").onclick=amClose;
$("amok").onclick=amDo;
$("amn").addEventListener("keydown",e=>{if(e.key==="Enter")amDo()});
$("am").addEventListener("click",e=>{if(e.target===$("am"))amClose()});
$("cmlist").addEventListener("click",async e=>{
 const cc=e.target.closest("[data-ccopy]");
 if(cc){const ok=await copyText(cc.dataset.ccopy);const o=cc.textContent;cc.textContent=ok?"Copied":"Failed";setTimeout(()=>cc.textContent=o,1200);return}
 const cp=e.target.closest("[data-cpanel]");
 if(cp){cpanelAdd(cp,cp.dataset.cpanel);return}
 const cr=e.target.closest("[data-creq]");
 if(cr){const x=rr.find(r=>String(r.id)===cr.dataset.creq);if(!x)return;cmClose();document.querySelector('.tabs button[data-t="req"]').click();qopen(x)}
});
function rdoSearch(){rterm=$("rq").value.trim().toLowerCase();rrender()}
$("rsearch").onclick=rdoSearch;
$("rq").addEventListener("keydown",e=>{if(e.key==="Enter")rdoSearch()});
$("rreload").onclick=()=>{$("rq").value="";rterm="";rload()};
function qclose(){$("qm").hidden=true;qctx=null}
function qopen(x){
 const m=Math.min(rmax,x.free);qctx={id:x.id,name:x.name,max:m};
 $("qt").textContent=x.name;$("qs").textContent="Rate "+rrate(x)+" per SMS · "+x.free+" free";
 $("qn").value="";$("qn").max=m;$("qn").placeholder="1 to "+m;$("qe").textContent="";
 $("qm").hidden=false;setTimeout(()=>$("qn").focus(),50);
}
async function qgo(){
 if(!qctx||rbusy)return;
 const qty=Number($("qn").value);
 if(!Number.isInteger(qty)||qty<1||qty>qctx.max){$("qe").textContent="Enter a quantity from 1 to "+qctx.max+".";return}
 const id=qctx.id;qclose();
 rbusy=true;$("rreload").disabled=true;$("rsearch").disabled=true;$("rerr").innerHTML="";$("rprog").textContent="Assigning numbers…";
 document.querySelectorAll("#rlist button[data-req]").forEach(x=>x.disabled=true);
 let failed="";
 try{
  const j=await rcall("/api/request",{method:"POST",headers:{"Content-Type":"application/json","x-session":gS("msp_sess")},body:JSON.stringify({rangeId:id,qty})});
  const list=(j.numbers||[]).map(n=>"+"+n.number);
  rres=`<div class="panel rres"><b>&#10003; ${j.assigned} number${j.assigned>1?"s":""} assigned to ${esc(ruser)}</b><pre>${esc(list.join("\n"))}</pre><div class="acts2"><button class="ghost" data-copyall="${esc((j.numbers||[]).map(n=>n.number).join(","))}">Copy all</button><small>They also appear in the Numbers tab.</small></div></div>`;
  nums=[];
 }catch(er){failed=er.message}
 rbusy=false;
 if(failed)$("rerr").innerHTML='<div class="err">'+esc(failed)+'</div>';
 await rload(true);
}
$("qok").onclick=qgo;$("qc").onclick=qclose;
$("qn").addEventListener("keydown",e=>{if(e.key==="Enter")qgo()});
$("qm").addEventListener("click",e=>{if(e.target===$("qm"))qclose()});
$("rlist").addEventListener("click",async e=>{
 const cc=e.target.closest("[data-ccopy]");
 if(cc){const ok=await copyText(cc.dataset.ccopy);const o=cc.textContent;cc.textContent=ok?"Copied":"Failed";setTimeout(()=>cc.textContent=o,1200);return}
 const ca=e.target.closest("[data-copyall]");
 if(ca){const ok=await copyText(ca.dataset.copyall.split(",").join("\n"));const o=ca.textContent;ca.textContent=ok?"Copied":"Failed";setTimeout(()=>ca.textContent=o,1200);return}
 const b=e.target.closest("button[data-req]");if(!b||rbusy)return;
 const x=rr.find(r=>r.id===b.dataset.req);if(x)qopen(x);
});


/* ---- new SMS sound ---- */
const SPK='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',SPKOFF='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
let sndOn=gS("msp_snd")!=="0",actx=null;
function sndBtn(){const b=$("snd");b.innerHTML=sndOn?SPK:SPKOFF;b.classList.toggle("off",!sndOn);b.setAttribute("aria-label",sndOn?"New SMS sound on":"New SMS sound off");b.title=sndOn?"New SMS sound: on":"New SMS sound: off"}
let dingEl=null,dingReady=false;
function mkWav(){
 const sr=22050,n=Math.floor(sr*.75),buf=new ArrayBuffer(44+n*2),v=new DataView(buf);
 const w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
 w(0,"RIFF");v.setUint32(4,36+n*2,true);w(8,"WAVE");w(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){const t=i/sr;let x=0;
  [[880,0],[1318.5,.13]].forEach(([f,d])=>{const u=t-d;if(u>=0&&u<.5)x+=Math.sin(2*Math.PI*f*u)*Math.min(1,u/.02)*Math.pow(1-u/.5,2)*.5});
  v.setInt16(44+i*2,Math.max(-1,Math.min(1,x))*32767,true)}
 return URL.createObjectURL(new Blob([buf],{type:"audio/wav"}));
}
function unlockAudio(){
 if(gS("msp_role")!=="user")return;
 try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state!=="running")actx.resume()}catch(e){}
}
["touchend","click"].forEach(ev=>document.addEventListener(ev,unlockAudio,{passive:true}));
function webDing(){
 if(!actx)return;
 try{
  if(actx.state!=="running")actx.resume();
  const t=actx.currentTime;
  [[880,0],[1318.5,.13]].forEach(([f,d])=>{
   const o=actx.createOscillator(),g=actx.createGain();
   o.type="sine";o.frequency.value=f;
   g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.25,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.5);
   o.connect(g);g.connect(actx.destination);o.start(t+d);o.stop(t+d+.55);
  });
 }catch(e){}
}
/* Plays through a normal audio element (works even with the iPhone silent switch on); falls back to Web Audio. */
function ding(){
 if(!sndOn)return;
 try{
  if(dingEl&&dingReady){dingEl.muted=false;dingEl.currentTime=0;const p=dingEl.play();if(p&&p.catch)p.catch(webDing);return}
 }catch(e){}
 webDing();
}
/* Background tabs pause timers: check for new SMS the moment the app comes back to the front. */
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&autoTimer)tick()});
$("snd").onclick=()=>{sndOn=!sndOn;sS("msp_snd",sndOn?"1":"0");sndBtn();unlockAudio();if(sndOn)ding()};
sndBtn();

/* ---- Numbers: today's messages for one number, and range colour clear ---- */
let tmNum="";
function tmRender(){
 const l=todayMsgs.filter(m=>m.number===tmNum).sort(byTime);
 $("tmn").textContent="+"+tmNum;
 {const lm=NLIM[tmNum]?"/"+NLIM[tmNum]:"";$("tms").textContent=l.length?l.length+lm+(l.length===1&&!lm?" message today":" messages today"):(lm?"0"+lm+" messages today":"No messages today")}
 $("tmList").innerHTML=l.length?l.map(m=>{const c=codeOf(m.content);return `<div class="msg"><div class="top"><div class="cli"><div class="ico">${esc((m.cli||"?")[0])}</div>${esc(m.cli)}</div><div class="time">${fmt(m.time)}</div></div><div class="mrow"><div class="text">${esc(m.content)}</div>${c?`<div class="code" data-c="${esc(c)}" role="button" tabindex="0" title="Copy OTP"><strong>${esc(c)}</strong></div>`:""}</div></div>`}).join(""):'<div class="empty">No messages today.</div>';
}
function tmOpen(n){tmNum=n;tmRender();$("tm").hidden=false}
$("tmx").onclick=()=>{$("tm").hidden=true};
$("tm").addEventListener("click",e=>{if(e.target===$("tm"))$("tm").hidden=true});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("tm").hidden)$("tm").hidden=true});
$("tmList").addEventListener("click",async e=>{
 const b=e.target.closest(".code[data-c]");if(!b)return;
 const ok=await copyText(b.dataset.c);
 b.classList.add(ok?"done":"fail");
 setTimeout(()=>b.classList.remove("done","fail"),1200);
});
function syncRx(d){if(!d)return;const x=d.querySelector(":scope>summary [data-rclr]");if(!x)return;x.hidden=!(RN[d.dataset.k]||[]).some(n=>cstate[n])}
function rclr(x){
 const d=x.closest("details.rg");if(!d)return;
 for(const n of(RN[d.dataset.k]||[]))delete cstate[n];
 saveC();
 d.querySelectorAll("button.cpb").forEach(b=>{const o=otpNow(b.dataset.cp);b.className="cpb"+(o?" otpb":"");b.innerHTML=cpTxt(0,o)});d.querySelectorAll(".cpx").forEach(x=>x.hidden=true);
 x.hidden=true;
}


/* ---- pull to refresh ---- */
(function(){
 const ind=document.createElement("div");ind.id="ptr";
 ind.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>';
 document.body.appendChild(ind);
 const ic=ind.firstChild,TH=48,MAXD=84;
 let y0=0,d=0,on=false,busyP=false;
 const blocked=()=>$("app").hidden||!$("adm").hidden||["pm","nm","tm","qm"].some(i=>!$(i).hidden);
 const pos=(v,o)=>{ind.style.transform="translateY("+(v-52)+"px)";ind.style.opacity=o};
 const hide=()=>{ind.classList.remove("drag","spin");ind.style.transform="";ind.style.opacity=""};
 document.addEventListener("touchstart",e=>{
  on=false;
  if(busyP||blocked()||e.touches.length!==1||$("body").scrollTop>0||e.target.closest("input,textarea,select"))return;
  y0=e.touches[0].clientY;d=0;on=true;
 },{passive:true});
 document.addEventListener("touchmove",e=>{
  if(!on)return;
  const dy=e.touches[0].clientY-y0;
  if(dy<=0){if(d>0){d=0;hide()}return}
  if($("body").scrollTop>0){on=false;hide();return}
  if(e.cancelable)e.preventDefault();
  d=Math.min(dy*.5,MAXD);
  ind.classList.add("drag");
  pos(d,Math.min(1,d/TH));
  ic.style.transform="rotate("+Math.round(d*4)+"deg)";
 },{passive:false});
 const end=async()=>{
  if(!on)return;on=false;
  if(d<TH){hide();return}
  busyP=true;ind.classList.remove("drag");ind.classList.add("spin");ic.style.transform="";pos(TH,1);
  try{
   const t=$("app").dataset.tab;
   if(t==="num")await loadNums();
   else if(t==="req")$("rreload").click();
   else if(!running)await run(true);
  }catch(e){}
  setTimeout(()=>{hide();busyP=false},350);
 };
 document.addEventListener("touchend",end,{passive:true});
 document.addEventListener("touchcancel",()=>{if(on){on=false;hide()}},{passive:true});
})();

let autoTimer=null,ticking=false;
function setAuto(sec){
 clearInterval(autoTimer);autoTimer=null;
 document.querySelectorAll("#auto button").forEach(b=>b.classList.toggle("on",+b.dataset.s===sec));
 if(sec)autoTimer=setInterval(tick,sec*1000);
}
const keyOf=m=>m.time+"|"+m.number+"|"+m.content;
const byTime=(a,b)=>new Date(b.time)-new Date(a.time);
async function tick(){
 if(running||ticking||document.hidden||$("app").hidden)return;
 ticking=true;
 try{
  const td=todayKey(),dayStart=startOf(td);
  todayMsgs=todayMsgs.filter(m=>new Date(m.time)>=dayStart);
  todayCount=todayMsgs.length;
  const ws=startOf(mondayKey());weekMsgs=weekMsgs.filter(m=>new Date(m.time)>=ws);
  const newest=todayMsgs.length?Math.max(...todayMsgs.map(m=>new Date(m.time).getTime()))+1:dayStart.getTime();
  const r=await call("from="+encodeURIComponent(new Date(newest).toISOString())+"&to="+encodeURIComponent(new Date(Date.now()+60000).toISOString())+"&limit=1000");
  if(r.status===401){logout("Session expired. Please log in again.");return}
  if(!r.ok)throw new Error("Server returned "+r.status);
  const recs=(await r.json()).records||[];
  const seen=new Set(todayMsgs.map(keyOf));
  const fresh=recs.filter(m=>!seen.has(keyOf(m)));
  if(fresh.length){
   todayMsgs=todayMsgs.concat(fresh).sort(byTime);weekMsgs=weekMsgs.concat(fresh).sort(byTime);
   todayCount=todayMsgs.length;
   if($("to").value>=td){const sa=new Set(all.map(keyOf));all=all.concat(fresh.filter(m=>!sa.has(keyOf(m)))).sort(byTime)}
   otpScan(fresh,false);
   stats();render();nstats();nrender();$("prog").textContent=selText();
   if(!$("tm").hidden)tmRender();
   ding();
  }
  $("sub").textContent="Live · checked "+new Date().toLocaleTimeString([],{timeZone:"Asia/Dhaka"})+" (BD time)";
 }catch(e){
  $("prog").textContent="Auto refresh problem: "+(e instanceof TypeError?"no connection":e.message);
 }finally{ticking=false}
}
$("auto").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setAuto(+b.dataset.s)});
const EYE='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',EYEOFF='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.9 10.9 0 0 1 12 19C5 19 1 12 1 12a18 18 0 0 1 5.1-5.9M9.9 4.2A10 10 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M1 1l22 22"/></svg>';
$("eye").innerHTML=EYE;
$("eye").onclick=()=>{const h=$("lp").type==="password";$("lp").type=h?"text":"password";$("eye").innerHTML=h?EYEOFF:EYE;$("eye").setAttribute("aria-label",h?"Hide password":"Show password")};
$("go").onclick=loginUser;$("tosign").onclick=e=>{e.preventDefault();setSign(!SIGN)};
["lu","lp","lph"].forEach(i=>$(i).addEventListener("keydown",e=>{if(e.key==="Enter")loginUser()}));
$("aout").onclick=()=>logout("");
const aumShow=on=>{$("aum").hidden=!on;if(on){$("aerr").innerHTML="";setTimeout(()=>$("au").focus(),50)}};
$("addBtn").onclick=()=>aumShow(true);
$("aumx").onclick=()=>aumShow(false);
$("aum").onclick=e=>{if(e.target===$("aum"))aumShow(false)};
$("asave").onclick=async()=>{
 const u=$("au").value.trim();if(!u){$("aerr").innerHTML='<div class="err">Enter a username.</div>';return}
 $("asave").disabled=true;
 try{const sj=await acall({action:"save",username:u,password:$("ap").value,apiKey:$("ak").value.trim(),phone:$("aph").value.trim(),limit:$("al").value.trim(),rate:$("ar").value.trim()});$("au").value=$("ap").value=$("aph").value=$("ak").value=$("al").value=$("ar").value="";$("aerr").innerHTML="";aumShow(false);$("aerrTop").innerHTML='<div class="ok">'+(sj&&sj.status==="approved"?"User created. Status: Approved \u2013 needs API key.":"User saved.")+"</div>";await aload();if(LM.list)lmload(true)}
 catch(e){erBox("aerr",e)}
 finally{$("asave").disabled=false}
};
$("plist").addEventListener("click",e=>{const a=e.target.closest("[data-open]");if(a){e.preventDefault();openUser(a.dataset.open)}});
$("alist").addEventListener("click",async e=>{
 const a=e.target.closest("[data-open]");if(a){e.preventDefault();openUser(a.dataset.open);return}
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.e){$("au").value=b.dataset.e;const li=b.closest("tr").querySelector(".lim");$("al").value=li?li.value:"";const pc=b.closest("tr").querySelector(".pct");$("ar").value=pc?pc.value:"";$("au").scrollIntoView({behavior:"smooth",block:"center"});$("ap").focus();return}
 try{
  if(b.dataset.r){if(!confirm("Reset today's count for "+b.dataset.r+"?"))return;await acall({action:"resetlimit",username:b.dataset.r})}
  else if(b.dataset.d)await acall({action:"toggle",username:b.dataset.d});
  else if(b.dataset.x){if(!confirm("Delete user "+b.dataset.x+"?"))return;await acall({action:"delete",username:b.dataset.x})}
  await aload();
 }catch(err){erBox("aerrTop",err)}
});
$("alist").addEventListener("change",async e=>{
 const i=e.target.closest(".lim");if(!i)return;
 try{await acall({action:"setlimit",username:i.dataset.l,limit:i.value.trim()});$("aerrTop").innerHTML="";i.classList.add("ok");setTimeout(()=>i.classList.remove("ok"),1200)}
 catch(err){erBox("aerrTop",err);aload()}
});
$("alist").addEventListener("change",async e=>{
 const i=e.target.closest(".pct");if(!i)return;
 try{await acall({action:"setrate",username:i.dataset.pc,rate:i.value.trim()});$("aerrTop").innerHTML="";i.classList.add("ok");setTimeout(()=>i.classList.remove("ok"),1200)}
 catch(err){erBox("aerrTop",err);aload()}
});


/* ===== Admin: search any user information ===== */
(function(){
 let t=null,seq=0;
 const MKs=v=>"\u2022".repeat(Math.min(String(v).length,12));
 const rowH=(l,v,secret)=>`<div class="umr"><span class="umk">${l}</span><code class="umv"${secret&&v?` data-v="${esc(v)}" data-m="1"`:""}>${v?(secret?MKs(v):esc(v)):"\u2014"}</code>${v?`<span class="umi">${secret?'<button class="pill" data-rv="1">Show</button>':""}<button class="pill" data-scp="${esc(v)}">Copy</button></span>`:""}</div>`;
 const stTx=u=>u.status==="pending"?"Pending":u.status==="approved"?"Approved \u2013 needs API key":u.disabled?"Disabled":"Active";
 const card=u=>`<div class="srcard"><div class="srh"><a href="#" class="ulink" data-open="${esc(u.username)}">${esc(u.username)}</a><span class="cnt">${esc(stTx(u))}</span></div><div class="umcard">${rowH("Username",u.username)}${rowH("Password",u.pw,true)}${rowH("Phone",u.phone)}${rowH("upstream panel password",u.upstreamPw,true)}${rowH("API key",u.apiKey,true)}<div class="umr"><span class="umk">Today / limit</span><code class="umv">${u.used}/${u.limit} \u00b7 ${u.rate}%</code></div></div></div>`;
 async function go(){
  const q=$("asq").value.trim(),box=$("asr"),wrap=$("aUsersWrap"),my=++seq;
  wrap.classList.toggle("srch",!!q);
  if(!q){box.innerHTML="";return}
  box.innerHTML='<div class="sub" style="margin:8px 2px">Searching\u2026</div>';
  try{
   const j=await acall({action:"search",q});
   if(my!==seq)return;
   box.innerHTML=j.results&&j.results.length?'<div class="sub" style="margin:8px 2px">'+j.results.length+' found</div>'+j.results.map(card).join(""):'<div class="sub" style="margin:8px 2px">No user found.</div>';
  }catch(e){if(my===seq&&e.message!=="AUTH")box.innerHTML='<div class="err">'+esc(e.message)+'</div>'}
 }
 $("asq").addEventListener("input",()=>{clearTimeout(t);t=setTimeout(go,300)});
 $("asq").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();clearTimeout(t);go()}});
 $("asr").addEventListener("click",async e=>{
  const rv=e.target.closest("[data-rv]");
  if(rv){const c=rv.closest(".umr").querySelector("code"),on=c.dataset.m==="1";c.textContent=on?c.dataset.v:MKs(c.dataset.v);c.dataset.m=on?"0":"1";rv.textContent=on?"Hide":"Show";return}
  const cp=e.target.closest("[data-scp]");
  if(cp){const ok=await copyText(cp.dataset.scp);cp.textContent=ok?"Copied":"Failed";setTimeout(()=>{cp.textContent="Copy"},1200);return}
  const o=e.target.closest("[data-open]");
  if(o){e.preventDefault();openUser(o.dataset.open)}
 });
})();

/* ===== User details popup (admin) ===== */
function umClose(){const o=$("um");if(o)o.remove()}
function umSkin(o){
 const m=(getComputedStyle(document.body).color.match(/[\d.]+/g)||[0,0,0]).map(Number);const dark=(m[0]*299+m[1]*587+m[2]*114)/1000>140;
 const P=(el,c)=>el.style.setProperty("background",c,"important");
 P(o,dark?"#0d0c12":"#dfe3f4");P(o.querySelector(".umc"),dark?"#1b1921":"#f6f7fd");o.style.setProperty("backdrop-filter","none","important");o.style.setProperty("-webkit-backdrop-filter","none","important");
}
/* Weekly income: second popup opened from the user popup */
function uwClose(){const o=$("uw");if(o)o.remove()}
async function openWeekly(name){
 uwClose();
 const o=document.createElement("div");o.id="uw";o.className="umo";o.style.zIndex=1000;
 o.innerHTML=`<div class="umc"><div class="umh"><div class="uma">$</div><div class="umt"><b>Weekly income</b><span class="umhint" style="margin:0">${esc(name)}</span></div><button class="ghost" id="uwx" aria-label="Close">\u2715</button></div><div class="umb"><div id="uwpay" class="umhint" style="margin-top:12px"></div><div id="uww" class="umhint" style="margin-top:12px">Loading\u2026 this can take a few seconds.</div><div id="uwerr" style="margin-top:6px"></div></div></div>`;
 document.body.appendChild(o);umSkin(o);
 const draw=j=>{
  $("uwpay").innerHTML=j.payout?"Payout: <b>"+esc(MNAME[j.payout.method]||j.payout.method)+"</b> \u00b7 "+esc(j.payout.account):"No payout method saved by this user yet.";
  const w=$("uww");w.className="";w.innerHTML=(j.weeks||[]).map(x=>`<div class="umwk" data-s="${esc(x.start)}"><div class="umwh"><b>${fd(x.start)} \u2013 ${fd(x.end)}${x.current?" (this week)":""}</b><span>${x.count==null?"\u2014":x.count} msgs \u00b7 ${x.pay==null?"\u2014":"$"+esc(x.pay)}</span></div><div class="stb">${[["p","pending","Pending"],["g","success","Success"],["r","rejected","Reject"]].map(([c,s,l])=>`<button class="${c}${x.status===s?" cur":""}" data-wk="${s}">${l}</button>`).join("")}</div><div class="nb"><input class="wkn" maxlength="120" placeholder="Add a note" value="${esc(x.note||"")}" aria-label="Note"><button class="ghost" data-wn="1">Save</button></div></div>`).join("")||"No data."};
 const go=async b=>{
  try{const j=await hcall(Object.assign({action:b?"weekset":"weekview",user:name},b||{}));if(!$("uw"))return;draw(j);$("uwerr").innerHTML=b&&b.action==="weeknote"?'<div class="ok">Note saved.</div>':""}
  catch(e){if(e.message==="AUTH"||!$("uw"))return;if(!b)$("uww").textContent="Could not load.";$("uwerr").innerHTML='<div class="err">'+esc(e.message)+'</div>'}
 };
 o.onclick=e=>{
  if(e.target===o||e.target.closest("#uwx")){uwClose();return}
  const wn=e.target.closest("[data-wn]");if(wn){const c=wn.closest(".umwk");go({action:"weeknote",start:c.dataset.s,note:c.querySelector(".wkn").value});return}
  const wb=e.target.closest("[data-wk]");if(wb)go({status:wb.dataset.wk,start:wb.closest(".umwk").dataset.s});
 };
 o.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("wkn")){e.preventDefault();const c=e.target.closest(".umwk");go({action:"weeknote",start:c.dataset.s,note:e.target.value})}});
 go();
}
async function openUser(name){
 let d;try{d=await acall({action:"detail",username:name})}catch(e){erBox("aerrTop",e);return}
 umClose();
 const st=d.status,act=st==="active";
 const stT=st==="pending"?"Pending":st==="approved"?"Approved \u2013 needs API key":d.disabled?"Disabled":"Active";
 const bc=st==="pending"||st==="approved"?"wait":d.disabled?"off":"ok";
 const MK=v=>"\u2022".repeat(Math.min(String(v).length,12));
 const row=(l,v,o)=>{o=o||{};const secret=o.secret,fld=o.fld;
  return `<div class="umr"${fld?` data-f="${fld}"${o.a?` data-a="${o.a}"`:""} data-l="${esc(l)}" data-cur="${esc(v||"")}"`:""}><span class="umk">${l}</span><div class="umbx"><code class="umv"${secret&&v?` data-v="${esc(v)}" data-m="1"`:""}>${v?(secret?MK(v):esc(v)+(o.suf||"")):"\u2014"}</code>${v||fld?`<span class="umi">${secret&&v?'<button class="pill" data-rv="1">Show</button>':""}${v?`<button class="pill" data-cp="${esc(v)}">Copy</button>`:""}${fld?`<button class="pill" data-ed="1">${v?"Edit":"Add"}</button>`:""}</span>`:""}</div></div>`};
 const o=document.createElement("div");o.id="um";o.className="umo";
 o.innerHTML=`<div class="umc"><div class="umh"><div class="uma">${esc(d.username.charAt(0).toUpperCase())}</div><div class="umt"><b>${esc(d.username)}</b><span class="bdg ${bc}">${esc(stT)}</span></div><button class="ghost" id="umx" aria-label="Close">\u2715</button></div><div class="umb">
${act?`<div class="umst"><div><small>Used today</small><b>${d.used}/${d.limit}</b></div><div><small>Daily limit</small><b>${d.limit}</b></div><div><small>Payout</small><b>${d.rate}%</b></div></div>`:""}
${!act?`<h4>Activation</h4><div class="umcard">${st==="pending"?'<div class="umhint">Step 1. Create this user on upstream panel with the same username and a random password.</div><button id="umA" class="wide">Approve (create on upstream panel)</button>':""}<div class="umhint" style="margin-top:${st==="pending"?12:0}px">${st==="pending"?"Step 2. ":""}Paste the upstream panel API key to make the user active.</div><button id="umAct" class="wide ghost">Active</button><div class="umr2" id="umKw" hidden><input id="umK" placeholder="Paste upstream panel API key" autocomplete="off" spellcheck="false"><button id="umV">Save</button></div></div>`:""}
<h4>Account</h4><div class="umcard">${row("Website username",d.username)}${row("Phone",d.phone||"",{fld:"phone"})}${row("Website password",d.pw||"",{secret:1,fld:"password"})}${row("upstream panel username",d.username)}${row("upstream panel password",d.upstreamPw||"",{secret:1})}${row("API key",d.apiKey||"",{secret:1,fld:st!=="pending"?"apiKey":""})}</div>
${d.pw?"":'<div class="umhint">The website password is not stored for this older account. Use Edit on the password row to set one and see it here.</div>'}
${act?`<h4>Limits</h4><div class="umcard">${row("Daily limit",String(d.limit),{fld:"limit",a:"setlimit"})}${row("Payout %",String(d.rate),{fld:"rate",a:"setrate",suf:"%"})}<div class="umhint" style="margin:6px 0 8px">Payout method: ${d.payout?esc(payTxt(d.payout)):"not set by the user yet"}</div></div>
<h4>Features</h4><div class="umcard"><div class="umhint" style="margin:6px 0 8px">Add ranges (allocate) inside CLI Search: <b>${d.allocate?"ON":"OFF"}</b></div><button id="umAL" class="wide ghost" style="margin:6px 0 10px">${d.allocate?"Turn off":"Turn on"}</button><div class="umhint" style="margin:6px 0 8px">Temp email on Copy note button: <b>${d.mail?"ON":"OFF"}</b></div><button id="umML" class="wide ghost" style="margin:6px 0 10px">${d.mail?"Turn off":"Turn on"}</button></div>
<h4>Income</h4><div class="umcard"><button id="umW" class="wide ghost" style="margin:10px 0">Weekly income \u203a</button></div>
<h4>Actions</h4><div class="umfoot"><button class="ghost" id="umR">Reset today</button><button class="ghost" id="umD">${d.disabled?"Enable":"Disable"}</button><button class="ghost dng" id="umX">Delete user</button></div>`:`<div class="umfoot" style="margin-top:14px"><button class="ghost dng" id="umX">Delete user</button></div>`}
<div id="umerr" style="margin-top:10px"></div><div class="umhint" style="text-align:center;opacity:.5;margin-top:8px">panel v3</div></div></div>`;
 document.body.appendChild(o);
 umSkin(o);
 const run=async fn=>{try{await fn();const e=$("umerr");if(e)e.innerHTML=""}catch(e){if(e.message!=="AUTH"&&$("umerr"))$("umerr").innerHTML='<div class="err">'+esc(e.message)+'</div>'}};
 const reopen=async()=>{await aload();await openUser(name)};
 o.onclick=async e=>{
  if(e.target===o||e.target.closest("#umx")){umClose();return}
  const rv=e.target.closest("[data-rv]");if(rv){const c=rv.closest(".umr").querySelector("code"),on=c.dataset.m==="1";c.textContent=on?c.dataset.v:MK(c.dataset.v);c.dataset.m=on?"0":"1";rv.textContent=on?"Hide":"Show";return}
  const ed=e.target.closest("[data-ed]");if(ed){
   const r=ed.closest(".umr");
   r.dataset.html=r.innerHTML;
   r.innerHTML=`<span class="umk">${r.dataset.l}</span><div class="umbx"><input class="umei" value="${esc(r.dataset.cur)}" placeholder="${esc(r.dataset.l)}" autocomplete="off" autocapitalize="off" spellcheck="false"><span class="umi"><button class="pill" data-es="1">Save</button><button class="pill" data-ec="1">Cancel</button></span></div>`;
   const inp=r.querySelector("input");inp.focus();inp.select();
   inp.addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();r.querySelector("[data-es]").click()}if(ev.key==="Escape"){ev.preventDefault();r.querySelector("[data-ec]").click()}});
   return}
  const ec=e.target.closest("[data-ec]");if(ec){const r=ec.closest(".umr");r.innerHTML=r.dataset.html;return}
  const es=e.target.closest("[data-es]");if(es){
   const r=es.closest(".umr"),v=r.querySelector("input").value.trim();
   if(v===r.dataset.cur){r.innerHTML=r.dataset.html;return}
   if(!v){$("umerr").innerHTML='<div class="err">Type a value first.</div>';return}
   run(async()=>{await acall({action:r.dataset.a||"save",username:name,[r.dataset.f]:v});await reopen()});return}
  const c=e.target.closest("[data-cp]");if(c){const ok=await copyText(c.dataset.cp);c.textContent=ok?"Copied":"Failed";setTimeout(()=>{c.textContent="Copy"},1200);return}
  const id=(e.target.closest("button")||{}).id;if(!id)return;
  if(id==="umW")openWeekly(name);
  else if(id==="umA")run(async()=>{await acall({action:"approve",username:name});await reopen()});
  else if(id==="umAct"){$("umKw").hidden=false;$("umK").focus()}
  else if(id==="umV")run(async()=>{await acall({action:"activate",username:name,apiKey:$("umK").value.trim()});await reopen()});
  else if(id==="umR")run(async()=>{if(!confirm("Reset today's count for "+name+"?"))return;await acall({action:"resetlimit",username:name});await reopen()});
  else if(id==="umML")run(async()=>{await acall({action:"setmail",username:name,on:!d.mail});await reopen()});
  else if(id==="umAL")run(async()=>{await acall({action:"setallocate",username:name,on:!d.allocate});await reopen()});
  else if(id==="umD")run(async()=>{await acall({action:"toggle",username:name});await reopen()});
  else if(id==="umX")run(async()=>{if(!confirm("Delete user "+name+"?"))return;await acall({action:"delete",username:name});umClose();await aload()});
 };
}
/* ===== Profile menu: income history, account (payout method + password), themes ===== */
const MNAME={bkash:"bKash",nagad:"Nagad",binance:"Binance"};
const DAYFULL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const WHOI='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>';
const CHEV='<svg class="chev" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const SKINS=[["ruby","Ruby red","#ff4d6a","#ff7a3d"],["rose","Rose","#ff6aa8","#ff9a7a"],["amber","Amber","#ffb81f","#e8590c"],["emerald","Emerald","#2eeaa0","#0aa5a8"],["ocean","Ocean","#34c8ff","#4a4cff"],["violet","Violet","#a06bff","#4a4cff"],["slate","Slate","#b4bcd0","#4d5b7a"],["lavender","Lavender","#9b7bff","#ffb3e0"],["mint","Mint","#2fc99a","#9fd4ff"]];
const cap=s=>s?s[0].toUpperCase()+s.slice(1):"";
const fd=k=>{const[y,m,d]=k.split("-").map(Number);return pad(d)+" "+MON[m-1]};
const dt=t=>new Date(t).toLocaleString([],{timeZone:"Asia/Dhaka",day:"2-digit",month:"short",hour:"numeric",minute:"2-digit"});
const msgOf=m=>m&&!/^[a-z_]+$/.test(m)?m:"Something went wrong. Try again.";
const skinNow=()=>document.documentElement.dataset.skin||"amber";
function setSkin(id){document.documentElement.dataset.skin=id;try{localStorage.setItem("msp_skin",id)}catch(e){}renderTh()}
let W=null,AW=null,wsel="",pmt="inc",wbusy=false,wlp=null;
async function wcall(body){
 const r=await fetch("/api/wallet",{method:body?"POST":"GET",headers:{"x-session":gS("msp_sess"),"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined,cache:"no-store"});
 let j={};try{j=await r.json()}catch(e){}
 if(r.status===401){logout("Session expired. Please log in again.");throw new Error("AUTH")}
 if(!r.ok)throw new Error(msgOf(j.error));return j;
}
function pmOpen(t){pedit=false;$("pmn").textContent=gS("msp_who");$("pm").hidden=false;pmTab(t||"inc")}
function pmClose(){$("pm").hidden=true}
function pmTab(t){
 pmt=t;document.querySelectorAll(".ptabs button").forEach(b=>b.classList.toggle("on",b.dataset.p===t));
 $("pInc").hidden=t!=="inc";$("pAc").hidden=t!=="ac";$("pTh").hidden=t!=="th";
 if(t==="th")renderTh();else wload();
}
function wload(force){
 if(!force&&W&&Date.now()-W.t<60000){renderInc();renderAc();return Promise.resolve()}
 if(wlp)return wlp;
 const pane=pmt==="ac"?$("pAc"):$("pInc");
 if(!W)pane.innerHTML='<div class="hint">Loading your weeks… this can take a few seconds.</div>';
 wlp=wcall().then(j=>{W={...j,t:Date.now()};renderInc();renderAc()}).catch(e=>{if(e.message!=="AUTH")pane.innerHTML='<div class="err">'+esc(e.message)+'</div>'}).finally(()=>{wlp=null});
 return wlp;
}
function renderInc(){
 if(!W)return;
 const sum=s=>W.weeks.filter(w=>w.status===s).reduce((t,w)=>t+(parseFloat(w.pay)||0),0).toFixed(4);
 $("pInc").innerHTML='<div class="psum">'+["success","pending","rejected"].map(s=>`<div class="s-${s}"><span>${cap(s)}</span><b>$${sum(s)}</b></div>`).join("")+'</div>'
 +W.weeks.map(w=>`<div class="wk"><div><b>${w.current?"This week":"Week of "+fd(w.start)}</b><small>${fd(w.start)} – ${fd(w.end)}</small></div><div class="wv"><b>${w.pay==null?"—":"$"+esc(w.pay)}</b><small>${w.count==null?"":w.count+" messages"}</small></div><span class="pill ${esc(w.status)}">${cap(w.status)}</span>${w.note?`<div class="wnote">${esc(w.note)}</div>`:""}</div>`).join("")
 +'<div class="hint">Weeks start on '+DAYFULL[W.weekStart]+'. Income stays Pending until the admin marks it Success or Rejected.</div>';
}
const PPH={bkash:"bKash number (01XXXXXXXXX)",nagad:"Nagad number (01XXXXXXXXX)",binance:"Binance Pay ID or UID"};
let psel="",pedit=false;
const payTxt=p=>p?(MNAME[p.method]||p.method)+" \u00b7 "+p.account:"";
function renderAc(){
 if(!W)return;
 const ms=W.methods,sv=W.payout,editing=!sv||pedit;
 if(!ms.some(m=>m.id===psel))psel=sv?sv.method:"";
 let h='<div class="ph" style="margin-top:2px">Payout method</div>';
 if(!editing){
  h+=`<div class="psv"><div><b>${esc(MNAME[sv.method]||sv.method)}</b><small>${esc(sv.account)}</small></div><button class="ghost" id="pedit">Edit</button></div><div id="pmsg"></div>`;
 }else{
  h+=`<select id="pmeth" aria-label="Payout method"><option value="">Select method</option>${ms.map(m=>`<option value="${esc(m.id)}"${m.id===psel?" selected":""}>${esc(m.label)}</option>`).join("")}</select>`
   +`<input id="pacc" autocomplete="off" spellcheck="false" placeholder="${psel?esc(PPH[psel]||"Account"):"Choose a method first"}" value="${sv&&sv.method===psel?esc(sv.account):""}">`
   +'<button class="go" id="pgo">Save</button>'+(sv?'<button class="go ghost" id="pcancel">Cancel</button>':"")+'<div id="pmsg"></div>';
 }
 h+='<div class="ph">Change password</div>'
  +'<input id="pw0" type="password" autocomplete="current-password" placeholder="Current password">'
  +'<input id="pw1" type="password" autocomplete="new-password" placeholder="New password (min 6 characters)">'
  +'<input id="pw2" type="password" autocomplete="new-password" placeholder="Repeat new password">'
  +'<button class="go" id="pwgo">Change password</button><div id="pwmsg"></div>';
 $("pAc").innerHTML=h;
}
async function psave(){
 if(wbusy)return;const b=$("pgo"),box=$("pmsg");
 if(!psel){box.innerHTML='<div class="err">Choose a payout method.</div>';return}
 wbusy=true;b.disabled=true;box.innerHTML="";
 try{
  const j=await wcall({action:"setpayout",method:psel,account:$("pacc").value.trim()});
  W.payout=j.payout;pedit=false;renderAc();
  $("pmsg").innerHTML='<div class="ok">Payout method saved.</div>';
 }catch(e){if(e.message!=="AUTH")box.innerHTML='<div class="err">'+esc(e.message)+'</div>'}
 finally{wbusy=false;if(b)b.disabled=false}
}
async function pwsave(){
 if(wbusy)return;const b=$("pwgo"),box=$("pwmsg");
 const cur=$("pw0").value,n1=$("pw1").value,n2=$("pw2").value;
 if(!cur||!n1){box.innerHTML='<div class="err">Fill in all the password boxes.</div>';return}
 if(n1!==n2){box.innerHTML='<div class="err">The new passwords do not match.</div>';return}
 wbusy=true;b.disabled=true;box.innerHTML="";
 try{
  await wcall({action:"setpassword",current:cur,password:n1});
  $("pw0").value=$("pw1").value=$("pw2").value="";
  box.innerHTML='<div class="ok">Password changed. Use it next time you log in.</div>';
 }catch(e){if(e.message!=="AUTH")box.innerHTML='<div class="err">'+esc(e.message)+'</div>'}
 finally{wbusy=false;b.disabled=false}
}
function renderTh(){
 $("pTh").innerHTML='<div class="dots">'+SKINS.map(s=>`<button class="dot2${skinNow()===s[0]?" on":""}" data-s="${s[0]}"><i style="background:linear-gradient(135deg,${s[2]},${s[3]})"></i>${s[1]}</button>`).join("")+'</div><div class="hint" style="margin-top:10px">Your choice is saved on this device.</div>';
}
$("who").onclick=()=>pmOpen("inc");
$("who").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pmOpen("inc")}};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("pm").hidden)pmClose()});
$("pm").addEventListener("change",e=>{
 if(e.target.id!=="pmeth")return;
 psel=e.target.value;const sv=W&&W.payout,pa=$("pacc");
 pa.placeholder=psel?PPH[psel]:"Choose a method first";pa.value=sv&&sv.method===psel?sv.account:"";
});
$("pm").addEventListener("click",e=>{
 const t=e.target;
 if(t===$("pm")||t.closest("#pmx")){pmClose();return}
 const tb=t.closest(".ptabs button");if(tb){pmTab(tb.dataset.p);return}
 const pe=t.closest("#pedit");if(pe){pedit=true;renderAc();return}
 if(t.closest("#pcancel")){pedit=false;renderAc();return}
 const sk=t.closest(".dot2");if(sk){setSkin(sk.dataset.s);return}
 if(t.closest("#pout")){pmClose();logout("");return}
 if(t.closest("#pgo"))psave();
 if(t.closest("#pwgo"))pwsave();
});

/* ===== Notices (user) ===== */
let NT=null,ntLast=0;
async function ncall(body){
 const r=await fetch("/api/notice",{method:body?"POST":"GET",headers:{"x-session":gS("msp_sess"),"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined,cache:"no-store"});
 let j={};try{j=await r.json()}catch(e){}
 if(r.status===401){logout("Session expired. Please log in again.");throw new Error("AUTH")}
 if(!r.ok)throw new Error(msgOf(j.error));return j;
}
function nbadge(){const n=NT?NT.unread:0;$("bdg").hidden=!n;$("bdg").textContent=n>9?"9+":String(n)}
async function nload(){
 if(gS("msp_role")!=="user")return;
 try{NT=await ncall();ntLast=Date.now();nbadge();if(!$("nm").hidden)nrenderU()}catch(e){}
}
function nrenderU(){
 if(!NT){$("nlistU").innerHTML='<div class="hint">Loading…</div>';return}
 const it=NT.items,un=it.filter(n=>!n.read).length;
 $("nlistU").innerHTML=(un?'<button class="ghost nall" data-nall="1">Mark all as read</button>':"")
  +(it.map(n=>`<div class="nt${n.read?"":" new"}"><div class="nth"><b>${n.personal?"Personal message":"Notice"}${n.read?"":" \u00b7 New"}</b><small>${dt(n.at)}</small></div><div class="ntx">${esc(n.text)}</div><button class="ghost" data-nr="${esc(n.id)}" data-v="${n.read?0:1}">${n.read?"Mark as unread":"Mark as read"}</button></div>`).join("")||'<div class="hint">No notices.</div>');
}
function nopen(){$("nm").hidden=false;nrenderU();nload()}
$("bell").onclick=nopen;
$("nmx").onclick=()=>{$("nm").hidden=true};
$("nm").addEventListener("click",async e=>{
 if(e.target===$("nm")){$("nm").hidden=true;return}
 const one=e.target.closest("[data-nr]"),all=e.target.closest("[data-nall]");
 if(!one&&!all)return;
 try{
  if(all){await ncall({action:"readall"});NT.items.forEach(n=>n.read=true)}
  else{const v=one.dataset.v==="1";await ncall({action:"read",id:one.dataset.nr,read:v});const n=NT.items.find(x=>x.id===one.dataset.nr);if(n)n.read=v}
  NT.unread=NT.items.filter(n=>!n.read).length;nbadge();nrenderU();
 }catch(err){}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("nm").hidden)$("nm").hidden=true});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&gS("msp_role")==="user"&&Date.now()-ntLast>300000)nload()});

/* ===== Notices (admin) ===== */
async function nacall(body){
 const r=await fetch("/api/noticeadmin",{method:body?"POST":"GET",headers:{"x-session":gS("msp_sess"),"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined,cache:"no-store"});
 let j={};try{j=await r.json()}catch(e){}
 if(r.status===401){logout("Session expired. Please log in again.");throw new Error("AUTH")}
 if(!r.ok)throw new Error(j.error&&!/^[a-z_]+$/.test(j.error)?j.error:"Something went wrong. Try again.");return j;
}
function drawNt(items){
 $("ntlist").innerHTML=items.map(n=>`<tr><td class="u">${n.to==="all"?"All users":esc(n.to)}</td><td class="m">${esc(n.text)}</td><td>${dt(n.at)}</td><td class="ac"><button class="ghost" data-nd="${esc(n.id)}">Delete</button></td></tr>`).join("")||'<tr><td colspan="4" class="empty">No notices sent yet.</td></tr>';
}
async function nadload(){
 try{
  const j=await nacall();
  const keep=$("ntto").value;
  $("ntto").innerHTML='<option value="all">All users</option>'+j.users.map(u=>`<option value="${esc(u)}">${esc(u)}</option>`).join("");
  if(keep)$("ntto").value=keep;
  drawNt(j.items);
 }catch(e){erBox("nterr",e)}
}
$("ntsend").onclick=async()=>{
 const text=$("nttx").value.trim();
 if(!text){$("nterr").innerHTML='<div class="err">Write a message first.</div>';return}
 $("ntsend").disabled=true;
 try{const j=await nacall({action:"send",to:$("ntto").value,text});$("nttx").value="";$("nterr").innerHTML='<div class="ok">Notice sent.</div>';drawNt(j.items)}
 catch(e){erBox("nterr",e)}
 finally{$("ntsend").disabled=false}
};
$("ntlist").addEventListener("click",async e=>{
 const b=e.target.closest("[data-nd]");if(!b||!confirm("Delete this notice for everyone who got it?"))return;
 try{const j=await nacall({action:"delete",id:b.dataset.nd});drawNt(j.items)}catch(err){erBox("nterr",err)}
});

/* ===== Admin: weekly income ===== */
async function hcall(body){
 const r=await fetch("/api/walletadmin",{method:body?"POST":"GET",headers:{"x-session":gS("msp_sess"),"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined,cache:"no-store"});
 let j={};try{j=await r.json()}catch(e){}
 if(r.status===401){logout("Session expired. Please log in again.");throw new Error("AUTH")}
 if(!r.ok)throw new Error(msgOf(j.error));return j;
}
const stN=n=>n==null?"\u2014":Number(n).toLocaleString();
const stM=p=>"$"+(Math.round((parseFloat(p)||0)*100)/100).toFixed(2);
const ST={adm:null,rows:[],at:0,busy:false};
const STP=[["today","Today"],["week","This week"],["month","This month"]];
ST.more={today:false,week:false,month:false};ST.sel="today";
function stDraw(){
 const a=ST.adm;
 $("stadm").innerHTML=STP.map(([k,l])=>`<button type="button" class="stc ${ST.sel===k?"on":""}" data-sp="${k}" aria-pressed="${ST.sel===k}"><small>${l}</small><b>${a===null?"\u2026":a?stN(a[k].count):"\u2014"}</b><span>${a?stM(a[k].pay):"\u00a0"}</span></button>`).join("");
 const k=ST.sel;
 const loading=ST.rows.filter(r=>r.s===null).length,failed=ST.rows.filter(r=>r.s===false).length;
 const ok=ST.rows.filter(r=>r.s&&r.s[k]).map(r=>({u:r.username,off:r.off,c:r.s[k].count,p:parseFloat(r.s[k].pay)||0}));
 ok.sort((x,y)=>y.p-x.p||y.c-x.c||x.u.localeCompare(y.u));
 const show=ST.more[k]?ok:ok.slice(0,10);
 const body=show.map((r,i)=>`<div class="strow ${r.off?"off":""}"><span class="rk">${i+1}</span><span class="sn"><b>${esc(r.u)}</b><small>${stN(r.c)} SMS</small></span><span class="sp">${stM(r.p)}</span></div>`).join("")
  ||`<div class="stnone">${loading?"Loading\u2026":"No users yet."}</div>`;
 const more=ok.length>10?`<button class="ghost stmore" data-sm="${k}">${ST.more[k]?"Show top 10 only":"See more ("+(ok.length-10)+")"}</button>`:"";
 $("stsecs").innerHTML=`<div class="stlist1">${body}</div>${more}`+(failed?`<div class="sub" style="margin:8px 2px">${failed} user${failed>1?"s":""} could not be loaded. Tap Refresh to try again.</div>`:"");
 const part=(a&&a.partial)||ST.rows.some(r=>r.s&&r.s.partial);
 $("stsub").textContent=part?"Very high volume: the oldest messages this month may be missing from the totals.":"Total SMS and income, all users.";
}
$("stadm").addEventListener("click",e=>{const b=e.target.closest("[data-sp]");if(!b)return;ST.sel=b.dataset.sp;stDraw()});
$("stsecs").addEventListener("click",e=>{const b=e.target.closest("[data-sm]");if(!b)return;ST.more[b.dataset.sm]=!ST.more[b.dataset.sm];stDraw()});
async function stload(force){
 if(ST.busy)return;
 if(!force&&Date.now()-ST.at<60000)return;
 ST.busy=true;$("stref").disabled=true;$("sterr").innerHTML="";
 try{
  const j=await acall();
  const us=(j.users||[]).filter(u=>(u.status||"active")==="active").sort((a,b)=>a.username.localeCompare(b.username));
  ST.adm=null;ST.rows=us.map(u=>({username:u.username,off:!!u.disabled,s:null}));stDraw();
  const call=user=>hcall({action:"stats",user,force:!!force}).then(r=>r.stats).catch(e=>{if(e.message==="AUTH")throw e;return false});
  let i=0;
  const worker=async()=>{while(i<ST.rows.length){const r=ST.rows[i++];r.s=await call(r.username);stDraw()}};
  await Promise.all([call("__admin__").then(s=>{ST.adm=s;stDraw()}),worker(),worker(),worker()]);
  ST.at=Date.now();
 }catch(e){erBox("sterr",e)}
 finally{ST.busy=false;$("stref").disabled=false}
}
/* ===== Admin: Current users / Lamix users ===== */
const LM={list:null,busy:false};
const LMS={none:["No account","wait"],pending:["Pending","wait"],approved:["Needs API key","wait"],active:["Active","ok"],disabled:["Disabled","off"]};
function lmDraw(){
 const q=($("lmq").value||"").trim().toLowerCase();
 const all=LM.list||[];
 const rows=all.filter(u=>!q||u.username.toLowerCase().includes(q)||(u.name||"").toLowerCase().includes(q));
 $("lmcnt").textContent=LM.list?"("+rows.length+(q?" of "+all.length:"")+")":"";
 $("lmlist").innerHTML=rows.map(u=>{
  const st=LMS[u.status]||LMS.none;
  return `<div class="lmrow ${u.disabled?"off":""}"><span class="lmn">${esc(u.username)}</span><span class="lmr"><span class="bdg ${st[1]}">${st[0]}</span>${u.hasAccount?`<button class="pill" data-lo="${esc(u.username)}">Open</button>`:`<button class="pill" data-lc="${esc(u.username)}">Create user</button>`}</span></div>`;
 }).join("")||`<div class="lmrow empty">${LM.list?"No upstream users found.":"Loading\u2026"}</div>`;
}
async function lmload(force){
 if(LM.busy||(!force&&LM.list))return;
 LM.busy=true;$("lmref").disabled=true;$("lmerr").innerHTML="";if(!LM.list)lmDraw();
 try{const j=await acall({action:"lamixusers"});LM.list=j.users||[];lmDraw()}
 catch(e){erBox("lmerr",e)}
 finally{LM.busy=false;$("lmref").disabled=false}
}
$("lmref").onclick=()=>lmload(true);
$("lmq").addEventListener("input",lmDraw);
$("lmlist").addEventListener("click",e=>{
 const c=e.target.closest("[data-lc]");
 if(c){aumShow(true);$("au").value=c.dataset.lc;$("ap").value=Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>x%10).join("");$("ak").value="";setTimeout(()=>{$("ap").focus();$("ap").select()},60);return}
 const o=e.target.closest("[data-lo]");if(o)openUser(o.dataset.lo);
});
document.querySelectorAll(".usubs button").forEach(b=>b.onclick=()=>{
 const t=b.dataset.us;document.querySelectorAll(".usubs button").forEach(x=>x.classList.toggle("on",x===b));
 $("uCur").hidden=t!=="c";$("uLam").hidden=t!=="l";
 if(t==="l")lmload(false);
});
document.querySelectorAll(".atabs button").forEach(b=>b.onclick=()=>{
 const t=b.dataset.at;document.querySelectorAll(".atabs button").forEach(x=>x.classList.toggle("on",x===b));
 $("aUsersWrap").hidden=t!=="u";$("aSt").hidden=t!=="s";$("aNt").hidden=t!=="n";
 if(t==="s")stload(false);if(t==="n")nadload();
});
$("stref").onclick=()=>stload(true);

// small "Contact admin" link: the Telegram username comes from the TELEGRAM_USERNAME variable
fetch("/api/config",{cache:"no-store"}).then(r=>r.json()).then(j=>{if(j&&j.siteName){document.title=j.siteName;document.querySelectorAll("[data-site-name]").forEach(e=>{e.textContent=j.siteName});var am=document.querySelector('meta[name="apple-mobile-web-app-title"]');if(am)am.content=j.siteName}if(j&&j.telegram)$("tg").href="https://t.me/"+encodeURIComponent(j.telegram);else{var nc=$("tg")&&$("tg").closest(".nacc");if(nc)nc.hidden=true}if(j&&Number.isInteger(j.weekStart)){WSTART=j.weekStart;if(!$("app").hidden)stats()}}).catch(()=>{});
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
if(gS("msp_sess"))enter();
</script>
<script>
(function(){
const g=id=>document.getElementById(id);
const pairs=[["prog",["list","stats"]],["nprog",["nlist","nstats"]],["rprog",["rlist"]]];
const sk=(n,c)=>{let h="";for(let i=0;i<n;i++)h+='<div class="skl '+(c||"")+'"><i></i><i></i><i></i></div>';return h};
function fill(id){const el=g(id);if(!el||el.innerHTML.trim()!=="")return;el.dataset.sk="1";el.innerHTML=id==="stats"?sk(2,"st"):id==="nstats"?sk(4,"st"):id==="list"?sk(6):sk(8,"sm")}
function clean(id){const el=g(id);if(el&&el.querySelector(".skl")){el.innerHTML="";delete el.dataset.sk}}
pairs.forEach(([p,ids])=>{
 new MutationObserver(()=>{
  const t=g(p).textContent||"";
  if(/^Loading/.test(t))ids.forEach(fill);
  else setTimeout(()=>ids.forEach(clean),600);
 }).observe(g(p),{childList:true,characterData:true,subtree:true});
 ids.forEach(id=>new MutationObserver(ms=>{
  const el=g(id);if(el.dataset.sk!=="1"||el.querySelector(".skl"))return;
  delete el.dataset.sk;
  [...el.children].slice(0,8).forEach((c,i)=>{c.style.animation="springIn .55s cubic-bezier(.34,1.56,.64,1) "+i*50+"ms both"});
 }).observe(g(id),{childList:true}));
});
const bl=document.createElement("div");bl.className="blobs";bl.setAttribute("aria-hidden","true");bl.innerHTML='<div class="blob a"></div><div class="blob b"></div><div class="blob c"></div>';document.body.insertBefore(bl,document.body.firstChild);
const tb=document.querySelector(".tabs");
tb.addEventListener("click",e=>{
 if(!e.target.closest("button"))return;
 ["cMsg","cNum","cReq","list","nlist","rlist"].forEach(id=>{const el=g(id);if(el&&!el.hidden){el.classList.remove("xf");void el.offsetWidth;el.classList.add("xf")}});
});
const body=g("body"),app=g("app"),root=document.documentElement;let q=0,tm;
function up(){q=0}
body.addEventListener("scroll",()=>{if(!q){q=1;requestAnimationFrame(up)}root.classList.add("scrolling");clearTimeout(tm);tm=setTimeout(()=>root.classList.remove("scrolling"),160)},{passive:true});
})();
</script>
<script>
(function(){var p=function(e){e.preventDefault()};
["gesturestart","gesturechange","gestureend"].forEach(function(n){document.addEventListener(n,p,{passive:false})});
document.addEventListener("touchmove",function(e){if(e.touches&&e.touches.length>1&&e.scale!==1)e.preventDefault()},{passive:false});
var t=0;document.addEventListener("touchend",function(e){var n=Date.now();if(n-t<300&&!(e.target.closest&&e.target.closest("input,textarea,select")))e.preventDefault();t=n},{passive:false});
})();
</script>
<script src="/mail.js"></script>
</body>
</html>
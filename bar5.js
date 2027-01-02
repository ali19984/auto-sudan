(function(){
function cur(){try{return localStorage.getItem('auto-sudan-lang')||document.documentElement.lang||'ar';}catch(e){return document.documentElement.lang||'ar';}}
function setLang(l){try{localStorage.setItem('auto-sudan-lang',l);}catch(e){}var b=[].slice.call(document.querySelectorAll('button[data-l]')).filter(function(x){return !x.closest('#as-mainbar,#as-langpanel,#as-desk')&&x.getAttribute('data-l')===l;})[0];if(b){b.click();}else{document.documentElement.lang=l;document.documentElement.dir=(l==='ar'?'rtl':'ltr');}setTimeout(sync,250);setTimeout(sync,700);}
function toggle(){setLang(cur()==='en'?'ar':'en');}
function refresh(){location.href=location.pathname+'?v='+Date.now()+location.hash;}
function item(tag,icon,label,href,gold){var a=document.createElement(tag);if(href)a.href=href;a.innerHTML='<span style="font-size:20px;line-height:1.1">'+icon+'</span><span class="as-lbl">'+label+'</span>';a.style.cssText='display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:7px 2px;color:'+(gold?'#111':'#fff')+';text-decoration:none;font:700 11px Cairo,Arial,sans-serif;background:'+(gold?'linear-gradient(#ffd968,#f0a500)':'transparent')+';border:0;border-radius:12px;margin:4px 2px;cursor:pointer;min-width:0;visibility:visible!important;opacity:1!important';return a;}
function build(){
if(!document.getElementById('as-mainbar-css')){var s=document.createElement('style');s.id='as-mainbar-css';s.textContent='body{padding-bottom:calc(92px + env(safe-area-inset-bottom))!important}#used-devices img{height:290px!important;max-height:290px!important;object-fit:contain!important;padding:4px!important;background:#0b1220!important}@media(max-width:640px){#used-devices img{height:275px!important;max-height:275px!important}}#as-top,#as-bottom{display:none!important}#as-mainbar{display:grid!important;visibility:visible!important;opacity:1!important}@media(max-width:900px){#as-desk{display:none!important}}';document.head.appendChild(s);}
document.querySelectorAll('#used-devices img').forEach(function(im){var a=im.alt||'';if(a.indexOf('THINKDIAG')>-1)im.src='assets/thinkdiag-full.jpg';if(a.indexOf('VENU')>-1)im.src='assets/venu-full.jpg';if(a.indexOf('FORScan')>-1)im.src='assets/forscan-screen.png';});
if(!document.getElementById('as-mainbar')){
var bar=document.createElement('nav');bar.id='as-mainbar';bar.setAttribute('aria-label','التنقل السفلي');
bar.style.cssText='position:fixed!important;left:0!important;right:0!important;bottom:0!important;z-index:2147483647!important;display:grid!important;grid-template-columns:repeat(6,1fr)!important;background:rgba(5,10,20,.97)!important;border-top:2px solid #f5b921!important;padding-bottom:env(safe-area-inset-bottom)!important;visibility:visible!important;opacity:1!important;transform:none!important';
bar.appendChild(item('a','🔑','المفاتيح','key-guide.html'));
bar.appendChild(item('a','🛒','السوق','#used-devices'));
bar.appendChild(item('a','▶️','YouTube','https://www.youtube.com/@Auto1998'));
bar.appendChild(item('a','💬','WhatsApp','https://wa.me/971557789224'));
var lg=item('button','🌐','English',null,true);lg.id='as-lang-btn';lg.type='button';lg.title='العربية | English';lg.onclick=toggle;bar.appendChild(lg);
var st=item('button','⚙️','الإعدادات',null,true);st.id='as-langpanel-btn';st.type='button';st.onclick=function(){var p=document.getElementById('as-langpanel');if(p)p.style.display=(p.style.display==='none'?'block':'none');};bar.appendChild(st);
document.body.appendChild(bar);}
if(!document.getElementById('as-langpanel')){
var p=document.createElement('div');p.id='as-langpanel';p.style.cssText='position:fixed;left:10px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:2147483647;background:#0b1220;border:2px solid #f5b921;border-radius:16px;padding:12px;display:none;min-width:190px;box-shadow:0 10px 30px rgba(0,0,0,.5)';
p.innerHTML='<div style="color:#ffd968;font:800 15px Cairo,Arial;margin-bottom:8px">⚙️ الإعدادات | Settings</div>';
[['🌐 العربية','ar'],['🌐 English','en']].forEach(function(x){var b=document.createElement('button');b.textContent=x[0];b.style.cssText='display:block;width:100%;margin:6px 0;padding:11px;border:0;border-radius:10px;background:linear-gradient(#ffd968,#f0a500);color:#111;font:800 15px Cairo,Arial;cursor:pointer';b.onclick=function(){setLang(x[1]);p.style.display='none';};p.appendChild(b);});
var r=document.createElement('button');r.textContent='🔄 تحديث الصفحة | Refresh';r.style.cssText='display:block;width:100%;margin:6px 0;padding:11px;border:1px solid #f5b921;border-radius:10px;background:#111827;color:#fff;font:700 14px Cairo,Arial;cursor:pointer';r.onclick=refresh;p.appendChild(r);
document.body.appendChild(p);}
if(!document.getElementById('as-desk')){
var t=document.createElement('div');t.id='as-desk';t.style.cssText='position:fixed;top:10px;left:10px;z-index:2147483647;display:flex;gap:8px;visibility:visible!important';
var tl=document.createElement('button');tl.id='as-desk-lang';tl.type='button';tl.title='العربية | English';tl.style.cssText='padding:10px 16px;border:0;border-radius:999px;background:linear-gradient(#ffd968,#f0a500);color:#111;font:800 15px Cairo,Arial;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4)';tl.onclick=toggle;t.appendChild(tl);
var ts=document.createElement('button');ts.type='button';ts.textContent='⚙️ الإعدادات';ts.style.cssText='padding:10px 16px;border:2px solid #f5b921;border-radius:999px;background:#0b1220;color:#ffd968;font:800 15px Cairo,Arial;cursor:pointer';ts.onclick=function(){var p=document.getElementById('as-langpanel');if(p)p.style.display=(p.style.display==='none'?'block':'none');};t.appendChild(ts);
document.body.appendChild(t);}
sync();clean();}
function sync(){var en=cur()==='en';var l=document.querySelector('#as-lang-btn .as-lbl');if(l)l.textContent=en?'العربية':'English';var tl=document.getElementById('as-desk-lang');if(tl)tl.textContent=en?'🌐 العربية':'🌐 English';var bar=document.getElementById('as-mainbar');if(bar){bar.style.setProperty('display','grid','important');bar.style.setProperty('visibility','visible','important');bar.style.setProperty('opacity','1','important');}}
function clean(){try{document.querySelectorAll('a,button').forEach(function(el){if(el.closest('#as-mainbar,#as-langpanel,#as-desk'))return;var t=(el.textContent||'').trim();if((t.indexOf('🛒')>-1&&t.indexOf('سوق الأجهزة')>-1)||t==='العربية'||t==='English'){var n=el;while(n.parentElement&&n.parentElement!==document.body)n=n.parentElement;n.style.setProperty('display','none','important');}});var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var rm=[];while(w.nextNode()){var v=w.currentNode.nodeValue;if(v.trim()==='-->'||v.indexOf('body{padding-bottom:96px')>-1)rm.push(w.currentNode);}rm.forEach(function(n){n.remove();});}catch(e){}}
function ensure(){build();}
[0,300,900,1800,3200,5000].forEach(function(ms){setTimeout(ensure,ms);});
setInterval(function(){if(!document.getElementById('as-mainbar'))build();else sync();},2000);
})();

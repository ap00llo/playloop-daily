/* PlayLoop live layer: feedback + play-next + points (extracted from P2.2 inline injections, behavior unchanged) */
(function(){var css="#plNextBtn{position:fixed;left:6px;top:calc(50% + 56px);z-index:99990;min-height:44px;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.45);background:rgba(20,16,34,.82);color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer}\n#plNextPanel{position:fixed;left:6px;top:calc(50% + 108px);z-index:99991;display:none;gap:8px;background:rgba(16,13,30,.94);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:10px;max-width:min(92vw,340px)}\n#plNextPanel.open{display:flex;flex-direction:column}\n#plNextPanel .plNextH{color:#fff;font:700 13px system-ui,sans-serif}\n#plNextPanel a.pl-next-link{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font:600 14px system-ui,sans-serif;background:rgba(255,255,255,.08);border-radius:10px;padding:6px 10px 6px 6px;min-height:44px}\n#plNextPanel a.pl-next-link img{width:40px;height:40px;border-radius:8px;object-fit:cover}\n#plNextPanel a.pl-next-link small{display:block;font-weight:400;opacity:.75}\n.pl-about-game{max-width:760px;margin:24px auto;padding:0 20px 32px;font-family:system-ui,sans-serif;line-height:1.7}";var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);var slug=(document.currentScript&&document.currentScript.dataset.slug)||'';var navs={"cat-market": "<button type=\"button\" id=\"plNextBtn\" aria-expanded=\"false\">\u25b6 Play next</button>\n<nav id=\"plNextPanel\" aria-label=\"Play next\"><span class=\"plNextH\">Play next \u00b7 \u63a5\u7740\u73a9</span><a class=\"pl-next-link\" data-next=\"marginalia\" href=\"https://game.218060.xyz/games/marginalia.html\"><img src=\"https://game.218060.xyz/games/marginalia-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Marginalia<small>\u9875\u8fb9\u5c0f\u8bb0 \u00b7 merge puzzle</small></span></a><a class=\"pl-next-link\" data-next=\"pocket-terra\" href=\"https://game.218060.xyz/games/pocket-terra.html\"><img src=\"https://game.218060.xyz/games/pocket-terra-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Pocket Terra<small>\u53e3\u888b\u5927\u5730 \u00b7 sandbox survival</small></span></a><a class=\"pl-next-link\" data-next=\"kitty-trail\" href=\"https://game.218060.xyz/games/kitty-trail.html\"><img src=\"https://game.218060.xyz/games/kitty-trail-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Kitty Trail<small>\u732b\u54aa\u5c0f\u5f84 \u00b7 puzzle</small></span></a></nav>", "kitty-trail": "<button type=\"button\" id=\"plNextBtn\" aria-expanded=\"false\">\u25b6 Play next</button>\n<nav id=\"plNextPanel\" aria-label=\"Play next\"><span class=\"plNextH\">Play next \u00b7 \u63a5\u7740\u73a9</span><a class=\"pl-next-link\" data-next=\"memory-pairs\" href=\"https://game.218060.xyz/games/memory-pairs.html\"><img src=\"https://game.218060.xyz/games/memory-pairs-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Memory Pairs<small>\u8bb0\u5fc6\u914d\u5bf9 \u00b7 memory puzzle</small></span></a><a class=\"pl-next-link\" data-next=\"marginalia\" href=\"https://game.218060.xyz/games/marginalia.html\"><img src=\"https://game.218060.xyz/games/marginalia-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Marginalia<small>\u9875\u8fb9\u5c0f\u8bb0 \u00b7 merge puzzle</small></span></a><a class=\"pl-next-link\" data-next=\"neon-leap\" href=\"https://game.218060.xyz/games/neon-leap.html\"><img src=\"https://game.218060.xyz/games/neon-leap-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Neon Leap<small>\u9713\u8679\u8dc3\u8fc1 \u00b7 reaction runner</small></span></a></nav>", "marginalia": "<button type=\"button\" id=\"plNextBtn\" aria-expanded=\"false\">\u25b6 Play next</button>\n<nav id=\"plNextPanel\" aria-label=\"Play next\"><span class=\"plNextH\">Play next \u00b7 \u63a5\u7740\u73a9</span><a class=\"pl-next-link\" data-next=\"cat-market\" href=\"https://game.218060.xyz/games/cat-market.html\"><img src=\"https://game.218060.xyz/games/cat-market-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Cat Market<small>\u732b\u54aa\u5e02\u573a \u00b7 management simulation</small></span></a><a class=\"pl-next-link\" data-next=\"memory-pairs\" href=\"https://game.218060.xyz/games/memory-pairs.html\"><img src=\"https://game.218060.xyz/games/memory-pairs-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Memory Pairs<small>\u8bb0\u5fc6\u914d\u5bf9 \u00b7 memory puzzle</small></span></a><a class=\"pl-next-link\" data-next=\"kitty-trail\" href=\"https://game.218060.xyz/games/kitty-trail.html\"><img src=\"https://game.218060.xyz/games/kitty-trail-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Kitty Trail<small>\u732b\u54aa\u5c0f\u5f84 \u00b7 puzzle</small></span></a></nav>", "memory-pairs": "<button type=\"button\" id=\"plNextBtn\" aria-expanded=\"false\">\u25b6 Play next</button>\n<nav id=\"plNextPanel\" aria-label=\"Play next\"><span class=\"plNextH\">Play next \u00b7 \u63a5\u7740\u73a9</span><a class=\"pl-next-link\" data-next=\"kitty-trail\" href=\"https://game.218060.xyz/games/kitty-trail.html\"><img src=\"https://game.218060.xyz/games/kitty-trail-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Kitty Trail<small>\u732b\u54aa\u5c0f\u5f84 \u00b7 puzzle</small></span></a><a class=\"pl-next-link\" data-next=\"marginalia\" href=\"https://game.218060.xyz/games/marginalia.html\"><img src=\"https://game.218060.xyz/games/marginalia-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Marginalia<small>\u9875\u8fb9\u5c0f\u8bb0 \u00b7 merge puzzle</small></span></a><a class=\"pl-next-link\" data-next=\"star-breaker\" href=\"https://game.218060.xyz/games/star-breaker.html\"><img src=\"https://game.218060.xyz/games/star-breaker-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Star Breaker<small>\u661f\u661f\u6253\u7816\u5757 \u00b7 reaction arcade</small></span></a></nav>", "neon-leap": "<button type=\"button\" id=\"plNextBtn\" aria-expanded=\"false\">\u25b6 Play next</button>\n<nav id=\"plNextPanel\" aria-label=\"Play next\"><span class=\"plNextH\">Play next \u00b7 \u63a5\u7740\u73a9</span><a class=\"pl-next-link\" data-next=\"wobble-wheels\" href=\"https://game.218060.xyz/games/wobble-wheels.html\"><img src=\"https://game.218060.xyz/games/wobble-wheels-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Wobble Wheels<small>\u6447\u6447\u8f66 \u00b7 physics driving</small></span></a><a class=\"pl-next-link\" data-next=\"star-breaker\" href=\"https://game.218060.xyz/games/star-breaker.html\"><img src=\"https://game.218060.xyz/games/star-breaker-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Star Breaker<small>\u661f\u661f\u6253\u7816\u5757 \u00b7 reaction arcade</small></span></a><a class=\"pl-next-link\" data-next=\"kitty-trail\" href=\"https://game.218060.xyz/games/kitty-trail.html\"><img src=\"https://game.218060.xyz/games/kitty-trail-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Kitty Trail<small>\u732b\u54aa\u5c0f\u5f84 \u00b7 puzzle</small></span></a></nav>", "pocket-terra": "<button type=\"button\" id=\"plNextBtn\" aria-expanded=\"false\">\u25b6 Play next</button>\n<nav id=\"plNextPanel\" aria-label=\"Play next\"><span class=\"plNextH\">Play next \u00b7 \u63a5\u7740\u73a9</span><a class=\"pl-next-link\" data-next=\"cat-market\" href=\"https://game.218060.xyz/games/cat-market.html\"><img src=\"https://game.218060.xyz/games/cat-market-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Cat Market<small>\u732b\u54aa\u5e02\u573a \u00b7 management simulation</small></span></a><a class=\"pl-next-link\" data-next=\"marginalia\" href=\"https://game.218060.xyz/games/marginalia.html\"><img src=\"https://game.218060.xyz/games/marginalia-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Marginalia<small>\u9875\u8fb9\u5c0f\u8bb0 \u00b7 merge puzzle</small></span></a><a class=\"pl-next-link\" data-next=\"rocket-yard\" href=\"https://game.218060.xyz/games/rocket-yard.html\"><img src=\"https://game.218060.xyz/games/rocket-yard-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Rocket Yard<small>\u706b\u7bad\u5de5\u574a \u00b7 builder simulation</small></span></a></nav>", "rocket-yard": "<button type=\"button\" id=\"plNextBtn\" aria-expanded=\"false\">\u25b6 Play next</button>\n<nav id=\"plNextPanel\" aria-label=\"Play next\"><span class=\"plNextH\">Play next \u00b7 \u63a5\u7740\u73a9</span><a class=\"pl-next-link\" data-next=\"wobble-wheels\" href=\"https://game.218060.xyz/games/wobble-wheels.html\"><img src=\"https://game.218060.xyz/games/wobble-wheels-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Wobble Wheels<small>\u6447\u6447\u8f66 \u00b7 physics driving</small></span></a><a class=\"pl-next-link\" data-next=\"pocket-terra\" href=\"https://game.218060.xyz/games/pocket-terra.html\"><img src=\"https://game.218060.xyz/games/pocket-terra-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Pocket Terra<small>\u53e3\u888b\u5927\u5730 \u00b7 sandbox survival</small></span></a><a class=\"pl-next-link\" data-next=\"neon-leap\" href=\"https://game.218060.xyz/games/neon-leap.html\"><img src=\"https://game.218060.xyz/games/neon-leap-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Neon Leap<small>\u9713\u8679\u8dc3\u8fc1 \u00b7 reaction runner</small></span></a></nav>", "star-breaker": "<button type=\"button\" id=\"plNextBtn\" aria-expanded=\"false\">\u25b6 Play next</button>\n<nav id=\"plNextPanel\" aria-label=\"Play next\"><span class=\"plNextH\">Play next \u00b7 \u63a5\u7740\u73a9</span><a class=\"pl-next-link\" data-next=\"neon-leap\" href=\"https://game.218060.xyz/games/neon-leap.html\"><img src=\"https://game.218060.xyz/games/neon-leap-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Neon Leap<small>\u9713\u8679\u8dc3\u8fc1 \u00b7 reaction runner</small></span></a><a class=\"pl-next-link\" data-next=\"wobble-wheels\" href=\"https://game.218060.xyz/games/wobble-wheels.html\"><img src=\"https://game.218060.xyz/games/wobble-wheels-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Wobble Wheels<small>\u6447\u6447\u8f66 \u00b7 physics driving</small></span></a><a class=\"pl-next-link\" data-next=\"memory-pairs\" href=\"https://game.218060.xyz/games/memory-pairs.html\"><img src=\"https://game.218060.xyz/games/memory-pairs-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Memory Pairs<small>\u8bb0\u5fc6\u914d\u5bf9 \u00b7 memory puzzle</small></span></a></nav>", "wobble-wheels": "<button type=\"button\" id=\"plNextBtn\" aria-expanded=\"false\">\u25b6 Play next</button>\n<nav id=\"plNextPanel\" aria-label=\"Play next\"><span class=\"plNextH\">Play next \u00b7 \u63a5\u7740\u73a9</span><a class=\"pl-next-link\" data-next=\"neon-leap\" href=\"https://game.218060.xyz/games/neon-leap.html\"><img src=\"https://game.218060.xyz/games/neon-leap-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Neon Leap<small>\u9713\u8679\u8dc3\u8fc1 \u00b7 reaction runner</small></span></a><a class=\"pl-next-link\" data-next=\"rocket-yard\" href=\"https://game.218060.xyz/games/rocket-yard.html\"><img src=\"https://game.218060.xyz/games/rocket-yard-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Rocket Yard<small>\u706b\u7bad\u5de5\u574a \u00b7 builder simulation</small></span></a><a class=\"pl-next-link\" data-next=\"star-breaker\" href=\"https://game.218060.xyz/games/star-breaker.html\"><img src=\"https://game.218060.xyz/games/star-breaker-square.png\" alt=\"\" width=\"40\" height=\"40\" loading=\"lazy\"><span>Star Breaker<small>\u661f\u661f\u6253\u7816\u5757 \u00b7 reaction arcade</small></span></a></nav>"};if(navs[slug]){var d=document.createElement('div');d.innerHTML=navs[slug];while(d.firstChild)document.body.appendChild(d.firstChild);}})();

/* PlayLoop one-tap feedback: button + panel, sends via the player's mail app. */
(function(){
  var zh=false; try{ var s=localStorage.getItem('playloop_lang'); zh = s? s==='zh' : /^zh/i.test(navigator.language||''); }catch(e){ zh=/^zh/i.test(navigator.language||''); }
  var T = zh? {btn:'反馈',title:'反馈问题',ph:'哪里不好玩？哪个按钮点不开？写在这里…',bug:'有问题',idea:'建议',other:'其他',send:'用邮件发送',copy:'复制反馈',copied:'已复制，粘贴到任意地方发给我们',close:'关闭',hint:'发送会打开你的邮件应用，收件人已填好。文本反馈即可，也可在邮件里附截图（本站不设上传口）。'}
            : {btn:'Feedback',title:'Send feedback',ph:'What broke? Which button did nothing? Tell us…',bug:'Bug',idea:'Idea',other:'Other',send:'Send by email',copy:'Copy feedback',copied:'Copied — paste it anywhere to reach us',close:'Close',hint:'Sending opens your mail app with the address filled in. Text is fine — you can attach a screenshot in your mail app (no uploads here).'};
  var css='#plFbBtn{position:fixed;left:6px;top:50%;transform:translateY(-50%);z-index:99990;min-height:44px;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.45);background:rgba(20,16,34,.82);color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35)}'
    +'#plFbBtn:active{transform:translateY(-50%) scale(.96)}'
    +'#plFbPanel{position:fixed;inset:0;z-index:99991;display:none;align-items:center;justify-content:center;background:rgba(10,8,20,.62)}'
    +'#plFbCard{width:min(92vw,420px);background:#221a38;color:#fff7ea;border:1px solid #6d4c9e;border-radius:16px;padding:16px;font:14px system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)}'
    +'#plFbCard h3{margin:0 0 10px;font-size:17px;color:#ffd23f}'
    +'#plFbCats{display:flex;gap:8px;margin-bottom:10px}'
    +'#plFbCats button{flex:1;min-height:44px;border-radius:10px;border:1px solid #6d4c9e;background:#33254f;color:#fff7ea;font-weight:700;cursor:pointer}'
    +'#plFbCats button.on{background:#ffd23f;color:#2b1d3a;border-color:#ffd23f}'
    +'#plFbText{width:100%;box-sizing:border-box;min-height:96px;border-radius:10px;border:1px solid #6d4c9e;background:#171126;color:#fff7ea;padding:10px;font:14px system-ui,sans-serif;resize:vertical}'
    +'#plFbHint{font-size:12px;color:#cbbde6;margin:8px 0}'
    +'#plFbRow{display:flex;gap:8px;flex-wrap:wrap}'
    +'#plFbRow button{min-height:44px;border-radius:10px;border:0;padding:8px 14px;font-weight:700;cursor:pointer;background:#ff8a3d;color:#2b1d3a}'
    +'#plFbRow button.ghost{background:#33254f;color:#fff7ea;border:1px solid #6d4c9e}'
    +'#plFbMsg{font-size:13px;color:#8fe3c0;margin-top:8px;min-height:18px}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  var btn=document.createElement('button'); btn.id='plFbBtn'; btn.type='button'; btn.textContent='💬 '+T.btn; btn.setAttribute('aria-label',T.title);
  var panel=document.createElement('div'); panel.id='plFbPanel'; panel.setAttribute('role','dialog'); panel.setAttribute('aria-label',T.title);
  panel.innerHTML='<div id="plFbCard"><h3>'+T.title+' · '+document.title+'</h3>'
    +'<div id="plFbCats"><button type="button" data-cat="bug" class="on">'+T.bug+'</button><button type="button" data-cat="idea">'+T.idea+'</button><button type="button" data-cat="other">'+T.other+'</button></div>'
    +'<textarea id="plFbText" placeholder="'+T.ph+'"></textarea>'
    +'<p id="plFbHint">'+T.hint+'</p>'
    +'<div id="plFbRow"><button type="button" id="plFbSend">'+T.send+'</button><button type="button" id="plFbCopy" class="ghost">'+T.copy+'</button><button type="button" id="plFbClose" class="ghost">'+T.close+'</button></div>'
    +'<div id="plFbMsg"></div></div>';
  var stub=document.getElementById('plFbBtn'); if(stub&&stub!==btn)stub.remove();
  document.body.appendChild(btn); document.body.appendChild(panel);
  if(window.__plFbOpen){window.__plFbOpen=0;panel.style.display='flex';track('feedback_open');}
  var cat='bug';
  function track(n){ try{ if(window.plTrack) window.plTrack(n,{game:document.title}); }catch(e){} }
  function body(){
    var txt=document.getElementById('plFbText').value.trim();
    return txt+'\n\n---\nGame: '+document.title+'\nType: '+cat+'\nPage: '+location.href+'\nScreen: '+innerWidth+'x'+innerHeight+'\nLang: '+(navigator.language||'')+'\nUA: '+navigator.userAgent+'\nTime: '+new Date().toISOString();
  }
  btn.addEventListener('click',function(){ panel.style.display='flex'; track('feedback_open'); setTimeout(function(){document.getElementById('plFbText').focus();},50); });
  panel.addEventListener('click',function(e){ if(e.target===panel) panel.style.display='none'; });
  document.getElementById('plFbClose').addEventListener('click',function(){ panel.style.display='none'; });
  document.getElementById('plFbCats').addEventListener('click',function(e){ var b=e.target.closest('[data-cat]'); if(!b)return; cat=b.getAttribute('data-cat');
    panel.querySelectorAll('[data-cat]').forEach(function(x){x.classList.toggle('on',x===b);}); });
  document.getElementById('plFbSend').addEventListener('click',function(){ track('feedback_send');
    location.href='mailto:'+['muse0n','outlook.com'].join('@')+'?subject='+encodeURIComponent('[PlayLoop] '+document.title+' - '+cat)+'&body='+encodeURIComponent(body()); });
  document.getElementById('plFbCopy').addEventListener('click',function(){ track('feedback_copy');
    var done=function(){ document.getElementById('plFbMsg').textContent=T.copied; };
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(body()).then(done,function(){window.prompt(T.copy,body());});
    else window.prompt(T.copy,body()); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&panel.style.display==='flex'){ panel.style.display='none'; e.stopPropagation(); } },true);
})();

(function(){"use strict";window.plTrack=window.plTrack||function(n,p){try{if(window.umami&&typeof window.umami.track==='function')window.umami.track(n,p||{});}catch(e){}};
window.plDay=function(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
window.plPts=function(){try{return JSON.parse(localStorage.getItem('pl_points'))||{}}catch(e){return{}}};
window.plPtsSave=function(o){try{localStorage.setItem('pl_points',JSON.stringify(o));}catch(e){}};
window.plAward=function(n,why){var o=plPts();o.pts=(o.pts||0)+n;plPtsSave(o);plTrack('points_earned',{points:n,why:why,total:o.pts});return o;};
window.plCheckin=function(){var o=plPts(),t=plDay();if(o.lastCheck===t)return o;
 var y=new Date(Date.now()-864e5),ys=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
 o.streak=(o.lastCheck===ys)?(o.streak||0)+1:1;o.lastCheck=t;o.pts=(o.pts||0)+5;plPtsSave(o);
 plTrack('daily_checkin',{streak:o.streak});plTrack('points_earned',{points:5,why:'checkin',total:o.pts});return o;};
window.plGameStart=function(slug){var o=plPts(),t=plDay();o.seen=o.seen||{};
 if(!o.seen[slug]){o.seen[slug]=1;o.pts=(o.pts||0)+10;plTrack('points_earned',{points:10,why:'new_game',game:slug,total:o.pts});}
 if(!o.today||o.today.day!==t)o.today={day:t,slugs:[],quest:0};
 if(o.today.slugs.indexOf(slug)<0)o.today.slugs.push(slug);
 if(o.today.slugs.length>=3&&!o.today.quest){o.today.quest=1;o.pts=(o.pts||0)+15;
  plTrack('daily_quest_complete',{quest:'play_3_games'});plTrack('points_earned',{points:15,why:'daily_quest',total:o.pts});}
 plPtsSave(o);return o;};
window.plBadge=function(pts){return pts>=300?['Loop Legend','循环传奇']:pts>=150?['Daily Regular','每日常客']:pts>=50?['Getting Warm','渐入佳境']:['New Player','新玩家'];};

var SLUG=(document.currentScript&&document.currentScript.dataset.slug)||"";
try{var r=JSON.parse(localStorage.getItem('pl_recent'))||[];r=r.filter(function(x){return x&&x.slug!==SLUG;});
r.unshift({slug:SLUG,t:Date.now()});localStorage.setItem('pl_recent',JSON.stringify(r.slice(0,6)));}catch(e){}
var started=false;function start(){if(started)return;started=true;plGameStart(SLUG);}
document.addEventListener('pointerdown',start,{once:true});document.addEventListener('keydown',start,{once:true});
var btn=document.getElementById('plNextBtn'),panel=document.getElementById('plNextPanel');
var zh=(localStorage.getItem('playloop_lang')==='zh')||((navigator.language||'').toLowerCase().indexOf('zh')===0&&localStorage.getItem('playloop_lang')!=='en');
btn.textContent=zh?'▶ 接着玩':'▶ Play next';
btn.addEventListener('click',function(){var open=panel.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false');
 if(open)plTrack('play_next_open',{game:SLUG});});
document.querySelectorAll('.pl-mail').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();location.href='mailto:'+['muse0n','outlook.com'].join('@');});});
panel.querySelectorAll('a.pl-next-link').forEach(function(a){a.addEventListener('click',function(){
 plTrack('play_next_click',{game:SLUG,next:a.getAttribute('data-next')});});});
})();

if((document.currentScript&&document.currentScript.dataset.slug)==='rocket-yard'){var s2=document.createElement('style');s2.textContent="@media(pointer:coarse){button,[role=button]{position:relative}button::after,[role=button]::after{content:'';position:absolute;inset:-8px;min-height:44px}}\n#p0rotate{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:9999;background:rgba(10,16,28,.92);color:#fff;border:1px solid #7ee0c0;border-radius:999px;padding:12px 18px;font-size:15px;display:none}\n@media(orientation:portrait) and (max-width:600px){#p0rotate{display:block}}#pauseBtn,#btnPause,#pause,#muteBtn,#mute{position:relative;min-width:44px;min-height:44px}#pauseBtn::after,#btnPause::after,#pause::after,#muteBtn::after,#mute::after{content:\"\";position:absolute;left:50%;top:50%;width:100%;height:100%;min-width:48px;min-height:48px;transform:translate(-50%,-50%);background:transparent;pointer-events:auto}.pl-share{display:inline-flex;align-items:center;gap:6px;min-height:44px}@media(min-width:900px){.stageWrap{flex-direction:row!important;align-items:stretch!important;gap:14px!important}#stage{flex:1 1 auto!important;min-width:0}.stageWrap>#buildBar{flex:0 0 300px!important;width:300px!important;max-width:300px!important;margin:0!important;align-self:stretch}}";document.head.appendChild(s2);
/* P1 shared: language follow + analytics + share + hit areas */
(function(){
try{
var s=localStorage.getItem('playloop_lang');
if(s==='zh'||s==='en'){
window.__PL_LANG=s;
try{Object.defineProperty(navigator,'language',{configurable:true,get:function(){return s==='zh'?'zh-CN':'en-US';}});}catch(e){}
}
}catch(e){}
document.addEventListener('click',function(e){
var t=e.target, el=t&&t.closest?t.closest('[data-lang],.langBtn,.lang-btn,#langZh,#langEn,#btnLangZh,#btnLangEn,#langZhBtn,#langEnBtn'):null;
if(!el)return;
var v=el.getAttribute('data-lang');
if(!v){ var k=(el.id||'')+' '+(el.className||''); v=/zh/i.test(k)?'zh':(/en/i.test(k)?'en':null); }
if(v==='zh'||v==='en'){ try{localStorage.setItem('playloop_lang',v);}catch(e){} }
},true);
if(!window.__plP3)window.plTrack=function(n,p){ try{ if(window.umami&&typeof window.umami.track==='function') window.umami.track(n,p||{}); }catch(e){} };
window.plShare=function(o){
o=o||{};
var base=o.url||location.href;
var url=base+(base.indexOf('?')>=0?'&':'?')+'utm_source=share';
var title=o.title||document.title;
var text=o.text||'';
var body=(text?text+' ':'')+url;
function done(m){ try{ if(o.onDone)o.onDone(m); }catch(e){} }
function fallback(){ window.plTrack('share_click',{method:'fallback'}); try{ window.prompt(o.copyLabel||'Copy link',body); }catch(e){} done('prompt'); }
function copy(){ try{ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(body).then(function(){ window.plTrack('share_click',{method:'clipboard'}); done('copied'); },fallback); return; } }catch(e){} fallback(); }
try{
if(navigator.share){ window.plTrack('share_click',{method:'native'}); navigator.share({title:title,text:body,url:url}).then(function(){done('shared');},function(err){ if(err&&err.name==='AbortError'){done('cancelled');} else { copy(); } }); return; }
}catch(e){}
copy();
};
if(!window.__plP3)window.plTrack('page_view',{path:location.pathname});
document.addEventListener('click',function(e){
var t=e.target, el=t&&t.closest?t.closest('[id]'):null; if(!el) return;
var id=(el.id||'');
if(!window.__plP3&&/^(play|playBtn|btnPlay|startBtn|start|daily|dailyBtn)$/.test(id)) window.plTrack('game_start',{via:id});
if(/ad/i.test(id)&&/btn|Btn|ad|Ad/.test(id)) window.plTrack('ad_click',{via:id});
},true);
window.addEventListener('pagehide',function(){ window.plTrack('game_quit',{path:location.pathname}); });
if(window.__plShareQ){var q=window.__plShareQ;window.__plShareQ=null;q.forEach(function(o){window.plShare(o);});}
try{
var d=new Date(), today=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
var last=localStorage.getItem('pl_last_visit');
if(last&&last!==today&&localStorage.getItem('kt_daily')) window.plTrack('daily_return',{last:last});
localStorage.setItem('pl_last_visit',today);
}catch(e){}
})();
}

if((document.currentScript&&document.currentScript.dataset.slug)==='rocket-yard'){var d2=document.createElement('div');d2.innerHTML="<button id=\"p0rotate\" type=\"button\">\u27f3 \u6a2a\u5c4f\u73a9 / Play landscape</button>\n";while(d2.firstChild)document.body.appendChild(d2.firstChild);document.getElementById('p0rotate').addEventListener('click',function(){try{var p=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();var go=function(){try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(function(){});}catch(e){}};if(p&&p.then)p.then(go).catch(go);else go();}catch(e){}});}

if((document.currentScript&&document.currentScript.dataset.slug)==='rocket-yard'){var s3=document.createElement('style');s3.textContent="#fsBtn,#startBtn,#rotBtn,#delBtn,#exampleBtn,#clearBtn,#zoomOutBtn,#zoomInBtn,.slotBtn,#saveBtn,#copyCodeBtn,#importCodeBtn{min-width:44px!important;min-height:44px!important}#pauseBtn{min-width:48px!important;min-height:48px!important;z-index:40!important;display:inline-flex;align-items:center;justify-content:center}#tutBar{left:8px!important;right:8px!important;top:60px!important;z-index:22!important}";document.head.appendChild(s3);}

if((document.currentScript&&document.currentScript.dataset.slug)==='rocket-yard'){var sx=document.createElement('style');sx.textContent="#startBtn,#launchBtn,#titleBlueprintBtn{min-height:44px}#muteBtn,#fsBtn{width:44px;height:44px}#rotBtn,#delBtn,#exampleBtn,#clearBtn,#zoomOutBtn,#zoomInBtn,#blueprintBtn,#undoBtn,#sellBtn,.slotBtn,#saveBtn,#copyCodeBtn,#importCodeBtn,#fuelAdBtn{position:relative}.slotBtn{min-width:44px;min-height:44px}#rotBtn::after,#delBtn::after,#exampleBtn::after,#clearBtn::after,#zoomOutBtn::after,#zoomInBtn::after,#blueprintBtn::after,#undoBtn::after,#sellBtn::after,#saveBtn::after,#copyCodeBtn::after,#importCodeBtn::after,#fuelAdBtn::after{content:'';position:absolute;left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);width:max(100%,44px);height:max(100%,44px);background:transparent;pointer-events:auto}";document.head.appendChild(sx);}

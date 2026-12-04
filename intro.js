/* intro.js — giriş sesi: tarayıcı politikalarına en dayanıklı yol */
(function(){
  var VOICE='assets/voice.mp3';
  var gate=document.getElementById('gate');
  var hint=document.getElementById('gateHint');
  var tap=document.getElementById('tapNote');
  var hdr=document.getElementById('hdr');
  var pre=document.getElementById('voicePre');

  var entered=false, started=false, guard=null, voice=null, dur=9.2, shown=false;

  /* ses elemanı: sayfadaki gerçek <audio> (DOM'da hazır, güvenilir) */
  function ensure(){
    if(voice) return voice;
    voice = pre || null;
    if(!voice){
      voice=document.createElement('audio');
      voice.src=VOICE;
      voice.preload='auto';
      voice.setAttribute('playsinline','');
      voice.setAttribute('aria-hidden','true');
      voice.style.cssText='position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px';
      document.body.appendChild(voice);
    }
    voice.volume=1;
    voice.loop=false;
    voice.addEventListener('ended',function(){ done(60) },{once:true});
    voice.addEventListener('error',function(){ done(500) },{once:true});
    voice.addEventListener('playing',function(){ started=true; hideTap() });
    voice.addEventListener('loadedmetadata',function(){
      if(isFinite(voice.duration)&&voice.duration>0.5) dur=voice.duration;
    });
    if(isFinite(voice.duration)&&voice.duration>0.5) dur=voice.duration;
    try{ voice.load() }catch(e){}
    return voice;
  }

  function showTap(){
    if(entered) return;
    if(tap) tap.classList.add('show');
    if(hint) hint.textContent='>> sesi başlatmak için ekrana dokun';
  }
  function hideTap(){
    if(tap) tap.classList.remove('show');
    if(hint) hint.textContent='>> seslendirme çalıyor… bitince otomatik geçilecek';
  }

  function reveal(){
    try{
      gate.classList.add('exit','gone');
      gate.style.pointerEvents='none';
      gate.style.opacity='0';
      gate.style.visibility='hidden';
      if(hdr) hdr.classList.add('in');
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
      try{ window.scrollTo(0,0) }catch(e){}
      setTimeout(function(){ try{ gate.style.display='none' }catch(e){} },1300);
      if(window.__startHeroVideo) setTimeout(window.__startHeroVideo,250);
    }catch(e){}
  }

  function done(delay){
    if(entered) return;
    entered=true;
    clearTimeout(guard);
    if(window.__startMusic) try{ window.__startMusic() }catch(e){}
    setTimeout(reveal, delay||0);
  }

  /* sesi çal */
  function play(){
    var a=ensure(), p;
    try{ p=a.play() }catch(e){ showTap(); return }
    if(p&&p.then){
      p.then(function(){ started=true; hideTap() }).catch(function(){ showTap() });
    }
  }

  function begin(){
    if(entered||started) return;
    started=true;
    play();
    clearTimeout(guard);
    /* güvence: ses olayları gelmezse ses süresi + 3 sn sonra geç */
    guard=setTimeout(function(){ if(!entered) done(0) }, Math.min(dur*1000+3000,16000));
  }

  /* 1) hemen (script body sonunda: DOM hazır) */
  ensure(); begin();
  /* 2) tam yüklenince tekrar */
  window.addEventListener('load',begin);
  /* 3) her türlü ilk etkileşimde sesi başlat */
  ['pointerdown','mousedown','touchstart','touchend','keydown','click','scroll','wheel'].forEach(function(ev){
    window.addEventListener(ev,function(){
      if(entered) return;
      var a=ensure();
      if(a.paused){
        var p; try{ p=a.play() }catch(e){ showTap(); return }
        if(p&&p.then) p.then(hideTap).catch(showTap);
      }
    },{passive:true,capture:true});
  });
  /* 4) sekme öne gelince tekrar dene */
  document.addEventListener('visibilitychange',function(){ if(!document.hidden&&!entered) play() });
  /* 5) çalmıyorsa uyarı */
  setTimeout(function(){ if(!entered&&(!voice||voice.paused)) showTap() },400);
  /* 6) mutlak güvence: 20 sn'de her hâlükârda perde kalkar */
  setTimeout(function(){ if(!entered) done(0) },20000);

  window.__intro={begin:begin,play:play,done:done,el:function(){return voice}};
})();

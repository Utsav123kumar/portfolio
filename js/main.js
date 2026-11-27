(function(){
  var order=['home','about','skills','education','contact'];
  var pages={}, links=[];
  document.querySelectorAll('.page').forEach(function(p){pages[p.dataset.route]=p;});
  document.querySelectorAll('.menu a').forEach(function(a){links.push(a);});
  var wipe=document.getElementById('wipe'), menu=document.getElementById('menu'), burger=document.getElementById('burger');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current=null, busy=false, pending=null;

  function routeFromHash(){var h=(location.hash||'').slice(1);return order.indexOf(h)>-1?h:'home';}

  function countUp(){
    var els=pages.home.querySelectorAll('[data-count]');
    els.forEach(function(el){
      var end=parseInt(el.getAttribute('data-count'),10);
      if(reduce||!window.requestAnimationFrame){el.textContent=end;return;}
      var start=end>1000?end-60:0, dur=1300, t0=null;
      function step(t){
        if(t0===null)t0=t+700;
        var k=Math.min(1,Math.max(0,(t-t0)/dur)), e=1-Math.pow(1-k,3);
        el.textContent=Math.round(start+(end-start)*e);
        if(k<1)requestAnimationFrame(step);
      }
      el.textContent=start;
      requestAnimationFrame(step);
    });
  }

  function show(r){
    order.forEach(function(k){pages[k].hidden=(k!==r);});
    links.forEach(function(a){a.classList.toggle('on',a.dataset.route===r);});
    current=r;
    window.scrollTo(0,0);
    menu.classList.remove('open'); burger.setAttribute('aria-expanded','false');
    try{pages[r].focus({preventScroll:true});}catch(e){}
    if(r==='home')countUp();
  }

  function go(r,first){
    if(r===current)return;
    if(first||reduce||!wipe.animate){show(r);return;}
    if(busy){pending=r;return;}
    busy=true;
    wipe.style.visibility='visible';
    var ease='cubic-bezier(.7,0,.2,1)';
    wipe.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],{duration:480,easing:ease,fill:'forwards'}).finished
      .then(function(){
        show(r);
        return new Promise(function(res){setTimeout(res,140);});
      })
      .then(function(){
        return wipe.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],{duration:520,easing:ease,fill:'forwards'}).finished;
      })
      .then(function(){
        wipe.style.visibility='hidden'; wipe.getAnimations().forEach(function(a){a.cancel();});
        busy=false;
        if(pending&&pending!==current){var n=pending;pending=null;go(n);}else{pending=null;}
      })
      .catch(function(){busy=false;wipe.style.visibility='hidden';show(r);});
  }

  burger.addEventListener('click',function(){
    var open=menu.classList.toggle('open');
    burger.setAttribute('aria-expanded',String(open));
  });
  window.addEventListener('hashchange',function(){go(routeFromHash(),false);});
  go(routeFromHash(),true);

  document.querySelectorAll('.copybtn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var src=document.querySelector(btn.getAttribute('data-copy'));
      var text=src.textContent.trim(), label=btn.querySelector('em');
      function reset(){setTimeout(function(){label.textContent='Copy';},1600);}
      function fallback(){
        try{var r=document.createRange();r.selectNodeContents(src);var s=window.getSelection();s.removeAllRanges();s.addRange(r);label.textContent='Selected';reset();}catch(e){}
      }
      try{
        if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){label.textContent='Copied';reset();},fallback);}
        else fallback();
      }catch(e){fallback();}
    });
  });
})();

(function(){
  var root=document.documentElement;
  var saved=null;
  try{saved=localStorage.getItem('lang');}catch(e){}
  function setLang(lang){
    var ar=lang==='ar';
    root.lang=ar?'ar':'en';
    root.dir=ar?'rtl':'ltr';
    document.querySelectorAll('[data-en]').forEach(function(n){
      var v=n.getAttribute(ar?'data-ar':'data-en');
      if(v!==null){ if(/[<&]/.test(v)){ n.innerHTML=v; } else { n.textContent=v; } }
    });
    var t=document.getElementById('langBtn');
    if(t){ t.textContent=ar?'EN':'ع'; t.setAttribute('aria-label',ar?'Switch to English':'التبديل إلى العربية'); }
    try{localStorage.setItem('lang',lang);}catch(e){}
    paintBadge();
  }
  function paintBadge(){
    var b=document.getElementById('openBadge');
    if(!b) return;
    var ar=root.lang==='ar';
    var now=new Date();
    var day=now.getDay(); /* 0 Sun .. 5 Fri, 6 Sat */
    var mins=now.getHours()*60+now.getMinutes();
    var open, close;
    if(day===5){ open=9*60; close=23*60+30; } else { open=7*60+30; close=23*60; }
    var isOpen=mins>=open&&mins<close;
    b.className='badge '+(isOpen?'open':'closed');
    var label=isOpen?(ar?'مفتوح الآن':'Open now'):(ar?'مقفول الآن':'Closed now');
    b.lastElementChild.textContent=label;
  }
  var btn=document.getElementById('langBtn');
  if(btn){ btn.addEventListener('click',function(){ setLang(root.lang==='ar'?'en':'ar'); }); }
  setLang(saved==='ar'?'ar':'en');
  paintBadge();
  setInterval(paintBadge,60000);

  var burger=document.getElementById('burger'), nav=document.getElementById('nav');
  if(burger&&nav){
    burger.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      burger.setAttribute('aria-expanded',open?'true':'false');
    });
    nav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }); });
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href');
      var el=id.length>1?document.querySelector(id):null;
      if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
    });
  });
})();

(function(){
  var KEY='forge-lang';
  function apply(lang){
    var ar = lang==='ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    var nodes = document.querySelectorAll('[data-en]');
    for (var i=0;i<nodes.length;i++){
      var n=nodes[i], v=n.getAttribute(ar?'data-ar':'data-en');
      if(v!==null){ if(/[<&]/.test(v)){ n.innerHTML=v; } else { n.textContent=v; } }
    }
    var b=document.getElementById('lang-toggle');
    if(b){ b.textContent = ar ? 'EN' : 'ع'; b.setAttribute('aria-label', ar ? 'Switch to English' : 'التبديل إلى العربية'); }
    try{ localStorage.setItem(KEY, lang); }catch(e){}
  }
  document.addEventListener('DOMContentLoaded', function(){
    var saved='en';
    try{ saved = localStorage.getItem(KEY) || 'en'; }catch(e){}
    apply(saved);
    var b=document.getElementById('lang-toggle');
    if(b){ b.addEventListener('click', function(){
      apply(document.documentElement.lang==='ar'?'en':'ar');
    }); }
    var burger=document.getElementById('burger');
    var nav=document.getElementById('nav');
    if(burger&&nav){ burger.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open?'true':'false');
    }); }
    var links=nav?nav.querySelectorAll('a'):[];
    for(var i=0;i<links.length;i++){ links[i].addEventListener('click', function(){ nav.classList.remove('open'); }); }
  });
})();

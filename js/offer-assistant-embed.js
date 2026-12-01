// Offer Assistant tab (UAT): loads offer-assistant.html in the tab's iframe,
// sizes the iframe to its content and keeps its language in sync with the tool.
(function(){
  function curLang(){
    try{ if(typeof window.oaToolLang==='function'){ var l=window.oaToolLang(); if(l) return l; } }catch(e){}
    return document.documentElement.lang || 'es';
  }
  function init(){
    var f=document.getElementById('oaFrame'); if(!f) return;
    f.src='offer-assistant.html?embed=1&tool='+(/fijo/i.test(location.pathname)?'fixed':'mobile')+'&lang='+(curLang()==='en'?'en':'es');
    f.addEventListener('load',function(){
      try{
        var d=f.contentDocument;
        var fit=function(){ var h=d.body.offsetHeight; if(h>0) f.style.height=(h+8)+'px'; };
        if(window.ResizeObserver) new ResizeObserver(fit).observe(d.body);
        fit();
        window.oaSyncLang && window.oaSyncLang(curLang());
      }catch(e){}
    });
    window.oaSyncLang=function(l){ try{ f.contentWindow.oaSetLang(l==='en'?'en':'es'); }catch(e){} };
    new MutationObserver(function(){ window.oaSyncLang(curLang()); })
      .observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

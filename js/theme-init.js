'use strict';
function syncThemeColorMeta(mode){
  var metas=document.querySelectorAll('meta[name="theme-color"]');
  if(!metas.length)return;
  if(mode==='light'||mode==='dark'){
    var color=mode==='dark'?'#06060A':'#EEF0F3';
    metas.forEach(function(m,idx){
      if(idx===0){m.removeAttribute('media');m.setAttribute('content',color);}
      else{m.setAttribute('content',color);}
    });
  }else{
    if(metas[0]){metas[0].setAttribute('media','(prefers-color-scheme: light)');metas[0].setAttribute('content','#EEF0F3');}
    if(metas[1]){metas[1].setAttribute('media','(prefers-color-scheme: dark)');metas[1].setAttribute('content','#06060A');}
  }
}
(function(){
  var saved=localStorage.getItem('ft_theme');
  if(saved==='light'||saved==='dark'){
    document.documentElement.setAttribute('data-theme',saved);
    syncThemeColorMeta(saved);
  }
})();

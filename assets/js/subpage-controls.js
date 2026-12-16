(function(){
  var root=document.documentElement;
  var themeKey='fji-theme';
  var languageKey='fji-language';
  function applyTheme(value){
    var dark=value==='dark';
    root.classList.toggle('fji-dark',dark);
    document.body && document.body.classList.toggle('fji-dark',dark);
    var button=document.querySelector('[data-fji-theme-toggle]');
    if(button){button.setAttribute('aria-pressed',String(dark));button.textContent='◐ Black / White';}
  }
  function wrapBilingualText(){
    var content=document.querySelector('main')||document.body;
    if(!content || root.getAttribute('data-fji-language-wrapped')==='true')return;
    var walker=document.createTreeWalker(content,NodeFilter.SHOW_TEXT,{
      acceptNode:function(node){
        var parent=node.parentElement;
        if(!parent || parent.closest('script,style,noscript,code,pre,a,button,svg'))return NodeFilter.FILTER_REJECT;
        return node.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
      }
    });
    var nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(function(node){
      var parts=node.nodeValue.match(/[\u0900-\u097F][\u0900-\u097F\s.,;:!?()]*|[^\u0900-\u097F]+/gu)||[node.nodeValue];
      var fragment=document.createDocumentFragment();
      parts.forEach(function(part){
        var span=document.createElement('span');
        span.className=/[\\u0900-\\u097F]/u.test(part)?'fji-lang-hi':/[A-Za-z]/u.test(part)?'fji-lang-en':'fji-lang-shared';
        span.textContent=part;
        fragment.appendChild(span);
      });
      node.parentNode.replaceChild(fragment,node);
    });
    root.setAttribute('data-fji-language-wrapped','true');
  }
  function applyLanguage(value){
    var lang=value==='hi'?'hi':'en';
    root.setAttribute('lang',lang);
    root.classList.toggle('fji-language-hi',lang==='hi');
    root.classList.toggle('fji-language-en',lang==='en');
    document.querySelectorAll('[data-fji-en][data-fji-hi]').forEach(function(node){
      node.textContent=lang==='hi'?node.getAttribute('data-fji-hi'):node.getAttribute('data-fji-en');
    });
    var button=document.querySelector('[data-fji-language-toggle]');
    if(button){
      button.setAttribute('aria-pressed',String(lang==='hi'));
      button.setAttribute('aria-label',lang==='hi'?'View this page in English':'इस पेज को हिंदी में देखें');
      button.textContent=lang==='hi'?'View in English':'हिंदी में देखें';
    }
  }
  function initialize(){
    wrapBilingualText();
    var language='hi';
    try{language=localStorage.getItem(languageKey)||'hi';}catch(_){}
    applyLanguage(language);
    var themeButton=document.querySelector('[data-fji-theme-toggle]');
    if(themeButton)themeButton.setAttribute('aria-pressed',String(root.classList.contains('fji-dark')));
  }
  try{applyTheme(localStorage.getItem(themeKey)||'light');}catch(_){applyTheme('light');}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialize,{once:true});
  else initialize();
  document.addEventListener('click',function(event){
    var target=event.target.closest('[data-fji-theme-toggle],[data-fji-language-toggle]');
    if(!target)return;
    if(target.hasAttribute('data-fji-theme-toggle')){
      var next=root.classList.contains('fji-dark')?'light':'dark';
      try{localStorage.setItem(themeKey,next);}catch(_){}
      applyTheme(next);
      return;
    }
    var nextLang=root.getAttribute('lang')==='hi'?'en':'hi';
    try{localStorage.setItem(languageKey,nextLang);}catch(_){}
    applyLanguage(nextLang);
  });
})();
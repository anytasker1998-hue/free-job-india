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
  function applyLanguage(value){
    var lang=value==='hi'?'hi':'en';
    root.setAttribute('lang',lang);
    document.querySelectorAll('[data-fji-en][data-fji-hi]').forEach(function(node){
      node.textContent=lang==='hi'?node.getAttribute('data-fji-hi'):node.getAttribute('data-fji-en');
    });
    var button=document.querySelector('[data-fji-language-toggle]');
    if(button){button.setAttribute('aria-pressed',String(lang==='hi'));button.textContent='English / हिंदी';}
  }
  try{applyTheme(localStorage.getItem(themeKey)||'light');applyLanguage(localStorage.getItem(languageKey)||'en');}catch(_){applyTheme('light');applyLanguage('en');}
  document.addEventListener('DOMContentLoaded',function(){
    var dark=root.classList.contains('fji-dark');
    var language=root.getAttribute('lang')==='hi';
    var themeButton=document.querySelector('[data-fji-theme-toggle]');
    var languageButton=document.querySelector('[data-fji-language-toggle]');
    if(themeButton)themeButton.setAttribute('aria-pressed',String(dark));
    if(languageButton)languageButton.setAttribute('aria-pressed',String(language));
  });
  document.addEventListener('click',function(event){
    var theme=event.target.closest('[data-fji-theme-toggle]');
    if(theme){var next=root.classList.contains('fji-dark')?'light':'dark';try{localStorage.setItem(themeKey,next);}catch(_){}applyTheme(next);return;}
    var language=event.target.closest('[data-fji-language-toggle]');
    if(language){var nextLang=root.getAttribute('lang')==='hi'?'en':'hi';try{localStorage.setItem(languageKey,nextLang);}catch(_){}applyLanguage(nextLang);}
  });
})();
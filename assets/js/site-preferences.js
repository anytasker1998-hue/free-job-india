(function(){
  'use strict';
  const root=document.documentElement;
  const KEY='fji-display-mode';
  const LEGACY_THEME='fji-theme';
  const LEGACY_EYE='fji-eye-protection';
  const modes=['light','dark','eye'];
  function readMode(){
    try{
      const saved=localStorage.getItem(KEY);
      if(modes.includes(saved)) return saved;
      if(localStorage.getItem(LEGACY_EYE)==='on') return 'eye';
      if(localStorage.getItem(LEGACY_THEME)==='dark') return 'dark';
    }catch(e){}
    return 'light';
  }
  function applyMode(mode,save){
    if(!modes.includes(mode)) mode='light';
    root.classList.toggle('fji-dark-mode',mode==='dark');
    root.classList.toggle('theme-dark',mode==='dark');
    root.classList.toggle('fji-eye-care',mode==='eye');
    root.classList.toggle('eye-protection',mode==='eye');
    root.dataset.fjiMode=mode;
    if(save){
      try{
        localStorage.setItem(KEY,mode);
        localStorage.setItem(LEGACY_THEME,mode==='dark'?'dark':'light');
        localStorage.setItem(LEGACY_EYE,mode==='eye'?'on':'off');
      }catch(e){}
    }
    updateButtons(mode);
  }
  function updateButtons(mode){
    const bar=document.getElementById('fji-page-preferences');
    if(bar)bar.querySelectorAll('button[data-mode]').forEach(button=>{
      const active=button.dataset.mode===mode;
      button.setAttribute('aria-pressed',String(active));
      button.classList.toggle('active',active);
    });
    const theme=document.getElementById('themeToggle')||document.getElementById('jobThemeToggle');
    const eye=document.getElementById('eyeProtectionToggle')||document.getElementById('jobEyeToggle');
    if(theme){theme.setAttribute('aria-pressed',String(mode==='dark'));theme.textContent=mode==='dark'?'☀ Light Mode':'☾ Dark Mode';}
    if(eye){eye.setAttribute('aria-pressed',String(mode==='eye'));eye.textContent=mode==='eye'?'👁 Eye Care On':'👁 Eye Care';}
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=mode==='dark'?'#101318':mode==='eye'?'#f5f0df':'#17365d';
  }
  window.fjiSetDisplayMode=applyMode;
  function bindExistingControls(){
    const theme=document.getElementById('themeToggle')||document.getElementById('jobThemeToggle');
    const eye=document.getElementById('eyeProtectionToggle')||document.getElementById('jobEyeToggle');
    if(theme&&!theme.dataset.fjiModeBound){theme.dataset.fjiModeBound='true';theme.addEventListener('click',()=>applyMode(root.dataset.fjiMode==='dark'?'light':'dark',true));}
    if(eye&&!eye.dataset.fjiModeBound){eye.dataset.fjiModeBound='true';eye.addEventListener('click',()=>applyMode(root.dataset.fjiMode==='eye'?'light':'eye',true));}
    return !!(theme||eye);
  }
  // Load the shared visual rules on pages that use this preference controller.
  if(!document.querySelector('link[data-fji-preferences-css]')){
    const link=document.createElement('link');
    link.rel='stylesheet';
    link.href=new URL('../css/site-preferences.css',document.currentScript.src).href;
    link.dataset.fjiPreferencesCss='true';
    document.head.appendChild(link);
  }
  applyMode(readMode(),false);
  function mount(){
    if(bindExistingControls()){updateButtons(readMode());return;}
    if(document.getElementById('fji-page-preferences'))return;
    const bar=document.createElement('div');
    bar.id='fji-page-preferences';bar.setAttribute('role','group');bar.setAttribute('aria-label','Display settings');
    bar.innerHTML='<button type="button" data-mode="light" aria-pressed="false">☀ Light</button><button type="button" data-mode="dark" aria-pressed="false">☾ Dark</button><button type="button" data-mode="eye" aria-pressed="false">👁 Eye Care</button>';
    document.body.appendChild(bar);
    bar.addEventListener('click',event=>{const button=event.target.closest('button[data-mode]');if(button)applyMode(button.dataset.mode,true);});
    updateButtons(readMode());
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
  window.addEventListener('storage',event=>{
    if(event.key===KEY||event.key===LEGACY_THEME||event.key===LEGACY_EYE) applyMode(readMode(),false);
  });
})();
// Mobile nav toggle — shared across all pages
function initMenuToggle(){
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  if(!toggle || !nav) return;
  toggle.addEventListener('click', ()=>{
    nav.classList.toggle('open');
  });
}

// Language switcher — pass the page's own translations object
function initLangSwitch(translations){
  const buttons = document.querySelectorAll('.lang-switch button');
  buttons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const lang = btn.dataset.lang;
      buttons.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      document.documentElement.lang = lang;
      document.querySelectorAll('[data-i18n]').forEach(el=>{
        const key = el.dataset.i18n;
        if(translations[lang] && translations[lang][key] !== undefined){
          el.textContent = translations[lang][key];
        }
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initMenuToggle);

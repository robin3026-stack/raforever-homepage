'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const nav=$('#navigation'), menu=$('.mobile');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');menu.textContent=open?'✕':'☰'});
nav.addEventListener('click',e=>{if(e.target.closest('a')&&nav.classList.contains('open'))menu.click()});

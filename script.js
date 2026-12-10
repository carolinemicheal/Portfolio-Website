'use strict';
const root=document.documentElement;
const theme=document.getElementById('theme');
function setTheme(value){root.dataset.theme=value;theme.textContent=value==='dark'?'☼':'☾';theme.setAttribute('aria-label',value==='dark'?'Switch to light theme':'Switch to dark theme');}
try {setTheme(localStorage.getItem('cm-theme')==='light'?'light':'dark');} catch {setTheme('dark');}
theme.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';setTheme(next);try{localStorage.setItem('cm-theme',next);}catch{}});
const filters=[...document.querySelectorAll('.filter')],projects=[...document.querySelectorAll('.project')];
filters.forEach(button=>button.addEventListener('click',()=>{const category=button.dataset.filter;filters.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});let visible=0;projects.forEach(p=>{p.hidden=category!=='all'&&p.dataset.category!==category;if(!p.hidden)visible++;});document.getElementById('filter-status').textContent=`${visible} projects shown`;}));
document.getElementById('year').textContent=String(new Date().getFullYear());

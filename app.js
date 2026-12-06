const button=document.getElementById('language');
function setLanguage(zh){document.body.classList.toggle('zh',zh);document.documentElement.lang=zh?'zh-CN':'en';button.textContent=zh?'EN':'中文';button.setAttribute('aria-label',zh?'Switch to English':'切换到中文');try{localStorage.setItem('ivy-language',zh?'zh':'en')}catch{}}
button.addEventListener('click',()=>setLanguage(!document.body.classList.contains('zh')));
try{setLanguage(localStorage.getItem('ivy-language')==='zh')}catch{}
const menu=document.getElementById('menu-toggle'),nav=document.getElementById('primary-nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});

const contactDialog=document.getElementById('email-options');
let contactOpener=null;
document.querySelectorAll('[data-contact-open]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();contactOpener=link;contactDialog.showModal();}));
document.querySelector('[data-contact-close]').addEventListener('click',()=>contactDialog.close());
contactDialog.addEventListener('close',()=>{document.getElementById('contact-copy-status').textContent='';document.getElementById('manual-copy-wrap').hidden=true;document.getElementById('manual-copy-email').value='';contactOpener?.focus();});
document.getElementById('copy-contact-email').addEventListener('click',async()=>{
 const address='qiongluo3-c@my.cityu.edu.hk';
 const status=document.getElementById('contact-copy-status');
 const zh=document.body.classList.contains('zh');
 try{await navigator.clipboard.writeText(address);status.textContent=zh?'邮箱已复制，可粘贴到邮件收件人栏。':'Email copied. Paste it into the recipient field.';}
 catch{const wrap=document.getElementById('manual-copy-wrap');const input=document.getElementById('manual-copy-email');wrap.hidden=false;input.value=address;input.focus();input.select();status.textContent=zh?'浏览器未允许自动复制，请手动复制下方地址。':'Automatic copying was blocked. Please copy the address below.';}
});

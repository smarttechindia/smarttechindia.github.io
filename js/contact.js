(()=>{
const email='smart.tech.technician@gmail.com', form=document.querySelector('#contactForm'), status=document.querySelector('#formStatus'), submit=form.querySelector('[type=submit]');
form.addEventListener('submit',async e=>{e.preventDefault();if(submit.disabled)return;submit.disabled=true;status.textContent='Sending your message…';try{const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!r.ok)throw Error('Submission failed');form.reset();status.textContent='Message sent successfully. Thank you for contacting us.';}catch{status.textContent='Could not confirm delivery. Please try again later or contact us by email.';}finally{submit.disabled=false;}});
async function copy(value,out){try{await navigator.clipboard.writeText(value);out.textContent='Copied successfully.'}catch{out.textContent='Copy unavailable. Please copy manually.'}}
document.querySelector('#copyEmail').onclick=()=>copy(email,document.querySelector('#copyStatus'));
document.querySelector('#copyMessage').onclick=()=>{const d=new FormData(form);copy(['name','email','application','topic','subject','message'].map(k=>k+': '+d.get(k)).join('\n'),status)};
fetch('data/apps.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(apps=>{const select=document.querySelector('#application');for(const a of apps){if([...select.options].some(o=>o.value===a.name))continue;const o=document.createElement('option');o.textContent=a.name;select.insertBefore(o,select.lastElementChild)}}).catch(()=>{});
})();

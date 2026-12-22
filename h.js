window.__B='https://raw.githubusercontent.com/Tafa-Dcreator/hng-task-1/fiverr-portfolio-temp/';
window.__S=ms=>new Promise(r=>setTimeout(r,ms));
window.__setV=(el,v)=>{const p=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};
window.__btn=t=>[...document.querySelectorAll('button')].find(b=>b.innerText.trim()===t);
window.__cnt=()=>document.querySelectorAll('button[aria-label=Delete]').length;
window.__clear=async()=>{for(let i=0;i<8&&__cnt();i++){document.querySelector('button[aria-label=Delete]').click();await __S(500);}return __cnt();};
window.__up=async(k)=>{const J=await (await fetch(__B+'data.json?'+Date.now())).json();const n=J.files[k];const dt=new DataTransfer();for(const f of n){const b=await (await fetch(__B+k+'/'+f+'?'+Date.now())).blob();dt.items.add(new File([b],k+'-'+f,{type:f.endsWith('mp4')?'video/mp4':'image/jpeg'}));}const inp=document.querySelector('input[type=file]');inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));return n.length;};
window.__pick=t=>{const e=[...document.querySelectorAll('label,li,[role=option]')].find(e=>e.textContent.trim()===t);if(e){e.click();return true}return false;};

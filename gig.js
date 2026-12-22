window.S=ms=>new Promise(r=>setTimeout(r,ms));
window.mk=async(p,name)=>{const b=await (await fetch(window.__U+p)).blob();return new File([b],name,{type:p.endsWith('mp4')?'video/mp4':'image/jpeg'});};
window.put=(inp,files)=>{const d=new DataTransfer();files.forEach(f=>d.items.add(f));inp.files=d.files;inp.dispatchEvent(new Event('change',{bubbles:true}));};
window.state=()=>{const t=document.body.innerText;const a=t.indexOf('Images (up to 3)');return [t.slice(a,t.indexOf('Documents (up to 2)')),[...document.querySelectorAll('.portfolio-image')].map(e=>e.style.backgroundImage.slice(-120)),[...document.querySelectorAll('input[type=file]')].map(i=>i.id)];};

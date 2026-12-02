 
(()=>{fetch('/partners/_api/me',{credentials:'same-origin',cache:'no-store'}).then(r=>{if(r.status===401||r.status===403)location.replace('/partners/hub?next='+encodeURIComponent(location.pathname));}).catch(()=>{});
const so=document.getElementById('ph-signout');if(so)so.addEventListener('click',async()=>{try{await fetch('/partners/_api/logout',{method:'POST',credentials:'same-origin'});}catch(e){}location.replace('/partners/hub');});})();

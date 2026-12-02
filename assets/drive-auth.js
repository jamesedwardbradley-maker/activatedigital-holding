 
(function(){
  var q=new URLSearchParams(location.search),ok=q.get('drive')==='connected';
  try{if(window.opener)window.opener.postMessage({type:'drive-auth',drive:q.get('drive')||'',reason:q.get('reason')||''},location.origin);}catch(e){}
  window.close();
})();

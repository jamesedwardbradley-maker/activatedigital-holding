
 
(function(){
  var ct=document.getElementById("adCt"); if(!ct)return;
  var form=document.getElementById("adCtForm"),
      fb=document.getElementById("adCtFb"),
      btn=document.getElementById("adCtSend"),
      lab=btn?btn.querySelector(".ad-ct-send-t"):null;
  var CONTACT_EMAIL=["hi","activatedigital.ai"].join("@"), DEFAULT_INTEREST="Just saying hi";
  var INTEREST=DEFAULT_INTEREST, sending=false, ret=null, heldScroll="", closeT=0;
  var FOCUS='button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])';
  var chips=[].slice.call(ct.querySelectorAll(".ad-ct-chip"));

  function focusables(){
    return [].filter.call(ct.querySelectorAll(FOCUS),function(el){return !el.disabled&&el.offsetParent!==null;});
  }
  function trap(e){
    if(e.key==="Escape"||e.key==="Esc"){e.preventDefault();close();return;}
    if(e.key!=="Tab")return;
    var f=focusables(); if(!f.length)return;
    var a=f[0], z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
  }
  function rest(){
    ct.classList.remove("is-sent");
    if(fb){fb.hidden=true;fb.innerHTML="";}
    ["adCtF-name","adCtF-email","adCtF-msg"].forEach(function(id){
      var el=document.getElementById(id); if(el)el.classList.remove("bad");
    });
    try{form.reset();}catch(e){}
    INTEREST=DEFAULT_INTEREST;
    chips.forEach(function(c){c.classList.toggle("on",c.getAttribute("data-v")===DEFAULT_INTEREST);});
    sending=false; if(btn)btn.disabled=false; if(lab)lab.textContent="Send";
  }
  function open(trigger){
    clearTimeout(closeT); rest();
    var want=trigger&&trigger.getAttribute("data-ct-interest"),note=trigger&&trigger.getAttribute("data-ct-msg");
    if(want){INTEREST=want;chips.forEach(function(c){c.classList.toggle("on",c.getAttribute("data-v")===want);});}
    if(note){var tm=document.getElementById("adCtIn-msg");if(tm)tm.value=note+" ";}
    ret=trigger||null;
    ct.hidden=false; ct.classList.add("is-on");
    heldScroll=document.body.style.overflow; document.body.style.overflow="hidden";
    document.addEventListener("keydown",trap,true);
    requestAnimationFrame(function(){
      ct.classList.add("is-in");
      var n=document.getElementById("adCtIn-name");
      if(n){try{n.focus({preventScroll:true});}catch(e){}}
    });
  }
  function close(){
    clearTimeout(closeT);
    ct.classList.remove("is-on","is-in"); ct.hidden=true;
    document.body.style.overflow=heldScroll;
    document.removeEventListener("keydown",trap,true);
    var t=ret; ret=null;
    if(t){try{t.focus({preventScroll:true});}catch(e){}}
  }
  function bad(id,on){var el=document.getElementById(id); if(el)el.classList.toggle("bad",on);}
  function mailtoHref(n,e,m){
    var subj="ActivateDigital enquiry: "+INTEREST;
    var body=["Interest: "+INTEREST,"Name: "+n,"Email: "+e,"","Message:",m].join("\n");
    return "mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
  }
  function send(){
    if(sending)return;
    var n=(document.getElementById("adCtIn-name").value||"").trim(),
        e=(document.getElementById("adCtIn-email").value||"").trim(),
        m=(document.getElementById("adCtIn-msg").value||"").trim(),
        okE=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    bad("adCtF-name",!n); bad("adCtF-email",!okE); bad("adCtF-msg",!m);
    if(!n||!okE||!m){
      var first=ct.querySelector(".ad-ct-fld.bad input,.ad-ct-fld.bad textarea");
      if(first)first.focus();
      return;
    }
    if(fb){fb.hidden=true;fb.innerHTML="";}
    sending=true; btn.disabled=true; if(lab)lab.textContent="Sending\u2026";
    var base=(window.AD_API_BASE||"");
    var payload=JSON.stringify({email:e,name:n,interest:INTEREST,message:m,src:"home_contact_modal",ua:navigator.userAgent});
    var done=function(ok){
      sending=false; btn.disabled=false; if(lab)lab.textContent="Send";
      if(!ok){
        if(fb){
          fb.innerHTML='We could not send your message just now, so nothing was sent. Send it to us directly: <a href="'+mailtoHref(n,e,m)+'">email '+CONTACT_EMAIL+"</a>.";
          fb.hidden=false;
        }
        return;
      }
      ct.classList.add("is-sent");
      var t=document.getElementById("adCtThanks");
      if(t){try{t.focus({preventScroll:true});}catch(x){}}
      closeT=setTimeout(close,1700);
    };
    var ctl,to; try{ctl=new AbortController(); to=setTimeout(function(){try{ctl.abort();}catch(x){}},12000);}catch(x){}
    done(false);
  }

  chips.forEach(function(c){
    c.addEventListener("click",function(){
      chips.forEach(function(x){x.classList.remove("on");});
      c.classList.add("on"); INTEREST=c.getAttribute("data-v");
    });
  });
  form.addEventListener("submit",function(e){e.preventDefault();send();});
  document.getElementById("adCtX").addEventListener("click",close);
  [].forEach.call(ct.querySelectorAll("[data-ct-dismiss]"),function(el){el.addEventListener("click",close);});
  [].forEach.call(document.querySelectorAll("[data-ct-open]"),function(b){
    b.addEventListener("click",function(){open(b);});
  });
})();

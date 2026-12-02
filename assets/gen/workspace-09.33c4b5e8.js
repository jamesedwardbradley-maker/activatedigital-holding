
 
 
(function(){
  var all=[].slice.call(document.querySelectorAll(".gt-f"));
  if(!all.length)return;
  var up=null;
   
  var seen=[];
  function key(f){return "ad_flash_"+(f.getAttribute("data-flash")||"x");}
  function spent(f){try{return sessionStorage.getItem(key(f))==="1";}catch(e){return false;}}
  function hide(f,remember){
    if(!f)return;
    if(f.classList.contains("gt-f-swap")){
       
      f.classList.remove("gt-f-swap");
      void f.offsetWidth;
    }
    f.classList.remove("is-in");
    if(up===f)up=null;
    setTimeout(function(){if(!f.classList.contains("is-in"))f.hidden=true;},260);
    if(remember){try{sessionStorage.setItem(key(f),"1");}catch(e){}}
    if(!document.querySelector(".gt-f.is-in"))document.documentElement.classList.remove("gt-flash-on");
  }
  function show(f){
    if(spent(f)||up===f)return;
    var prev=up;
    if(prev){
      prev.classList.remove("is-in","gt-f-swap");
      prev.hidden=true;
      f.classList.add("gt-f-swap");
    }
    up=f; f.hidden=false;
    document.documentElement.classList.add("gt-flash-on");
     
    void f.offsetWidth;
    f.classList.add("is-in");
  }
  all.forEach(function(f){
    var b=f.querySelector(".gt-f-b"), x=f.querySelector(".gt-f-x"), go=f.getAttribute("data-flash-go");
     
    if(b)b.addEventListener("click",function(){hide(f,true);if(go)location.href=go;});
    if(x)x.addEventListener("click",function(){hide(f,true);});

    var cls=f.getAttribute("data-flash-class");
    if(cls){
       
      var arm=function(){
        if(document.documentElement.classList.contains(cls)){
          setTimeout(function(){if(document.documentElement.classList.contains(cls))show(f);},900);
        } else if(up===f){ hide(f,false); }
      };
      arm();
      try{new MutationObserver(arm).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});}catch(e){}
      return;
    }
    var host=f.getAttribute("data-flash-watch");
    host=host?document.querySelector(host):null;
    if(!host||!window.IntersectionObserver)return;
    var t=0, rt=0;
    new IntersectionObserver(function(en){
      en.forEach(function(e){
        clearTimeout(t); clearTimeout(rt);
        var i = seen.indexOf(f);
        if(e.isIntersecting){
          if(i < 0)seen.push(f);
          t=setTimeout(function(){show(f);},120);
          return;
        }
        if(i >= 0)seen.splice(i, 1);
         
        rt=setTimeout(function(){if(up===f&&!seen.length)hide(f,false);},60);
      });
    },{threshold:0.35}).observe(host);
  });
  document.addEventListener("keydown",function(e){
    if((e.key==="Escape"||e.key==="Esc")&&up)hide(up,true);
  });
})();

(function(){
  var g=document.getElementById("locked"); if(!g)return;
  var armed=false;
  function arm(){ if(armed||g.classList.contains("hide"))return; armed=true; g.classList.add("gk-run"); }
  arm();
  try{new MutationObserver(arm).observe(g,{attributes:true,attributeFilter:["class"]});}catch(e){}
})();

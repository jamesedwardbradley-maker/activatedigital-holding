 
(function(){try{var m=/[?&]ui=(v1|v2)\b/.exec(location.search);if(m){document.cookie='ad_ui='+m[1]+'; path=/; max-age=31536000; samesite=lax';document.cookie='ui='+m[1]+'; path=/; max-age=31536000; samesite=lax';}
 
var here=location.pathname+location.search+location.hash; 
var bare=/^\/workspace\/?$/.test(location.pathname)&&!location.hash&&!/[?&](?!(?:ui|home|theme)=)[^=&]+=/.test(location.search);
var DEFAULT_V2=true; 
var off=m?m[1]==='v1':/(?:^|;\s*)(?:ad_ui|ui)=v1(?:;|$)/.test(document.cookie);
var hint=false;try{hint=localStorage.getItem('ad_v2_member')==='1';if(!hint){for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('firebase:authUser:')===0){var u=JSON.parse(localStorage.getItem(k)||'null');if(u&&u.uid){hint=true;break;}}}}}catch(e){} 
var on=m&&m[1]==='v2'?true:(off?false:(DEFAULT_V2?hint:/(?:^|;\s*)(?:ad_ui|ui)=v2(?:;|$)/.test(document.cookie)));
var fl=function(q,c){var x=new RegExp('[?&]'+q+'=([a-z0-9]+)').exec(location.search);if(x){document.cookie=c+'='+x[1]+'; path=/; max-age=31536000; samesite=lax';return x[1];}var y=new RegExp('(?:^|;\\s*)'+c+'=([a-z0-9]+)').exec(document.cookie);return y?y[1]:'';};
var home=fl('home','ad_home')!=='0',theme=fl('theme','ad_theme')!=='v2'; 
function load(){if(window.__ws_v2)return;window.__ws_v2=1;document.documentElement.classList.add('ui-v2');
window.__WS_NAMES=true;if(home)window.__WS_HOME=true;if(theme)document.documentElement.classList.add('ui-b');
['/assets/ws-v2-tokens.css?v=8074a8fc','/assets/ws-v2.css?v=542ad470','/assets/ws-v2-layout.css?v=9a4a092d'].concat(theme?['/assets/ws-v2-b.css?v=6da324a2']:[],home?['/assets/ws-v2-home.css?v=4bcfac31']:[]).forEach(function(h){var l=document.createElement('link');l.rel='stylesheet';l.href=h;document.head.appendChild(l);});
var s=document.createElement('script');s.src='/assets/ws-v2.js?v=ba07037a';s.defer=true;document.head.appendChild(s);}
if(on)load();
else if(DEFAULT_V2&&!off){var t=0,iv=setInterval(function(){var A=window.SignalAuth;if(A&&A.onChange){clearInterval(iv);A.onChange(function(u){if(u){try{localStorage.setItem('ad_v2_member','1');}catch(e){}
 
if(!window.__ws_v2){try{if(!sessionStorage.getItem('ad_v2_landed')){sessionStorage.setItem('ad_v2_landed','1');var landing=bare?'/workspace'+location.search:here,target=new URL(landing,location.href); if(target.hash&&target.pathname===location.pathname&&target.search===location.search)location.reload();else location.replace(landing);return;}}catch(e){}}
load();}});}else if(++t>80){clearInterval(iv);}},150);}
}catch(e){}})();

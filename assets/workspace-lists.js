 
(function(){
   
  var WORDS={
    published:'Published',
    complete:'complete',
    unbuilt:'not yet built',
    sortBy:'Sort by',
    ascending:'ascending',
    descending:'descending',
    columns:{name:'Product',category:'Category',id:'Identifier',status:'Status',
             complete:'Complete',updated:'Updated',readiness:'Readiness',alerts:'Alerts',
             claims:'Claims'}
  };
  var MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
   
  var FIRST={name:'asc',category:'asc',id:'asc'};
  var DEFAULT={key:'updated',dir:'desc'};
  var held={};

  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function pad(n){return (n<10?'0':'')+n;}
  function instant(iso){var t=Date.parse(iso||'');return isNaN(t)?null:t;}
   
  function stamp(iso){
    var t=instant(iso);if(t===null)return '';
    var d=new Date(t);
    return d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear()+', '+pad(d.getHours())+':'+pad(d.getMinutes());
  }
  function day(iso){
    var t=instant(iso);if(t===null)return '';
    var d=new Date(t);
    return d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear();
  }

   
  function status(r){
    r=r||{};
    if(r.published){
      var when=stamp(r.published_at);
      return '<span class="stpill is-pub">'+esc(WORDS.published)+(when?' &middot; '+esc(when):'')+'</span>';
    }
    if(typeof r.percent==='number')
      return '<span class="stpill"><b>'+r.percent+'%</b> '+esc(WORDS.complete)+'</span>';
    return '<span class="stpill is-none">'+esc(WORDS.unbuilt)+'</span>';
  }
   
  function rank(r){
    r=r||{};
    if(r.published)return 1e15+(instant(r.published_at)||0);
    return typeof r.percent==='number'?r.percent:null;
  }

  function state(list){return held[list]||(held[list]={key:DEFAULT.key,dir:DEFAULT.dir});}
  function choose(list,key){
    var s=state(list);
    if(s.key===key)s.dir=(s.dir==='asc'?'desc':'asc');
    else{s.key=key;s.dir=FIRST[key]||'desc';}
    return s;
  }
   
  function order(list,rows,values){
    var s=state(list),get=values[s.key];
    if(!get)return rows.slice();
    var sign=s.dir==='asc'?1:-1;
    return rows.map(function(row,i){return {row:row,i:i,v:get(row)};}).sort(function(a,b){
      var an=(a.v==null||a.v===''),bn=(b.v==null||b.v==='');
      if(an||bn)return an===bn?a.i-b.i:(an?1:-1);
      var c=(typeof a.v==='string'||typeof b.v==='string')?
        String(a.v).localeCompare(String(b.v),undefined,{sensitivity:'base',numeric:true}):(a.v-b.v);
      return c?sign*c:a.i-b.i;
    }).map(function(x){return x.row;});
  }
   
  function title(list,key,label,cls){
    var s=state(list),on=s.key===key,dir=on?s.dir:'';
    var said=on?(dir==='asc'?'ascending':'descending'):'none';
    var words=label||WORDS.columns[key]||key;
    return '<span class="ls-col'+(cls?' '+cls:'')+(on?' is-on':'')+'" role="columnheader" aria-sort="'+said+'">'+
      '<button type="button" class="ls-btn" data-sort="'+esc(key)+'" aria-label="'+esc(WORDS.sortBy+' '+words+
      (on?', '+(dir==='asc'?WORDS.ascending:WORDS.descending):''))+'">'+esc(words)+
      '<span class="ls-arrow'+(dir?' is-'+dir:'')+'" aria-hidden="true"></span></button></span>';
  }
  function header(list,columns,cls){
    return '<div class="ls-head'+(cls?' '+cls:'')+'" role="row">'+columns.map(function(c){
      return c.key?title(list,c.key,c.label,c.cls):'<span class="ls-col ls-blank'+(c.cls?' '+c.cls:'')+'" aria-hidden="true"></span>';
    }).join('')+'</div>';
  }
  function wire(host,list,repaint){
    if(!host)return;
    Array.prototype.forEach.call(host.querySelectorAll('.ls-btn[data-sort]'),function(b){
      b.addEventListener('click',function(e){
        e.preventDefault();e.stopPropagation();
        choose(list,b.getAttribute('data-sort'));
        repaint(b.getAttribute('data-sort'));
      });
    });
  }

  window.ADLists={WORDS:WORDS,stamp:stamp,day:day,instant:instant,status:status,rank:rank,
    state:state,choose:choose,order:order,header:header,title:title,wire:wire};
})();

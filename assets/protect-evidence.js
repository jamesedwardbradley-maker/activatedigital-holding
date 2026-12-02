 
(function () {
  'use strict';
  var views=window.ADProtectViews, actions=window.ADProtectActions, priorInput=window.ADProtectViewInput;
  function form(s,key) {return s.forms[key] || (s.forms[key]={});}
  function details(s,value) {return '<details><summary>'+s.esc(s.word('evidence'))+'</summary><pre>'+s.esc(JSON.stringify(value,null,2))+'</pre></details>';}
  function field(s,key,name,value,type,attrs) {return s.field(key,'<input name="'+name+'" type="'+type+'" value="'+s.esc(value || '')+'"'+(attrs || '')+'>');}
  function checkbox(s,key,name,checked) {
    var label=s.word(key);return label?'<label class="pt-choice pt-attestation"><input type="checkbox" name="'+name+'"'+(checked?' checked':'')+'><span>'+s.esc(label)+'</span></label>':'';
  }
  function observations(s,items,selected) {
    if (!Array.isArray(items)) return s.text('p','service_unavailable','pt-help');
    if (!items.length) return s.text('p','no_observations','pt-empty');
    return '<ul class="pt-records">'+items.map(function (o) {
      var summary='<span>'+s.esc(o.site_ref)+'<time class="pt-observed">'+s.esc(o.occurred_at)+'</time></span>';
      return '<li>'+(selected?'<label class="pt-unit-select"><input type="checkbox" data-observation="'+s.esc(o.id)+'"'+(selected[o.id]?' checked':'')+'>'+summary+'</label>':summary)+
        '<span class="pt-help">'+s.esc(s.word('received_at'))+' '+s.esc(o.received_at)+'</span>'+details(s,o)+'</li>';
    }).join('')+'</ul>';
  }
  function health(s) {var h=s.status.collector_health;return s.panel('collector_health',typeof h==='string'?s.text('p','collector_'+h,'pt-help'):s.text('p','service_unavailable','pt-help'));}
  function reviewEvidence(s,items) {
    if(!Array.isArray(items))return s.text('p','service_unavailable','pt-help');
    var operator=items.filter(function(e){return e.kind!=='activity_evaluation';}), activity=items.filter(function(e){return e.kind==='activity_evaluation';});
    return (operator.length || !items.length?observations(s,operator):'')+
      (activity.length?(window.ADProtectActivity?ADProtectActivity.evidence(s,activity):s.text('p','service_unavailable','pt-help')):'');
  }
  views.reviews=function (s) {
    var list=s.status.reviews;
    return health(s)+s.panel('reviews',!Array.isArray(list)?s.text('p','service_unavailable','pt-help'):list.length?'<ul class="pt-records">'+list.map(function (r) {
      var target=r.target, identity=target?(target.kind==='product'?target.product_ref.native_id:target.unit_id):r.unit_id;
      return '<li><span class="pt-mono">'+(target?s.text('b',target.kind==='product'?'anomaly_shared_code':'anomaly_unit_code'):'')+s.esc(identity)+'</span>'+s.button('open_review','open-review',false,!s.permitted('review'),' data-id="'+s.esc(r.id)+'"')+'</li>';
    }).join('')+'</ul>':'<div class="pt-empty-state">'+s.icon('review')+s.text('p','no_reviews','pt-empty')+'</div>');
  };
  views.observation=function (s) {
    var f=form(s,'observation:'+s.historyData.unit.id), sites=s.status.sites || [], timezone=Intl.DateTimeFormat().resolvedOptions().timeZone;
    var options='<option value=""></option>'+sites.map(function (site) {return '<option value="'+s.esc(site.id)+'"'+(f.site===site.id?' selected':'')+'>'+s.esc(site.name)+'</option>';}).join('');
    return s.panel('record_observation','<p class="pt-product pt-mono">'+s.esc(s.historyData.unit.serial)+'</p>'+s.text('p','observation_help','pt-help')+
      (f.intent && !s.busy?s.text('p','operation_failed','pt-help'):'')+'<form data-pt-form="observation"><fieldset'+(f.intent?' disabled':'')+'>'+s.field('site','<select name="site">'+options+'</select>')+
      field(s,'occurred_at','occurred',f.occurred,'datetime-local',' step="1"')+'<p class="pt-help">'+s.esc(timezone)+'</p>'+
      field(s,'time_uncertainty','uncertainty',f.uncertainty,'number',' min="0" step="any"')+
      checkbox(s,'offline','offline',f.offline)+checkbox(s,'physical_attestation','attestation',f.attestation)+'</fieldset>'+
      '<div class="pt-actions">'+s.button('back','back-history')+s.button(f.intent?'retry':'record_observation','record-observation',true,!observationValid(f))+'</div></form>');
  };
  function observationValid(f) {return f.site && f.occurred && Number.isFinite(new Date(f.occurred).getTime()) && f.uncertainty!==undefined && f.uncertainty!=='' && Number.isFinite(Number(f.uncertainty)) && Number(f.uncertainty)>=0 && f.attestation;}
  views['create-review']=function (s) {
    var d=s.historyData, f=form(s,'review:'+d.unit.id), evidence=d.observations, picked=f.selected || {};
    return s.panel('review_evidence','<p class="pt-product pt-mono">'+s.esc(d.unit.serial)+'</p>'+s.text('p','observation_help','pt-help')+
      (f.intent && !s.busy?s.text('p','operation_failed','pt-help'):'')+'<form data-pt-form="review"><fieldset'+(f.intent?' disabled':'')+'>'+observations(s,evidence,picked)+(d.observations_cursor?s.button('more_observations','more-observations'):'')+s.field('reason','<textarea name="reason" rows="3">'+s.esc(f.reason || '')+'</textarea>')+'</fieldset>'+
      '<div class="pt-actions">'+s.button('back','back-history')+s.button(f.intent?'retry':'open_review','create-review',true,!f.reason || !Object.values(picked).some(Boolean))+'</div></form>');
  };
  views.review=function (s) {
    var r=s.review, f=form(s,'review-action:'+r.id), opts='<option value=""></option>';
    ['dismiss','reopen','correct','record_concern'].forEach(function (a) {var w=s.word(a);if(w)opts+='<option value="'+a+'"'+(f.action===a?' selected':'')+'>'+s.esc(w)+'</option>';});
    var history=Array.isArray(r.actions)?'<ol class="pt-history">'+r.actions.map(function (a) {
      return '<li><time>'+s.esc(a.recorded_at)+'</time>'+(a.body && a.body.action?s.text('b',a.body.action):s.text('b','action_'+a.kind))+(a.body && a.body.note?'<p>'+s.esc(a.body.note)+'</p>':'')+details(s,a)+'</li>';
    }).join('')+'</ol>':s.text('p','service_unavailable','pt-help');
    return s.panel('review_evidence',s.text('p',r.target?'anomaly_source_separation':'observation_help','pt-help')+s.text('p','state_'+r.state,'pt-product')+'<p>'+s.esc(r.reason)+'</p>'+reviewEvidence(s,r.evidence)+
      (f.intent && !s.busy?s.text('p','operation_failed','pt-help'):'')+'<form data-pt-form="review-action"><fieldset'+(f.intent?' disabled':'')+'>'+s.field('action','<select name="action">'+opts+'</select>')+s.field('note','<textarea name="note" rows="3">'+s.esc(f.note || '')+'</textarea>')+'</fieldset>'+
      '<div class="pt-actions">'+s.button(f.intent?'retry':'save','save-review',true,!f.action || !f.note || !s.permitted('review'))+s.button('refresh','refresh-review')+'</div></form>')+
      s.panel('history',history+details(s,{id:r.id,version:r.version,unit_id:r.unit_id,target:r.target}));
  };
  actions['more-observations']=function (s) {s.run(function () {return s.client.get('history',{unit_id:s.historyData.unit.id,observations_cursor:s.historyData.observations_cursor});},function (d) {
    if(!Array.isArray(d.observations))throw {status:503,code:'invalid_response'};
    var known=new Set(s.historyData.observations.map(function (o) {return o.id;}));
    s.historyData.observations=s.historyData.observations.concat(d.observations.filter(function (o) {return !known.has(o.id);}));s.historyData.observations_cursor=d.observations_cursor;
  });};
  actions['prepare-observation']=function (s) {s.page='observation';s.draw();};
  actions['prepare-review']=function (s) {s.page='create-review';s.draw();};
  actions['back-history']=function (s) {s.page='history';s.draw();};
  actions['record-observation']=function (s) {
    var unit=s.historyData.unit, f=form(s,'observation:'+unit.id);if (!observationValid(f)) return;
    var body={unit_id:unit.id,site_ref:f.site,occurred_at:new Date(f.occurred).toISOString(),
      time_uncertainty_seconds:Number(f.uncertainty),offline:f.offline===true,attestation:'physical_unit_checked'};
    if (f.intent && f.intentBody) body=JSON.parse(f.intentBody);
    body.event_id=s.newIntent(f,body);
    s.submit('observations',body,function () {f.intent='';f.attestation=false;s.remember();s.page='history';
      setTimeout(function () {s.open('history','history',{unit_id:unit.id},'historyData');},0);
    },body.event_id);
  };
  actions['create-review']=function (s) {
    var f=form(s,'review:'+s.historyData.unit.id), body={unit_id:s.historyData.unit.id,reason:f.reason,
      evidence_ids:(s.historyData.observations || []).filter(function (o) {return f.selected && f.selected[o.id];}).map(function (o) {return o.id;})};
    if (f.intent && f.intentBody) body=JSON.parse(f.intentBody);
    s.submit('reviews',body,function (d) {s.review=d.review || d;s.page='review';f.selected={};f.intent='';s.remember();},s.newIntent(f,body));
  };
  actions['open-review']=function (s,b) {s.open('review','review',{id:b.dataset.id},'review');};
  actions['refresh-review']=function (s) {s.open('review','review',{id:s.review.id},'review');};
  actions['save-review']=function (s) {
    var f=form(s,'review-action:'+s.review.id), body={review_id:s.review.id,expected_version:s.review.version,action:f.action,note:f.note};
    if (f.intent && f.intentBody) body=JSON.parse(f.intentBody);
    s.submit('review-actions',body,function (d) {s.review=d.review || d;f.action='';f.note='';f.intent='';s.remember();},s.newIntent(f,body));
  };
  window.ADProtectViewInput=function (s,el) {
    if (el.dataset.observation) {var f=form(s,'review:'+s.historyData.unit.id);f.selected=f.selected || {};f.selected[el.dataset.observation]=el.checked;s.remember();s.draw();var replaced=s.root.querySelector('[data-observation="'+el.dataset.observation+'"]');if(replaced)replaced.focus();return;}
    var parent=el.closest('[data-pt-form]'), type=parent && parent.dataset.ptForm;
    if (['observation','review','review-action'].indexOf(type)<0) return priorInput(s,el);
    var id=type==='review-action'?s.review.id:s.historyData.unit.id, state=form(s,type+':'+id);
    state[el.name]=el.type==='checkbox'?el.checked:el.value;s.remember();s.redrawField(el);
  };
})();

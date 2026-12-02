(function () {
  'use strict';
  var views=window.ADProtectViews, actions=window.ADProtectActions, priorInput=window.ADProtectViewInput;
  function object(value) {return value && typeof value==='object' && !Array.isArray(value);}
  function numeric(value) {return value===null || typeof value==='number' && Number.isFinite(value);}
  function validRecord(held) {
    var r=held && held.receipt, t=r && r.target;
    return !!(held && held.kind==='activity_evaluation' && typeof held.id==='string' && object(r) &&
      object(t) && ['product','unit'].includes(t.kind) && object(t.product_ref) &&
      ['engine','category','native_id'].every(function(k){return typeof t.product_ref[k]==='string';}) &&
      (t.kind==='product' || typeof t.unit_id==='string') && object(r.window) &&
      typeof r.window.start==='string' && typeof r.window.end==='string' && typeof r.as_of==='string' &&
      object(r.policy) && typeof r.policy.id==='string' && object(r.evaluator) && typeof r.evaluator.version==='string' &&
      object(r.baseline) && Array.isArray(r.baseline.volume_window_ids) && Array.isArray(r.baseline.country_window_ids) &&
      Array.isArray(r.context_refs) && Array.isArray(r.cues) && r.cues.every(function(c){
        return object(c) && ['volume','country_mix'].includes(c.kind) && object(c.metrics) &&
          ['candidate','contextualised','not_triggered','inconclusive','unavailable'].includes(c.state) &&
          (c.kind==='volume'?numeric(c.metrics.current_count) && numeric(c.metrics.baseline_median):
            numeric(c.metrics.current_share) && numeric(c.metrics.baseline_upper_share_median));
      }) && (r.current===null || object(r.current) && object(r.current.counts)));
  }
  function checked(data) {
    if(!data || !Array.isArray(data.evidence) || !data.evidence.every(validRecord))throw {status:503,code:'invalid_response'};
    return data;
  }
  function details(s,value) {return '<details><summary>'+s.esc(s.word('evidence'))+'</summary><pre>'+s.esc(JSON.stringify(value,null,2))+'</pre></details>';}
  function fact(s,key,value) {
    if(value===null || value===undefined)return '';
    var label=s.word(key);return label?'<div><dt>'+s.esc(label)+'</dt><dd>'+s.esc(value)+'</dd></div>':'';
  }
  function percent(value) {return value===null || value===undefined?null:new Intl.NumberFormat(undefined,{style:'percent',maximumFractionDigits:2}).format(value);}
  function targetText(s,target) {
    return s.text('p',target.kind==='product'?'anomaly_shared_code':'anomaly_unit_code','pt-help')+
      '<p class="pt-mono">'+s.esc(target.kind==='product'?target.product_ref.native_id:target.unit_id)+'</p>';
  }
  function cue(s,c,baseline) {
    var m=c.metrics, body=s.text('h4','anomaly_'+c.kind)+(c.country?'<p class="pt-mono">'+s.esc(c.country)+'</p>':'')+
      s.text('p','anomaly_'+c.state,'pt-help');
    body+='<dl class="pt-facts">'+fact(s,'anomaly_baseline',(c.kind==='volume'?baseline.volume_window_ids:baseline.country_window_ids).length)+(c.kind==='volume'?
      fact(s,'anomaly_current_count',m.current_count)+fact(s,'anomaly_baseline_count',m.baseline_median):
      fact(s,'anomaly_current_share',percent(m.current_share))+fact(s,'anomaly_baseline_upper_share',percent(m.baseline_upper_share_median)))+'</dl>';
    return '<section class="pt-activity-cue">'+body+details(s,{metrics:m,thresholds:c.thresholds,comparisons:c.comparisons,uncertainty:c.uncertainty,reason_codes:c.reason_codes})+'</section>';
  }
  function record(s,held,selected) {
    if(!validRecord(held))return s.text('p','service_unavailable','pt-help');
    var r=held.receipt, current=r.current, counts=current && current.counts;
    var body=targetText(s,r.target)+s.text('p','anomaly_request_meaning','pt-help')+
      (r.synthetic===true?s.text('p','anomaly_synthetic','pt-help'):'')+
      (r.target.kind==='product'?s.text('p','anomaly_repeated_shared','pt-help'):'');
    body+='<dl class="pt-facts">'+fact(s,'anomaly_window',r.window.start+' / '+r.window.end)+fact(s,'anomaly_as_of',r.as_of)+
      fact(s,'anomaly_policy',r.policy.id)+fact(s,'anomaly_model',r.evaluator.version)+
      fact(s,'anomaly_unknown_automation',counts && counts.included_unclassified_automation)+
      fact(s,'anomaly_excluded_automation',counts && counts.excluded_verified_automated)+'</dl>';
    body+=r.cues.map(function(c){return cue(s,c,r.baseline);}).join('')+s.text('p','anomaly_geo_meaning','pt-help')+
      s.text('p','anomaly_bounds_meaning','pt-help')+s.text('p','anomaly_no_verdict','pt-help');
    if(!r.context_refs.length)body+=s.text('p','anomaly_context_unknown','pt-help');
    if(held.superseded_by && held.superseded_by.length)body+=s.text('p','anomaly_superseded','pt-help');
    body+=details(s,held);
    if(selected){
      var name=s.word('review_evidence')+' '+(r.target.kind==='product'?r.target.product_ref.native_id:r.target.unit_id)+' '+r.window.start+' / '+r.window.end+' '+r.as_of+' '+held.id;
      body='<label class="pt-choice"><input type="checkbox" aria-label="'+s.esc(name)+'" data-activity-evidence="'+s.esc(held.id)+'"'+(selected[held.id]?' checked':'')+'><span>'+s.esc(s.word('review_evidence'))+'</span></label>'+body;
    }
    return '<article class="pt-panel pt-activity-record">'+body+'</article>';
  }
  function form(s) {
    var key=targetKey(s,s.activityTarget);
    return s.forms[key] || (s.forms[key]={selected:{}});
  }
  function targetKey(s,target) {return 'activity:'+JSON.stringify([target.kind,s.refKey(target.product_ref),target.unit_id || null]);}
  window.ADProtectActivity={
    evidence:function(s,items){return items.filter(function(e){return e.kind==='activity_evaluation';}).map(function(e){return record(s,e);}).join('');}
  };
  views.activity=function(s) {
    var data=s.activityData, f=form(s);
    if(!data || !Array.isArray(data.evidence))return s.panel('anomaly_title',s.text('p','service_unavailable','pt-help'));
    var picked=f.selected || {}, evidence=data.evidence.map(function(e){return record(s,e,picked);}).join('');
    return s.panel('anomaly_title',targetText(s,s.activityTarget)+s.text('p','anomaly_source_separation','pt-help'))+
      (f.intent?s.text('p','operation_failed','pt-help')+details(s,JSON.parse(f.intentBody)):'')+
      '<form data-pt-form="activity-review"><fieldset'+(f.intent?' disabled':'')+'>'+evidence+
      (data.cursor?s.button('anomaly_more','more-activity'):'')+
      (data.evidence.length?s.field('reason','<textarea name="reason" rows="3">'+s.esc(f.reason || '')+'</textarea>'):'')+'</fieldset><div class="pt-actions">'+
      s.button('back','back-activity')+s.button('refresh','refresh-activity')+
      (data.evidence.length?s.button(f.intent?'retry':'anomaly_open_review','create-activity-review',true,!f.reason || !Object.values(picked).some(Boolean) || !s.permitted('review')):'')+'</div></form>';
  };
  function load(s,target,back) {
    s.run(async function(){
      var d=checked(await s.client.get('activity-evidence',{target:JSON.stringify(target)}));
      var saved=s.forms[targetKey(s,target)], selected=saved && saved.selected || {};
      var known=new Set(d.evidence.map(function(e){return e.id;}));
      for(var id of Object.keys(selected).filter(function(key){return selected[key] && !known.has(key);})){
        var item=await s.client.get('activity-item',{id:id});
        if(!validRecord(item.evidence) || item.evidence.id!==id || targetKey(s,item.evidence.receipt.target)!==targetKey(s,target))throw {status:503,code:'invalid_response'};
        d.evidence.push(item.evidence);
      }
      return d;
    },function(d){
      checked(d);
      s.activityTarget=target;s.activityData=d;s.activityBack=back;s.page='activity';
    });
  }
  actions['product-activity']=function(s){var p=s.product();if(p)load(s,{kind:'product',product_ref:p.product_ref},'products');};
  actions['unit-activity']=function(s){var unit=s.historyData.unit;load(s,{kind:'unit',product_ref:unit.product_ref,unit_id:unit.id},'history');};
  actions['refresh-activity']=function(s){load(s,s.activityTarget,s.activityBack);};
  actions['back-activity']=function(s){s.page=s.activityBack;s.draw();};
  actions['more-activity']=function(s){s.run(function(){return s.client.get('activity-evidence',{target:JSON.stringify(s.activityTarget),cursor:s.activityData.cursor});},function(d){
    checked(d);
    var known=new Set(s.activityData.evidence.map(function(e){return e.id;}));
    s.activityData.evidence=s.activityData.evidence.concat(d.evidence.filter(function(e){return !known.has(e.id);}));s.activityData.cursor=d.cursor;
  });};
  actions['create-activity-review']=function(s){
    var f=form(s), body={target:s.activityTarget,reason:f.reason,evidence_refs:Object.keys(f.selected || {}).filter(function(id){return f.selected[id];}).map(function(id){return {kind:'activity_evaluation',id:id};})};
    if(f.intent && f.intentBody)body=JSON.parse(f.intentBody);
    s.submit('reviews',body,function(d){s.review=d.review || d;s.page='review';f.selected={};f.intent='';s.remember();},s.newIntent(f,body));
  };
  window.ADProtectViewInput=function(s,el){
    var parent=el.closest('[data-pt-form]');
    if(!parent || parent.dataset.ptForm!=='activity-review')return priorInput(s,el);
    var f=form(s);
    if(el.dataset.activityEvidence){f.selected=f.selected || {};f.selected[el.dataset.activityEvidence]=el.checked;s.remember();s.draw();var next=s.root.querySelector('[data-activity-evidence="'+el.dataset.activityEvidence+'"]');if(next)next.focus();}
    else {f[el.name]=el.value;s.remember();s.redrawField(el);}
  };
})();

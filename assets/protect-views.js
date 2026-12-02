 
(function () {
  'use strict';
  var views=window.ADProtectViews=window.ADProtectViews || {};
  var actions=window.ADProtectActions=window.ADProtectActions || {};
  function form(s,key) { return s.forms[key] || (s.forms[key]={}); }
  function shown(s) {
    var units=s.job.units || [];
    if(!s.projectReturn || !s.project)return units;
    var members=new Set(s.project.members.map(function (m) {return m.unit_id;}));
    return units.filter(function (u) {return members.has(u.id);});
  }
  function chosen(s) { return shown(s).filter(function (u) { return s.selected && s.selected[u.id]; }); }
  function facts(s,pairs) {
    return '<dl class="pt-facts">'+pairs.map(function (p) { var label=s.word(p[0]); return label?'<div><dt>'+s.esc(label)+'</dt><dd>'+s.esc(p[1])+'</dd></div>':''; }).join('')+'</dl>';
  }
  function details(s,value) { return '<details><summary>'+s.esc(s.word('evidence'))+'</summary><pre>'+s.esc(JSON.stringify(value,null,2))+'</pre></details>'; }
  function states(s,unit) { return '<div class="pt-states">'+s.text('span','binding_'+unit.binding_state)+s.text('span','physical_'+unit.physical_state)+'</div>'; }
  function rows(s,units,select) {
    return '<ul class="pt-records">'+units.map(function (u) {
      return '<li>'+ (select?'<label class="pt-unit-select"><input type="checkbox" data-unit="'+s.esc(u.id)+'"'+(s.selected && s.selected[u.id]?' checked':'')+'><span class="pt-mono">'+s.esc(u.serial)+'</span></label>':'<b class="pt-mono">'+s.esc(u.serial)+'</b>')+
        states(s,u)+s.button('unit_history','history',false,false,' data-id="'+s.esc(u.id)+'"')+'</li>';
    }).join('')+'</ul>';
  }
  function listOptions(s,items,valueKey,selected,labelKey) {
    return '<option value=""></option>'+items.map(function (item) { var value=item[valueKey];return '<option value="'+s.esc(value)+'"'+(selected===value?' selected':'')+'>'+s.esc(item[labelKey] || value)+'</option>'; }).join('');
  }
  function input(s,key,value,kind) { return '<input name="'+key+'" type="'+(kind || 'text')+'" value="'+s.esc(value || '')+'">'; }
  function dispositions(s,selected) {
    return '<option value=""></option>'+['applied','waste','uncertain','unused'].map(function (v) {
      var label=s.word(v);return label?'<option value="'+v+'"'+(v===selected?' selected':'')+'>'+s.esc(label)+'</option>':'';
    }).join('');
  }
  function attestation(s,key,checked) { var label=s.word('applied_attestation');return label?'<label class="pt-choice pt-attestation"><input name="'+key+'" type="checkbox"'+(checked?' checked':'')+'><span>'+s.esc(label)+'</span></label>':''; }
  function note(s,key,value) { return s.field('reason','<textarea name="'+key+'" rows="3">'+s.esc(value || '')+'</textarea>'); }
  function jobName(s,job) { var p=(s.status.products || []).find(function (p) { return s.refKey(p.product_ref)===s.refKey(job.product_ref); });return p && p.name || job.id; }
  views.jobs=function (s) {
    var jobs=s.status.jobs;if(!Array.isArray(jobs))return s.panel('recent_jobs',s.text('p','service_unavailable','pt-help'));
    return s.panel('recent_jobs',jobs.length?'<ul class="pt-records">'+jobs.map(function (j) {
      return '<li><b>'+s.esc(jobName(s,j))+'</b>'+facts(s,[['quantity',j.quantity],['state',s.word('state_'+j.state)],['binding',j.bound_count==null?'':j.bound_count+' / '+j.quantity]])+s.button('open_job','open-job',false,false,' data-id="'+s.esc(j.id)+'"')+'</li>';
    }).join('')+'</ul>':'<div class="pt-empty-state">'+s.icon('label')+s.text('p','no_jobs','pt-empty')+'</div>');
  };
  views.job=function (s) {
    var j=s.job;if(!Array.isArray(j.units))return s.panel('units',s.text('p','service_unavailable','pt-help'));
    var units=shown(s), picked=chosen(s), allBound=picked.length>0 && picked.every(function (u) {return u.binding_state==='bound';});
    var saved=form(s,'job:'+j.id), pending=units.some(function (u) {return u.binding_state!=='bound';});
    var summary=s.projectReturn?[['selected_units',units.length],['binding',units.filter(function (u) {return u.binding_state==='bound';}).length+' / '+units.length]]:
      [['quantity',j.quantity],['state',s.word('state_'+j.state)],['binding',j.bound_count==null?'':j.bound_count+' / '+j.quantity]];
    return s.panel('units','<p class="pt-product">'+s.esc(jobName(s,j))+'</p>'+facts(s,summary)+
      (pending?s.text('p','pending_binding','pt-help'):'')+'<div class="pt-actions">'+s.button('select_all','select-units')+
      (pending?s.button('retry','bind',false,!s.permitted('bind')):'')+s.button('refresh','refresh-job')+'</div>'+rows(s,units,true)+
      '<div class="pt-actions">'+s.button('print_labels','prepare-print',true,!allBound || !s.permitted('print'))+
      s.button('commission','prepare-commission',false,!allBound || !s.permitted('commission'))+
      (saved.printId?s.button('copies','open-print',false,false,' data-id="'+s.esc(saved.printId)+'"'):'')+'</div>'+details(s,{id:j.id,version:j.version,bound_count:j.bound_count}));
  };
  views.printing=function (s) {
    var f=form(s,'print:'+s.job.id), templates=s.status.templates || [], pending=!!f.intent;
    return s.panel('print_labels',s.text('p','export_help','pt-help')+facts(s,[['selected_units',chosen(s).length]])+
      (pending && !s.busy?s.text('p','operation_failed','pt-help'):'')+'<form data-pt-form="print"><fieldset'+(pending?' disabled':'')+'>'+s.field('template','<select name="template" required>'+listOptions(s,templates,'version',f.template,'name')+'</select>')+
      '<details><summary>'+s.esc(s.word('previous_copy_disposition'))+'</summary>'+s.text('p','reprint_help','pt-help')+
      s.field('previous_copy_disposition','<select name="previous">'+dispositions(s,f.previous)+'</select>')+(f.previous==='applied'?attestation(s,'attestation',f.attestation):'')+'</details>'+note(s,'reason',f.reason)+'</fieldset>'+
      '<div class="pt-actions">'+s.button('back','back-job')+s.button(pending?'retry':'print_labels','create-print',true,!f.template || !chosen(s).length || f.previous==='applied' && !f.attestation)+'</div></form>');
  };
  views.print=function (s) {
    var p=s.print;if(!Array.isArray(p.copies))return s.panel('copies',s.text('p','service_unavailable','pt-help'));
    var f=form(s,'reconcile:'+p.id), copies=p.copies, picked=f.selected || {};
    var list='<ul class="pt-records">'+copies.map(function (c) {
      var unit=s.job && (s.job.units || []).find(function (u) {return u.id===c.unit_id;});
      return '<li><label class="pt-unit-select"><input type="checkbox" data-copy="'+s.esc(c.id)+'"'+(picked[c.id]?' checked':'')+'><span class="pt-mono">'+s.esc(unit?unit.serial:c.unit_id)+'</span></label>'+
        s.text('span','copy_'+c.disposition)+details(s,{id:c.id,copy_sequence:c.copy_sequence})+'</li>';
    }).join('')+'</ul>';
    return s.panel('copies',s.text('p','export_help','pt-help')+'<div class="pt-actions">'+['json','csv','svg','pdf'].map(function (format) {
      return s.button('export_'+format,'export',false,!p.export_available || !s.permitted('export'),' data-format="'+format+'"');
    }).join('')+s.button('label_printer','open-label-printer',false,!p.export_available)+'</div><div class="pt-actions">'+s.button('select_all','select-copies')+s.button('refresh','refresh-print')+'</div>'+list+
      '<form data-pt-form="reconcile">'+s.field('disposition','<select name="disposition">'+dispositions(s,f.disposition)+'</select>')+
      (f.disposition==='applied'?attestation(s,'attestation',f.attestation):'')+note(s,'reason',f.reason)+
      '<div class="pt-actions">'+s.button('save_outcomes','save-outcomes',true,!Object.values(picked).some(Boolean) || !f.disposition || !f.reason || f.disposition==='applied' && !f.attestation || !s.permitted('reconcile'))+
      s.button('back','back-job')+'</div></form>'+details(s,{id:p.id,version:p.version,template_version:p.template_version,manifest_sha256:p.manifest_sha256}));
  };
  views.commission=function (s) {
    var f=form(s,'commission:'+s.job.id), sites=s.status.sites || [];
    return s.panel('commission',facts(s,[['selected_units',chosen(s).length]])+'<form data-pt-form="commission">'+
      s.field('site','<select name="site">'+listOptions(s,sites,'id',f.site,'name')+'</select>')+attestation(s,'attestation',f.attestation)+note(s,'reason',f.reason)+
      '<div class="pt-actions">'+s.button('back','back-job')+s.button('confirm_applied','commission',true,!f.site || !f.attestation || !f.reason)+'</div></form>');
  };
  views.history=function (s) {
    var d=s.historyData, unit=d.unit, history=d.history;
    if(!Array.isArray(history))return s.panel('unit_history',s.text('p','service_unavailable','pt-help'));
    return s.panel('unit_history','<p class="pt-product pt-mono">'+s.esc(unit.serial)+'</p>'+states(s,unit)+
      (history.length?'<ol class="pt-history">'+history.map(function (h) {
        return '<li><time>'+s.esc(h.recorded_at)+'</time>'+s.text('b','action_'+h.kind)+details(s,h)+'</li>';
      }).join('')+'</ol>':s.text('p','no_history','pt-empty'))+
      '<div class="pt-actions">'+(d.cursor?s.button('more_history','more-history'):'')+s.button('record_observation','prepare-observation',true,!s.permitted('observe'))+
      s.button('review_evidence','prepare-review',false,!s.permitted('review'))+s.button('anomaly_title','unit-activity',false,!s.permitted('review'))+s.button('back','back-job')+'</div>'+details(s,unit));
  };
  actions['open-job']=function (s,b) {s.selected={};s.open('job','job',{id:b.dataset.id},'job');};
  actions['refresh-job']=function (s) {s.open('job','job',{id:s.job.id},'job');};
  actions['back-job']=function (s) { if (s.job) {s.page='job';s.draw();} else {s.page='jobs';s.load();} };
  actions['select-units']=function (s) {var units=shown(s),all=chosen(s).length===units.length;s.selected={};units.forEach(function (u) {s.selected[u.id]=!all;});s.draw();};
  actions.bind=function (s) {
    var token=s.bindingToken=(s.bindingToken || 0)+1, id=s.job.id, owner=s.scope();
    function current() {return s.alive() && s.page==='job' && s.job.id===id && s.scope()===owner && s.bindingToken===token;}
    function step() {
      if(!current())return;s.bindingActive=true;
      return s.run(function () {return s.client.post('bind',{job_id:id});},function (d) {
        if(!current())return;s.job=d.job || d;
        var remaining=s.job.binding_remaining;
        if(typeof remaining!=='number')remaining=(s.job.units || []).filter(function (u) {return u.binding_state!=='bound';}).length;
        if(remaining>0)setTimeout(step,0);else s.bindingActive=false;
      }).then(function () {if(current() && s.error){s.bindingActive=false;s.draw();}});
    }
    return step();
  };
  actions['prepare-print']=function (s) {var f=form(s,'print:'+s.job.id);if(!f.intent)f.attestation=false;s.remember();s.open('printing','job',{id:s.job.id},'job');};
  actions['prepare-commission']=function (s) {form(s,'commission:'+s.job.id).attestation=false;s.remember();s.page='commission';s.draw();};
  actions['create-print']=function (s) {
    var f=form(s,'print:'+s.job.id), body={job_id:s.job.id,unit_ids:chosen(s).map(function (u) {return u.id;}),template_version:f.template};
    if (f.reason) body.reason=f.reason;if (f.previous) body.previous_copy_disposition=f.previous;
    if(f.previous==='applied'){if(!f.attestation)return;body.attestation='physical_label_applied';}
    var prior={};chosen(s).forEach(function (u) {if(u.latest_copy_id)prior[u.id]=u.latest_copy_id;});
    if (Object.keys(prior).length) body.prior_copy_ids=prior;
    if (f.intent && f.intentBody) body=JSON.parse(f.intentBody);
    s.submit('prints',body,function (d) {s.print=d.print || d;s.page='print';f.intent='';f.attestation=false;form(s,'job:'+s.job.id).printId=s.print.id;s.remember();},s.newIntent(f,body));
  };
  actions['open-print']=function (s,b) {s.open('print','print',{id:b.dataset.id},'print');};
  actions['refresh-print']=function (s) {s.open('print','print',{id:s.print.id},'print');};
  actions['select-copies']=function (s) {var f=form(s,'reconcile:'+s.print.id), selected=f.selected || {}, all=s.print.copies.every(function (c) {return selected[c.id];});f.selected={};f.attestation=false;s.print.copies.forEach(function (c) {f.selected[c.id]=!all;});s.remember();s.draw();};
  actions['open-label-printer']=function (s) {if(window.ADLabelPrinter)window.ADLabelPrinter.openPrint(s.print.id);};
  actions.export=function (s,b) {s.run(function () {return s.client.export(s.print.id,b.dataset.format);},function () {});};
  actions['save-outcomes']=function (s) {
    var f=form(s,'reconcile:'+s.print.id), body={print_id:s.print.id,expected_version:s.print.version,reason:f.reason,
      outcomes:s.print.copies.filter(function (c) {return f.selected && f.selected[c.id];}).map(function (c) {return {copy_id:c.id,disposition:f.disposition};})};
    if (f.disposition==='applied' && f.attestation) body.attestation='physical_label_applied';
    s.submit('reconcile',body,function (d) {s.print=d.print || d;f.selected={};f.attestation=false;s.remember();});
  };
  actions.commission=function (s) {
    var f=form(s,'commission:'+s.job.id), body={unit_ids:chosen(s).map(function (u) {return u.id;}),site_ref:f.site,attestation:'physical_label_applied',reason:f.reason};
    if (!f.attestation) return;
    s.submit('commission',body,function () {f.attestation=false;s.remember();s.page='job';setTimeout(function () {actions['refresh-job'](s);},0);});
  };
  actions['more-history']=function (s) {s.run(function () {return s.client.get('history',{unit_id:s.historyData.unit.id,cursor:s.historyData.cursor});},function (d) {
    if(!Array.isArray(d.history))throw {status:503,code:'invalid_response'};
    var known=new Set(s.historyData.history.map(function (r) {return r.id;}));
    s.historyData.history=s.historyData.history.concat(d.history.filter(function (r) {return !known.has(r.id);}));s.historyData.cursor=d.cursor;
  });};
  actions.history=function (s,b) {s.open('history','history',{unit_id:b.dataset.id},'historyData');};
  window.ADProtectViewInput=function (s,el) {
    if (el.dataset.unit) {s.selected=s.selected || {};s.selected[el.dataset.unit]=el.checked;s.redrawField(el);return;}
    if (el.dataset.copy) {var copies=form(s,'reconcile:'+s.print.id);copies.selected=copies.selected || {};copies.selected[el.dataset.copy]=el.checked;copies.attestation=false;s.remember();s.redrawField(el);return;}
    var parent=el.closest('[data-pt-form]');if (!parent) return;
    var type=parent.dataset.ptForm, id=type==='reconcile'?s.print.id:s.job && s.job.id;
    if (['print','reconcile','commission'].indexOf(type)<0) return;
    var key=type+':'+id, f=form(s,key);if(el.name==='disposition' || el.name==='previous')f.attestation=false;f[el.name]=el.type==='checkbox'?el.checked:el.value;s.remember();
    s.redrawField(el);
  };
})();

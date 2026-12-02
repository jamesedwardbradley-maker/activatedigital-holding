(function () {
  'use strict';
  var views=window.ADProtectViews, actions=window.ADProtectActions, priorInput=window.ADProtectViewInput;
  function draft(s) {return s.forms.project || (s.forms.project={name:'',setup:'',config:{},members:[]});}
  function setup(s,f) {return (s.status.project_setups || {})[f.setup];}
  function canWrite(s) {return s.permitted(s.status.project_write_operation);}
  function button(s,key,action,id) {return s.button(key,action,false,false,' data-id="'+s.esc(id)+'"');}
  function valid(s,f) {
    var spec=setup(s,f), limits=s.status.project_limits || {};
    return !!(spec && f.name.trim() && f.name.length<=limits.max_name_length && f.members.length &&
      f.members.length<=limits.max_units && Object.keys(spec.fields).every(function (key) {
        var value=f.config[key], kind=spec.fields[key];
        if(kind==='date')return /^\d{4}-\d{2}-\d{2}$/.test(value || '');
        if(value===undefined)return kind==='optional_text';
        return typeof value==='string' && value.length<=limits.max_context_length && (kind==='optional_text' || !!value.trim());
      }) &&
      f.config[spec.date_pair[0]]<=f.config[spec.date_pair[1]]);
  }
  function changeSetup(s,f,key) {
    var spec=(s.status.project_setups || {})[key];if(!spec || f.intent)return;
    var prior=setup(s,f), config={};
    Object.keys(spec.fields).forEach(function (field) {
      if(prior && prior.fields[field]===spec.fields[field] && field in f.config)config[field]=f.config[field];
    });
    f.setup=key;f.config=config;
  }
  function cards(s) {
    
    function setupIcon(key,i) {
      var k=String(key).toLowerCase();
      if(/campaign|promo/.test(k))return 'megaphone';
      if(/retail|alloc/.test(k))return 'store';
      if(/batch|product/.test(k))return 'boxes';
      if(/distrib|route|ship/.test(k))return 'truck';
      return ['megaphone','store','boxes','truck'][i % 4];
    }
    return '<div class="pt-setup-grid">'+Object.keys(s.status.project_setups || {}).map(function (key,i) {
      var title=s.word('project_setup_'+key);if(!title)return '';
      return '<article class="pt-setup-card">'+s.icon(setupIcon(key,i))+'<h4>'+s.esc(title)+'</h4>'+s.text('p','project_description_'+key,'pt-help')+
        s.button('project_use_setup','choose-project-setup',false,!canWrite(s),' data-setup="'+s.esc(key)+'" aria-label="'+s.esc(s.word('project_use_setup')+' '+title)+'"')+'</article>';
    }).join('')+'</div>';
  }
  function facts(s,pairs) {
    return '<dl class="pt-facts">'+pairs.map(function (p) {var word=s.word(p[0]);return word?'<div><dt>'+s.esc(word)+'</dt><dd>'+s.esc(p[1])+'</dd></div>':'';}).join('')+'</dl>';
  }
  function input(s,key,value,type,max) {
    return s.field(key,'<input name="'+key+'" type="'+(type || 'text')+'" value="'+s.esc(value || '')+'"'+(max?' maxlength="'+max+'"':'')+'>');
  }
  function details(s,p) {
    var saved=new Date(p.updated_at), display=isNaN(saved.getTime())?p.updated_at:
      new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'}).format(saved)+' UTC';
    var pairs=[['project_name',p.name],['project_setup',s.word('project_setup_'+p.setup)],['project_updated_at',display]];
    Object.keys(setup(s,p).fields).forEach(function (key) {if(key in p.config)pairs.push(['project_'+key,p.config[key]]);});
    return facts(s,pairs).replace('class="pt-facts"','class="pt-facts pt-project-facts"');
  }
  function list(s,key,records,action) {
    return '<ul class="pt-records">'+records.map(function (p) {
      return '<li><b>'+s.esc(p.name)+'</b>'+details(s,p)+button(s,key,action,p.id)+'</li>';
    }).join('')+'</ul>';
  }
  views.projects=function (s) {
    var page=s.projectList;
    var choose=s.panel('project_choose_setup',s.text('p','project_intro','pt-help')+cards(s)+s.text('p','project_collection_help','pt-help'));
    if (!page || !Array.isArray(page.projects)) return choose+s.panel('projects',s.text('p','loading'));
    return choose+s.panel('project_saved',
      '<div class="pt-actions">'+s.button('create_project','new-project',true,!canWrite(s))+s.button('refresh','projects-home')+'</div>'+
      (page.projects.length?list(s,'open_project',page.projects,'open-project'):s.text('p','project_no_projects','pt-empty'))+
      (page.cursor?'<div class="pt-actions">'+s.button('project_more','more-projects')+'</div>':''));
  };
  views['project-edit']=function (s) {
    var f=draft(s), spec=setup(s,f), limits=s.status.project_limits || {};
    var choices='<option value=""></option>'+Object.keys(s.status.project_setups || {}).map(function (key) {
      var label=s.word('project_setup_'+key);return label?'<option value="'+s.esc(key)+'"'+(f.setup===key?' selected':'')+'>'+s.esc(label)+'</option>':'';
    }).join('');
    var config=spec?Object.keys(spec.fields).map(function (key) {
      return spec.fields[key]==='date'?input(s,'project_'+key,f.config[key],'date'):
        spec.fields[key]==='text'?input(s,'project_'+key,f.config[key],'text',limits.max_context_length):
        s.field('project_'+key,'<textarea name="project_'+key+'" rows="3" maxlength="'+limits.max_context_length+'">'+s.esc(f.config[key] || '')+'</textarea>');
    }).join(''):'';
    var members='<ul class="pt-records">'+f.members.map(function (m) {return '<li><b class="pt-mono">'+s.esc(m.serial || m.unit_id)+'</b>'+s.esc(m.product_name || '')+
      button(s,'project_remove_units','remove-project-unit',m.unit_id)+'</li>';}).join('')+'</ul>';
    return s.panel(f.id?'edit_project':'create_project',s.text('p','project_intro','pt-help')+
      '<form data-pt-form="project"><fieldset'+(f.intent?' disabled':'')+'>'+input(s,'project_name',f.name,'text',limits.max_name_length)+
      s.field('project_setup','<select name="project_setup">'+choices+'</select>')+(spec?s.text('p','project_description_'+f.setup,'pt-help'):'')+config+s.text('p','project_dates_help','pt-help')+
      facts(s,[['project_members',f.members.length]])+members+'<div class="pt-actions">'+s.button('project_add_units','project-pick-units')+'</div></fieldset>'+
      '<div class="pt-actions">'+s.button('cancel',f.id?'back-project':'projects-home')+
      s.button(f.intent?'retry':'save','save-project',true,!valid(s,f) || !canWrite(s))+'</div></form>');
  };
  views['project-members']=function (s) {
    var f=draft(s), data=s.projectJobs, chosen=new Set(f.members.map(function (m) {return m.unit_id;}));
    if (!data || !Array.isArray(data.jobs)) return s.panel('project_add_units',s.text('p','loading'));
    var jobs=data.jobs, products=new Map();jobs.forEach(function (j) {products.set(s.refKey(j.product_ref),j.product_name);});
    var options='<option value=""></option>'+Array.from(products).map(function (p) {
      return '<option value="'+s.esc(p[0])+'"'+(f.product===p[0]?' selected':'')+'>'+s.esc(p[1])+'</option>';
    }).join('');
    return s.panel('project_add_units',s.field('choose_product','<select name="project_product">'+options+'</select>')+
      jobs.filter(function (j) {return !f.product || f.product===s.refKey(j.product_ref);}).map(function (j) {
        return '<section class="pt-project-group"><h4>'+s.esc(j.product_name)+'</h4><time>'+s.esc(j.created_at)+'</time><ul class="pt-records">'+j.units.map(function (u) {
          return '<li><label class="pt-unit-select"><input type="checkbox" name="project_unit_'+s.esc(u.id)+'" data-project-unit="'+s.esc(u.id)+'" data-project-job="'+s.esc(j.id)+'"'+(chosen.has(u.id)?' checked':'')+'><span class="pt-mono">'+s.esc(u.serial)+'</span></label></li>';
        }).join('')+'</ul></section>';
      }).join('')+(!jobs.length?s.text('p','no_jobs','pt-empty'):'')+
      '<div class="pt-actions">'+(data.cursor?s.button('continue','more-project-jobs'):'')+s.button('back','project-edit')+'</div>');
  };
  views.project=function (s) {
    var p=s.project, groups=new Map();
    p.members.forEach(function (m) {if(!groups.has(m.job_id))groups.set(m.job_id,[]);groups.get(m.job_id).push(m);});
    var members=Array.from(groups).map(function (entry) {
      return '<section class="pt-project-group"><h4>'+s.esc(entry[1][0].product_name)+'</h4><ul class="pt-records">'+entry[1].map(function (m) {
        return '<li><b class="pt-mono">'+s.esc(m.serial)+'</b>'+s.text('span','binding_'+m.binding_state)+
          s.button('unit_history','project-unit-history',false,false,' data-id="'+s.esc(m.unit_id)+'" data-job="'+s.esc(m.job_id)+'"')+'</li>';
      }).join('')+'</ul><div class="pt-actions">'+button(s,'print_labels','project-labels',entry[0])+'</div></section>';
    }).join('');
    return s.panel('project_details',details(s,p)+s.text('p','project_description_'+p.setup,'pt-help')+s.text('p','project_intro','pt-help')+
      '<div class="pt-actions">'+s.button('edit_project','edit-project',false,!canWrite(s))+s.button('project_activity','project-activity')+
      s.button('refresh','refresh-project')+s.button('back','projects-home')+'</div>'+members);
  };
  views['project-activity']=function (s) {
    var p=s.project, data=s.projectActivity, f=s.projectFilter, spec=setup(s,p);
    var options='<option value="">'+s.esc(s.word('project_activity_all'))+'</option>'+p.members.map(function (m) {
      return '<option value="'+s.esc(m.unit_id)+'"'+(f.unit===m.unit_id?' selected':'')+'>'+s.esc(m.serial)+'</option>';
    }).join('');
    var rows=data && data.observations;
    return s.panel('project_activity','<p class="pt-product">'+s.esc(p.name)+'</p>'+s.text('p','project_activity_help','pt-help')+
      s.text('p','project_dates_help','pt-help')+'<form data-pt-form="project-filter">'+
      s.field('serial','<select name="project_filter_unit">'+options+'</select>')+
      input(s,'project_'+spec.date_pair[0],f.start,'date')+input(s,'project_'+spec.date_pair[1],f.end,'date')+
      '<div class="pt-actions">'+s.button('project_filter','filter-project-activity',true,!f.start || !f.end || f.start>f.end)+'</div></form>'+
      (Array.isArray(rows)?(rows.length?'<ol class="pt-history">'+rows.map(function (o) {
        return '<li><b class="pt-mono">'+s.esc(o.serial)+'</b>'+facts(s,[['occurred_at',o.occurred_at],['received_at',o.received_at],['site',o.site_ref]])+
          s.button('unit_history','project-unit-history',false,false,' data-id="'+s.esc(o.unit_id)+'" data-job="'+s.esc(p.members.find(function (m) {return m.unit_id===o.unit_id;}).job_id)+'"')+'</li>';
      }).join('')+'</ol>':s.text('p',data.cursor?'loading':'project_no_activity','pt-empty')):s.text('p','loading'))+
      '<div class="pt-actions">'+(data && data.cursor?s.button('project_more_activity','more-project-activity'):'')+s.button('back','back-project')+'</div>');
  };
  actions['projects-home']=function (s) {return s.open('projects','projects',{},'projectList');};
  actions['new-project']=function (s) {if(!draft(s).id || draft(s).intent){s.page='project-edit';s.draw();return;}s.forms.project={name:'',setup:'',config:{},members:[]};s.remember();s.page='project-edit';s.draw();};
  actions['choose-project-setup']=function (s,b) {
    if(!canWrite(s) || !(s.status.project_setups || {})[b.dataset.setup])return;
    actions['new-project'](s);changeSetup(s,draft(s),b.dataset.setup);s.remember();s.draw();
  };
  actions['open-project']=function (s,b) {s.open('project','project',{id:b.dataset.id},'project');};
  actions['refresh-project']=function (s) {s.projectReturn=null;s.open('project','project',{id:s.project.id},'project');};
  actions['back-project']=actions['refresh-project'];
  actions['edit-project']=function (s) {
    var p=s.project;s.forms.project={id:p.id,expected_version:p.version,name:p.name,setup:p.setup,config:Object.assign({},p.config),members:p.members.slice()};
    s.remember();s.page='project-edit';s.draw();
  };
  actions['project-edit']=function (s) {s.page='project-edit';s.draw();};
  actions['project-pick-units']=function (s) {s.open('project-members','project-jobs',{},'projectJobs');};
  actions['remove-project-unit']=function (s,b) {var f=draft(s);f.members=f.members.filter(function (m) {return m.unit_id!==b.dataset.id;});s.remember();s.draw();};
  actions['save-project']=function (s) {
    var f=draft(s);if(!valid(s,f))return;
    var body={name:f.name,setup:f.setup,config:f.config,members:f.members.map(function (m) {return {job_id:m.job_id,unit_id:m.unit_id};})};
    if(f.id){body.id=f.id;body.expected_version=f.expected_version;}
    if(f.intent && f.intentBody)body=JSON.parse(f.intentBody);
    s.submit('projects',body,function (d) {s.project=d.project;f.intent='';f.id=d.project.id;f.expected_version=d.project.version;s.remember();s.page='project';},s.newIntent(f,body));
  };
  function append(s,route,key,field) {var page=s[key];s.run(function () {return s.client.get(route,{cursor:page.cursor});},function (d) {
    var known=new Set(page[field].map(function (p) {return p.id;}));page[field]=page[field].concat(d[field].filter(function (p) {return !known.has(p.id);}));page.cursor=d.cursor;
  });}
  actions['more-projects']=function (s) {append(s,'projects','projectList','projects');};
  actions['more-project-jobs']=function (s) {append(s,'project-jobs','projectJobs','jobs');};
  actions['project-labels']=function (s,b) {
    var selected=s.project.members.filter(function (m) {return m.job_id===b.dataset.id;});
    s.run(function () {return s.client.get('job',{id:b.dataset.id});},function (d) {
      s.job=d.job;s.selected={};selected.forEach(function (m) {s.selected[m.unit_id]=true;});s.page='job';s.projectReturn=s.project.id;
    });
  };
  actions['project-unit-history']=function (s,b) {
    s.run(function () {return s.client.get('job',{id:b.dataset.job}).then(function (j) {
      return s.client.get('history',{unit_id:b.dataset.id}).then(function (h) {return {job:j.job,history:h};});
    });},function (d) {s.job=d.job;s.historyData=d.history;s.page='history';s.projectReturn=s.project.id;});
  };
  function loadActivity(s,more) {
    var f=s.projectFilter, params={id:s.project.id,start:f.start,end:f.end};if(f.unit)params.unit_id=f.unit;
    if(more)params.cursor=s.projectActivity.cursor;
    s.run(function () {return s.client.get('project-activity',params);},function (d) {
      if(!Array.isArray(d.observations))throw {status:503,code:'invalid_response'};
      if(more)d.observations=s.projectActivity.observations.concat(d.observations);
      s.projectActivity=d;s.page='project-activity';
    });
  }
  actions['project-activity']=function (s) {var p=s.project, spec=setup(s,p);s.projectFilter={unit:'',start:p.config[spec.date_pair[0]],end:p.config[spec.date_pair[1]]};s.projectActivity=null;loadActivity(s,false);};
  actions['filter-project-activity']=function (s) {loadActivity(s,false);};
  actions['more-project-activity']=function (s) {loadActivity(s,true);};
  window.ADProtectViewInput=function (s,el) {
    var f=draft(s), parent=el.closest('[data-pt-form]'), type=parent && parent.dataset.ptForm;
    if(el.dataset.projectUnit){var job=s.projectJobs.jobs.find(function (j) {return j.id===el.dataset.projectJob;}), unit=job.units.find(function (u) {return u.id===el.dataset.projectUnit;});
      f.members=f.members.filter(function (m) {return m.unit_id!==unit.id;});if(el.checked)f.members.push({job_id:job.id,unit_id:unit.id,serial:unit.serial,product_name:job.product_name});s.remember();s.redrawField(el);return;}
    if(el.name==='project_product'){f.product=el.value;s.remember();s.redrawField(el);return;}
    if(type==='project'){if(el.name==='project_name')f.name=el.value;else if(el.name==='project_setup')changeSetup(s,f,el.value);else f.config[el.name.slice(8)]=el.value;s.remember();s.redrawField(el);return;}
    if(type==='project-filter'){var spec=setup(s,s.project);if(el.name==='project_filter_unit')s.projectFilter.unit=el.value;else s.projectFilter[el.name==='project_'+spec.date_pair[0]?'start':'end']=el.value;s.redrawField(el);return;}
    return priorInput(s,el);
  };
})();

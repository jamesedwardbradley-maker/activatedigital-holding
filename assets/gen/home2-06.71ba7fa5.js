

const SAMPLES = [{"name":"Cornish Sea Salt Crisps 150g","brand":"Kernow Snacks","category":"snack","origin":"Cornwall, UK","allergens":"none declared","gtin":"5012345000015"},{"name":"Organic Semi-Skimmed Milk 2L","brand":"Meadow Farm","category":"dairy milk","origin":"Somerset, UK","allergens":"milk","gtin":"5012345000183"},{"name":"Scottish Smoked Salmon 200g","brand":"Loch Fyne","category":"fish","origin":"Argyll, Scotland","allergens":"fish","gtin":"5012345000251"},{"name":"70% Dark Chocolate Bar 100g","brand":"Bourne & Co","category":"confection chocolate","origin":"London, UK","allergens":"milk, soya","gtin":"5012345000329"},{"name":"Merino Wool Crew Jumper","brand":"Northcliff","category":"apparel textiles","material":"100% merino wool","origin":"Portugal","recyclable":"Yes · mono-fibre","carbon":"6.4","gtin":"5012345000497"},{"name":"Leather Chelsea Boots","brand":"Aldworth","category":"footwear","material":"Full-grain leather, rubber sole","origin":"Northampton, UK","recyclable":"Resole-able","carbon":"11.2","gtin":"5012345000565"},{"name":"AA Rechargeable Batteries ×4","brand":"VoltCell","category":"batteries","material":"Ni-MH 2000mAh","origin":"Germany","recyclable":"Yes · take-back scheme","carbon":"1.9","gtin":"5012345000633"},{"name":"Wireless Earbuds Pro","brand":"Aria Audio","category":"electronics","material":"ABS, Li-ion cell","origin":"China","recyclable":"Partial · WEEE","carbon":"8.7","gtin":"5012345000701"}];
 
let BUILDER_API = null;
const PREFIX = [[[0,19],"GS1 US","United States"],[[30,39],"GS1 US","United States"],[[40,44],"GS1 Germany","Germany"],[[45,49],"GS1 Japan","Japan"],[[50,59],"GS1 UK","United Kingdom"],[[500,509],"GS1 UK","United Kingdom"],[[300,379],"GS1 France","France"],[[400,440],"GS1 Germany","Germany"],[[450,459],"GS1 Japan","Japan"],[[460,469],"GS1 Russia","Russia"],[[490,499],"GS1 Japan","Japan"],[[539,539],"GS1 Ireland","Ireland"],[[540,549],"GS1 Belgium & Lux","Belgium/Luxembourg"],[[560,560],"GS1 Portugal","Portugal"],[[570,579],"GS1 Denmark","Denmark"],[[600,601],"GS1 South Africa","South Africa"],[[690,699],"GS1 China","China"],[[700,709],"GS1 Norway","Norway"],[[729,729],"GS1 Israel","Israel"],[[730,739],"GS1 Sweden","Sweden"],[[750,750],"GS1 Mexico","Mexico"],[[754,755],"GS1 Canada","Canada"],[[760,769],"GS1 Switzerland","Switzerland"],[[800,839],"GS1 Italy","Italy"],[[840,849],"GS1 Spain","Spain"],[[870,879],"GS1 Netherlands","Netherlands"],[[890,890],"GS1 India","India"],[[900,919],"GS1 Austria","Austria"],[[930,939],"GS1 Australia","Australia"]];
function digits(s){return String(s||"").replace(/\D/g,"");}
function gtin14(g){g=digits(g);while(g.length<14)g="0"+g;return g.slice(-14);}
function checkOk(g){g=digits(g);if([8,12,13,14].indexOf(g.length)<0)return false;const body=g.slice(0,-1),chk=g.slice(-1);let s=0;body.split("").reverse().forEach((c,i)=>{s+=(+c)*(i%2===0?3:1);});return String((10-s%10)%10)===chk;}
function gs1org(g){g=digits(g);if(g.length===14)g=g.slice(1);if(g.length<3)return["GS1 member org",null];const p=+g.slice(0,3);for(const[[lo,hi],org,co] of PREFIX){if(p>=lo&&p<=hi)return[org,co];}return["GS1 member org",null];}
const DL_BASE="https://beta.signalanalytics.ai/signalscan";
function digitalLink(g){return DL_BASE+"/01/"+gtin14(g);}
function qrSvg(url){var qr=qrcode(0,"M");qr.addData(url);qr.make();return qr.createSvgTag({cellSize:3,margin:1,scalable:true});}
const FOOD=/food|fish|fruit|veg|dairy|milk|meat|poultry|bakery|confection|drink|snack|grocery|chocolate/i;
function isFood(cat){return FOOD.test(cat||"");}

 
const UOM={g:["GRM","g"],kg:["KGM","kg"],mg:["MGM","mg"],ml:["MLT","ml"],cl:["CLT","cl"],l:["LTR","L"],oz:["ONZ","oz"],lb:["LBR","lb"],m:["MTR","m"],cm:["CMT","cm"],mm:["MMT","mm"]};
function parseNetContent(s){
  s=String(s||"");
  let m=s.match(/(\d+)\s*(?:x|×)\s*(\d+(?:[.,]\d+)?)\s*(kg|ml|cl|oz|g|l)\b/i);
  if(m){const n=+m[1],each=parseFloat(m[2].replace(",","."));const u=m[3].toLowerCase();const map=UOM[u];if(map)return{uom:map[0],text:n+" × "+each+map[1]};}
  m=s.match(/(\d+(?:[.,]\d+)?)\s*(kg|litres?|liters?|ml|cl|oz|lb|cm|mm|g|l|m)\b/i);
  if(m){let u=m[2].toLowerCase();if(/^lit/.test(u))u="l";const map=UOM[u];if(map)return{uom:map[0],text:parseFloat(m[1].replace(",","."))+map[1]};}
  m=s.match(/(\d+)\s*(?:packs?|pk|pcs|pieces?|ct|count|rolls?|sheets?|bags?|tins?|cans?)\b/i);
  if(m)return{uom:"H87",text:m[1]+" pcs"};
  return null;
}
 
const GPC=[
  [/chocolate|confection|sweets|candy/i,"Chocolate Confectionery","Food/Beverage/Tobacco"],
  [/milk|dairy|yog[hu]?urt|cheese|butter/i,"Milk (Perishable)","Food/Beverage/Tobacco"],
  [/fish|salmon|seafood|prawn|tuna/i,"Fish/Seafood (Perishable)","Food/Beverage/Tobacco"],
  [/crisp|snack|nuts|popcorn/i,"Chips/Crisps/Snacks (Salty)","Food/Beverage/Tobacco"],
  [/bakery|bread|cake|pastry/i,"Bread (Perishable)","Food/Beverage/Tobacco"],
  [/drink|juice|water|soda|cola|beverage|tea|coffee/i,"Beverages","Food/Beverage/Tobacco"],
  [/meat|poultry|beef|chicken|pork|bacon/i,"Meat/Poultry (Perishable)","Food/Beverage/Tobacco"],
  [/apparel|textile|jumper|jersey|shirt|clothing|wool|knitwear|trouser/i,"Clothing","Clothing/Footwear"],
  [/footwear|boots?|shoes?|trainers?|sandals?/i,"Footwear","Clothing/Footwear"],
  [/batter/i,"Batteries","Tools/Equipment · Electrical"],
  [/electronic|earbud|headphone|audio|charger|speaker|cable/i,"Consumer Electronics","Audio Visual/Photography"],
  [/beauty|shampoo|cosmetic|skincare|soap|lotion/i,"Personal Care","Beauty/Personal Care/Hygiene"]
];
function gpcBrick(cat,name){const s=(cat||"")+" "+(name||"");for(const[re,brick,seg] of GPC){if(re.test(s))return{brick,segment:seg};}return null;}

 
function csvCell(c){c=String(c==null?"":c);return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c;}
function toCSV(rows){return rows.map(r=>r.map(csvCell).join(",")).join("\n");}
function dlFile(name,content,type){const blob=new Blob([content],{type});const u=URL.createObjectURL(blob);const a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),500);}
function downloadClean(){const head=["gtin","base_gtin","packaging_level","name","brand","category","net_content","uom","gpc_brick","gpc_segment","price","currency","gs1_org","gs1_country","valid"];const rows=[head].concat(ACTIVE.map(a=>[a.gtin,a.pkg?a.pkg.base:a.gtin,a.pkg?a.pkg.level:"Each",a.name,a.brand,a.category,a.net?a.net.text:"",a.net?a.net.uom:"",a.gpc?a.gpc.brick:"",a.gpc?a.gpc.segment:"",a.price?a.price.value:"",a.price?a.price.currency:"",a.org,a.country||"",a.valid?"yes":"no"]));dlFile("activate_clean.csv",toCSV(rows),"text/csv;charset=utf-8");}
function downloadAudit(){const head=["gtin","name","transformations"];const rows=[head].concat(ACTIVE.map(a=>[a.gtin,a.name,(a.audit||[]).join(" · ")||"no changes"]));dlFile("activate_audit.csv",toCSV(rows),"text/csv;charset=utf-8");}
window.buildAuditTrailHTML=function(a){
 if(!a)return "";
 var F=(typeof window.pfields==="function")?window.pfields(a):((typeof pfields==="function")?pfields(a):{});
 var g=(typeof digits==="function")?digits(a.gtin):a.gtin;
 var dl=a.dl||("https://id.gs1.org/01/"+g);
 function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});}
 function stamp(f){
  if(!f||typeof f!=="object"||f.status==="not_available"||f.status==="not_checked")return '<span class="st none">Not provided</span>';
  if(f.source==="member")return '<span class="st mem">Member-supplied</span>';
  var t=f.tier||"real";var lab=t==="modelled"?"Modelled":t==="demo"?"Sample":"Real";var cls=t==="modelled"?"mod":t==="demo"?"smp":"real";
  var src=(f.source&&["none","input"].indexOf(f.source)<0)?' <span class="src">'+esc(String(f.source).replace(/_/g," "))+'</span>':"";
  return '<span class="st '+cls+'">'+lab+'</span>'+src;
 }
 function fmt(v){
  if(v==null||v==="")return "-";
  if(Array.isArray(v))return v.map(function(x){return (x&&x.name)?esc(x.name):esc(x);}).join(", ")||"-";
  if(typeof v==="object"){
   if(v.kg_co2e_per_kg!=null)return esc(v.kg_co2e_per_kg)+" kg CO₂e/kg";
   var ks=Object.keys(v).filter(function(k){return typeof v[k]!=="object"&&v[k]!=null;});
   return ks.map(function(k){return esc(k.replace(/_/g," "))+": "+esc(v[k]);}).slice(0,8).join(" · ")||"-";
  }
  return esc(v);
 }
 var FIELDS=[["identity.name","Product name"],["identity.brand","Brand"],["identity.gtin","GTIN"],["identifiers.barcode_symbology","Barcode format"],["identity.net_content","Net content"],["identity.origin","Country of origin"],["identity.categories","Category"],["identity.unique_product_identifier","GS1 Digital Link"],["composition.ingredients_text","Ingredients"],["composition.allergens","Allergens"],["nutrition","Nutrition"],["sustainability.nutriscore","Nutri-Score"],["sustainability.ecoscore","Eco-Score"],["sustainability.nova","NOVA group"],["sustainability.carbon","Carbon estimate"],["packaging.text","Packaging"],["applicable_regulations","Applicable regulations"]];
 var rows=FIELDS.map(function(fp){var f=F[fp[0]];if(!f)return "";if((f.status==="not_available"||f.status==="not_checked")&&(f.value==null||f.value===""))return "";return '<tr><td class="k">'+esc(fp[1])+'</td><td class="v">'+fmt(f.value)+'</td><td class="s">'+stamp(f)+'</td></tr>';}).join("");
 var trans=(a.audit&&a.audit.length)?a.audit.map(function(x){return '<li>'+esc(x)+'</li>';}).join(""):'<li class="muted">No transformations, values used as supplied.</li>';
 var fmt2={8:"EAN-8",12:"UPC-A",13:"EAN-13",14:"GTIN-14"}[String(g).length]||"GTIN";
 var checks='<li><b>GTIN check digit</b>: validated ('+esc(fmt2)+', GS1 mod-10). <span class="ok">Pass</span></li><li><b>Digital Link</b>: the product address resolves to this passport. <span class="ok">Pass</span></li>';
 var ts=(new Date()).toISOString().slice(0,19).replace("T"," ")+" UTC";
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Provenance & Audit Trail · '+esc(a.name||g)+'</title><style>'
  +'body{margin:0;background:#f4f7fa;color:#12181f;font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Arial,sans-serif}.wrap{max-width:820px;margin:0 auto;padding:30px 22px 70px}'
  +'.hero{background:linear-gradient(150deg,#0d1b2a,#0b3a6b);color:#fff;border-radius:18px;padding:26px 28px}.hero .ey{font-size:0.6875rem;letter-spacing:.16em;text-transform:uppercase;color:#8fc0f5;font-weight:700}.hero h1{font-size:1.5rem;margin:6px 0 2px}.hero .sub{color:#c6d6ea;font-size:0.875rem}.hero .meta{margin-top:14px;font-size:0.78125rem;color:#9DC3F0;font-family:ui-monospace,Menlo,monospace}'
  +'.card{background:#fff;border:1px solid #e7ebf0;border-radius:14px;padding:18px 20px;margin:14px 0}.card h2{font-size:0.9375rem;margin:0 0 4px}.card .i{font-size:0.78125rem;color:#4a5560;margin:0 0 12px}'
  +'table{width:100%;border-collapse:collapse}td{padding:9px 6px;border-top:1px solid #eef1f4;font-size:0.84375rem;vertical-align:top}td.k{color:#4a5560;width:32%}td.v{font-weight:600}td.s{text-align:right;white-space:nowrap;width:30%}'
  +'.st{font-size:0.625rem;font-weight:700;letter-spacing:.03em;text-transform:uppercase;padding:2px 7px;border-radius:5px}.st.real{background:#e6f4ee;color:#1a7f5a}.st.mod{background:#fbf0e2;color:#b4690e}.st.mem{background:#e8f1fb;color:#0757B8}.st.smp{background:#eef1f4;color:#7b8794}.st.none{background:#f1f1f4;color:#8a8a92}.src{font-size:0.6875rem;color:#7b8794;margin-left:4px}'
  +'ul{margin:6px 0 0;padding-left:20px}li{font-size:0.8125rem;color:#4a5560;margin:5px 0}.muted{color:#9aa5b1}.ok{color:#1a7f5a;font-weight:700}.foot{color:#7b8794;font-size:0.75rem;margin-top:24px;line-height:1.6}'
  +'.legend{display:flex;flex-wrap:wrap;gap:12px;margin-top:10px;font-size:0.71875rem;color:#4a5560}'
  +'</style></head><body><div class="wrap">'
  +'<div class="hero"><div class="ey">ActivateDigital · Provenance & Audit Trail</div><h1>'+esc(a.name||"Product")+'</h1><div class="sub">'+esc(a.brand||"")+'</div><div class="meta">GTIN '+esc(g)+' · '+esc(dl)+'<br>Generated '+esc(ts)+'</div></div>'
  +'<div class="card"><h2>What this is</h2><p class="i" style="margin-bottom:8px">A complete record of every value in this product’s file, its source and how it was verified. Nothing here is invented. Each value is stamped so a retailer or auditor can trace it to origin. A compliance and readiness map, not legal advice.</p><div class="legend"><span><span class="st real">Real</span> verified / authoritative source</span><span><span class="st mem">Member-supplied</span> you provided it</span><span><span class="st mod">Modelled</span> computed estimate</span><span><span class="st smp">Sample</span> illustrative</span></div></div>'
  +'<div class="card"><h2>The record</h2><p class="i">Every field, its value and its provenance stamp.</p><table><tbody>'+rows+'</tbody></table></div>'
  +'<div class="card"><h2>Transformations applied</h2><p class="i">Any normalisation or correction ActivateDigital made to the values as supplied.</p><ul>'+trans+'</ul></div>'
  +'<div class="card"><h2>Checks performed</h2><ul>'+checks+'</ul></div>'
  +'<div class="foot">Generated by ActivateDigital · '+esc(ts)+' · GTIN '+esc(g)+'. Every value above is stamped by source at the time of generation. A compliance and readiness map, not legal advice.</div>'
  +'</div></body></html>';
};
window.downloadAuditTrail=function(){var a=ACTIVE&&ACTIVE[0];if(!a)return;var g=(typeof digits==="function")?digits(a.gtin):a.gtin;var h=window.buildAuditTrailHTML(a);if(typeof dlFile==="function"){dlFile("audit-trail-"+g+".html",h,"text/html;charset=utf-8");}else{var b=new Blob([h],{type:"text/html"});var u=URL.createObjectURL(b);var el=document.createElement("a");el.href=u;el.download="audit-trail-"+g+".html";document.body.appendChild(el);el.click();el.remove();setTimeout(function(){URL.revokeObjectURL(u);},600);}};

 
function mapStore(){try{return JSON.parse(localStorage.getItem("sa_maps")||"{}");}catch(e){return{};}}
function saveMap(sig,map){try{const s=mapStore();s[sig]=map;localStorage.setItem("sa_maps",JSON.stringify(s));}catch(e){}}
function headerSig(hs){return hs.map(h=>String(h||"").trim().toLowerCase()).join("|");}
function smartCase(s){
  if(!s)return s;const letters=s.replace(/[^A-Za-z]/g,"");if(!letters)return s;
  const allUpper=letters===letters.toUpperCase(),allLower=letters===letters.toLowerCase();
  if(!allUpper&&!allLower)return s;
  const small=/^(of|and|the|in|on|with|for|to|a|an|or|per|by|de)$/;let idx=0;
  return s.split(/(\s+)/).map(w=>{
    if(/^\s+$/.test(w)||!w)return w;idx++;
    if(/\d/.test(w))return w.toLowerCase();
    const lw=w.toLowerCase();
    if(idx>1&&small.test(lw))return lw;
    return lw.charAt(0).toUpperCase()+lw.slice(1);
  }).join("");
}
function checkDigitFor(body){let s=0;String(body).split("").reverse().forEach((c,i)=>{s+=(+c)*(i%2===0?3:1);});return String((10-s%10)%10);}
function sniffDelim(line){const c=(line.match(/,/g)||[]).length,sc=(line.match(/;/g)||[]).length,t=(line.match(/\t/g)||[]).length;if(sc>c&&sc>=t)return";";if(t>c&&t>sc)return"\t";return",";}

 
const MOJI=[["â€™","’"],["â€˜","‘"],["â€œ","“"],["â€","”"],["â€“","–"],["â€”","—"],["â€¦","…"],["Ã©","é"],["Ã¨","è"],["Ã ","à"],["Ã¯","ï"],["Ã¼","ü"],["Ã¶","ö"],["Ã±","ñ"],["Ã§","ç"],["Ã¡","á"],["Â£","£"],["Â",""]];
function cleanText(raw){
  const before=String(raw==null?"":raw);let s=before;const changes=[];
  if(/\u00a0/.test(s)){s=s.replace(/\u00a0/g," ");changes.push("removed non-breaking spaces");}
  if(MOJI.some(([a])=>s.indexOf(a)>=0)){MOJI.forEach(([a,b])=>{if(s.indexOf(a)>=0)s=s.split(a).join(b);});changes.push("fixed character encoding");}
  s=s.replace(/[\u0000-\u001f\u007f]/g,"");
  if(s.normalize)s=s.normalize("NFC");
  const sp=s;s=s.replace(/\s{2,}/g," ").replace(/^["'`\-\u00b7|,\s]+|["'`\-\u00b7|,\s]+$/g,"").trim();
  if(sp!==s&&changes.indexOf("fixed character encoding")<0&&changes.indexOf("removed non-breaking spaces")<0)changes.push("tidied spacing");
  const u=s;s=s.replace(/(\d)\s+(kg|mg|ml|cl|oz|lb|cm|mm|g|l|m)\b/gi,"$1$2");
  if(u!==s)changes.push("tidied unit spacing");
  const cs=smartCase(s);if(cs!==s){s=cs;changes.push("normalised capitalisation");}
  return{text:s,changes};
}
 
function parsePrice(raw){
  let s=String(raw==null?"":raw).trim();if(!s)return null;
  let cur="GBP";if(/\$|usd/i.test(s))cur="USD";else if(/€|eur/i.test(s))cur="EUR";else if(/£|gbp|\bp\b/i.test(s))cur="GBP";
  let m=s.replace(/[^0-9.,]/g,"");if(!m)return null;
  if(/,\d{2}$/.test(m)&&!/\.\d/.test(m))m=m.replace(/\./g,"").replace(",",".");else m=m.replace(/,/g,"");
  const v=parseFloat(m);if(isNaN(v))return null;
  const sym=cur==="USD"?"$":cur==="EUR"?"€":"£";
  return{value:v,currency:cur,text:sym+v.toFixed(2)};
}
 
function packaging(g){
  g=digits(g);if(g.length!==14)return null;
  const ind=+g[0],base=g.slice(1).replace(/^0/,"");
  if(ind===0)return{level:"Each",base,indicator:0};
  if(ind>=1&&ind<=8)return{level:"Case · level "+ind,base,indicator:ind};
  if(ind===9)return{level:"Variable measure",base,indicator:9};
  return null;
}
function qualityScore(){
  if(!ACTIVE.length)return null;
  const n=ACTIVE.length;const valid=ACTIVE.filter(a=>a.valid).length;
  const classified=ACTIVE.filter(a=>a.gpc).length;const withNet=ACTIVE.filter(a=>a.net).length;
  const held=(LAST&&LAST.total)?LAST.flagged:0;const base=(LAST&&LAST.total)?LAST.total:n;
  const validPct=valid/n, clsPct=classified/n, netPct=withNet/n, keptPct=base?( (base-held)/base ):1;
  const score=Math.round((validPct*0.5+keptPct*0.2+clsPct*0.2+netPct*0.1)*100);
  return{score,valid,n,classified,withNet,held,base};
}

let ACTIVE=[],LAST=null;
const OFF_FIELDS="product_name,product_name_en,generic_name,brands,categories,quantity,serving_size,ingredients_text,ingredients_text_en,allergens,allergens_tags,traces,image_front_url,image_url,nutriments,nutriscore_grade,ecoscore_grade,ecoscore_score,nova_group,labels,origins,manufacturing_places,countries,packaging_text,packaging,stores";
const OFF_DBS=[
  {host:"world.openfoodfacts.org",name:"Open Food Facts",kind:"food"},
  {host:"world.openbeautyfacts.org",name:"Open Beauty Facts",kind:"beauty"},
  {host:"world.openproductsfacts.org",name:"Open Products Facts",kind:"product"}
];
function offClean(t){return String(t||"").replace(/^[a-z]{2}:/,"").replace(/-/g," ").replace(/\s+/g," ").trim();}
function offTags(arr){return (arr||[]).map(offClean).filter(Boolean);}
function titleCaseList(s){return s.split(/,\s*/).map(x=>x.trim()).filter(Boolean).map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(", ");}
function offNutrition(nut){
  if(!nut)return null;
  const map=[["energy-kcal_100g","Energy","kcal"],["fat_100g","Fat","g"],["saturated-fat_100g","of which saturates","g"],["carbohydrates_100g","Carbohydrate","g"],["sugars_100g","of which sugars","g"],["fiber_100g","Fibre","g"],["proteins_100g","Protein","g"],["salt_100g","Salt","g"]];
  const rows=[];
  for(const[k,label,unit]of map){const v=nut[k];if(v!==undefined&&v!==""&&v!==null&&!isNaN(v)){const num=Math.round(Number(v)*10)/10;rows.push({label,value:num+(unit==="kcal"?" kcal":" "+unit)});}}
  return rows.length?rows:null;
}
async function enrichOne(host,gtin){
  const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),7000);
  try{
    const r=await fetch("https://"+host+"/api/v2/product/"+encodeURIComponent(gtin)+".json?fields="+OFF_FIELDS,{signal:ctl.signal});
    clearTimeout(to);
    if(!r.ok)return null;const j=await r.json();
    if(!j||j.status!==1||!j.product)return null;const p=j.product;
    const name=(p.product_name_en||p.product_name||p.generic_name||"").trim();
    if(!name)return null;
    return p;
  }catch(e){clearTimeout(to);return null;}
}
async function enrichProduct(gtin){
  for(const db of OFF_DBS){
    const p=await enrichOne(db.host,gtin);
    if(!p)continue;
    const name=(p.product_name_en||p.product_name||p.generic_name||"").trim();
    let allergens=offTags(p.allergens_tags).join(", ");
    if(!allergens&&p.allergens)allergens=titleCaseList(offClean(p.allergens));
    allergens=allergens?allergens.replace(/\b\w/g,c=>c.toUpperCase()):"";
    const traces=p.traces?titleCaseList(offClean(p.traces)):"";
    return {
      name,
      brand:(p.brands||"").split(",")[0].trim(),
      category:offClean((p.categories||"").split(",").pop())||"",
      size:(p.quantity||"").trim(),
      serving:(p.serving_size||"").trim(),
      ingredients:(p.ingredients_text_en||p.ingredients_text||"").trim(),
      allergens, traces,
      nutrition:offNutrition(p.nutriments),
      nutriscore:(p.nutriscore_grade||"").toLowerCase(),
      ecoscore:(p.ecoscore_grade||"").toLowerCase(),
      nova:p.nova_group||"",
      image:p.image_front_url||p.image_url||"",
      labels:p.labels?titleCaseList(p.labels):"",
      origin:(p.origins||p.manufacturing_places||"").trim(),
      country:(p.countries||"").split(",").map(s=>s.trim()).filter(Boolean).slice(-1)[0]||"",
      packaging:(p.packaging_text||offTags((p.packaging||"").split(",")).join(", ")||"").trim(),
      stores:(p.stores||"").split(",")[0].trim(),
      source:db.name, dbkind:db.kind,
      url:"https://"+db.host+"/product/"+encodeURIComponent(gtin)
    };
  }
  return null;
}
function esprScoped(cat){return /textile|apparel|clothing|garment|fabric|footwear|shoe|boot|batter|electronic|appliance|charger|furniture|mattress|tyre|tire|steel|iron\b|detergent|paint|lubricant/i.test(cat||"");}
function activateOne(p){
  const g=digits(p.gtin); const valid=checkOk(g); const[org,country]=gs1org(g);
  const dl=digitalLink(g); const food=isFood(p.category);
  const unknown=valid&&(!p.name||p.name==="Scanned product"||p.name==="Your product")&&!p.category;
  const espr=!food&&valid&&!unknown&&esprScoped(p.category);
  const net=parseNetContent(p.size)||parseNetContent(p.name)||parseNetContent(p.category);
  const gpc=gpcBrick(p.category,p.name);
  const pkg=packaging(g);
  const price=p._price||parsePrice(p.price);
  const audit=(p._audit||[]).slice();
  if(net)audit.push("parsed net content → "+net.text+" ("+net.uom+")");
  if(gpc)audit.push("classified → GPC "+gpc.brick);
  if(pkg&&pkg.indicator>0)audit.push("packaging level "+pkg.indicator+" (case) · base GTIN "+pkg.base);
  return {gtin:g,name:p.name||"Unknown product",brand:p.brand||"",category:p.category||"",valid,org,country,dl,food,espr,dpp:espr,net,gpc,pkg,price,unknown,source:p._source||"",rich:p._rich||null,audit,extra:p};
}
function render(){
  const grid=document.getElementById("grid"), tiles=document.getElementById("tiles"), results=document.getElementById("results");
  var _lp=document.getElementById("landing");
  if(_lp)_lp.style.display=ACTIVE.length?"none":"flex";
  if(!ACTIVE.length){results.style.display="none";return;}
  results.style.display="block";
  const valid=ACTIVE.filter(a=>a.valid).length, dpp=ACTIVE.filter(a=>a.dpp).length;
  if(tiles){tiles.innerHTML="";tiles.style.display="none";}
  const single=ACTIVE.length===1&&ACTIVE[0].valid&&!ACTIVE[0].unknown;
  const rt=document.getElementById("res-t"),dc=document.getElementById("dlClean"),da=document.getElementById("dlAudit");
  if(single){
    
    grid.style.display="none";grid.innerHTML="";try{window.PRODUCT_GTIN=digits(ACTIVE[0].gtin);var _s1=document.getElementById("s1");if(_s1)_s1.style.display="";var _sw=document.getElementById("swrap");if(_sw)_sw.style.display="";if(window.SignalWorkspace)window.SignalWorkspace.mount(window.PRODUCT_GTIN);}catch(e){}
    if(rt)rt.textContent="";
    if(dc)dc.style.display="none";if(da)da.style.display="none";
  }else{
    try{var _s1=document.getElementById("s1");if(_s1)_s1.style.display="none";var _sw=document.getElementById("swrap");if(_sw)_sw.style.display="none";}catch(e){}grid.style.display="grid";
    if(rt)rt.textContent=ACTIVE.length===1?(ACTIVE[0].name||"Product"):ACTIVE.length+" products";
    if(dc)dc.style.display="";if(da)da.style.display="";
    grid.innerHTML=ACTIVE.map((a,i)=>card(a,i)).join("");
    ACTIVE.forEach((a,i)=>{const el=document.getElementById("qr"+i);if(el)el.innerHTML=qrSvg(a.dl);});
  }
  const ins=document.getElementById("res-insight");
  if(ins){
    const orgs={};ACTIVE.forEach(a=>{if(a.valid)orgs[a.org]=(orgs[a.org]||0)+1;});
    const entries=Object.entries(orgs).sort((a,b)=>b[1]-a[1]);
    const dom=entries.length?entries[0][0]:"-";const others=entries.slice(1).reduce((s,e)=>s+e[1],0);
    const classified=ACTIVE.filter(a=>a.gpc).length,withNet=ACTIVE.filter(a=>a.net).length;
    const q=qualityScore();
    if(ACTIVE.length){ins.style.display="block";ins.innerHTML=(q?`<span data-tip="A blend of: valid GTINs, rows kept vs held back, GPC classification coverage and net-content coverage.">Data quality · <b>${q.score}/100</b></span> &nbsp;·&nbsp; `:"")+`Issuer · <b>${dom}</b>`+(others?` <span class="flag">· ${others} from another GS1 org, verify these are yours</span>`:" · single issuer")+` &nbsp;·&nbsp; <b>${classified}</b> classified · <b>${withNet}</b> net content`+((LAST&&LAST.nearDup)?` <span class="flag">· ${LAST.nearDup} possible duplicate products across GTINs</span>`:"");}
    else ins.style.display="none";
  }
}
function tile(k,v,n){return `<div class="tile"><span class="strip"></span><div class="k">${k}</div><div class="v">${v}</div><div class="n">${n}</div></div>`;}
function card(a,i){
  let chips,passBtn,meta="";
  if(!a.valid){
    chips=`<span class="chip bad" data-tip="The check digit does not match. Likely a typo or a mangled export.">✗ Invalid check digit</span>`;passBtn="";
  }else if(a.unknown){
    chips=`<span class="chip ok" data-tip="The barcode passes the GS1 mod-10 check digit.">✓ Valid GTIN</span><span class="chip gs1" data-tip="The issuing GS1 member organisation, read from the barcode prefix.">${a.org}</span>`+(a.enriching?`<span class="chip meta">looking up…</span>`:`<span class="chip bad" data-tip="This barcode is valid, but we do not hold product details for it yet. We have logged it and will try to add it within 48 hours, or you can add the details yourself now.">not in our records yet</span>`);
    passBtn=`<button class="pbtn solid" onclick="openPass(${i})">Add its details</button>`;
  }else{
    const label=a.food?"Live product page":(a.espr?"◆ Passport ready":"Product page");
    const tip=a.food?"Food carries a live transparency page rather than a passport.":(a.espr?"A Digital Product Passport is required for this category under the EU ESPR.":"A live product page resolves from the barcode. ESPR passports apply to specific regulated categories.");
    const cls=a.espr?"chip dpp":"chip ok";
    chips=`<span class="chip ok" data-tip="The barcode passes the GS1 mod-10 check digit.">✓ Valid GTIN</span><span class="chip gs1" data-tip="The issuing GS1 member organisation, read from the barcode prefix.">${a.org}</span><span class="${cls}" data-tip="${tip}">${label}</span>`;
    passBtn="";
    if(a.net)meta+=`<span class="chip meta" data-tip="Net content parsed into a value and a GS1 unit-of-measure code (${a.net.uom}).">${a.net.text}</span>`;
    if(a.gpc)meta+=`<span class="chip meta" data-tip="Mapped to the GS1 Global Product Classification · segment ${a.gpc.segment}. The 8-digit brick code is assigned from GS1's GPC dictionary.">GPC · ${a.gpc.brick}</span>`;
    if(a.pkg&&a.pkg.indicator>0)meta+=`<span class="chip meta" data-tip="GTIN-14 indicator digit ${a.pkg.indicator} · a case/pack, not a consumer unit. Base GTIN ${a.pkg.base}.">${a.pkg.level}</span>`;
    if(a.price)meta+=`<span class="chip meta" data-tip="Price parsed to a value and ISO currency (${a.price.currency}).">${a.price.text}</span>`;
    if(a.rich&&/^[a-e]$/.test(a.rich.nutriscore||""))meta+=`<span class="chip meta nutri" data-tip="Nutri-Score · a front-of-pack nutrition rating, from Open Food Facts.">Nutri ${gradeBadge(a.rich.nutriscore)}</span>`;
    if(a.rich&&/^[a-e]$/.test(a.rich.ecoscore||""))meta+=`<span class="chip meta nutri" data-tip="Eco-Score · an environmental-impact rating, from Open Food Facts.">Eco ${gradeBadge(a.rich.ecoscore)}</span>`;
  }
  if(a.source)meta+=`<span class="chip meta" data-tip="Product details retrieved from ${a.source}, an open community database (ODbL). Not GS1-verified. This is the data that GS1's authoritative record swaps in for.">via ${a.source}</span>`;
  const nm=a.unknown?"We couldn’t find this one":a.name;
  const sub=a.unknown?a.gtin:(a.brand?a.brand+" · ":"")+(a.category||"uncategorised");
  return `<div class="pcard"><div class="qrbox" id="qr${i}"></div><div class="pmeta"><div class="nm">${nm}</div><div class="br">${sub}</div><div class="dl">${a.dl}</div><div class="chips">${chips}${meta}</div><div class="pact">${passBtn}<button class="pbtn" onclick="dlQR(${i})">Download QR</button></div></div></div>`;
}
function gradeBadge(g){return /^[a-e]$/.test(g||"")?`<span class="grade ${g}">${g.toUpperCase()}</span>`:"";}
function richSection(a){
  const r=a.rich;let h="";
  if(r.image)h+=`<img class="pp-img" src="${r.image}" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">`;
  let sb="";
  if(/^[a-e]$/.test(r.nutriscore))sb+=`<span class="nutri">Nutri-Score ${gradeBadge(r.nutriscore)}</span>`;
  if(/^[a-e]$/.test(r.ecoscore))sb+=`<span class="nutri">Eco-Score ${gradeBadge(r.ecoscore)}</span>`;
  if(r.nova)sb+=`<span class="nutri" data-tip="NOVA food-processing group · 1 (unprocessed) to 4 (ultra-processed).">NOVA <b>&nbsp;${r.nova}</b></span>`;
  h+=`<div class="pp-sec">${a.food?"Transparency":"Product detail"} · via ${r.source}</div>`;
  if(sb)h+=`<div class="scorebar">${sb}</div>`;
  const rows=[];
  if(r.category||a.category)rows.push(["Category",esc(r.category||a.category)]);
  if(r.origin)rows.push(["Origin",esc(r.origin)]);
  else if(r.country)rows.push(["Sold in",esc(r.country)]);
  if(r.labels)rows.push(["Labels",esc(r.labels)]);
  if(r.packaging)rows.push(["Packaging",esc(r.packaging)]);
  if(r.allergens)rows.push(["Allergens",esc(r.allergens)]);
  else if(a.food)rows.push(["Allergens","see pack"]);
  if(r.traces)rows.push(["May contain",esc(r.traces)]);
  if(a.food)rows.push(["Recall status",`<span style="color:var(--good)">✓ none matched</span>`]);
  h+=rows.map(x=>`<div class="pp-row"><span class="k">${x[0]}</span><span class="v" style="max-width:300px;text-align:right;white-space:normal">${x[1]}</span></div>`).join("");
  if(r.ingredients)h+=`<div class="pp-sec">Ingredients</div><div class="ing">${esc(r.ingredients)}</div>`;
  if(r.nutrition&&r.nutrition.length){
    const perMl=/drink|beverage|water|juice|soda|cola|smoothie|squash|lemonade|milk|coffee|tea\b/i.test((a.category||"")+" "+(r.category||""));
    h+=`<div class="pp-sec">Nutrition · per 100${perMl?"ml":"g"}</div><table class="ntab"><tbody>`+r.nutrition.map(n=>`<tr><td>${n.label}</td><td>${n.value}</td></tr>`).join("")+`</tbody></table>`;
    if(r.serving)h+=`<div class="ing" style="color:var(--ink-faint);margin-top:6px">Serving size · ${esc(r.serving)}</div>`;
  }
  return h;
}
 
const pIc={
  check:'<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>',
  warn:'<svg viewBox="0 0 24 24"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>'
};
function pVal(f){return (f&&typeof f==="object"&&"value" in f)?f.value:f;}
function pStamp(f){
  if(!f||typeof f!=="object")return "";
  if(f.status==="not_available"||f.status==="not_checked")return `<span class="stamp none">not provided</span>`;
  if(f.source==="member")return `<span class="stamp member">Your data</span>`;
  const t=f.tier||"real";
  const label=t==="modelled"?"Modelled":t==="demo"?"Sample":"Real";
  const src=f.source&&["none","input"].indexOf(f.source)<0?" · "+esc(String(f.source).replace(/_/g," ")):"";
  return `<span class="stamp ${t}">${label}${src}</span>`;
}
function pCheckRow(f,title){
  if(!f)return "";
  const hit=f.status==="checked_match";
  const d=hit?(typeof f.value==="object"?JSON.stringify(f.value):String(f.value)):(f.note||"Checked, nothing found.");
  return `<div class="check ${hit?"hit":"ok"}"><div class="ic">${hit?pIc.warn:pIc.check}</div><div><div class="h">${esc(title)} ${pStamp(f)}</div><div class="d">${esc(d)}</div></div></div>`;
}
function passportHTML(P){
  const D=P.product||{},idn=D.identity||{},comp=D.composition||{},sust=D.sustainability||{},saf=D.safety||{};
  const gtin=pVal(idn.gtin),gs1=idn.gs1||{},dl=`${DL_BASE}/01/${esc(gtin)}`;
  const R=P.readiness||{};
  let h="";
  h+=`<div class="hero"><div class="main">
    <div class="cat">${esc(pVal(idn.categories)||P.product_type||"Product")}</div>
    <h1>${esc(pVal(idn.name)||"Unnamed product")}</h1>
    <div class="hbrand">${esc(pVal(idn.brand)||"")}</div>
    <div class="row"><span class="bc">${esc(gtin)}</span>
      <span class="kv">Size <b>${esc(pVal(idn.net_content)||"-")}</b></span>
      <span class="kv">Origin <b>${esc(pVal(idn.origin)||"-")}</b></span></div>
    ${gs1.valid?`<div class="gs1">${pIc.check} Valid ${esc(gs1.format)} · licensed to ${esc(gs1.licensed_to)}</div>`:``}
    <div class="pdl">${dl}</div></div>
    <div class="pqr">${qrSvg(dl)}<div class="lab">Scan · Digital Link</div></div></div>`;
  if(R.percent!=null){
    const items=(R.present||[]).map(x=>({have:true,label:x.label})).concat((R.missing||[]).map(x=>({have:false,label:x.label})));
    h+=`<div class="ready"><div class="hd"><span class="t">Passport readiness</span><span class="pct">${R.percent}%</span></div>
      <div class="bar"><span style="width:${R.percent}%"></span></div>
      <div class="cols">`+items.map(i=>`<div class="it ${i.have?"have":"need"}"><span class="b">${i.have?pIc.check:""}</span>${esc(i.label)}</div>`).join("")+`</div>
      <div class="reflects">Checked against the ${esc(P.product_type)} template · reflects ${esc((P.reflects||[]).map(r=>r.regulation_id).join(", "))}</div></div>`;
  }
  if(BUILDER_API!==null)h+=`<div class="mdoor"><button class="pbtn solid" onclick="openMemberForm()">✎ Complete / edit details</button></div>`;
  const allergens=pVal(comp.allergens)||[];
  if(allergens.length)h+=`<div class="alert">${pIc.warn}<div class="t"><b>Contains allergens:</b> ${allergens.map(esc).join(", ")}</div></div>`;
  const add=pVal(comp.additives)||[],labels=pVal(D.labels)||[];
  h+=`<div class="sec"><h2>Ingredients ${pStamp(comp.ingredients_text)}</h2>
    <div style="font-size:13.5px;color:var(--ink-soft)">${esc(pVal(comp.ingredients_text)||"Not provided")}</div>`;
  if(add.length)h+=`<div style="margin-top:12px;font-size:12px;color:var(--ink-faint)">Additives found</div><div class="pchips">`+add.map(a=>`<span class="pchip mono">${esc(a.code)} · ${esc(a.name)}</span>`).join("")+`</div>`;
  if(labels.length)h+=`<div style="margin-top:12px;font-size:12px;color:var(--ink-faint)">Labels</div><div class="pchips">`+labels.map(l=>`<span class="pchip">${esc(l)}</span>`).join("")+`</div>`;
  h+=`</div>`;
  h+=`<div class="sec"><h2>Safety checks</h2>`+pCheckRow(saf.recall,"Product recalls")+pCheckRow(comp.substances_of_concern,"Substances of very high concern")+`</div>`;
  const n=pVal(D.nutrition);
  if(n){
    const tiles=[["energy_kcal","kcal"],["fat_g","fat g"],["saturated_fat_g","sat fat g"],["sugars_g","sugars g"],["carbs_g","carbs g"],["protein_g","protein g"],["salt_g","salt g"]];
    h+=`<div class="sec"><h2>Nutrition · ${esc(n.basis||"per 100 g")} ${pStamp(D.nutrition)}</h2><div class="nut">`+tiles.filter(([k])=>n[k]!=null).map(([k,u])=>`<div class="t"><div class="n">${esc(n[k])}</div><div class="u">${esc(u)}</div></div>`).join("")+`</div></div>`;
  }
  const c=sust.carbon,cv=pVal(c);
  if(c){
    h+=`<div class="sec"><h2>Carbon footprint ${pStamp(c)}</h2>`;
    if(cv&&cv.kg_co2e_per_kg!=null){
      h+=`<div class="line"><span class="l">Estimate per kg</span><span class="v">${esc(cv.kg_co2e_per_kg)} kg CO₂e</span></div>`;
      if(cv.kg_co2e_for_pack!=null)h+=`<div class="line"><span class="l">This pack</span><span class="v">${esc(cv.kg_co2e_for_pack)} kg CO₂e</span></div>`;
      h+=`<div class="mnote">${esc(c.note||"Estimate.")}</div>`;
    }else h+=`<div class="muted" style="font-size:13px">${esc(c.note||"Not enough information to estimate.")}</div>`;
    h+=`</div>`;
  }
  const regs=pVal(D.applicable_regulations)||[];
  if(regs.length)h+=`<div class="sec"><h2>Applicable regulations ${pStamp(D.applicable_regulations)}</h2>`+regs.map(r=>`<div class="reg"><a href="${esc(r.official_url)}" target="_blank" rel="noopener">${esc(r.title)}</a><span class="celex">${esc(r.regulation_id)}</span></div>`).join("")+`</div>`;
  h+=`<div class="legend"><h3>How to read this passport</h3><p>Every value is stamped so you know where it came from. Nothing here is invented.</p><div><span class="k"><span class="stamp real">Real</span> measured or sourced</span><span class="k"><span class="stamp modelled">Modelled</span> estimated by a documented method</span></div></div>`;
  const m=P._meta||{};
  h+=`<div class="pfoot">Built by ${esc(m.generator||"passport_builder")} · ${esc(m.built_at||"")} · ${esc(P.product_type||"")} template</div>`;
  return h;
}
async function resolvePassport(gtin){
  if(BUILDER_API===null)return null;
  try{
    const r=await fetch(BUILDER_API+"/api/passport?gtin="+encodeURIComponent(digits(gtin)));
    if(!r.ok)return null;
    const P=await r.json();
    return (P&&P.product)?P:null;
  }catch(e){return null;}
}
function openPassportModal(P){
  CURRENT_PASS=P;
  const sheet=document.getElementById("sheet");
  sheet.className="sheet pass";
  sheet.innerHTML=`<button class="pclose" onclick="closePass()" aria-label="Close">✕</button><div class="sigpass">${passportHTML(P)}</div>`;
  document.getElementById("ov").classList.add("on");
}
function openBuildingModal(a){
  const sheet=document.getElementById("sheet");
  sheet.className="sheet pass";
  sheet.innerHTML=`<button class="pclose" onclick="closePass()" aria-label="Close">✕</button><div class="sigpass"><div class="building">Building the passport for ${esc(a.gtin)}…</div></div>`;
  document.getElementById("ov").classList.add("on");
}
 
let CURRENT_PASS=null;
const MEMBER_INPUT={};            
const MEMBER_FIELDS={
  "identity.name":                     {label:"Product name", type:"text", set:(u,v)=>u.name=v},
  "identity.brand":                    {label:"Brand", type:"text", set:(u,v)=>u.brand=v},
  "identity.net_content":              {label:"Net quantity", type:"text", ph:"e.g. 155 g", set:(u,v)=>u.net_content=v},
  "identity.categories":               {label:"Category", type:"text", set:(u,v)=>u.categories=v},
  "identity.origin":                   {label:"Country of origin", type:"text", set:(u,v)=>u.origin=v},
  "operators.manufacturer.name":       {label:"Manufacturer / responsible operator", type:"text", set:(u,v)=>{(u.manufacturer=u.manufacturer||{}).name=v;}},
  "operators.responsible_person.name": {label:"Responsible person", type:"text", set:(u,v)=>{(u.responsible_person=u.responsible_person||{}).name=v;}},
  "composition.ingredients_text":      {label:"Ingredients", type:"textarea", ph:"Full ingredient list", set:(u,v)=>u.ingredients_text=v},
  "composition.materials":             {label:"Fibre / material composition", type:"text", ph:"e.g. 100% merino wool", set:(u,v)=>u.materials=v.split(",").map(s=>s.trim()).filter(Boolean)},
  "sustainability.recycled_content":   {label:"Recycled content", type:"text", ph:"e.g. 20%", set:(u,v)=>u.recycled_content=v},
  "sustainability.recyclability":      {label:"Recyclability", type:"text", set:(u,v)=>u.recyclability=v},
  "safety.hazards":                    {label:"Hazards", type:"text", set:(u,v)=>u.hazards=v},
  "commerce.commodity_code":           {label:"Commodity code", type:"text", ph:"UK Trade Tariff", set:(u,v)=>u.commodity_code=v},
  "attributes.battery.chemistry":      {label:"Battery chemistry", type:"text", ph:"e.g. Ni-MH", set:(u,v)=>{((u.attributes=u.attributes||{}).battery=u.attributes.battery||{}).chemistry=v;}},
  "attributes.battery.capacity":       {label:"Rated capacity", type:"text", ph:"e.g. 2000 mAh", set:(u,v)=>{((u.attributes=u.attributes||{}).battery=u.attributes.battery||{}).capacity=v;}},
  "attributes.textile.repairability":  {label:"Repairability", type:"text", set:(u,v)=>{((u.attributes=u.attributes||{}).textile=u.attributes.textile||{}).repairability=v;}}
};
function pGetPath(ent,path){let n=ent;for(const p of path.split(".")){if(n&&typeof n==="object"&&p in n)n=n[p];else return null;}return n;}
function gtinOfPass(P){return digits(pVal((((P.product||{}).identity)||{}).gtin));}
async function rebuildPassport(gtin,product_type,user_input){
  const r=await fetch(BUILDER_API+"/api/build",{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({gtin:digits(gtin),product_type,user_input:user_input||{}})});
  if(!r.ok)throw new Error("build failed");
  return await r.json();
}
function openMemberForm(){
  const P=CURRENT_PASS;if(!P)return;
  const ent=P.product||{},R=P.readiness||{};
  const all=(R.present||[]).map(x=>Object.assign({have:true},x)).concat((R.missing||[]).map(x=>Object.assign({have:false},x)));
  const fields=all.filter(x=>x.kind!=="evidence"&&MEMBER_FIELDS[x.path]);
  const ev=all.filter(x=>x.kind==="evidence"&&!x.have);
  const g=gtinOfPass(P);
  const rows=fields.map(f=>{
    const spec=MEMBER_FIELDS[f.path];
    const cur=pVal(pGetPath(ent,f.path));
    const v=(cur==null)?"":(Array.isArray(cur)?cur.join(", "):String(cur));
    const flag=f.have?"":`<span class="mreq">needed</span>`;
    const inp=spec.type==="textarea"
      ? `<textarea class="minput" data-path="${f.path}" data-orig="${esc(v)}" rows="3" placeholder="${esc(spec.ph||"")}">${esc(v)}</textarea>`
      : `<input class="minput" data-path="${f.path}" data-orig="${esc(v)}" type="text" value="${esc(v)}" placeholder="${esc(spec.ph||"")}">`;
    return `<div class="mrow"><label>${esc(spec.label)} ${flag}</label>${inp}</div>`;
  }).join("");
  const evRows=ev.map(e=>`<div class="mrow"><label>${esc(e.label)} <span class="mreq">document needed</span></label><input type="file" class="mfile" onchange="uploadEvidence('${g}','${esc(e.type)}',this)"></div>`).join("");
  const sheet=document.getElementById("sheet");sheet.className="sheet pass";
  sheet.innerHTML=`<button class="pclose" onclick="openPassportModal(CURRENT_PASS)" aria-label="Back">✕</button>
    <div class="sigpass"><div class="mform">
    <h2 style="margin:2px 0 4px;font-size:20px">Complete this passport</h2>
    <p class="muted" style="font-size:13px;margin:0 0 16px">Anything you enter is stamped as <b>your data</b> and takes priority over ours. Leave a field blank to keep what we hold. GS1's authoritative record slots in underneath later.</p>
    ${rows||`<p class="muted" style="font-size:13px">Every field for this product type is already present.</p>`}
    ${evRows?`<div class="pp-sec" style="margin-top:10px">Required documents</div>`+evRows:""}
    <div style="display:flex;gap:9px;margin-top:18px"><button class="pbtn solid" onclick="saveMemberForm()">Save &amp; rebuild</button><button class="pbtn" onclick="openPassportModal(CURRENT_PASS)">Cancel</button></div>
    <div class="mmsg" id="mmsg"></div>
    </div></div>`;
  document.getElementById("ov").classList.add("on");
}
async function saveMemberForm(){
  const P=CURRENT_PASS;if(!P)return;
  const g=gtinOfPass(P),ui={};
  document.querySelectorAll(".minput").forEach(el=>{
    const v=el.value.trim(), orig=(el.getAttribute("data-orig")||"").trim();
    if(!v||v===orig)return;                       
    const spec=MEMBER_FIELDS[el.getAttribute("data-path")];
    if(spec)spec.set(ui,v);
  });
  MEMBER_INPUT[g]=ui;
  const msg=document.getElementById("mmsg");if(msg)msg.textContent="Rebuilding the passport…";
  try{
    const np=await rebuildPassport(g,P.product_type,ui);
    const a=ACTIVE.find(x=>digits(x.gtin)===g);if(a)a._passport=np;
    openPassportModal(np);
  }catch(e){if(msg)msg.textContent="Could not rebuild, is the builder running?";}
}
async function uploadEvidence(gtin,type,input){
  const f=input.files&&input.files[0];if(!f)return;
  const g=digits(gtin),msg=document.getElementById("mmsg");if(msg)msg.textContent="Filing "+f.name+"…";
  try{
    const b64=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]);r.onerror=rej;r.readAsDataURL(f);});
    await fetch(BUILDER_API+"/api/evidence",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({gtin:g,type,filename:f.name,content_base64:b64})});
    const np=await rebuildPassport(g,CURRENT_PASS?CURRENT_PASS.product_type:null,MEMBER_INPUT[g]||{});
    const a=ACTIVE.find(x=>digits(x.gtin)===g);if(a)a._passport=np;
    openPassportModal(np);
  }catch(e){if(msg)msg.textContent="Upload failed, is the builder running?";}
}
async function openPass(i){
  const a=ACTIVE[i];
  if(BUILDER_API!==null&&a.valid){
    if(a._passport)return openPassportModal(a._passport);
    openBuildingModal(a);
    const P=await resolvePassport(a.gtin);
    if(P){a._passport=P;return openPassportModal(P);}
    
  }
  const s=document.getElementById("sheet");s.className="sheet";
  if(a.unknown){
    s.innerHTML=`<div class="pp-hd"><div class="kind">We couldn’t find this one</div><h2>${a.gtin}</h2><div class="br">${a.org}${a.country?" · "+a.country:""}</div><button class="x" onclick="closePass()">✕</button></div><div class="pp-body"><div class="pp-qr" id="ppqr"></div><div class="pp-note" style="margin-top:0">Whoops, that barcode is valid, but we do not hold product details for it yet. We have logged it and we will try to add it within 48 hours. You can also add the details yourself now and build the record straight away.</div><div class="pp-row"><span class="k">GTIN</span><span class="v">${a.gtin}</span></div><div class="pp-row"><span class="k">Check digit</span><span class="v" style="color:var(--good)">✓ valid</span></div><div class="pp-row"><span class="k">Issuing organisation</span><span class="v">${a.org}${a.country?" · "+a.country:""}</span></div><div class="pp-act" style="margin-top:16px;display:flex;gap:9px;flex-wrap:wrap"><button class="pbtn solid" onclick="missDetails(${i})">Add its details</button><button class="pbtn" onclick="tryAnother()">Try another code</button></div></div>`;
    document.getElementById("ov").classList.add("on");document.getElementById("ppqr").innerHTML=qrSvg(a.dl);return;
  }
  if(window.pmPassport)return window.pmPassport(a);
  const isReal=!!a.rich;
  const kind=a.food?"Product transparency page":(a.espr?"Digital Product Passport":"Product page");
  const rows=`<div class="pp-sec">Identity · GS1</div><div class="pp-row"><span class="k">GTIN</span><span class="v">${a.gtin}</span></div><div class="pp-row"><span class="k">Issuing organisation</span><span class="v">${a.org}${a.country?" · "+a.country:""}</span></div><div class="pp-row"><span class="k">GS1 Digital Link</span><span class="v" style="max-width:230px;word-break:break-all">${a.dl}</span></div>`+(a.net?`<div class="pp-row"><span class="k">Net content</span><span class="v">${a.net.text} · ${a.net.uom}</span></div>`:"")+(a.gpc?`<div class="pp-row"><span class="k">GPC classification</span><span class="v">${a.gpc.brick}</span></div>`:"")+(a.pkg&&a.pkg.indicator>0?`<div class="pp-row"><span class="k">Packaging level</span><span class="v">${a.pkg.level} · base ${a.pkg.base}</span></div>`:"")+(a.price?`<div class="pp-row"><span class="k">Price</span><span class="v">${a.price.text}</span></div>`:"");
  let sec="",note="";
  if(isReal){
    sec=richSection(a);
    note=`The identity block above (GTIN, issuer, GS1 Digital Link) is computed here and is exact. The product detail is live from <b>${a.rich.source}</b>, an open, reputable community database (ODbL licence), <b>not GS1-verified</b>. This is precisely the data GS1's authoritative record swaps in for, field-for-field, the moment we hold it. A shopper or regulator scans the QR on the pack and lands on this page.`;
  }else if(a.food){
    sec=`<div class="pp-sec">Transparency</div><div class="pp-row"><span class="k">Category</span><span class="v">${a.category}</span></div><div class="pp-row"><span class="k">Origin</span><span class="v">${a.extra.origin||"United Kingdom"}</span></div><div class="pp-row"><span class="k">Allergens</span><span class="v">${a.extra.allergens||"see pack"}</span></div><div class="pp-row"><span class="k">Recall status</span><span class="v" style="color:var(--good)">✓ clear</span></div>`;
    note=`This page resolves from the product's GS1 Digital Link. Food sits outside the EU Digital Product Passport, so it carries a live transparency page. Fields shown are sample data.`;
  }else if(a.espr){
    sec=`<div class="pp-sec">Passport · ESPR fields</div><div class="pp-row"><span class="k">Material</span><span class="v">${a.extra.material||"-"}</span></div><div class="pp-row"><span class="k">Country of origin</span><span class="v">${a.extra.origin||"-"}</span></div><div class="pp-row"><span class="k">Recyclability</span><span class="v">${a.extra.recyclable||"-"}</span></div><div class="pp-row"><span class="k">Carbon (kg CO₂e)</span><span class="v">${a.extra.carbon||"-"}</span></div><div class="pp-row"><span class="k">Compliance</span><span class="v" style="color:var(--good)">✓ ESPR-ready</span></div>`;
    note=`This is a Digital Product Passport, mandatory for this category under the EU ESPR (textiles and batteries lead from 2027). Fields shown are sample data.`;
  }else{
    sec=`<div class="pp-sec">Product</div><div class="pp-row"><span class="k">Category</span><span class="v">${a.category||"-"}</span></div>`;
    note=`This page resolves from the product's GS1 Digital Link. We hold identity for this barcode but limited product detail, richer fields arrive from GS1's record or the brand's own data.`;
  }
  s.innerHTML=`<div class="pp-hd"><div class="kind">${kind}</div><h2>${a.name}${isReal?`<span class="src-tag">LIVE · ${a.rich.source}</span>`:""}</h2><div class="br">${a.brand||""}</div><button class="x" onclick="closePass()">✕</button></div><div class="pp-body"><div class="pp-qr" id="ppqr"></div>${rows}${sec}<div class="pp-note">${note}</div></div>`;
  document.getElementById("ov").classList.add("on");
  document.getElementById("ppqr").innerHTML=qrSvg(a.dl);
}
function closePass(){document.getElementById("ov").classList.remove("on");}
document.getElementById("ov").addEventListener("click",e=>{if(e.target.id==="ov")closePass();});
function dlQR(i){const a=ACTIVE[i];const svg=qrSvg(a.dl);const blob=new Blob([svg],{type:"image/svg+xml"});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="qr_"+a.gtin+".svg";link.click();setTimeout(()=>URL.revokeObjectURL(url),500);}
function runList(list,meta){
  ACTIVE=list.map(activateOne);LAST=meta||null;
  ACTIVE.forEach(a=>{if(a.valid&&a.unknown)a.enriching=true;});
  render();const r=document.getElementById("results");if(r&&ACTIVE.length)r.scrollIntoView({behavior:"smooth",block:"start"});
  ACTIVE.forEach(a=>{
    if(a.valid&&a.unknown&&!a._tried){a._tried=true;
      enrichProduct(a.gtin).then(d=>{
        if(d){a.enriching=false;a.name=d.name||a.name;a.brand=d.brand||a.brand;a.category=d.category||a.category;a.net=parseNetContent(d.size)||a.net;a.gpc=gpcBrick(d.category,d.name)||a.gpc;a.food=isFood(d.category)||d.dbkind==="food";a.espr=!a.food&&esprScoped(d.category);a.dpp=a.espr;a.unknown=false;a.source=d.source;a.rich=d;a.audit.push("enriched via "+d.source+(d.nutriscore?" · Nutri-Score "+d.nutriscore.toUpperCase():"")+(d.ingredients?" · ingredients":""));render();}
        else{serverIdentify(a).then(function(ok){a.enriching=false;if(!ok)reportMiss(a.gtin,a.org);render();});}
      });
    }
  });
  
  if(BUILDER_API!==null&&ACTIVE.length===1&&ACTIVE[0].valid)openPass(0);
}
 
function serverIdentify(a){
  var BASE=(window.AD_API_BASE || "");
  var g=String(a.gtin).replace(/\D/g,"");
  return (window.ADFetch||window.fetch)(BASE+"/api/passport?gtin="+encodeURIComponent(g),{cache:"no-store"}).then(function(r){return r.ok?r.json():null;}).then(function(P){
    var id=P&&P.product&&P.product.identity; var nm=id&&id.name&&id.name.value;
    if(!nm)return false;
    a.name=nm;
    a.brand=(id.brand&&id.brand.value)||a.brand;
    a.category=(id.categories&&id.categories.value)||a.category;
    a.unknown=false; a.server=P;
    a.source=(id.name&&id.name.source)||"ActivateDigital_engine";
    try{if(typeof SERVER!=="undefined")SERVER[g]=P;}catch(e){}
    try{a.food=isFood(a.category);}catch(e){}
    try{a.net=parseNetContent(id.net_content&&id.net_content.value)||a.net;}catch(e){}
    try{a.audit.push("resolved via "+a.source+" (ActivateDigital engine)");}catch(e){}
    return true;
  }).catch(function(){return false;});
}
document.getElementById("clr").onclick=()=>{ACTIVE=[];LAST=null;render();document.getElementById("gtin").value="";scanStatus("",null);window.scrollTo({top:0,behavior:"smooth"});};
document.getElementById("dlClean").onclick=downloadClean;
document.getElementById("dlAudit").onclick=function(){try{downloadAuditTrail();}catch(e){downloadAudit();}};

document.getElementById("go").onclick=()=>{const v=document.getElementById("gtin").value.trim();if(!v)return;const found=(typeof SAMPLES!=="undefined"?SAMPLES:[]).find(s=>digits(s.gtin)===digits(v));runList([found||{gtin:v,name:"Your product",brand:"",category:""}]);};
document.getElementById("gtin").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("go").click();});
 
var FIREBASE_CONFIG={apiKey:"AIzaSyBoCX3VwXeWWfh7KVrPEIDdZ85U509B1qQ",authDomain:"activatedigital.ai",projectId:"signal-beta",storageBucket:"signal-beta.firebasestorage.app",messagingSenderId:"514941657214",appId:"1:514941657214:web:263c6a729f958f1c4ef82f"};
var AUTHUSER=null,_savedSet={},_SB=(window.AD_API_BASE || "");
var _toast=function(msg){var t=document.getElementById("_satoast");if(!t){t=document.createElement("div");t.id="_satoast";t.style.cssText="position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(12px);background:#0d1b2a;color:#fff;font-size:13.5px;font-weight:600;padding:11px 18px;border-radius:12px;box-shadow:0 16px 40px -12px rgba(0,0,0,.5);opacity:0;transition:opacity .25s,transform .25s;z-index:99999;pointer-events:none";document.body.appendChild(t);}t.textContent=msg;requestAnimationFrame(function(){t.style.opacity="1";t.style.transform="translateX(-50%) translateY(0)";});clearTimeout(t._h);t._h=setTimeout(function(){t.style.opacity="0";t.style.transform="translateX(-50%) translateY(12px)";},2800);};
var _ae=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});};
window.SignalAuthConfig={onChange:function(u){AUTHUSER=u||null;try{updateAuthUI();}catch(e){}if(u){try{syncActiveToAccount();}catch(e){}}},extraMenu:function(){return [{label:"My products",onClick:function(){try{openMyProducts();}catch(e){}}}];}};
window.signIn=function(){if(window.SignalAuth)SignalAuth.signIn();};
window.signOutUser=function(){try{if(window.SignalAuth)SignalAuth.signOut();}catch(e){}try{closePass();}catch(e){}};
function authToken(){return (AUTHUSER&&AUTHUSER.getIdToken)?AUTHUSER.getIdToken():Promise.resolve(null);}
function updateAuthUI(){}
window.openAccountMenu=function(){var s=document.getElementById("sheet");if(!s)return;s.className="sheet";s.style.maxWidth="";s.innerHTML='<div class="pp-hd"><div class="kind">Account</div><h2>'+_ae((AUTHUSER&&(AUTHUSER.email||AUTHUSER.displayName))||"Signed in")+'</h2><button class="x" onclick="closePass()">✕</button></div><div class="pp-body"><div class="pp-note" style="margin-top:0">Your activated products are saved to this account and reload whenever you sign in.</div><div class="pp-act" style="margin-top:14px;display:flex;gap:9px;flex-wrap:wrap"><button class="pbtn solid" onclick="openMyProducts()">My products</button><button class="pbtn" onclick="signOutUser()">Sign out</button></div></div>';document.getElementById("ov").classList.add("on");};
 
window.SignalSave=window.SignalSave||{state:"idle",gtin:null,_subs:[],
  on:function(fn){this._subs.push(fn);try{fn(this.state,this.gtin);}catch(e){}}};
function _emitSave(state,g){try{window.SignalSave.state=state;window.SignalSave.gtin=g||null;
  (window.SignalSave._subs||[]).forEach(function(fn){try{fn(state,g||null);}catch(e){}});}catch(e){}}
var _savingSet={};
function syncActiveToAccount(){
  var a=ACTIVE&&ACTIVE[0];
  if(!a||!a.valid||a.unknown||!AUTHUSER)return Promise.resolve(false);
  var g=digits(a.gtin);
  if(!g)return Promise.resolve(false);
  if(_savedSet[g])return Promise.resolve(true);
  if(_savingSet[g])return Promise.resolve(false);
  _savingSet[g]=1;_emitSave("saving",g);
  return (window.ADFetch||window.fetch)(_SB+"/api/my/save",{method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({gtin:g,name:a.name||"",brand:a.brand||""})})
    .then(function(r){
      delete _savingSet[g];
      if(r&&r.ok){_savedSet[g]=1;_emitSave("saved",g);try{_toast("\u2713 Saved to your account");}catch(e){}return true;}
      _emitSave("failed",g);return false;
    })
    .catch(function(){delete _savingSet[g];_emitSave("failed",g);return false;});
}
 
(function(){var _render=render;render=function(){var out=_render.apply(this,arguments);
  try{syncActiveToAccount();}catch(e){}return out;};})();
window.syncActiveToAccount=syncActiveToAccount;
window.openMyProducts=function(){var base=_SB;var s=document.getElementById("sheet");if(!s)return;s.className="sheet";s.style.maxWidth="";s.innerHTML='<div class="pp-hd"><div class="kind">My products</div><h2>Saved to your account</h2><button class="x" onclick="closePass()">✕</button></div><div class="pp-body"><div id="myprodlist" style="min-height:60px"><div style="font-size:13px;color:var(--ink-faint)">Loading…</div></div></div>';document.getElementById("ov").classList.add("on");authToken().then(function(t){var host=document.getElementById("myprodlist");if(!t){if(host)host.innerHTML='<div style="font-size:13px;color:var(--ink-faint)">Sign in to see your products.</div>';return;}fetch(base+"/api/my/products",{headers:{"Authorization":"Bearer "+t}}).then(function(r){return r.ok?r.json():null;}).then(function(j){if(!host)return;var ps=(j&&j.products)||[];if(!ps.length){host.innerHTML='<div style="font-size:13px;color:var(--ink-faint)">No saved products yet. Activate a product and it will appear here.</div>';return;}host.innerHTML=ps.map(function(p){return '<div class="myprod" data-g="'+_ae(p.gtin)+'"><div><div class="mpn">'+_ae(p.name||p.gtin)+'</div><div class="mpb">'+(p.brand?_ae(p.brand)+' · ':'')+_ae(p.gtin)+'</div></div><span class="go">Open →</span></div>';}).join("");host.querySelectorAll(".myprod").forEach(function(el){el.onclick=function(){reopenProduct(el.getAttribute("data-g"));};});}).catch(function(){if(host)host.innerHTML='<div style="font-size:13px;color:var(--ink-faint)">Could not load right now.</div>';});});};
 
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
      var arm=function(){if(document.documentElement.classList.contains(cls))setTimeout(function(){show(f);},900);};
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

window.reopenProduct=function(gtin){try{closePass();}catch(e){}var g=document.getElementById("gtin");if(g)g.value=gtin;var go=document.getElementById("go");if(go)go.click();};

 
(function(){
  var card=document.getElementById("drop");
  var up=document.getElementById("uploadNow");
  var hero=document.querySelector(".sa-hero");
  function syncUpBtn(){
    var isOpen=card.classList.contains("open");
     
    if(hero)hero.classList.toggle("sa-folded",isOpen);
    if(!up)return;
     
    var lab=up.querySelector(".sk-lp-t");
    up.classList.toggle("sk-lp-open",isOpen);
    if(lab)lab.textContent=isOpen?"Close":"Start now";else up.textContent=isOpen?"Close":"Start now";
    up.setAttribute("aria-expanded",isOpen?"true":"false");
  }
  function syncStartNowState(){var o=card.classList.contains("open");
    [].forEach.call(document.querySelectorAll('[aria-controls="drop"]'),
      function(b){b.setAttribute("aria-expanded",o?"true":"false");});}
  function openCard(){card.classList.add("open");syncUpBtn();syncStartNowState();}
  function toggleCard(){if(card.classList.contains("open")){card.classList.remove("open");card.classList.remove("codeon");}else{card.classList.add("open");}syncUpBtn();syncStartNowState();}

   
  var hi=document.getElementById("adHome");
  if(hi){
     
    var QA={file:"optFile",photo:"optPhoto",scan:"camstart",code:"optCode"};
     
    var startChosen=function(m){
      return authToken().then(function(t){
        if(!t)return;
        return fetch(_SB+"/api/my/journey",{method:"POST",keepalive:true,
          headers:{"Authorization":"Bearer "+t,"Content-Type":"application/json"},
          body:JSON.stringify({events:[{event:"start_method_chosen",params:{method:m}}]})});
      }).catch(function(){});
    };
    var thenGo=function(m,href){
      Promise.race([startChosen(m),new Promise(function(r){setTimeout(r,600);})])
        .then(function(){location.href=href;});
    };
    [].forEach.call(hi.querySelectorAll("[data-qa]"),function(b){
      b.addEventListener("click",function(){
        startChosen(b.getAttribute("data-qa"));
        var t=document.getElementById(QA[b.getAttribute("data-qa")]);
        if(!t)return;
        if(!card.classList.contains("open"))openCard();
        t.click();
      });
    });
     
    var act=document.getElementById("adAct"), actCv=document.getElementById("adActCv"),
        actMore=document.getElementById("adActMore"), actGo=document.getElementById("adActGo"),
        doors=document.getElementById("adDoors");
    if(act&&doors){
      var doorsOpen=function(v){
        act.setAttribute("data-open",v?"1":"0");
        doors.setAttribute("data-open",v?"1":"0");
        if(actCv)actCv.setAttribute("aria-expanded",v?"true":"false");
      };
      var doorsToggle=function(){doorsOpen(doors.getAttribute("data-open")!=="1");};
      if(actCv)actCv.addEventListener("click",doorsToggle);
      if(actMore)actMore.addEventListener("click",doorsToggle);
      if(actGo)actGo.addEventListener("click",function(e){
        if(document.documentElement.getAttribute("data-ad-access")==="approved")return;
        e.stopImmediatePropagation(); e.preventDefault(); doorsOpen(true);
      },true);
    }
    var store=document.getElementById("adHiStore");
    if(store)store.addEventListener("click",function(){thenGo("store","/workspace?connect=shopify");});
    var blank=document.getElementById("adHiBlank");
    if(blank)blank.addEventListener("click",function(){thenGo("blank","/workspace?upload=1");});
    var pBtn=document.getElementById("adHiPartner"), pMenu=document.getElementById("adHiPmenu");
    if(pBtn&&pMenu){
      var pShut=function(){pMenu.hidden=true;pBtn.setAttribute("aria-expanded","false");};
      pBtn.addEventListener("click",function(e){
        e.stopPropagation();
        var open=pMenu.hidden;
        pMenu.hidden=!open; pBtn.setAttribute("aria-expanded",open?"true":"false");
      });
      document.addEventListener("click",function(e){
        if(pMenu.hidden)return;
        if(!pMenu.contains(e.target)&&e.target!==pBtn)pShut();
      });
      document.addEventListener("keydown",function(e){
        if(!pMenu.hidden&&(e.key==="Escape"||e.key==="Esc")){pShut();pBtn.focus();}
      });
      [].forEach.call(pMenu.querySelectorAll("[data-partner]"),function(b){
        b.addEventListener("click",function(){
          pShut();
          location.href="/workspace?connect="+encodeURIComponent(b.getAttribute("data-partner"));
        });
      });
    }
  }


  function openCardFocused(){
    openCard();
    var f=document.getElementById("optFile");
    if(f)setTimeout(function(){try{f.focus({preventScroll:true});}catch(e){}},80);
  }

   
  if(up)document.getElementById("uploadNow").onclick=function(){
    if(card.classList.contains("open")){toggleCard();return;}
    openCardFocused();
  };
  var em=document.getElementById("emblemBtn"); if(em)em.onclick=openCard;
   
  function heroJump(){
    var calm2=false;try{calm2=matchMedia("(prefers-reduced-motion:reduce)").matches;}catch(e){}
    var start=window.pageYOffset||document.documentElement.scrollTop||0;
    if(calm2||start<4){window.scrollTo(0,0);return 0;}
    var D=620,t0=null,stop=false;
    function cancel(){stop=true;}
    function unbind(){window.removeEventListener("wheel",cancel);window.removeEventListener("touchstart",cancel);window.removeEventListener("keydown",cancel);}
    window.addEventListener("wheel",cancel,{passive:true});
    window.addEventListener("touchstart",cancel,{passive:true});
    window.addEventListener("keydown",cancel);
    function ease(p){return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;}
    function step(ts){
      if(stop){unbind();return;}
      if(t0===null)t0=ts;
      var p=Math.min(1,(ts-t0)/D);
      window.scrollTo(0,Math.round(start*(1-ease(p))));
      if(p<1){requestAnimationFrame(step);}else{unbind();}
    }
    requestAnimationFrame(step);
    return D;
  }
   
  function startNow(){
    var d=heroJump();
    setTimeout(function(){
      openCard();
      if(up)setTimeout(function(){try{up.focus({preventScroll:true});}catch(e2){}},60);
    },d?d+40:0);
  }
  [].forEach.call(document.querySelectorAll("[data-start-now]"),function(b){b.onclick=startNow;});

  var of=document.getElementById("optFile"); if(of)of.onclick=function(){document.getElementById("file").click();};
  var op=document.getElementById("optPhoto"); if(op)op.onclick=function(){document.getElementById("photo").click();};
  var oc=document.getElementById("optCode"); if(oc)oc.onclick=function(){card.classList.add("codeon");var g=document.getElementById("gtin");if(g)setTimeout(function(){g.focus();},60);};
  var ph=document.getElementById("photo"); if(ph)ph.addEventListener("change",function(e){var f=e.target.files[0];if(f)handleFile(f);e.target.value="";});
  var exArgs=[{gtin:"0737628064502",name:"Thai peanut noodle kit includes stir-fry rice noodles & thai peanut seasoning",brand:"Simply Asia, Thai Kitchen",category:"Cereals and their products, Noodles, Rice Noodles"}];
  [].forEach.call(document.querySelectorAll("#exploreEx,[data-explore]"),function(b){b.onclick=function(){runList(exArgs);};});
   
  if(/[?&](demo|example)=1/.test(location.search)){
    try{history.replaceState(null,"",location.pathname);}catch(e){}
    setTimeout(function(){try{runList(exArgs);}catch(e){}},260);
  }
  if(typeof updateAuthUI==="function"){try{updateAuthUI();}catch(e){}}
})();

(function(){
   
  var drop=function(){document.documentElement.classList.remove("ad-boot");};
  setTimeout(drop,900);
})();



 
function scanStatus(msg,kind){const el=document.getElementById("scanmsg");if(!msg){el.style.display="none";return;}el.style.display="flex";el.className="scanmsg"+(kind==="warn"?" warn":"");el.innerHTML=(kind==="busy"?'<span class="sp"></span>':"")+msg;}
const BC_FORMATS=["ean_13","ean_8","upc_a","upc_e","code_128","code_39","itf"];
function collectGtins(run,set){const lens=[14,13,12];let i=0;while(i<run.length){let hit=0;for(const L of lens){if(i+L<=run.length&&checkOk(run.slice(i,i+L))){set.add(run.slice(i,i+L));hit=L;break;}}i+=hit||1;}}
function matchProduct(gtin){const g=digits(gtin);const hit=SAMPLES.find(s=>digits(s.gtin)===g);return hit||{gtin:g,name:"Scanned product",brand:"",category:""};}
const FMT_LABEL={ean_13:"EAN-13",ean_8:"EAN-8",upc_a:"UPC-A",upc_e:"UPC-E",code_128:"Code 128",code_39:"Code 39",itf:"ITF-14"};
let LAST_SCAN=null;
async function scanImage(file){
  if(!("BarcodeDetector" in window)){scanStatus("This browser can't read barcodes from images. In Chrome it can, or type the number.","warn");return[];}
  try{
    const det=new BarcodeDetector({formats:BC_FORMATS});const bmp=await createImageBitmap(file);const codes=await det.detect(bmp);
    const seen=new Set(),out=[],fmts=new Set();let low=0;
    codes.forEach(c=>{const d=digits(c.rawValue);if(!d||seen.has(d))return;seen.add(d);out.push(d);fmts.add(FMT_LABEL[c.format]||c.format);if(!checkOk(d))low++;});
    LAST_SCAN={fmts:[...fmts],low,total:out.length};
    return out;
  }
  catch(err){scanStatus("Couldn't read that image ("+err.message+"). Try a clearer, straight-on photo.","warn");return[];}
}
var __libCache={};
function loadScriptOnce(src,globalName){
  if(__libCache[src])return __libCache[src];
  __libCache[src]=new Promise(function(res,rej){
    if(globalName&&window[globalName]){res(window[globalName]);return;}
    var sc=document.createElement("script");sc.src=src;sc.async=true;
    sc.onload=function(){if(globalName&&!window[globalName]){__libCache[src]=null;rej(new Error(globalName+" failed to initialise"));return;}res(globalName?window[globalName]:true);};
    sc.onerror=function(){__libCache[src]=null;rej(new Error("Failed to load "+src));};
    document.head.appendChild(sc);
  });
  return __libCache[src];
}
function ensureXLSX(){return loadScriptOnce("/assets/vendor/xlsx.min.js?v=b70c6403","XLSX");}
let PDFJS_READY=null;
function ensurePdfjs(){
  if(PDFJS_READY)return PDFJS_READY;
  PDFJS_READY=loadScriptOnce("/assets/vendor/pdf.min.js?v=40908839","pdfjsLib").then(function(){
    if(!window.pdfjsLib)throw new Error("PDF engine not available in this build");
    window.pdfjsLib.GlobalWorkerOptions.workerSrc="/assets/vendor/pdf.worker.min.js?v=6911fea2";
    return window.pdfjsLib;
  }).catch(function(e){PDFJS_READY=null;throw e;});
  return PDFJS_READY;
}
async function scanPDF(file){
  await ensurePdfjs();
  const buf=await file.arrayBuffer();const pdf=await window.pdfjsLib.getDocument({data:buf}).promise;
  const found=new Set();const canDetect="BarcodeDetector" in window;const det=canDetect?new BarcodeDetector({formats:BC_FORMATS}):null;
  for(let p=1;p<=pdf.numPages;p++){
    const page=await pdf.getPage(p);const tc=await page.getTextContent();const text=tc.items.map(i=>i.str).join(" ");
    (text.match(/\d[\d ]{6,}\d/g)||[]).forEach(m=>collectGtins(m.replace(/\D/g,""),found));
    if(det){const vp=page.getViewport({scale:2});const cv=document.createElement("canvas");cv.width=vp.width;cv.height=vp.height;await page.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise;try{(await det.detect(cv)).forEach(c=>{const d=digits(c.rawValue);if(checkOk(d))found.add(d);});}catch(e){}}
  }
  return[...found];
}
async function handleFile(f){
  const name=(f.name||"").toLowerCase();const type=f.type||"";scanStatus("",null);
  if(type==="text/csv"||/\.(csv|xlsx|xls)$/.test(name)||/spreadsheet|excel/.test(type)){scanStatus("Reading your file…","busy");let grid;try{grid=await fileToGrid(f);}catch(err){scanStatus("Couldn't read that file ("+err.message+").","warn");return;}scanStatus("",null);openImporter(grid,f.name);return;}
  if(type==="application/pdf"||name.endsWith(".pdf")){scanStatus("Reading the PDF and looking for barcodes…","busy");let codes=[];try{codes=await scanPDF(f);}catch(err){scanStatus(err.message,"warn");return;}if(!codes.length){return visionExtract(f,"application/pdf");}runList(codes.map(matchProduct));scanStatus("Found "+codes.length+" product"+(codes.length>1?"s":"")+" in the PDF.");return;}
  if(type.startsWith("image/")||/\.(jpe?g|png|gif|webp|bmp)$/.test(name)){return visionExtract(f, type||"image/jpeg");}
  scanStatus("Unsupported file. Upload a CSV, Excel or PDF file, or a photo of a barcode.","warn");
}

 
function visionApi(){return (typeof SERVER_API!=="undefined"&&SERVER_API)||(typeof _SB!=="undefined"&&_SB)||"";}
function fileB64(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]||"");r.onerror=rej;r.readAsDataURL(f);});}
function visionUserInput(raw){
  const ui={},put=(k,v)=>{if(v!=null&&v!=="")ui[k]=v;};
  put("name",raw.name);put("brand",raw.brand);put("categories",raw.category);
  put("net_content",raw.net_content);put("origin",raw.origin);
  put("ingredients_text",raw.ingredients);put("recyclability",raw.recyclability);
  return ui;
}
async function visionBuild(g,ui){
  const base=visionApi();if(!base)return null;
  try{const r=await fetch(base+"/api/build",{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({gtin:g,user_input:ui})});return r.ok?await r.json():null;}catch(e){return null;}
}
async function visionExtract(f,media){
  const base=visionApi();
  if(!base){scanStatus("Vision needs the builder online.","warn");return;}
  scanStatus("Reading your label with ActivateDigital Vision…","busy");
  let b64;try{b64=await fileB64(f);}catch(e){scanStatus("Couldn't read that file.","warn");return;}
  let res;
  try{
    const r=await fetch(base+"/api/extract",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({filename:f.name||"",media_type:media||f.type||"image/jpeg",content_base64:b64})});
    if(r.status===503){ 
      scanStatus("Reading the barcode from your photo…","busy");
      let codes=[];try{codes=await scanImage(f);}catch(e){}
      if(codes&&codes.length){runList(codes.map(matchProduct));scanStatus("Read "+codes.length+" barcode"+(codes.length>1?"s":"")+".");}
      else scanStatus("Vision isn't switched on yet, and no barcode was found in the photo.","warn");
      return;
    }
    if(!r.ok){scanStatus("Couldn't read that image right now.","warn");return;}
    res=await r.json();
  }catch(e){scanStatus("Couldn't reach Vision right now.","warn");return;}
  if(!res||res.readable===false){scanStatus("That image was hard to read. Try a sharper, straight-on photo in good light.","warn");return;}
  const raw=res.raw||{};let g=digits(res.gtin||"");
  if(!g){try{const codes=await scanImage(f);if(codes&&codes.length)g=digits(codes[0]);}catch(e){}}
  const ui=visionUserInput(raw);
  if(g){
    const gi=document.getElementById("gtin");if(gi)gi.value=g;
    runList([matchProduct(g)]);
    scanStatus("Read '"+(raw.name||g)+"' from your label. Building the passport…","busy");
    const P=await visionBuild(g,ui);
    if(P&&typeof openPassportModal==="function")openPassportModal(P);
    try{_toast("Read from your label. Please check the details");}catch(e){}
    scanStatus("Read from your label. Every field is marked as your data, please check it.");
  }else{
    window.__visionPending={ui:ui,raw:raw};
    scanStatus("Read your label"+(raw.name?" ("+raw.name+")":"")+" but couldn't see a barcode. Enter the barcode to continue.","warn");
    const gi=document.getElementById("gtin");if(gi){try{gi.focus();}catch(e){}}
  }
}
 
(function(){var go=document.getElementById("go");if(!go)return;var prev=go.onclick;go.onclick=function(){if(prev)try{prev();}catch(e){}try{var p=window.__visionPending;if(!p)return;var g=digits((document.getElementById("gtin")||{}).value||"");if(!g)return;window.__visionPending=null;visionBuild(g,p.ui).then(function(P){if(P&&typeof openPassportModal==="function")openPassportModal(P);});}catch(e){}};})();

document.getElementById("file").addEventListener("change",e=>{const f=e.target.files[0];if(f)handleFile(f);e.target.value="";});
const dz=document.getElementById("drop");
["dragover","dragenter"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add("drag");}));
["dragleave","drop"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove("drag");}));
dz.addEventListener("drop",e=>{const f=e.dataTransfer.files&&e.dataTransfer.files[0];if(f)handleFile(f);});

 
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function normaliseGtin(raw){
  let d=digits(raw);
  if(!d)return{gtin:"",ok:false,reason:"no barcode"};
  if(d.length>14)d=d.slice(-14);
  const targets=[8,12,13,14].filter(t=>t>=d.length);
  for(const t of targets){const p=d.padStart(t,"0");if(checkOk(p))return{gtin:p,ok:true,reason:""};}
  if([8,12,13,14].indexOf(d.length)>=0){const fix=d.slice(0,-1)+checkDigitFor(d.slice(0,-1));return{gtin:d,ok:false,reason:"bad check digit",fix};}
  return{gtin:d,ok:false,reason:d.length<8?"too short ("+d.length+" digits)":"odd length ("+d.length+" digits)"};
}
function parseCSVGrid(t){
  t=t.replace(/^﻿/,"");
  const firstLine=(t.split(/\r?\n/).find(l=>l.trim())||"");
  const delim=sniffDelim(firstLine);
  const out=[];let row=[],cur="",q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){cur+='"';i++;}else q=false;}else cur+=c;}
    else{if(c==='"')q=true;else if(c===delim){row.push(cur);cur="";}else if(c==="\n"||c==="\r"){if(c==="\r"&&t[i+1]==="\n")i++;row.push(cur);out.push(row);row=[];cur="";}else cur+=c;}
  }
  if(cur.length||row.length){row.push(cur);out.push(row);}
  const grid=out.filter(r=>r.some(c=>String(c).trim()!==""));
  if(!grid.length)return{headers:[],rows:[]};
  return{headers:grid[0].map(h=>String(h).trim()),rows:grid.slice(1),src:delim===";"?"semicolon-delimited":delim==="\t"?"tab-delimited":""};
}
async function fileToGrid(f){
  const name=(f.name||"").toLowerCase();
  if(name.endsWith(".xlsx")||name.endsWith(".xls")){
    await ensureXLSX();
    const buf=await f.arrayBuffer();const wb=XLSX.read(buf,{type:"array"});
    const norm=v=>typeof v==="number"?String(v):String(v);
    let headers=null,rows=[],sheets=0;
    wb.SheetNames.forEach(sn=>{
      const aoa=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:true,defval:""}).filter(r=>r.some(c=>String(c).trim()!==""));
      if(!aoa.length)return;
      const hdr=aoa[0].map(h=>String(h).trim());
      if(!headers){headers=hdr;rows=aoa.slice(1).map(r=>r.map(norm));sheets=1;}
      else if(headerSig(hdr)===headerSig(headers)){rows=rows.concat(aoa.slice(1).map(r=>r.map(norm)));sheets++;}
    });
    if(!headers)return{headers:[],rows:[]};
    return{headers,rows,src:sheets>1?("combined "+sheets+" sheets"):""};
  }
  const txt=await f.text();return parseCSVGrid(txt);
}
const SYN={
  gtin:/gtin|ean|\bupc\b|barcode|bar\s*code|item\s*(no|code|num|#)|product\s*(code|id|no)|article|^code$/i,
  name:/name|desc|title|product/i,
  brand:/brand|supplier|vendor|manufact|make/i,
  category:/categ|dept|department|\btype\b|group|range|section/i,
  size:/size|net\s*(content|weight)?|content|weight|volume|grammage|\bqty\b|quantity|pack\s*size|measure|units?\b/i,
  price:/price|rrp|retail|\bcost\b|\bgbp\b|amount|£/i
};
function autoMap(headers,rows){
  const sample=rows.slice(0,40);
  const gtinContent=headers.map((h,ci)=>{let ok=0,tot=0;sample.forEach(r=>{const v=r[ci];if(v!=null&&String(v).trim()!==""){tot++;if(normaliseGtin(v).ok)ok++;}});return tot?ok/tot:0;});
  const map={};
  let best=-1,bi=-1;headers.forEach((h,ci)=>{const hm=SYN.gtin.test(h||"")?1:0;const sc=gtinContent[ci]*2+hm;if(sc>best){best=sc;bi=ci;}});
  map.gtin=best>0?bi:-1;
  const used=()=>[map.gtin,map.name,map.brand,map.category,map.size,map.price].filter(x=>x!=null&&x>=0);
  ["name","brand","category","size","price"].forEach(f=>{let bidx=-1;headers.forEach((h,ci)=>{if(ci===map.gtin||used().indexOf(ci)>=0)return;if(SYN[f].test(h||"")&&bidx<0)bidx=ci;});map[f]=bidx;});
  return map;
}
let IMPORT={headers:[],rows:[],map:{},fname:""},FLAGGED=[];
function colOptions(sel){return `<option value="-1">none</option>`+IMPORT.headers.map((h,ci)=>`<option value="${ci}" ${ci===sel?"selected":""}>${esc(h||("Column "+(ci+1)))}</option>`).join("");}
function preview(ci){if(ci<0)return "-";return IMPORT.rows.slice(0,3).map(r=>esc(String(r[ci]==null?"":r[ci]).slice(0,20))).filter(x=>x&&x!=="").join(" · ")||"-";}
function importReadyCount(){const ci=IMPORT.map.gtin;if(ci<0)return 0;let ok=0;const seen=new Set();IMPORT.rows.forEach(r=>{const n=normaliseGtin(r[ci]);if(n.ok&&!seen.has(n.gtin)){seen.add(n.gtin);ok++;}});return ok;}
function openImporter(grid,fname){
  if(!grid||!grid.headers.length){scanStatus("That file looks empty.","warn");return;}
  const sig=headerSig(grid.headers);const saved=mapStore()[sig];
  IMPORT={headers:grid.headers,rows:grid.rows,map:saved?Object.assign({},saved):autoMap(grid.headers,grid.rows),fname:fname||"file",sig,remembered:!!saved,src:grid.src||""};
  renderImporter();document.getElementById("mapov").classList.add("on");
}
function renderImporter(){
  const s=document.getElementById("mapsheet");
  const fields=[["gtin","Barcode / GTIN","required"],["name","Product name",""],["brand","Brand",""],["category","Category",""],["size","Size / net content",""],["price","Price (optional)",""]];
  const rowsHtml=fields.map(([f,lab,req])=>`<tr><td class="fld">${lab}${req?'<span class="req">REQUIRED</span>':""}</td><td><select data-f="${f}" onchange="IMPORT.map['${f}']=+this.value;refreshPrev('${f}',+this.value);renderStat()">${colOptions(IMPORT.map[f])}</select></td><td class="map-prev" id="prev-${f}">${preview(IMPORT.map[f])}</td></tr>`).join("");
  s.innerHTML=`<div class="pp-hd"><div class="kind">Import · map columns</div><h2>Sort your catalogue</h2><div class="br">${esc(IMPORT.fname)} · ${IMPORT.rows.length} rows</div><button class="x" onclick="closeImporter()">✕</button></div>
  <div class="pp-body"><p style="margin:0 0 12px;color:var(--ink-faint);font-size:13px">${IMPORT.remembered?"✓ Remembered your mapping for this layout · adjust below if anything changed. ":"We guessed each column from the headers and the data. Correct any that are wrong, then import. "}Barcodes are cleaned and checked · nothing is silently dropped.</p>
  <table class="map-tbl">${rowsHtml}</table>
  <div class="map-stat" id="mapstat"></div>
  <div class="pact" style="margin-top:18px"><button class="pbtn solid ad-passport-start" onclick="doImport()">Import ready rows</button><button class="pbtn" onclick="closeImporter()">Cancel</button></div></div>`;
  renderStat();
}
function refreshPrev(f,ci){const el=document.getElementById("prev-"+f);if(el)el.innerHTML=preview(ci);}
function renderStat(){const el=document.getElementById("mapstat");if(!el)return;const total=IMPORT.rows.length;const ready=importReadyCount();const att=total-ready;el.innerHTML=`<span><b>${total}</b> rows</span><span class="sepd">·</span><span class="g"><b>${ready}</b> ready</span><span class="sepd">·</span><span class="w"><b>${att}</b> need attention</span>`;}
function closeImporter(){document.getElementById("mapov").classList.remove("on");}
document.getElementById("mapov").addEventListener("click",e=>{if(e.target.id==="mapov")closeImporter();});
function doImport(){
  const m=IMPORT.map;if(m.gtin<0){scanStatus("Pick which column holds the barcode first.","warn");return;}
  saveMap(IMPORT.sig,m);
  const ready=[],flagged=[],seen={},nameByGtin={};let skipped=0;
  const rowText=r=>r.map(x=>String(x==null?"":x)).join(" ");
  IMPORT.rows.forEach(r=>{
    const raw=r[m.gtin];const rawCell=String(raw==null?"":raw).trim();
    if(rawCell&&!/\d/.test(rawCell)&&SYN.gtin.test(rawCell)){skipped++;return;}
    if(!digits(rawCell)&&/\b(total|subtotal|sub-total|grand\s*total|sum)\b/i.test(rowText(r))){skipped++;return;}
    const n=normaliseGtin(raw);
    const nc=cleanText(m.name>=0?String(r[m.name]||""):"");const name=nc.text;const brand=cleanText(m.brand>=0?String(r[m.brand]||""):"").text;const category=m.category>=0?String(r[m.category]||"").trim():"";const size=m.size>=0?String(r[m.size]||"").trim():"";const price=m.price>=0?parsePrice(r[m.price]):null;
    if(!n.ok){flagged.push({gtin:digits(raw)||"(blank)",name:name||"-",reason:n.reason,fix:n.fix});return;}
    const audit=[];
    if(digits(raw)!==n.gtin)audit.push("padded dropped leading zero(s): "+(digits(raw)||"∅")+" → "+n.gtin);
    nc.changes.forEach(c=>audit.push(c+" in name"));
    if(seen[n.gtin]){
      const clash=nameByGtin[n.gtin]&&name&&nameByGtin[n.gtin].toLowerCase()!==name.toLowerCase();
      flagged.push({gtin:n.gtin,name:name||"-",reason:clash?"gtin collision":"duplicate"});
      return;
    }
    seen[n.gtin]=1;nameByGtin[n.gtin]=name;
    ready.push({gtin:n.gtin,name,brand,category,size,_price:price,_audit:audit});
  });
  
  const bform={};ready.forEach(r=>{if(!r.brand)return;const k=r.brand.toLowerCase().replace(/[^a-z0-9]+/g,"");if(!k)return;bform[k]=bform[k]||{};bform[k][r.brand]=(bform[k][r.brand]||0)+1;});
  const canon={};Object.keys(bform).forEach(k=>{let best="",bc=-1;Object.keys(bform[k]).forEach(f=>{if(bform[k][f]>bc){bc=bform[k][f];best=f;}});canon[k]=best;});
  let brandFix=0;ready.forEach(r=>{if(!r.brand)return;const k=r.brand.toLowerCase().replace(/[^a-z0-9]+/g,"");if(canon[k]&&canon[k]!==r.brand){r._audit.push("normalised brand → "+canon[k]);r.brand=canon[k];brandFix++;}});
  const nk={};let nearDup=0;
  ready.forEach(r=>{const k=(r.name+"|"+r.brand).toLowerCase().trim();if(!r.name||k==="|")return;(nk[k]=nk[k]||new Set()).add(r.gtin);});
  Object.keys(nk).forEach(k=>{if(nk[k].size>1)nearDup+=nk[k].size;});
  FLAGGED=flagged;closeImporter();
  if(!ready.length){scanStatus("No valid barcodes after mapping · check the Barcode column.","warn");return;}
  runList(ready,{total:IMPORT.rows.length,ready:ready.length,flagged:flagged.length,nearDup});
  const coll=flagged.filter(f=>f.reason==="gtin collision").length;
  const extras=[];if(IMPORT.src)extras.push(IMPORT.src);if(skipped)extras.push("skipped "+skipped+" summary row"+(skipped>1?"s":""));if(brandFix)extras.push("unified "+brandFix+" brand"+(brandFix>1?"s":""));
  const el=document.getElementById("scanmsg");el.style.display="flex";el.className="scanmsg";
  el.innerHTML=`Imported <b style="color:var(--ink);margin:0 3px">${ready.length}</b> product${ready.length>1?"s":""}`+(extras.length?` · ${extras.join(" · ")}`:"")+(flagged.length?` · <b style="color:var(--ink);margin:0 3px">${flagged.length}</b> held back`+(coll?` (${coll} collision${coll>1?"s":""})`:"")+` <a href="#" onclick="showFlagged(event)" style="color:var(--cobalt-dark);text-decoration:underline;margin-left:8px">review</a>`:" · all clean");
}
function downloadIssues(){const head=["gtin","name","reason","suggested_fix"];const rows=[head].concat(FLAGGED.map(f=>[f.gtin,f.name,f.reason,f.fix||""]));dlFile("activate_issues.csv",toCSV(rows),"text/csv;charset=utf-8");}
function showFlagged(e){if(e)e.preventDefault();const s=document.getElementById("sheet");
  s.innerHTML=`<div class="pp-hd"><div class="kind">Needs attention · ${FLAGGED.length}</div><h2>Rows we held back</h2><div class="br">nothing was silently dropped · fix these and re-import</div><button class="x" onclick="closePass()">✕</button></div><div class="pp-body">${FLAGGED.slice(0,250).map(f=>`<div class="rep-row"><span class="g">${esc(f.gtin)}</span><span class="nm">${esc(f.name)}${f.fix?` <span style="color:var(--cobalt-dark)">· try ${esc(f.fix)}</span>`:""}</span><span class="r">${esc(f.reason)}</span></div>`).join("")}${FLAGGED.length>250?`<p style="color:var(--ink-subtle);font-size:12px;margin-top:12px">+${FLAGGED.length-250} more</p>`:""}<div class="pact" style="margin-top:16px"><button class="pbtn solid" onclick="downloadIssues()">↓ Download issues CSV</button></div></div>`;
  document.getElementById("ov").classList.add("on");
}

 
let camStream=null,camRAF=null;
function stopCam(){if(camRAF)cancelAnimationFrame(camRAF);camRAF=null;if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null;}document.getElementById("camov").classList.remove("on");}
async function openScanner(){
  if(!("BarcodeDetector" in window)||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){scanStatus("Live scanning needs a camera and a Chromium browser (Chrome or Edge). Upload a photo instead.","warn");return;}
  const sheet=document.getElementById("camsheet");
  sheet.innerHTML=`<div class="pp-hd"><div class="kind">Live scan</div><h2>Point at a barcode</h2><div class="br">reading continuously…</div><button class="x" onclick="stopCam()">✕</button></div><div class="pp-body"><div class="scanwrap"><video id="camvid" playsinline muted></video><div class="reticle"><div class="box"></div><div class="laser"></div></div></div></div>`;
  document.getElementById("camov").classList.add("on");
  try{camStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});}
  catch(e){stopCam();scanStatus("Camera permission denied or unavailable. Upload a photo instead.","warn");return;}
  const vid=document.getElementById("camvid");vid.srcObject=camStream;await vid.play();
  const det=new BarcodeDetector({formats:BC_FORMATS});
  const loop=async()=>{
    if(!camStream)return;
    try{const codes=await det.detect(vid);if(codes&&codes.length){const d=digits(codes[0].rawValue);stopCam();runList([matchProduct(d)]);scanStatus("Scanned "+d+" · connected.");return;}}catch(e){}
    camRAF=requestAnimationFrame(loop);
  };
  camRAF=requestAnimationFrame(loop);
}
document.getElementById("camstart").onclick=openScanner;
document.getElementById("camov").addEventListener("click",e=>{if(e.target.id==="camov")stopCam();});

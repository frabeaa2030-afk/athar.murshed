var ABOUT='أداة «أثر» لتوثيق عمل المرشد الاجتماعي بالسجلات والاستمارات والتقارير. تعمل على جهازك، وتحفظ بياناتك عليه، وتساعد على إعداد الوثائق الإرشادية وطباعتها بصيغة موحدة.';
var PRIVACY='تُحفظ بيانات الطلاب والسجلات على جهازك ومتصفحك فقط، ولا تُرسل إلى أي خادم أو جهة أخرى. لكل مرشد سجلاته الخاصة في متصفحه، ولا توجد قاعدة بيانات مشتركة. لا تُتاح للمرشد تعديل الاستمارات أو القوالب. يُستخدم الرقم الشخصي لتوليد رمز الطالب فقط، ولا يظهر في الاستمارات المطبوعة. يُنصح بتصدير نسخة احتياطية دورياً.';

ABOUT='فكرة الأداة\nأداة «أثر» لتوثيق عمل المرشد الاجتماعي بالسجلات والاستمارات والتقارير. تعمل على جهازك وتحفظ بياناتك عليه، وتساعد على إعداد الوثائق الإرشادية وطباعتها بصيغة موحدة تحمل شعار الوزارة وشعار المدرسة.';
PRIVACY='الاستخدام\nالأداة مجانية للاستخدام في مدارس مملكة البحرين لتوثيق العمل الإرشادي. يجوز استخدامها ونسخها مع ذكر المصدر، ولا يجوز بيعها أو نسبتها إلى غير مؤلفها. المرشد مسؤول عن دقة ما يُدخله، ويُنصح بمراجعة الإدارة قبل اعتماد أي تقرير رسمي.\n\nالخصوصية\nآخر تحديث: ٥ ديسمبر ٢٠٢٦\n\n1. نبذة.\nالأداة تساعد المرشد الاجتماعي على توثيق عمله في مدارس مملكة البحرين. وهي مجانية، ولا تتطلب إنشاء حساب.\n\n2. ما تُدخله يبقى على جهازك.\nتُحفظ السجلات والبيانات التي تُدخلها، ومنها بيانات الطلبة عند الحاجة، في متصفح الجهاز الذي تعمل عليه. ملف الطلاب الذي ترفعه يُقرأ داخل متصفحك فقط. لا تُرسل هذه البيانات إلى أي خادم، ولا تُشارك مع أي جهة.\n\n3. النسخ الاحتياطي.\nيمكنك تصدير نسخة احتياطية من بياناتك في ملف واحفظه في مكان آمن. تشمل النسخة سجل رموز الطلاب والرمز السري لقفل سجل الرموز بصيغته الظاهرة، فلا تشاركها مع أحد. إن مسحت بيانات المتصفح دون نسخة احتياطية فلن يمكن استعادتها.\n\n4. ما يصل إلى الخادم.\nلا تُرسل سجلاتك أو إعداداتك أو بيانات الطلاب إلى أي خادم، ولا يُحفظ شيء خارج متصفحك.\n\n5. الملفات التي تضيفها أنت.\nالشعارات والصور والسجلات التي ترفعها تُحفظ في متصفحك فقط.\n\n6. البيانات المطلوبة.\nلا تطلب الأداة بيانات إضافية عن الطالب غير ما تُدخله أنت بنفسك في الاستمارة، والرقم الشخصي يُحوَّل إلى رمز ولا يظهر في الاستمارات المطبوعة.\n\n7. المشاركة.\nلا تشارك الأداة أي بيانات مع أطراف أخرى. وأي مشاركة تتم بإرادتك حين تصدّر ملفاً وترسله بنفسك.\n\n8. تقليل البيانات.\nلا تُجمع بيانات للإعلانات أو للتتبع. يُنصح بإدخال الحد الأدنى من بيانات الطلبة اللازمة للتوثيق فقط.\n\n9. حقوقك.\nيمكنك في أي وقت حذف بياناتك من متصفحك عبر مسح بيانات الموقع من إعدادات المتصفح، بعد تصدير نسخة احتياطية إن أردت الاحتفاظ بها.\n\n10. التواصل.\nأ. فتحي ربيع، أخصائي جودة حياة، مكتب الإرشاد الاجتماعي، مدرسة مدينة حمد الإعدادية للبنين.\nالبريد: f.a.rabea@moe.bh';
function openDrawer(){document.getElementById('drawer').classList.add('open');document.getElementById('overlay').classList.add('open')}
function closeDrawer(){document.getElementById('drawer').classList.remove('open');document.getElementById('overlay').classList.remove('open')}
function openInfo(t,d){document.getElementById('mt').textContent=t;document.getElementById('md').textContent=d;document.getElementById('modal').classList.add('open')}
function closeInfo(){document.getElementById('modal').classList.remove('open')}

function normCode(v){
  v=String(v||'').trim().replace(/\s/g,'').replace(/[–—]/g,'-');
  var y=v.match(/^(\d{4})-(\d{1,4})$/);
  if(y)return y[1]+'-'+String(parseInt(y[2],10)).padStart(4,'0');
  var m=v.match(/^ط?-?(\d{1,4})$/);
  if(!m)return null;
  return 'ط-'+String(parseInt(m[1],10)).padStart(3,'0');
}
function openRecsTab(){ensureFx();fxState.tab='records';fxState.form=null;renderFx();fx.classList.add('open');fx.scrollTop=0}
function openRecord(id){
  ensureFx();
  var r=records.filter(function(x){return x.id===id})[0];if(!r)return;
  fxState.tab='records';fxState.form=r.form;fxState.direct=false;fxState.vals=Object.assign({},r.vals||{});
  var pk=Object.keys(codes.map).filter(function(k){return codes.map[k]===r.code})[0];
  if(pk)fxState.vals.pn=pk;
  fxState.photo='';fxState.editId=r.id;renderFx();fx.classList.add('open');fx.scrollTop=0;
}
function onSearch(v){
  var box=document.getElementById('codeRes');
  if(String(v||'').trim()===''){box.innerHTML='';box.style.display='none';return}
  var code=normCode(v);
  box.style.display='block';
  if(!code){box.innerHTML='<p class="s-note" style="text-align:center;margin-top:14px">أدخل رمز الطالب بالصيغة 2026-0001</p>';return}
  var recs=records.filter(function(r){return r.code===code}).sort(function(a,b){return a.date<b.date?1:-1});
  if(!recs.length){box.innerHTML='<p class="s-note" style="text-align:center;margin-top:14px">لا توجد سجلات لهذا الرمز.</p>';return}
  box.innerHTML='<div class="s-card" style="margin-top:14px"><div class="s-h"><h3>الرمز '+esc(code)+'</h3><small>'+recs.length+' سجل</small></div><p class="s-note" style="margin:0">الطالب: '+esc(recs[0].name||'—')+'</p></div>'+
    recs.map(function(r){return '<div class="s-card" style="margin-top:10px"><div class="s-h"><h3>'+esc(formName(r.form))+'</h3><small>'+esc(r.date||'')+'</small></div><p class="s-note" style="margin:0">'+esc(r.status||'')+'</p><div class="row" style="margin-top:8px"><button class="b" onclick="openRecord(\''+r.id+'\')">عرض</button></div></div>'}).join('');
}
function onSearchOld(v){
  v=v.trim();
  var cards=[].slice.call(document.querySelectorAll('.card'));
  var hits=cards.filter(function(c){return !v||c.dataset.t.indexOf(v)>-1||c.dataset.d.indexOf(v)>-1});
  cards.forEach(function(c){c.style.display=hits.indexOf(c)>-1?'':'none'});
  var sug=document.getElementById('sug');
  sug.innerHTML='';
  if(v){hits.forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c.dataset.t;b.onclick=function(){sug.style.display='none';openInfo(c.dataset.t,c.dataset.d)};sug.appendChild(b)})}
  sug.style.display=(v&&hits.length)?'block':'none';
  document.getElementById('empty').style.display=(v&&!hits.length)?'block':'none';
}

var DEFAULT={school:'مدرسة مدينة حمد الإعدادية للبنين',school_en:'Hamad Town Intermediate Boys School',gender:'male',address:'مدينة حمد، مملكة البحرين',t_officer:'أخصائي جودة حياة أو المرشد الاجتماعي',n_officer:'',t_counselors:'أسماء المرشدين الاجتماعيين',n_counselors:'',t_vice:'المدير المساعد',n_vice:'',t_principal:'مدير المدرسة',n_principal:'',callname:'',sf:false,template:'classic',color:'#1B7F79',logo:''};
var COLORS=['#1B7F79','#2B5E8C','#2A3A5A','#2D6A3E','#0B0B0B','#7A3B2E','#B5874A','#6A2FA0','#C0392B','#8E2452','#B5892F','#D35F2A','#A93226','#CB3B2F','#6C2BD0','#7D3AC1','#B52FC8','#8E2A4F','#B02E6A','#7A2148','#111827','#7A746B','#4B4BD6','#2E6A9A'];
var ROLES=[['officer','t_officer','n_officer'],['counselors','t_counselors','n_counselors'],['vice','t_vice','n_vice'],['principal','t_principal','n_principal']];

function loadSaved(){try{var s=localStorage.getItem('athar-settings');return Object.assign({},DEFAULT,s?JSON.parse(s):{})}catch(e){return Object.assign({},DEFAULT)}}
var saved=loadSaved(),draft=Object.assign({},saved);
function persist(){try{localStorage.setItem('athar-settings',JSON.stringify(saved));return true}catch(e){return false}}
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]})}

function fill(){
  document.querySelectorAll('#settings [data-k]').forEach(function(el){el.value=draft[el.dataset.k]||''});
  var img=document.getElementById('schoolLogoImg');img.src=draft.logo||'';img.style.display=draft.logo?'block':'none';
  document.getElementById('logoPh').style.display=draft.logo?'none':'block';
  document.getElementById('pin').value='';
}

function render(){
  var c=draft.color;
  var cls=draft.template==='stripe'?'stripe':(draft.template==='double'?'double':'');
  var rows=ROLES.map(function(r){
    var t=draft[r[1]]||'',n=draft[r[2]]||'';
    return '<div>'+esc(t)+(n?' : <b>'+esc(n)+'</b>':'')+'</div>';
  }).join('');
  document.getElementById('preview').innerHTML=
    '<div class="sheet '+cls+'" style="--c:'+c+'">'+
      '<div class="sh-h"><div><b>'+esc(draft.school)+'</b><small>'+esc(draft.school_en)+'</small><small>مكتب الإرشاد الاجتماعي</small></div>'+
      '<img class="min-logo" src="images/ministry-logo.png" alt="وزارة التربية والتعليم">'+(draft.logo?'<img src="'+draft.logo+'" alt="شعار المدرسة">':'')+'</div>'+
      '<div class="sh-b">'+rows+'</div>'+
    '</div>';
  document.querySelectorAll('[data-t]').forEach(function(b){b.classList.toggle('on',b.dataset.t===draft.template)});
  document.querySelectorAll('[data-g]').forEach(function(b){b.classList.toggle('on',b.dataset.g===draft.gender)});
  document.querySelectorAll('[data-sf]').forEach(function(b){b.classList.toggle('on',(b.dataset.sf==='1')===!!draft.sf)});
  document.querySelectorAll('.sw').forEach(function(s){s.classList.toggle('on',s.dataset.c===c)});
}

function openSettings(){fill();render();refreshCodes();refreshPrints();document.getElementById('settings').scrollTop=0;document.getElementById('settings').classList.add('open')}
function closeSettings(){document.getElementById('settings').classList.remove('open')}
function goTo(id){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}
function saveSettings(){saved=JSON.parse(JSON.stringify(draft));toast(persist()?'تم حفظ التغييرات':'تعذّر الحفظ، ربما الشعار كبير جداً')}
function resetSettings(){saved=Object.assign({},DEFAULT);draft=Object.assign({},DEFAULT);persist();fill();render();toast('أُعيد ضبط الإعدادات')}
function saveName(){saved.callname=draft.callname;persist();toast('تم حفظ الاسم')}
function editTitle(k){var el=document.querySelector('#settings [data-k="'+k+'"]');el.readOnly=false;el.focus()}
function needServer(){toast('هذه الميزة تحتاج الموقع الحقيقي')}
function pickLogo(input){var f=input.files&&input.files[0];if(!f)return;var r=new FileReader();r.onload=function(){draft.logo=r.result;fill();render();toast('تم رفع الشعار، احفظ التغييرات لتثبيته')};r.readAsDataURL(f)}
function removeLogo(){draft.logo='';fill();render();toast('أُزيل الشعار، احفظ التغييرات لتثبيت ذلك')}
function setPin(){var v=document.getElementById('pin').value.trim();if(!/^\d{4}$/.test(v)){toast('أدخل رمزاً من 4 أرقام');return}saved.pin=v;draft.pin=v;persist();toast('تم تفعيل القفل على هذا الجهاز')}
function howInstall(){openInfo('طريقة تثبيت الأداة على الجهاز','افتح الرابط في متصفح الهاتف، ثم اختر «إضافة إلى الشاشة الرئيسية» من قائمة المتصفح.')}
async function exportBackup(){try{var dl=await claude.use('downloads');if(!dl){toast('التصدير غير متاح على هذه الصفحة');return}await dl.save({filename:'athar-backup.json',data:JSON.stringify(saved)})}catch(e){toast('تعذّر حفظ الملف');return}toast('تم إنشاء النسخة الاحتياطية')}
function importBackup(input){var f=input.files&&input.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);saved=Object.assign({},DEFAULT,d);draft=Object.assign({},saved);persist();fill();render();toast('تم استيراد النسخة')}catch(e){toast('ملف النسخة غير صالح')}};r.readAsText(f)}
function togglePreview(){var s=document.getElementById('side');s.classList.toggle('hide');document.getElementById('togBtn').textContent=s.classList.contains('hide')?'عرض المعاينة':'إخفاء المعاينة'}

var CODE_PREFIX='ط';
var codes=(function(){try{return JSON.parse(localStorage.getItem('athar-codes'))||{}}catch(e){return {}}})();
if(!codes.map)codes.map={};
if(!codes.next)codes.next=1;
function saveCodes(){try{localStorage.setItem('athar-codes',JSON.stringify(codes));return true}catch(e){return false}}
function codeFor(pn){pn=String(pn||'').trim();if(!pn)return '';if(!codes.map[pn]){codes.map[pn]=CODE_PREFIX+'-'+String(codes.next).padStart(3,'0');codes.next++;saveCodes()}return codes.map[pn]}
function refreshCodes(){document.getElementById('codeCount').textContent=Object.keys(codes.map).length}
function refreshPrints(){var n=parseInt(localStorage.getItem('athar-prints')||'0',10)||0;document.getElementById('printLog').textContent=n?('آخر '+n+' مرة طُبع فيها سجل الرموز من هذا المتصفح.'):'لا توجد عمليات طباعة بعد.'}
function addPN(){var v=document.getElementById('pnIn').value.trim();if(!v){toast('أدخل الرقم الشخصي');return}var c=codeFor(v);document.getElementById('codeOut').textContent='الرمز: '+c;document.getElementById('pnIn').value='';refreshCodes()}
async function printCodes(){
  if(!saved.pin){toast('فعّل القفل برمز من 4 أرقام أولاً');return}
  var pinBox=document.getElementById('pinCheck');
  if(pinBox.value.trim()!==saved.pin){toast('الرمز السري غير صحيح');return}
  pinBox.value='';
  var rows=Object.keys(codes.map).map(function(pn){return {c:codes.map[pn],pn:pn}}).sort(function(a,b){return a.c<b.c?-1:1});
  if(!rows.length){toast('لا يوجد طلاب في السجل بعد');return}
  var html='<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>سجل رموز الطلاب</title><style>body{font-family:system-ui,sans-serif;padding:30px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:8px;text-align:center}</style></head><body><h2>سجل رموز الطلاب · للمرشد وحده</h2><table><tr><th>الرمز</th><th>الرقم الشخصي</th></tr>'+rows.map(function(r){return '<tr><td>'+esc(r.c)+'</td><td>'+esc(r.pn)+'</td></tr>'}).join('')+'</table></body></html>';
  try{var dl=await claude.use('downloads');if(!dl){toast('الطباعة غير متاحة على هذه الصفحة');return}await dl.save({filename:'athar-codes.html',data:html});localStorage.setItem('athar-prints',String((parseInt(localStorage.getItem('athar-prints')||'0',10)||0)+1));refreshPrints();toast('تم إنشاء ملف السجل، افتحه واطبعه')}catch(e){toast('تعذّر إنشاء الملف')}
}

(function(){
  var sw=document.getElementById('swatches');
  COLORS.forEach(function(c){var b=document.createElement('button');b.className='sw';b.dataset.c=c;b.style.background=c;b.setAttribute('aria-label',c);b.onclick=function(){draft.color=c;render()};sw.appendChild(b)});
  document.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){draft.template=b.dataset.t;render()}});
  document.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){draft.gender=b.dataset.g;render()}});
  document.querySelectorAll('[data-sf]').forEach(function(b){b.onclick=function(){draft.sf=b.dataset.sf==='1';render()}});
  document.querySelectorAll('#settings [data-k]').forEach(function(el){el.addEventListener('input',function(){draft[el.dataset.k]=el.value;render()})});
})();

var FORMS=[{id:'g1',t:'استمارة الأحوال اليومية أو الأسبوعية'},{id:'g2',t:'استمارة دراسة الحالة'},{id:'g3',t:'تقرير عن مهمة إضافية'},{id:'g4',t:'استمارة الملاحظة الإرشادية اليومية'},{id:'g5',t:'استمارة التبليغ عن حادث مدرسي'},{id:'g6',t:'استمارة اللقاءات الفردية'}];
var FORMS_OLD=[{id:'f1',t:'استمارة اللقاءات الفردية'},{id:'f2',t:'استمارة الجلسة الإرشادية'},{id:'f3',t:'استمارة متابعة الطالب'},{id:'f4',t:'استمارة متابعة حالة سلوكية محوّلة'},{id:'f5',t:'استمارة ولي الأمر'},{id:'f6',t:'استمارة التقرير الشهري'}];
var formsSel=(function(){try{return JSON.parse(localStorage.getItem('athar-forms-v2'))||FORMS.map(function(f){return f.id})}catch(e){return FORMS.map(function(f){return f.id})}})();
var formsEdit=false,formsDraft=[];
/* removed duplicate definition */
/* removed duplicate definition */
function renderForms(){
  var list=document.getElementById('formsList'),acts=document.getElementById('formsActs'),hint=document.getElementById('formsHint');
  var shown=formsEdit?FORMS:FORMS.filter(function(f){return formsSel.indexOf(f.id)>-1});
  hint.textContent=formsEdit?'حدّد ما تحتاجه ثم احفظ':'الاستمارات المختارة';
  list.innerHTML=shown.length?shown.map(function(f){
    var on=formsDraft.indexOf(f.id)>-1;
    if(formsEdit)return '<button class="b'+(on?' on':'')+'" onclick="toggleForm(\''+f.id+'\')">'+(on?'✓ ':'')+esc(f.t)+'</button>';
    return '<button class="b" onclick="toast(\'ستفتح الاستمارة هنا بعد إرسالها\')">'+esc(f.t)+'</button>';
  }).join(''):'<p class="s-note" style="text-align:center">لم تختر أي استمارة بعد، اضغط «تعديل الاختيارات».</p>';
  acts.innerHTML=formsEdit?
    '<button class="b gold" onclick="resetForms()">استعادة الافتراضي</button><div class="row"><button class="b ghost" onclick="cancelForms()">إلغاء</button><button class="b dark" onclick="saveForms()">حفظ التغييرات</button></div>':
    '<button class="b dark" onclick="startFormsEdit()">تعديل الاختيارات</button>';
}
function toggleForm(id){var i=formsDraft.indexOf(id);if(i>-1)formsDraft.splice(i,1);else formsDraft.push(id);renderForms()}
function startFormsEdit(){formsDraft=formsSel.slice();formsEdit=true;renderForms()}
function saveForms(){formsSel=formsDraft.slice();try{localStorage.setItem('athar-forms-v2',JSON.stringify(formsSel))}catch(e){}formsEdit=false;renderForms();toast('تم حفظ الاختيارات')}
function cancelForms(){formsEdit=false;formsDraft=formsSel.slice();renderForms()}
function resetForms(){formsDraft=FORMS.map(function(f){return f.id});renderForms()}

/* ===== الاستمارات والسجلات والتقارير ===== */
var DEFAULT_FIELDS=[
  {k:'name',t:'اسم الطالب',ty:'text'},
  {k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
  {k:'date',t:'التاريخ',ty:'date'},
  {k:'status',t:'الحالة',ty:'choice',opts:['متحسن','مستقر','يحتاج متابعة']},
  {k:'notes',t:'ملاحظات',ty:'area'}
];
var FORM_FIELDS={};
function fieldsOf(id){return FORM_FIELDS[id]||DEFAULT_FIELDS}
var records=(function(){try{return JSON.parse(localStorage.getItem('athar-records'))||[]}catch(e){return []}})();
function saveRecords(){try{localStorage.setItem('athar-records',JSON.stringify(records));return true}catch(e){toast('تعذّر الحفظ');return false}}
function formName(id){var f=FORMS.concat(FORMS_OLD).filter(function(x){return x.id===id})[0];return f?f.t:id}
var fx=null;
var fxState={tab:'forms',form:null,vals:{},photo:'',editId:null,confirmDel:null,edit:false,draft:[]};
function ensureFx(){
  if(fx)return fx;
  fx=document.createElement('div');fx.className='forms';fx.id='fx';document.body.appendChild(fx);
  fx.addEventListener('click',function(e){fxClick(e)});fx.addEventListener('input',fxInput);fx.addEventListener('change',fxChange);
  return fx;
}
/* removed duplicate definition */
function formView(){
  var f=fxState.form,F=fieldsOf(f),v=fxState.vals;
  var fields=F.map(function(x){
    var val=esc(v[x.k]||'');
    if(x.ty==='table'){var C=x.cols||['اسم الطالب','نوع المساعدة','التاريخ','الجهة المانحة'];var tr=Array.isArray(v[x.k])?v[x.k]:[];var trs=tr.map(function(r,i){var a='data-fx-row="'+x.k+'" data-i="'+i+'"';return '<div class="s-card" style="padding:12px;margin-bottom:8px"><div class="row" style="flex-wrap:wrap"><input placeholder="'+C[0]+'" value="'+esc(r.t||'')+'" '+a+' data-c="t"><input placeholder="'+C[1]+'" value="'+esc(r.g||'')+'" '+a+' data-c="g"></div><div class="row" style="flex-wrap:wrap;margin-top:6px"><input '+(x.cols?'':'type="date" ')+'placeholder="'+C[2]+'" value="'+esc(r.d||'')+'" '+a+' data-c="d">'+(C[3]?'<input placeholder="'+C[3]+'" value="'+esc(r.m||'')+'" '+a+' data-c="m">':'')+'<button class="b" data-fx="delrow" data-k="'+x.k+'" data-i="'+i+'">حذف</button></div></div>'}).join('');return '<span class="lbl">'+x.t+'</span>'+trs+'<button class="b dark" data-fx="addrow" data-k="'+x.k+'">+ إضافة سطر</button>'+'<span class="lbl">إضافة جماعية</span><textarea id="bulkTxt" rows="5" placeholder="كل سطر: '+C.join(' | ')+'"></textarea><button class="b gold" data-fx="bulkadd" data-k="'+x.k+'">إضافة إلى الجدول</button>';}
if(x.ty==='rows'){var rs=Array.isArray(v[x.k])?v[x.k]:[];var list=rs.map(function(r,i){return '<div class="row" style="margin-bottom:6px"><input value="'+esc(r.t||'')+'" placeholder="عنوان الحصة" data-fx-row="'+x.k+'" data-i="'+i+'" data-c="t"><input value="'+esc(r.g||'')+'" placeholder="الصف" data-fx-row="'+x.k+'" data-i="'+i+'" data-c="g"><input type="date" value="'+esc(r.d||'')+'" data-fx-row="'+x.k+'" data-i="'+i+'" data-c="d"><button class="b" data-fx="delrow" data-k="'+x.k+'" data-i="'+i+'">حذف</button></div>'}).join('');return '<span class="lbl">'+x.t+'</span>'+list+'<button class="b dark" data-fx="addrow" data-k="'+x.k+'">+ إضافة حصة</button>';}
    if(x.ty==='multi'){var msel=Array.isArray(v[x.k])?v[x.k]:[];return '<span class="lbl">'+x.t+'</span><div class="ev-opts">'+x.opts.map(function(o){var on=msel.indexOf(o)>-1;return '<button class="chip'+(on?' on':'')+'" data-fx="mchoice" data-k="'+x.k+'" data-v="'+esc(o)+'">'+esc(o)+'</button>'}).join('')+'</div>';}
    if(x.ty==='choice')return '<span class="lbl">'+x.t+'</span><div class="seg">'+x.opts.map(function(o){return '<button class="b'+(v[x.k]===o?' on':'')+'" data-fx="choice" data-k="'+x.k+'" data-v="'+esc(o)+'">'+esc(o)+'</button>'}).join('')+'</div>';
    if(x.ty==='area')return '<span class="lbl">'+x.t+'</span><textarea data-fx-in="'+x.k+'">'+val+'</textarea>';
    if(x.ty==='date')return '<span class="lbl">'+x.t+'</span><input type="date" value="'+val+'" data-fx-in="'+x.k+'">';
    if(x.ty==='pn')return '<span class="lbl">'+x.t+'</span><input type="password" autocomplete="off" inputmode="numeric" value="'+val+'" data-fx-in="'+x.k+'"><p class="s-note" id="pnCode" style="margin:6px 0 0">الرمز: '+esc((v.pn&&codes.map[String(v.pn).trim()])||'يُولَّد تلقائياً عند الكتابة')+'</p>';
    return '<span class="lbl">'+x.t+'</span><input value="'+val+'" data-fx-in="'+x.k+'">';
  }).join('');
  var pl=Array.isArray(v.photos)?v.photos:[];
  var photo='<span class="lbl">الشواهد (صور مع وصف لكل صورة، اختيارية)</span>'+pl.map(function(p,i){return '<div class="s-card" style="padding:12px;margin-bottom:8px"><img src="'+p.src+'" alt="" style="width:100%;max-height:160px;object-fit:contain;border-radius:10px;background:#f0f3f2"><input placeholder="وصف الشاهد" value="'+esc(p.desc||'')+'" data-fx-pd="'+i+'" style="margin-top:8px"><button class="b" data-fx="rmphoto" data-i="'+i+'">إزالة الصورة</button></div>'}).join('')+'<div class="row"><label class="b dark" style="margin-top:0;cursor:pointer">إضافة صور<input type="file" accept="image/*" multiple data-fx-photo hidden></label></div>';
  return '<div class="split-x" data-view="edit"><div class="s-card"><div class="s-h"><h3>المعاينة</h3><small>A4 · 210×297 مم</small></div><div id="fxPrev">'+sheetInner(f,v,fxState.photo)+'</div></div><div class="s-card"><div class="s-h"><h3>'+esc(formName(f))+'</h3><small>استمارة مؤقتة، ستُستبدل بالاستمارة الفعلية</small></div>'+fields+photo+
    '<div class="row" style="margin-top:14px"><button class="b" data-fx="clear">مسح الحقول</button><button class="b dark" data-fx="save">حفظ التغييرات</button></div>'+
    '<div class="row"><button class="b" data-fx="print">طباعة A4 (ملف للطباعة)</button></div></div></div>'+mviewBar(F,v);
}
function mviewBar(F,v){
  var n=F.filter(function(x){return x.ty!=='pn'}).length;
  var filled=F.filter(function(x){if(x.ty==='pn')return false;var a=v[x.k];return Array.isArray(a)?a.length>0:!!(a&&String(a).trim())}).length;
  return '<div class="mview"><button class="b on" data-fx="mview" data-v="edit">تعديل<small>'+filled+' من '+n+' حقل</small></button><button class="b" data-fx="mview" data-v="prev">معاينة الورقة</button></div>';
}
function fcardHtml(f){
  var COLS=['#234f5b','#b8955a','#3f7f73','#7a5c2e','#4a6a8a'];
  var sum=0;for(var i=0;i<f.id.length;i++)sum+=f.id.charCodeAt(i);
  var c=COLS[sum%COLS.length];
  var n=records.filter(function(r){return r.form===f.id});
  var last=n.map(function(r){return r.date||''}).sort().slice(-1)[0]||'—';
  return '<button class="fx-card" data-fx="open" data-v="'+f.id+'"><span class="fx-ic" style="--c:'+c+'"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg></span><span class="fx-no">'+n.length+' سجل</span><b>'+esc(f.t)+'</b><small>آخر توثيق: '+esc(last)+'</small></button>';
}
var svcMode='def';
function setSvc(k){svcMode=k;renderFx()}
function defCardHtml(f){return fcardHtml(f).replace('<button class="fx-card"','<button class="fx-card is-def"').replace('<span class="fx-ic"','<span class="fx-star">★</span><span class="fx-ic"')}
function formsView(){
  var row='<div class="svc-acts"><button class="b dark" data-fx="edit"'+(fxState.edit?' disabled':'')+'>تعديل الاختيارات</button>'+'<button class="b gold" data-fx="saveforms"'+(fxState.edit?'':' disabled')+'>حفظ التغييرات</button></div>';
  if(fxState.edit){
    return row+'<div class="s-card"><div class="s-h"><h3>تعديل الاختيارات</h3></div>'+FORMS.map(function(f){var on=fxState.draft.indexOf(f.id)>-1;return '<button class="b'+(on?' on':'')+'" data-fx="toggle" data-v="'+f.id+'">'+(on?'✓ ':'')+esc(f.t)+'</button>'}).join('')+
      '<div class="row" style="margin-top:12px"><button class="b ghost" data-fx="cancel">إلغاء</button><button class="b dark" data-fx="saveforms">حفظ التغييرات</button></div><button class="b gold" data-fx="reset">استعادة الافتراضي</button></div>';
  }
  var shown=FORMS.filter(function(f){return formsSel.indexOf(f.id)>-1});
  var rest=FORMS.filter(function(f){return formsSel.indexOf(f.id)<0});
  var svcOn=function(k){return svcMode===k?' on':''};
  var tiles='<div class="svc-tiles two"><button class="svc-tile'+svcOn('all')+'" onclick="setSvc(\'all\')"><span class="svc-tc" style="background:#9fd6dc"><svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="3"/><circle cx="16" cy="10" r="2.5"/><path d="M3 10c.5-3 3-5 6-5s5.5 2 6 5M14 15c2-.5 4 .5 5 3"/></svg></span>جميع الاستمارات</button>'+'<button class="svc-tile'+svcOn('def')+'" onclick="setSvc(\'def\')"><span class="svc-tc" style="background:#dfe9b8"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z"/></svg></span>الاستمارات الافتراضية</button></div>';
  var othersBlock=svcMode==='def'?'':'<div class="svc-lab">استمارات أخرى ظاهرة <small>'+rest.length+'</small></div>'+(rest.length?'<div class="fx-grid">'+rest.map(fcardHtml).join('')+'</div>':'<p class="s-note" style="text-align:center">لا توجد استمارات أخرى</p>');
  return '<div class="svc">'+row+tiles+
    '<div class="svc-lab">الاستمارات الافتراضية <small>'+shown.length+' مختارة</small></div>'+
    (shown.length?'<div class="fx-grid">'+shown.map(defCardHtml).join('')+'</div>':'<p class="s-note" style="text-align:center">لم تختر أي استمارة بعد</p>')+
    othersBlock+
    '</div>';
}
function recordsView(){
  var TOOLS='<div class="s-card rec-tools"><div class="s-h"><h3>تصدير وطباعة</h3><small>الطباعة بالرمز دون الرقم الشخصي</small></div><div class="rec-btns"><button class="b gold" data-fx="csvrecs">تصدير CSV</button><button class="b dark" data-fx="printrecs">طباعة السجلات</button></div></div>';
  if(!records.length)return TOOLS+'<div class="s-card"><p class="s-note" style="text-align:center">لا توجد سجلات بعد، احفظ استمارة من تبويب الاستمارات.</p></div>';
  var groups={};records.forEach(function(r){var d=r.date||'بدون تاريخ';(groups[d]=groups[d]||[]).push(r)});
  var rows=Object.keys(groups).sort().reverse().map(function(d){
    var list=groups[d].slice().reverse();
    return '<div class="svc-lab">'+esc(d)+' <small>'+list.length+' سجل</small></div><div class="rec-list">'+
      list.map(function(r){var del=fxState.confirmDel===r.id;return '<div class="rec-line"><div class="rec-txt"><b>'+esc(formName(r.form))+'</b> <small>'+esc(r.name||'—')+' · '+esc(r.code||'—')+'</small></div>'+(r.status?'<em>'+esc(r.status)+'</em>':'')+'<button class="b sm" data-fx="openrec" data-v="'+r.id+'">عرض</button><button class="b sm'+(del?' dark':'')+'" data-fx="delrec" data-v="'+r.id+'">'+(del?'تأكيد':'حذف')+'</button></div>'}).join('')+'</div>';
  }).join('');
  return TOOLS+'<div class="svc">'+rows+'</div>';
}
function reportsView(){
  var total=records.length;
  if(!total)return '<div class="s-card"><p class="s-note" style="text-align:center">لا توجد بيانات للتقرير بعد، احفظ استمارات أولاً.</p></div>';
  var byForm=FORMS.map(function(f){return {t:f.t,n:records.filter(function(r){return r.form===f.id}).length}}).filter(function(x){return x.n>0});
  var stats=['متحسن','مستقر','يحتاج متابعة'].map(function(s){var n=records.filter(function(r){return r.status===s}).length;return {t:s,n:n,p:Math.round(n/total*100)}});
  return '<div class="s-card"><div class="s-h"><h3>عدد الاستمارات</h3><small>'+total+' سجل</small></div>'+byForm.map(function(x){return '<div class="stat"><span>'+esc(x.t)+'</span><b>'+x.n+'</b></div>'}).join('')+'</div>'+
    '<div class="s-card"><div class="s-h"><h3>نسب الحالة</h3><small>من إجمالي السجلات</small></div>'+stats.map(function(x){return '<div class="stat"><span>'+x.t+' · '+x.p+'٪</span><b>'+x.n+'</b></div><div class="bar"><i style="width:'+x.p+'%"></i></div>'}).join('')+'</div>';
}
function guideViewOld(){
  var items=[
    ['الرئيسية','ابحث برمز الطالب لعرض سجلاته، واستعرض الأقسام. زر «الوصف الوظيفي» بجانب البحث يعرض مهام المرشد الاجتماعي.'],
    ['سجلاتي','تعرض السجلات المحفوظة مجمّعة حسب التاريخ، والأحدث أولاً. اضغط «عرض» لفتح السجل وتعديله، و«حذف» لإزالته بعد التأكيد. ومن هنا تصدّر جدول CSV أو تطبع دفتر السجلات.'],
    ['وثّق +','من هنا تبدأ التوثيق. تبويب «الاستمارات» لاختيار الاستمارة وتعبئتها ومعاينتها وحفظها، و«دفتر السجلات» لمراجعة ما حفظته، و«التقارير» لعدد الاستمارات ونسب الحالات، و«الدليل» لهذه الصفحة.'],
    ['أدائي','يعرض مؤشرات توثيقك: إجمالي السجلات وسجلات الشهر وعدد الطلاب، والأوسمة عند 5 و20 و50 و100 و1000 سجل، والمتابعات المستحقة، وتقرير الشهر الجاهز للطباعة.'],
    ['التقويم','التقويم الوزاري قيد الإعداد، وسيُضاف بعد استلام الملف الرسمي.'],
    ['الإعدادات','من القائمة الجانبية. تحدد فيها اسمك واسم المدرسة والشعار وخيارات العرض، وتصدّر نسخة احتياطية من بياناتك.']
  ];
  return '<div class="s-card"><div class="s-h"><h3>دليل الاستخدام</h3><small>شرح لكل صفحة</small></div></div>'+items.map(function(x){return '<div class="s-card" style="margin-top:12px"><h3 style="font-size:17px;color:var(--p)">'+x[0]+'</h3><p class="s-note" style="margin:6px 0 0">'+x[1]+'</p></div>'}).join('');
}
var PG={
  forms:['الاستمارات','اختر الاستمارة التي تحتاجها، وعبّئ حقولها، ثم راجع المعاينة قبل الحفظ أو الطباعة.',['اختر الاستمارة من القائمة.','عبّئ الحقول وتظهر النتيجة فوراً في المعاينة.','احفظ السجل أو اطبعه بصيغة A4.']],
  records:['دفتر السجلات','كل ما حفظته من استمارات، مرتباً حسب التاريخ، والأحدث أولاً.',['اضغط «عرض» لفتح السجل وتعديله.','اضغط «حذف» مرتين لإزالة السجل بعد التأكيد.','صدّر جدول CSV أو اطبع الدفتر من الأعلى.']],
  reports:['التقارير','أرقام تلخّص توثيقك، وتتحدث تلقائياً مع كل سجل تحفظه.',['راجع عدد الاستمارات لكل نوع.','تابع نسب الحالات من إجمالي السجلات.']],
  perf:['أدائي','مؤشرات توثيقك وإنجازاتك حتى الآن.',['تابع الأوسمة وما يلزم للوسام التالي.','راجع المتابعات المستحقة.','نزّل تقرير الشهر الجاهز للطباعة.']]
};
function pageHead(){
  var k,d,s;
  if(fxState.form){k=formName(fxState.form);d='عبّئ الحقول من الجهة اليمنى، وتظهر النتيجة فوراً في المعاينة على اليسار.';s=['راجع المعاينة قبل الحفظ.','احفظ السجل في دفتر السجلات، أو اطبعه بصيغة A4.']}
  else{var p=PG[fxState.tab];if(!p)return '';k=p[0];d=p[1];s=p[2]}
  return '<div class="pg-head"><div class="pg-ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg></div><div><h3>دليل: '+esc(k)+'</h3><p>'+d+'</p><ul>'+s.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div></div>';
}
var GS=[
  {k:'home',t:'الرئيسية',i:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',d:'البداية والبحث السريع عن الطالب.',s:['اكتب رمز الطالب مثل 2026-0001 في خانة البحث.','اضغط «عرض» على أي سجل لفتحه.','من زر «الوصف الوظيفي» بجانب البحث تقرأ مهام المرشد.']},
  {k:'records',t:'سجلاتي',i:'<path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6M9 17h4"/>',d:'كل ما وثّقته مرتباً حسب التاريخ.',s:['السجلات مجمّعة حسب اليوم، والأحدث أولاً.','اضغط «عرض» لفتح السجل وتعديله.','صدّر جدول CSV أو اطبع الدفتر من أعلى الصفحة.']},
  {k:'doc',t:'وثّق +',i:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',d:'المكان الذي تبدأ فيه التوثيق.',s:['اختر الاستمارة من تبويب «الاستمارات».','عبّئ الحقول وراجع المعاينة على اليسار.','احفظ السجل، أو اطبعه بصيغة A4.']},
  {k:'perf',t:'أدائي',i:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',d:'مؤشراتك وإنجازاتك خلال الفترة.',s:['تابع الأوسمة وما يلزم للوسام التالي.','راجع المتابعات المستحقة.','نزّل تقرير الشهر الجاهز للطباعة.']},
  {k:'cal',t:'التقويم',i:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',d:'التقويم الوزاري.',s:['قيد الإعداد، وسيُضاف بعد استلام الملف الرسمي.']},
  {k:'set',t:'الإعدادات',i:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',d:'بياناتك وخيارات العرض.',s:['من القائمة الجانبية حدّد اسمك واسم المدرسة والشعار.','صدّر نسخة احتياطية من بياناتك بين فترة وأخرى.']}
];
function guideView(){
  var idx=Math.max(0,GS.findIndex(function(x){return x.k===fxState.gsel}));
  var cur=GS[idx];
  var prev=GS[(idx-1+GS.length)%GS.length],next=GS[(idx+1)%GS.length];
  var chips=GS.map(function(x){return '<button class="chip'+(x.k===cur.k?' on':'')+'" data-fx="gsel" data-v="'+x.k+'">'+x.t+'</button>'}).join('');
  var steps=cur.s.map(function(x,i){return '<div class="gs-step"><span class="gs-n">'+(i+1)+'</span><p>'+x+'</p></div>'}).join('');
  return '<div class="s-card" style="text-align:center"><div class="s-h" style="justify-content:center"><h3>كيف تُستخدم الأداة التوثيقية؟</h3></div><small style="color:var(--mut)">اختر صفحة لترى شرحها خطوة بخطوة</small><div class="chips" style="margin-top:12px">'+chips+'</div></div>'+
    '<div class="s-card gf"><div class="gf-top"><div class="pg-ic"><svg viewBox="0 0 24 24">'+cur.i+'</svg></div><div><h3>'+cur.t+'</h3><p class="s-note" style="margin:4px 0 0">'+cur.d+'</p></div></div>'+steps+'</div>'+
    '<div class="row" style="margin-top:12px"><button class="b" data-fx="gsel" data-v="'+prev.k+'">السابق: '+prev.t+'</button><button class="b dark" data-fx="gsel" data-v="'+next.k+'">التالي: '+next.t+'</button></div>';
}
function renderFx(){
  var el=ensureFx();
  var tabs='<div class="chips"><button class="chip'+(fxState.tab==='forms'?' on':'')+'" data-fx="tab" data-v="forms">الاستمارات</button><button class="chip'+(fxState.tab==='records'?' on':'')+'" data-fx="tab" data-v="records">دفتر السجلات</button><button class="chip'+(fxState.tab==='reports'?' on':'')+'" data-fx="tab" data-v="reports">التقارير</button><button class="chip'+(fxState.tab==='guide'?' on':'')+'" data-fx="tab" data-v="guide">كيف تُستخدم الأداة التوثيقية؟</button></div>';
  var body=fxState.form?formView():(fxState.tab==='guide'?guideView():fxState.tab==='file'?fileView():fxState.tab==='perf'?'<div id="perf"></div><div id="perfUpd"></div>':fxState.tab==='records'?recordsView():fxState.tab==='reports'?reportsView():formsView());
  el.innerHTML='<div class="s-head"><button class="s-circ" data-fx="back"><i><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></i>تراجع</button><button class="s-circ" data-fx="close">الرئيسية</button></div><div class="s-wrap">'+tabs+body+'</div>';
}
/* removed duplicate definition */
async function embedAll(h){
  var m=h.match(/(?:\/_blob\/[a-z0-9]+|images\/[\w.\-]+)/g)||[];
  var uniq=m.filter(function(v,i,a){return a.indexOf(v)===i});
  for(var i=0;i<uniq.length;i++){var u=uniq[i];try{var r=await fetch(u);var b=await r.blob();var d=await new Promise(function(res,rej){var fr=new FileReader();fr.onload=function(){res(fr.result)};fr.onerror=rej;fr.readAsDataURL(b)});h=h.split('"'+u+'"').join('"'+d+'"')}catch(e){}}
  return h;
}
async function fxPrint(title,body,filename){
  var css='@page{size:A4;margin:0}html,body{margin:0;background:#fff;direction:rtl}.a4p{width:210mm;height:297mm;aspect-ratio:auto;box-shadow:none;page-break-after:always;padding:12mm!important;box-sizing:border-box;overflow:hidden;container-type:normal}.bottombar,.toast,#fx,#evf,.settings,.forms,.overlay,.drawer,.modal,.frame{display:none!important}.a4p{container-type:normal!important;aspect-ratio:auto!important;height:297mm!important;min-height:0;max-height:297mm;overflow:hidden!important;font-size:10.5pt!important;padding:12mm!important;gap:3mm!important}.a4p-h{gap:4mm!important;padding-bottom:3mm!important}.a4p-h b{font-size:13pt!important;display:block}.a4p-h small{font-size:9pt!important;display:block}.a4p-logos{display:flex;align-items:center;gap:2mm}.a4p-logos img{height:14mm!important;width:auto!important}.a4p-t{font-size:16pt!important;font-weight:800;text-align:center;margin:2mm 0}.a4p-code{font-size:10pt!important;text-align:center}.a4p-photo{width:34mm!important;height:42mm!important;margin:0 auto}.a4p-photo img{width:100%;height:100%;object-fit:cover}.a4p-b{flex:none!important;gap:1mm!important}.sh-row{font-size:10.5pt!important;padding:2mm 0!important;display:flex;flex-direction:column;align-items:flex-start;text-align:right;gap:1mm}.sh-row span{color:#6e7f83;flex:none}.sh-row b{font-size:10.5pt!important;white-space:pre-line;text-align:right;width:100%;overflow-wrap:anywhere;min-width:0}.a4p-f{font-size:9pt!important;text-align:center;border-top:1px solid #ddd;padding-top:2mm}.ev-kv{font-size:10.5pt!important;padding:2mm 0!important}.ev-kv>b{white-space:pre-line}.ev-sec{margin-top:3mm}.ev-sec h4{font-size:11pt!important;margin-bottom:1mm}.ev-sec p{font-size:10pt!important;line-height:1.7;white-space:pre-line}.ev-sign{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin-top:10mm;padding-top:5mm;border-top:1px solid #ddd;text-align:center}.ev-sg b{font-size:9.5pt!important;display:block}.ev-sg span{font-size:9pt!important;display:block;color:#6e7f83;min-height:5mm}.ev-sg i{display:block;margin-top:12mm;border-top:1px solid #777}.ev-sg b{min-height:12mm}.ev-sg span{min-height:8mm}.ev-hc{text-align:center;flex:1}.ev-hc b{font-size:13pt!important}.ev-hc small{font-size:9pt!important;display:block}.ev-chips span{font-size:9.5pt}.a4p-h b{font-size:12pt!important}.a4p-t{font-size:15pt!important;margin:1.5mm 0!important}.sh-row{padding:1.6mm 0!important}.a4p-f{font-size:8.5pt!important}.gtbl{font-size:8pt!important;line-height:1.35!important;table-layout:fixed!important;width:100%!important}.gtbl th,.gtbl td{padding:1.5mm 1mm!important;border:0.3mm solid #888!important;overflow-wrap:anywhere;word-break:break-word}.gtbl th{font-size:7.5pt!important;text-align:center!important}.gtbl td{text-align:right!important;vertical-align:top}.gtbl th:first-child,.gtbl td:first-child{width:7mm!important;text-align:center!important}.a4p:last-child{page-break-after:auto}.tbl{width:100%;border-collapse:collapse;font-size:12pt}.tbl td,.tbl th{border:1px solid #999;padding:6px}';
  var base=document.querySelector('style').textContent;
  var html='<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>'+esc(title)+'</title><style>'+base+css+'</style></head><body>'+body+'<script>window.addEventListener("load",function(){document.querySelectorAll(".a4p").forEach(function(s){var h=s.clientHeight,sh=s.scrollHeight;if(sh>h){var z=h/sh*0.97;if(z>=0.75){s.style.zoom=z.toFixed(3)}else{s.style.setProperty("height","auto","important");s.style.setProperty("max-height","none","important");s.style.setProperty("overflow","visible","important");s.style.zoom="0.9"}}});setTimeout(function(){window.print()},500)});<\/script></body></html>';
  html=await embedAll(html);
  try{
    var dl=await claude.use('downloads');
    if(!dl){toast('الطباعة غير متاحة على هذه الصفحة');return}
    await dl.save({filename:filename,data:html});
    toast('تم إنشاء الملف، وستفتح نافذة الطباعة تلقائياً عند فتحه');
  }catch(e){toast('تعذّر إنشاء الملف')}
}
function recordsPrint(){
  if(!records.length){toast('لا توجد سجلات للطباعة');return}
  var rows=records.map(function(r){return '<tr><td>'+esc(r.code||'—')+'</td><td>'+esc(formName(r.form))+'</td><td>'+esc(r.date||'')+'</td><td>'+esc(r.name||'')+'</td><td>'+esc(r.status||'')+'</td></tr>'}).join('');
  var body='<div class="a4p" style="padding:12mm;box-sizing:border-box"><h2>دفتر السجلات · '+esc(SCHOOL)+'</h2><table class="tbl"><tr><th>الرمز</th><th>الاستمارة</th><th>التاريخ</th><th>الاسم</th><th>الحالة</th></tr>'+rows+'</table></div>';
  fxPrint('دفتر السجلات',body,'athar-records.html');
}
function monthlyDraft(){
  var ym=new Date().toISOString().slice(0,7);
  var m=records.filter(function(r){return String(r.date||'').slice(0,7)===ym});
  var c=function(f){return m.filter(function(r){return r.form===f}).length};
  var people=new Set(m.map(function(r){return r.code||r.name}).filter(Boolean)).size;
  return {month:new Date().toLocaleDateString('ar-BH',{month:'long',year:'numeric',timeZone:'Asia/Bahrain'}),indiv:String(c('f1')),sessions:String(c('f2')),benef:String(people),improved:String(m.filter(function(r){return r.status==='متحسن'}).length),late:String(c('dailylate')),parents:String(c('parentnotice')),done:String(m.length)};
}
function socialDraft(){
  var g={};records.forEach(function(r){if(r.form!=='casestudy')return;var t=(r.vals&&r.vals.ctype)||'أخرى';g[t]=(g[t]||0)+1});
  var keys=Object.keys(g);
  var total=keys.reduce(function(s,k){return s+g[k]},0);
  var last=records.filter(function(r){return r.form==='casestudy'&&r.vals&&r.vals.year}).slice(-1)[0];
  return {year:(last&&last.vals.year)||'',cases:keys.map(function(k){return k+' | '+g[k]+' | '}).join('\n'),total:String(total)};
}
function fxH0(e){
  var b=e.target.closest('[data-fx]');if(!b)return;
  var a=b.dataset.fx,v=b.dataset.v;
  if(a==='mview'){var sx=b.closest('.s-wrap')&&b.closest('.s-wrap').querySelector('.split-x');if(sx)sx.dataset.view=v;b.closest('.mview').querySelectorAll('[data-fx="mview"]').forEach(function(x){x.classList.toggle('on',x===b)});var fe=document.getElementById('fx');if(fe)fe.scrollTop=0;return}
  if(a==='close')return closeForms();
  if(a==='back'){if(fxState.form&&!fxState.direct){fxState.form=null;fxState.editId=null;fxState.vals={};fxState.photo='';renderFx()}else{closeForms()}return}
  if(a==='tab'){fxState.tab=v;fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();return}
  if(a==='gsel'){fxState.gsel=v;renderFx();return}
  if(a==='open'){fxState.form=v;fxState.vals=v==='monthly'?monthlyDraft():v==='socialsummary'?socialDraft():{};fxState.photo='';fxState.editId=null;renderFx();return}
  if(a==='edit'){fxState.edit=true;fxState.draft=formsSel.slice();renderFx();return}
  if(a==='toggle'){var i=fxState.draft.indexOf(v);if(i>-1)fxState.draft.splice(i,1);else fxState.draft.push(v);renderFx();return}
  if(a==='cancel'){fxState.edit=false;renderFx();return}
  if(a==='reset'){fxState.draft=FORMS.map(function(f){return f.id});renderFx();return}
  if(a==='saveforms'){formsSel=fxState.draft.slice();try{localStorage.setItem('athar-forms-v2',JSON.stringify(formsSel))}catch(err){}fxState.edit=false;renderFx();toast('تم حفظ الاختيارات');return}
  if(a==='choice'){var k=b.dataset.k;fxState.vals[k]=fxState.vals[k]===v?'':v;renderFx();return}
  if(a==='clear'){fxState.vals={};fxState.photo='';renderFx();return}
  if(a==='rmphoto'){if(Array.isArray(fxState.vals.photos))fxState.vals.photos.splice(+b.dataset.i,1);renderFx();return}
  if(a==='save')return saveRecord();
  if(a==='print')return fxPrint(formName(fxState.form),sheetInner(fxState.form,fxState.vals,fxState.photo),'athar-form.html');
  if(a==='openrec'){
    var r=records.filter(function(x){return x.id===v})[0];if(!r)return;
    fxState.form=r.form;fxState.vals=Object.assign({},r.vals||{});
    var pk=Object.keys(codes.map).filter(function(k){return codes.map[k]===r.code})[0];
    if(pk)fxState.vals.pn=pk;
    fxState.photo='';fxState.editId=r.id;renderFx();return;
  }
  if(a==='delrec'){
    if(fxState.confirmDel===v){records=records.filter(function(r){return r.id!==v});saveRecords();fxState.confirmDel=null;toast('تم الحذف')}else{fxState.confirmDel=v}
    renderFx();return;
  }
  if(a==='printrecs')return recordsPrint();
}
var pnTimer=null;
function fxInput(e){
  var t=e.target;
  if(t.dataset.fxPd!==undefined){fxState.vals.photos[+t.dataset.fxPd].desc=t.value;var pv=document.getElementById('fxPrev');if(pv)pv.innerHTML=sheetInner(fxState.form,fxState.vals,'');return}
  if(t.dataset.fxRow!==undefined){var arr=Array.isArray(fxState.vals[t.dataset.fxRow])?fxState.vals[t.dataset.fxRow]:[];var rw=arr[+t.dataset.i];if(rw)rw[t.dataset.c]=t.value;fxState.vals[t.dataset.fxRow]=arr;var pr=document.getElementById('fxPrev');if(pr)pr.innerHTML=sheetInner(fxState.form,fxState.vals,fxState.photo);return}
  if(t.dataset.fxIn===undefined)return;
  fxState.vals[t.dataset.fxIn]=t.value;
  if(t.dataset.fxIn==='pn'){
    clearTimeout(pnTimer);
    pnTimer=setTimeout(function(){
      var val=String(fxState.vals.pn||'').trim();
      if(val)codeFor(val);var pc=document.getElementById('pnCode');if(pc)pc.textContent='الرمز: '+(codes.map[val]||'يُولَّد تلقائياً عند الكتابة');
      var p=document.getElementById('fxPrev');if(p)p.innerHTML=sheetInner(fxState.form,fxState.vals,fxState.photo);
    },400);
    return;
  }
  var p=document.getElementById('fxPrev');if(p)p.innerHTML=sheetInner(fxState.form,fxState.vals,fxState.photo);
}
function fxChange(e){
  var t=e.target;
  if(!t.hasAttribute('data-fx-photo'))return;
  var files=Array.prototype.slice.call(t.files||[]);if(!files.length)return;
  if(!Array.isArray(fxState.vals.photos))fxState.vals.photos=[];
  files.forEach(function(f){
    var r=new FileReader();
    r.onload=function(){
      var im=new Image();
      im.onload=function(){
        var s=Math.min(1,900/Math.max(im.width,im.height));
        var c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
        c.getContext('2d').drawImage(im,0,0,c.width,c.height);
        fxState.vals.photos.push({src:c.toDataURL('image/jpeg',0.8),desc:''});
        renderFx();
      };
      im.onerror=function(){toast('تعذّر قراءة إحدى الصور')};
      im.src=r.result;
    };
    r.readAsDataURL(f);
  });
  t.value='';
}
function evidenceHtml(ps){
  if(!Array.isArray(ps)||!ps.length)return '';
  return '<div class="ev-sec"><h4>الشواهد</h4><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2mm">'+ps.map(function(p,i){return '<figure style="margin:0;text-align:center"><img src="'+p.src+'" alt="" style="width:100%;height:30mm;object-fit:cover;border:.3mm solid #b8955a;border-radius:1mm"><figcaption style="font-size:8pt;color:#6e7f83;margin-top:1mm">'+(i+1)+'. '+esc(p.desc||'')+'</figcaption></figure>'}).join('')+'</div></div>';
}
FORMS.push({id:'events',t:'توثيق الفعاليات المدرسية'});
FORMS.push({id:'approval',t:'استمارة طلب اعتماد فعالية مدرسية'});
FORM_FIELDS.approval=[
{k:'ename',t:'اسم الفعالية',ty:'text'},
{k:'sname',t:'اسم المدرسة',ty:'text'},
{k:'rdate',t:'تاريخ الطلب',ty:'date'},
{k:'kind',t:'نوع الفعالية / النشاط المطلوب',ty:'text'},
{k:'body',t:'الجهة المعنية',ty:'text'},
{k:'desc',t:'وصف الفعالية / النشاط',ty:'area'},
{k:'why',t:'مبررات / أهداف تنفيذ الفعالية',ty:'area'},
{k:'sdate',t:'تاريخ التنفيذ',ty:'date'},
{k:'from',t:'من الساعة',ty:'text'},
{k:'to',t:'إلى الساعة',ty:'text'},
{k:'dur',t:'المدة الزمنية',ty:'text'},
{k:'sponsor',t:'اسم الراعي',ty:'text'},
{k:'budget',t:'الميزانية المخصصة',ty:'text'},
{k:'org',t:'الجهة المنظمة',ty:'text'},
{k:'supervisor',t:'المشرف على التنظيم',ty:'text'},
{k:'committee',t:'اللجنة المنظمة (الاسم، المسمى الوظيفي، جهة العمل)',ty:'area'},
{k:'presenter',t:'اسم المحاضر / منفذ الورشة أو الندوة',ty:'text'},
{k:'presenterOrg',t:'جهة العمل',ty:'text'},
{k:'partners',t:'الجهات الأخرى المتعاونة',ty:'text'},
{k:'ben',t:'عدد المنتفعين (معلم، طالب، إداري، ولي أمر، أخرى)',ty:'area'},
{k:'benExt',t:'عدد المنتفعين من مدارس أخرى (معلم، طالب، إداري، ولي أمر، أخرى)',ty:'area'},
{k:'notes',t:'أهم الملاحظات',ty:'area'},
{k:'principal',t:'اعتماد مدير المدرسة',ty:'text'},
{k:'eduNotes',t:'ملاحظات إدارة التعليم',ty:'area'},
{k:'studOp',t:'رأي إدارة الخدمات الطلابية',ty:'area'},
{k:'studNotes',t:'ملاحظات إدارة الخدمات الطلابية',ty:'area'},
{k:'adate',t:'تاريخ الاعتماد',ty:'date'}
];
if(!localStorage.getItem('athar-forms')){formsSel=['approval']}
FORMS.push({id:'monthly',t:'تقرير حصر الإنجاز الإرشادي الشهري'});
FORM_FIELDS.monthly=[
{k:'month',t:'الشهر',ty:'text'},
{k:'name',t:'مسؤول إعداد التقرير',ty:'text'},
{k:'date',t:'تاريخ إعداد التقرير',ty:'date'},
{k:'adate',t:'تاريخ اعتماد التقرير',ty:'date'},
{k:'students',t:'عدد طلبة المدرسة',ty:'text'},
{k:'classes',t:'عدد الفصول',ty:'text'},
{k:'stage',t:'المرحلة',ty:'choice',opts:['ابتدائية','إعدادية','كلاهما']},
{k:'term',t:'الفصل الدراسي',ty:'choice',opts:['الأول','الثاني']},
{k:'programs',t:'عدد البرامج المنفذة',ty:'text'},
{k:'sessions',t:'عدد الحصص الإرشادية',ty:'text'},
{k:'indiv',t:'عدد اللقاءات الفردية',ty:'text'},
{k:'benef',t:'إجمالي الطلبة المستفيدين',ty:'text'},
{k:'improved',t:'عدد الحالات المحسنة أو المغلقة',ty:'text'},
{k:'progList',t:'البرامج والمبادرات المنفذة (البرنامج، الفترة، عدد الفعاليات، المستفيدون، جهة التعاون، الحالة)',ty:'area'},
{k:'sessList',t:'حصر الحصص الإرشادية (الموضوع، المرحلة، الصفوف، الحصص، الطلبة، الأسلوب، تحقق الهدف)',ty:'area'},
{k:'indivList',t:'حصر اللقاءات الفردية (نوع المتابعة: سلوكية، نفسية واجتماعية، غياب وتأخر صباحي، تحصيل دراسي، علاقات وتمهر، أسرية، أخرى)',ty:'area'},
{k:'benefCat',t:'تصنيف المستفيدين (طلبة ابتدائي، طلبة إعدادي، أولياء أمور، الهيئة التعليمية والإدارية، طلبة اللجان والفرق، أخرى)',ty:'area'},
{k:'compare',t:'مقارنة الأداء مع الشهر السابق (البرامج، الحصص، اللقاءات، الحالات المحسنة)',ty:'area'},
{k:'planned',t:'المخطط للشهر',ty:'text'},
{k:'done',t:'المنفذ',ty:'text'},
{k:'pct',t:'نسبة التنفيذ %',ty:'text'},
{k:'level',t:'مستوى الإنجاز',ty:'choice',opts:['مرتفع','متوسط','يحتاج متابعة']},
{k:'interv',t:'نوع التدخل الإرشادي',ty:'multi',opts:['وقائي','نمائي','علاجي','اجتماعي','سلوكي','أكاديمي','أخرى']},
{k:'challenges',t:'التحديات التي واجهت التنفيذ',ty:'multi',opts:['تعارض المواعيد','كثافة الحالات الفردية','ضعف مشاركة بعض الطلبة','تأخر استجابة ولي الأمر','الحاجة إلى دعم أو موارد إضافية','أخرى']},
{k:'success',t:'أبرز قصة نجاح (الحالة أو الإنجاز، التدخل المقدم، الأثر المحقق)',ty:'area'},
{k:'followup',t:'حالات تحتاج متابعة لاحقة (رقم الحالة، النوع، الوصف، موعد المتابعة، الحالة)',ty:'area'},
{k:'nextPlan',t:'خطة الشهر القادم (المسؤول، موعد التنفيذ، النشاط)',ty:'area'},
{k:'docs',t:'جودة التوثيق',ty:'multi',opts:['الصور المرفقة','كشوف الحضور مرفقة','التقارير والملفات محفوظة','روابط إلكترونية متاحة','نتائج قياس الأثر مرفقة']},
{k:'late',t:'عدد حالات التأخر الصباحي',ty:'text'},
{k:'behav',t:'عدد الملاحظات السلوكية',ty:'text'},
{k:'bus',t:'عدد مشكلات الحافلات',ty:'text'},
{k:'parents',t:'عدد أولياء الأمور الذين تم استقبالهم',ty:'text'}
];
function sheetInner(f,v,photo){
  var F=fieldsOf(f);
  var hasPn=F.some(function(x){return x.ty==='pn'});
  var code=hasPn?(v.pn?(codes.map[String(v.pn).trim()]||'جارٍ التوليد'):'—'):'';
  var rows=F.filter(function(x){return x.ty!=='pn'}).map(function(x){if(x.k==='students')return groupTable(v[x.k]);if(x.ty==='table')return aidTable(v[x.k]);if(x.k==='sessions')return sessionTable(v[x.k]);if(x.k==='parts')return partsTable(v[x.k]);if(GRID_HEADS[x.k])return gridTable(v[x.k],GRID_HEADS[x.k]);return '<div class="sh-row"><span>'+esc(x.t)+'</span><b>'+esc((Array.isArray(v[x.k])?v[x.k].join('، '):v[x.k])||'—')+'</b></div>'}).join('');
  var sign=[['t_officer','n_officer'],['t_vice','n_vice'],['t_principal','n_principal']].map(function(r){return '<div class="ev-sg"><b>'+esc(saved[r[0]]||'')+'</b><span>'+esc(saved[r[1]]||'')+'</span><i></i></div>'}).join('');
  return '<div class="a4p"><div class="a4p-h" style="flex-direction:column;align-items:center;text-align:center"><div class="a4p-logos" style="justify-content:center"><img src="images/ministry-logo.png" alt="وزارة التربية والتعليم">'+(saved.logo?'<img src="'+saved.logo+'" alt="شعار المدرسة">':'')+'</div><div class="ev-hc"><b>'+esc(SCHOOL)+'</b><small>مكتب الإرشاد الاجتماعي</small></div></div>'+
    '<div class="a4p-t">'+esc(formName(f))+'</div>'+
    (hasPn?'<div class="a4p-code">رمز الطالب: <b>'+esc(code)+'</b></div>':'')+
    '<div class="a4p-b">'+rows+'</div>'+
    evidenceHtml(v.photos)+
    '<div class="ev-sign">'+sign+'</div></div>';
}
function saveRecord(){
  var v=fxState.vals,f=fxState.form;
  var hasPn=fieldsOf(f).some(function(x){return x.ty==='pn'});
  var nm=v.name||v.ename||v.topic||v.title||(v.roster?'تقرير فنية الإرشاد الجمعي':'')||(v.list?'كشف الطلاب المتأخرين':'')||(v.cases?'كشف حصر الحالات الاجتماعية':'')||(v.students?'لقاء جماعي':(v.sessions?'سجل الحصص الإرشادية':((v.tasks||v.notes||v.year)?'مهام الأحوال اليومية':(v.type||''))));
  if(!nm&&!v.pn&&!v.students){toast('أدخل اسم الطالب أو اسم الفعالية أولاً');return}
  var code=(hasPn&&v.pn)?codeFor(v.pn):'';
  var vals=Object.assign({},v);delete vals.pn;
  var rec={id:fxState.editId||String(Date.now()),form:f,name:nm,code:code,date:v.date||v.sdate||v.rdate||new Date().toISOString().slice(0,10),status:v.status||'',vals:vals};
  var idx=-1;records.forEach(function(r,i){if(r.id===rec.id)idx=i});
  if(idx>-1)records[idx]=rec;else records.push(rec);
  saveRecords();
  fxState.form=null;fxState.editId=null;fxState.vals={};fxState.photo='';fxState.tab='records';
  renderFx();toast('تم الحفظ في دفتر السجلات');
}
/* removed duplicate definition */
FORM_FIELDS.f1=[
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'year',t:'العام الدراسي',ty:'text'},
{k:'date',t:'التاريخ',ty:'date'},
{k:'topic',t:'موضوع اللقاء',ty:'text'},
{k:'goals',t:'أهداف اللقاء',ty:'area'},
{k:'notes',t:'ملاحظات المرشد الاجتماعي أثناء اللقاء',ty:'area'},
{k:'agenda',t:'جدول أعمال اللقاء',ty:'area'},
{k:'recs',t:'التوصيات أو الإجراءات',ty:'area'},
{k:'second',t:'الموعد الثاني (يُحدَّد تاريخه)',ty:'date'},
{k:'status',t:'الحالة',ty:'choice',opts:['مستقرة','غير مستقرة']}
];
FORMS.push({id:'group',t:'استمارة اللقاء الجماعي'});
FORM_FIELDS.group=[
{k:'year',t:'العام الدراسي',ty:'text'},
{k:'date',t:'التاريخ',ty:'date'},
{k:'students',t:'الطلاب (اكتب كل طالب في سطر: الصف | اسم الطالب أو الرمز)',ty:'area'},
{k:'topic',t:'موضوع اللقاء',ty:'text'},
{k:'goals',t:'أهداف اللقاء',ty:'area'},
{k:'notes',t:'ملاحظات المرشد الاجتماعي أثناء اللقاء',ty:'area'},
{k:'agenda',t:'جدول أعمال اللقاء',ty:'area'},
{k:'recs',t:'التوصيات أو الإجراءات',ty:'area'}
];
function groupTable(txt){
  var lines=String(txt||'').split('\n').map(function(l){return l.trim()}).filter(Boolean);
  var body=lines.length?lines.map(function(l,i){var p=l.split('|');var grade=p.length>1?p[0].trim():'';var who=(p.length>1?p.slice(1).join('|'):p[0]).trim();return '<tr><td>'+(i+1)+'</td><td>'+esc(grade)+'</td><td>'+esc(who)+'</td></tr>'}).join(''):'<tr><td colspan="3">—</td></tr>';
  return '<div style="font-size:13px;color:#6e7f83;margin-bottom:3px">الطلاب</div><table class="gtbl"><tr><th>م</th><th>الصف</th><th>اسم الطالب أو الرمز</th></tr>'+body+'</table>';
}
FORMS.push({id:'sessrep',t:'تقرير عن حصة إرشادية'});
FORM_FIELDS.sessrep=[
{k:'year',t:'العام الدراسي',ty:'text'},
{k:'date',t:'التاريخ',ty:'date'},
{k:'grade',t:'الصف',ty:'text'},
{k:'level',t:'المستوى',ty:'text'},
{k:'topic',t:'عنوان الحصة الإرشادية',ty:'text'},
{k:'goals',t:'أهداف الحصة الإرشادية',ty:'area'},
{k:'methods',t:'الأساليب والوسائل المستخدمة',ty:'area'},
{k:'notes',t:'ملاحظات المرشد الاجتماعي أثناء الحصة الإرشادية',ty:'area'},
{k:'impact',t:'متابعة الأثر بعد الحصة الإرشادية',ty:'area'}
];
FORMS.push({id:'casestudy',t:'استمارة دراسة الحالة'});
FORM_FIELDS.casestudy=[
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'ctype',t:'نوع الحالة (اختر نوعاً واحداً)',ty:'choice',opts:['نفسية','صحية','سلوكية','اجتماعية','متفوق','متأخر دراسياً','متكرر الغياب','إعاقة','انقطاع عن الدراسة','عدم التوافق مع البيئة المدرسية','متعاطي مخدرات','أخرى']},
{k:'grade',t:'الصف الدراسي',ty:'text'},
{k:'transport',t:'وسيلة النقل للمدرسة',ty:'choice',opts:['مشياً على الأقدام','سيارة خاصة','باص الوزارة']},
{k:'guardian',t:'اسم ولي الأمر',ty:'text'},
{k:'relation',t:'صلة القرابة',ty:'choice',opts:['الأب','الأم']},
{k:'fJob',t:'وظيفة الأب',ty:'text'},
{k:'fWork',t:'مكان عمل الأب',ty:'text'},
{k:'mJob',t:'وظيفة الأم',ty:'text'},
{k:'mWork',t:'مكان عمل الأم',ty:'text'},
{k:'fEdu',t:'المستوى الأكاديمي للأب',ty:'choice',opts:['أمي','يقرأ ويكتب','ابتدائي','إعدادي','ثانوي','بكالوريوس','دراسات عليا']},
{k:'mEdu',t:'المستوى الأكاديمي للأم',ty:'choice',opts:['أمية','تقرأ وتكتب','ابتدائي','إعدادي','ثانوي','بكالوريوس','دراسات عليا']},
{k:'fPhone',t:'هاتف لولي الأمر (الأب)',ty:'text'},
{k:'mPhone',t:'هاتف لولي الأمر (الأم)',ty:'text'},
{k:'sPhone',t:'هاتف الطالب',ty:'text'},
{k:'income',t:'المستوى المادي للأسرة',ty:'choice',opts:['فقير','متوسط','ميسور']},
{k:'famCount',t:'عدد أفراد الأسرة',ty:'text'},
{k:'order',t:'ترتيب الطالب',ty:'text'},
{k:'livesWith',t:'مع من يعيش الطالب',ty:'choice',opts:['الأب','الأم','كلاهما','أخرى']},
{k:'needFin',t:'هل يحتاج إلى دعم مالي؟',ty:'choice',opts:['نعم','لا']},
{k:'payer',t:'من يتولى الإنفاق على الطالب؟',ty:'choice',opts:['الأب','الأم','أحد الأقارب']},
{k:'psych',t:'هل يعاني من أمراض نفسية؟',ty:'choice',opts:['نعم','لا']},
{k:'disab',t:'هل يعاني من إعاقات؟',ty:'choice',opts:['نعم','لا']},
{k:'illness',t:'هل يعاني من أمراض؟',ty:'choice',opts:['نعم','لا']},
{k:'prevViol',t:'هل هناك مخالفات سلوكية سابقة؟',ty:'choice',opts:['نعم','لا']},
{k:'acad',t:'مستوى الطالب الأكاديمي',ty:'area'},
{k:'teachers',t:'علاقة الطالب بالمعلمين',ty:'area'},
{k:'peers',t:'علاقة الطالب بالزملاء',ty:'area'},
{k:'opinion',t:'رأي المرشد الاجتماعي',ty:'area'}
];
FORMS.push({id:'caseresearch',t:'تقرير بحث حالة الطالب (تحصيلياً وسلوكياً)'});
var INTERV_OPTS=['مقابلة الطالب وتقديم الدعم المناسب','الاتصال بولي الأمر واطلاعه على تفاصيل المخالفة','عمل اتفاقية سلوكية من أجل ضبط السلوك المخالف','إشراكه في لجان مكتب الإرشاد الاجتماعي','مقابلة المعلمين وشرح ظروف الحالة','تكريم الطالب خلال الطابور الصباحي بناء على تحسن سلوكه','التواصل مع المعنيين في مدرسة الطالب السابقة','تكليف الطالب بمهام ذات طابع اجتماعي','إحالة الطالب لشؤون الطلاب بالمنطقة التعليمية','إحالة الطالب لإدارة الإرشاد ومصادر المعرفة'];
FORM_FIELDS.caseresearch=[
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'year',t:'العام الدراسي',ty:'text'},
{k:'grade',t:'الصف',ty:'text'},
{k:'term',t:'الفصل الدراسي',ty:'text'},
{k:'date',t:'تاريخ تعبئة التقرير',ty:'date'},
{k:'acad',t:'وصف مبسط عن الطالب من الناحية التحصيلية',ty:'area'},
{k:'behav',t:'وصف مبسط عن الطالب من الناحية السلوكية',ty:'area'},
{k:'social',t:'وصف مبسط عن الطالب من الناحية الاجتماعية',ty:'area'},
{k:'interv',t:'معالجات المرشد الاجتماعي (يمكن اختيار أكثر من معالجة)',ty:'multi',opts:INTERV_OPTS},
{k:'interv_other',t:'أخرى (تذكر هنا)',ty:'text'},
{k:'recs',t:'التوصيات',ty:'area'}
];
FORMS.push({id:'extratask',t:'تقرير عن مهمة إضافية'});
FORM_FIELDS.extratask=[
{k:'year',t:'العام الدراسي',ty:'text'},
{k:'term',t:'الفصل الدراسي',ty:'text'},
{k:'date',t:'تاريخ المهمة',ty:'date'},
{k:'source',t:'مصدر التكليف',ty:'text'},
{k:'topic',t:'التكليف المحدد',ty:'area'},
{k:'action',t:'الإجراء الذي تم تنفيذه',ty:'area'},
{k:'status',t:'حالة التكليف',ty:'choice',opts:['نفّذ','لم يُنفّذ','جاري']},
{k:'notes',t:'الملاحظات',ty:'area'}
];
FORMS.push({id:'daily',t:'استمارة الأحوال اليومية أو الأسبوعية'});
FORM_FIELDS.daily=[
{k:'year',t:'العام الدراسي',ty:'text'},
{k:'term',t:'الفصل الدراسي',ty:'text'},
{k:'tasks',t:'المهام أو التكليفات (يمكن اختيار أكثر من مهمة)',ty:'multi',opts:['الاستقبال الصباحي ضمن فريق العمل','حضور الاجتماعات الإدارية أو المتعلقة باللجان الطلابية','تنفيذ حصة إرشادية','جولة تفقدية خلال الفسحة المدرسية','متابعة الطلاب من خلال اللقاءات الفردية','التواصل مع أولياء الأمور','دراسة حالة طالب','اجتماع اللجان الطلابية','حضور ورشة عمل خارجية','توثيق المهام الأسبوعية','تنفيذ مهمة إدارية موكلة']},
{k:'other',t:'أخرى (مساحة للكتابة)',ty:'area'},
{k:'notes',t:'الملاحظات',ty:'area'}
];
FORMS.push({id:'sessionlog',t:'سجل الحصص الإرشادية'});
FORM_FIELDS.sessionlog=[
{k:'sessions',t:'الحصص الإرشادية',ty:'rows'}
];
function fxH1(e){var b=e.target.closest('[data-fx]');if(b&&(b.dataset.fx==='addrow'||b.dataset.fx==='delrow')){var k=b.dataset.k;var arr=Array.isArray(fxState.vals[k])?fxState.vals[k].slice():[];if(b.dataset.fx==='addrow')arr.push({t:'',g:'',d:'',m:''});else arr.splice(+b.dataset.i,1);fxState.vals[k]=arr;renderFx();return}return fxH0(e)};
function aidTable(arr){var L=Array.isArray(arr)?arr:[];var body=L.length?L.map(function(r,i){return '<tr><td>'+(i+1)+'</td><td>'+esc(r.t||'')+'</td><td>'+esc(r.g||'')+'</td><td>'+esc(r.d||'')+'</td><td>'+esc(r.m||'')+'</td></tr>'}).join(''):'<tr><td colspan="5">—</td></tr>';return '<div style="font-size:13px;color:#6e7f83;margin-bottom:3px">الطلاب المستفيدون</div><table class="gtbl"><tr><th>م</th><th>اسم الطالب</th><th>نوع المساعدة</th><th>تاريخ المساعدة</th><th>الجهة المانحة</th></tr>'+body+'</table>';}
function sessionTable(txt){if(Array.isArray(txt))txt=txt.map(function(r){return (r.t||'')+' | '+(r.g||'')+' | '+(r.d||'')}).join('\n');
  var lines=String(txt||'').split('\n').map(function(l){return l.trim()}).filter(Boolean);
  var body=lines.length?lines.map(function(l,i){var p=l.split('|').map(function(s){return s.trim()});return '<tr><td>'+(i+1)+'</td><td>'+esc(p[0]||'')+'</td><td>'+esc(p[1]||'')+'</td><td>'+esc(p[2]||'')+'</td></tr>'}).join(''):'<tr><td colspan="4">—</td></tr>';
  return '<div style="font-size:13px;color:#6e7f83;margin-bottom:3px">الحصص الإرشادية</div><table class="gtbl"><tr><th>م</th><th>عنوان الحصة الإرشادية</th><th>الصف الدراسي</th><th>تاريخ التنفيذ</th></tr>'+body+'</table>';
}
FORMS.push({id:'achieve',t:'تقرير رأي المعلمين عن الطالب'});
FORM_FIELDS.achieve=[
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'year',t:'العام الدراسي',ty:'text'},
{k:'term',t:'الفصل الدراسي',ty:'text'},
{k:'grade',t:'الصف الدراسي',ty:'text'},
{k:'islam',t:'التربية الإسلامية',ty:'text'},
{k:'arabic',t:'اللغة العربية',ty:'text'},
{k:'english',t:'اللغة الإنجليزية',ty:'text'},
{k:'math',t:'الرياضيات',ty:'text'},
{k:'sci',t:'العلوم',ty:'text'},
{k:'social',t:'المواد الاجتماعية',ty:'text'},
{k:'notes',t:'ملاحظة المرشد الاجتماعي',ty:'area'}
];
FORMS.push({id:'incident',t:'استمارة تبليغ عن حادث مدرسي / مخالفة طلابية'});
FORM_FIELDS.incident=[
{k:'schoolPhone',t:'رقم هاتف المدرسة',ty:'text'},
{k:'gov',t:'المحافظة',ty:'text'},
{k:'date',t:'اليوم والتاريخ',ty:'date'},
{k:'time',t:'وقت الحادثة',ty:'text'},
{k:'type',t:'نوع الحدث',ty:'choice',opts:['حادث مدرسي','مخالفة طلابية']},
{k:'place',t:'مكان الحادث',ty:'choice',opts:['داخل المدرسة','خارج المدرسة']},
{k:'placeDetail',t:'تحديد المكان',ty:'text'},
{k:'reporter',t:'المبلّغ عن الحادث / المخالفة',ty:'choice',opts:['معلم','طالب','أخرى']},
{k:'reporterName',t:'اسم المبلّغ',ty:'text'},
{k:'witTeach',t:'عدد أطراف الحادث: معلم',ty:'text'},
{k:'witStud',t:'عدد أطراف الحادث: طالب',ty:'text'},
{k:'witOther',t:'عدد أطراف الحادث: أخرى',ty:'text'},
{k:'damage',t:'حجم الضرر',ty:'choice',opts:['بسيط','متوسط','خطير']},
{k:'parts',t:'المشتركون في الحادثة (كل شخص في سطر: الاسم الثلاثي | الرقم الشخصي | الهاتف | الصف/الوظيفة | ملاحظات)',ty:'area'},
{k:'desc',t:'وصف الحادث / المخالفة',ty:'area'},
{k:'acts',t:'الإجراءات الأولية التي اتخذتها المدرسة (يمكن اختيار أكثر من إجراء)',ty:'multi',opts:['إشعار (ولي الأمر / أولياء الأمور) هاتفياً بالحادثة / المخالفة','اجتماع لجنة الانضباط الطلابي','تقديم الإسعافات الأولية','تحويل الطالب للمركز الصحي لتلقي المعالجة اللازمة','طلب سيارة إسعاف','التحفظ على المواد ذات الصلة (الشيشة الإلكترونية / الهاتف / أخرى)']},
{k:'actsOther',t:'إجراءات أخرى اتخذتها المدرسة',ty:'area'}
];
function partsTable(txt){
  var lines=String(txt||'').split('\n').map(function(l){return l.trim()}).filter(Boolean);
  var body=lines.length?lines.map(function(l,i){var p=l.split('|').map(function(s){return s.trim()});return '<tr><td>'+(i+1)+'</td><td>'+esc(p[0]||'')+'</td><td>'+esc(p[1]||'')+'</td><td>'+esc(p[2]||'')+'</td><td>'+esc(p[3]||'')+'</td><td>'+esc(p[4]||'')+'</td></tr>'}).join(''):'<tr><td colspan="6">—</td></tr>';
  return '<table class="gtbl"><tr><th>ت</th><th>الاسم الثلاثي</th><th>الرقم الشخصي</th><th>الهاتف</th><th>الصف/الوظيفة</th><th>ملاحظات</th></tr>'+body+'</table>';
}
FORMS.push({id:'lateform',t:'استمارة متابعة حالة تأخر صباحي متكرر'});
FORM_FIELDS.lateform=[
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'division',t:'الشعبة',ty:'text'},
{k:'grade',t:'الصف',ty:'text'},
{k:'guardian',t:'اسم ولي الأمر',ty:'text'},
{k:'phone',t:'رقم التواصل',ty:'text'},
{k:'startDate',t:'تاريخ بداية المتابعة',ty:'date'},
{k:'ltype',t:'نوع التأخر',ty:'choice',opts:['تأخر متكرر','تأخر متقطع','أخرى']},
{k:'totalDays',t:'إجمالي أيام الدراسة حتى تاريخه',ty:'text'},
{k:'lateDays',t:'إجمالي أيام التأخر',ty:'text'},
{k:'pct',t:'نسبة التأخر %',ty:'text'},
{k:'alerts',t:'عدد مرات التنبيه المرسل لولي الأمر',ty:'text'},
{k:'interCount',t:'عدد التدخلات / الإجراءات المتخذة',ty:'text'},
{k:'fstatus',t:'حالة المتابعة الحالية',ty:'choice',opts:['تم التحسن','قيد التدخل','تحت الملاحظة']},
{k:'log',t:'سجل التأخر الصباحي (كل يوم في سطر: التاريخ | اليوم | وقت الحضور | دقائق التأخر | سبب التأخر | إجراء المرشد / المعلم | إشعار ولي الأمر | ملاحظات)',ty:'area'},
{k:'acts',t:'الإجراءات والتدخلات المتخذة',ty:'multi',opts:['إشعار ولي الأمر','جلسة إرشادية فردية','خطة تعديل سلوك','إشراك ولي الأمر','إحالة لفريق الدعم']},
{k:'actDetail',t:'تفاصيل الإجراء',ty:'area'},
{k:'improve',t:'مؤشرات التحسن',ty:'table',cols:['المؤشر','بداية المتابعة','آخر متابعة','التحسن']},
{k:'recsCounselor',t:'توصيات المرشد',ty:'area'}
];
var GRID_HEADS={log:['م','التاريخ','اليوم','وقت الحضور الفعلي','عدد دقائق التأخر','سبب التأخر','إجراء المرشد / المعلم','إشعار ولي الأمر (تاريخ)','ملاحظات'],improve:['المؤشر','بداية المتابعة','آخر متابعة','التحسن']};
function gridTable(txt,heads){
  var num=heads[0]==='م';var cols=num?heads.slice(1):heads;
  var lines=String(txt||'').split('\n').map(function(l){return l.trim()}).filter(Boolean);
  var body=lines.length?lines.map(function(l,i){var p=l.split('|').map(function(s){return s.trim()});return '<tr>'+(num?'<td>'+(i+1)+'</td>':'')+cols.map(function(c,j){return '<td>'+esc(p[j]||'')+'</td>'}).join('')+'</tr>'}).join(''):'<tr><td colspan="'+heads.length+'">—</td></tr>';
  return '<table class="gtbl"><tr>'+heads.map(function(h){return '<th>'+esc(h)+'</th>'}).join('')+'</tr>'+body+'</table>';
}
FORMS.push({id:'closecase',t:'استمارة إغلاق الحالة'});
FORM_FIELDS.closecase=[
{k:'name',t:'اسم الطالب رباعياً',ty:'text'},
{k:'pn',t:'الرقم الشخصي / المدرسي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'grade',t:'الصف / المرحلة',ty:'text'},
{k:'division',t:'الشعبة',ty:'text'},
{k:'birth',t:'تاريخ الميلاد',ty:'date'},
{k:'odate',t:'تاريخ فتح الحالة',ty:'date'},
{k:'date',t:'تاريخ الإغلاق',ty:'date'},
{k:'reason',t:'حالة الإغلاق (اختر حالة واحدة)',ty:'choice',opts:['تحققت الأهداف','انتقل الطالب','أحيل لجهة أخرى','تعذر الاستمرار']},
{k:'improve',t:'مستوى التحسن المحقق (اختر مستوى واحداً)',ty:'choice',opts:['تحسن واضح ومستقر مع اختفاء كبير في المشكلة','تحسن ملحوظ ومستقر في أغلب جوانب الحالة','تحسن جزئي مع استمرار في بعض التحديات','تحسن ضعيف وما زالت المشكلة قائمة','لم يظهر تحسن يذكر']},
{k:'recs',t:'توصيات ما بعد الإغلاق',ty:'area'},
{k:'follow',t:'الحاجة إلى متابعة دورية',ty:'choice',opts:['لا','نعم']},
{k:'period',t:'المدة المقترحة للمتابعة (عند الإجابة بنعم)',ty:'choice',opts:['أسبوعياً','شهرياً','كل فصل دراسي','أخرى']},
{k:'periodOther',t:'مدة أخرى (تذكر هنا)',ty:'text'}
];
GRID_HEADS.others=['م','اسم الطالب','الرقم الشخصي','نوع المساعدة','التاريخ'];
FORMS.push({id:'aidsupport',t:'استمارة دعم المساعدات الاجتماعية'});
FORM_FIELDS.aidsupport=[
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'aid',t:'نوع المساعدة (يمكن اختيار أكثر من نوع)',ty:'multi',opts:['وجبة فطور','قرطاسية','الزي المدرسي','شراء مذكرات مدرسية','نظارة طبية','رحلة مدرسية','أخرى']},
{k:'aidOther',t:'أخرى (تذكر هنا)',ty:'text'},
{k:'date',t:'التاريخ',ty:'date'},
{k:'donor',t:'الجهة المانحة',ty:'text'},
{k:'notes',t:'ملاحظات',ty:'area'},
{k:'approval',t:'الاعتماد',ty:'multi',opts:['مستوفي للشروط بعد الاطلاع على المستندات الرسمية من قبل ولي الأمر ودراسة حالته']},
{k:'others',t:'بقية الطلاب المستفيدون (كل طالب في سطر: اسم الطالب | الرقم الشخصي | نوع المساعدة | التاريخ)',ty:'table'}
];
FORM_FIELDS.aidsupport=[
{k:'others',t:'الطلاب المستفيدون',ty:'table'},
{k:'approval',t:'الاعتماد',ty:'multi',opts:['مستوفي للشروط بعد الاطلاع على المستندات الرسمية من قبل ولي الأمر ودراسة حالته']}
];
function fxH2(e){var b=e.target.closest('[data-fx]');if(b&&b.dataset.fx==='bulkadd'){var k=b.dataset.k;var ta=document.getElementById('bulkTxt');var lines=String(ta?ta.value:'').split('\n').map(function(l){return l.trim()}).filter(Boolean);if(!lines.length){toast('اكتب طالباً واحداً على الأقل');return}var arr=Array.isArray(fxState.vals[k])?fxState.vals[k].slice():[];lines.forEach(function(l){var p=l.split('|').map(function(s){return s.trim()});arr.push({t:p[0]||'',g:p[1]||'',d:p[2]||'',m:p[3]||''})});fxState.vals[k]=arr;renderFx();toast('تمت إضافة '+lines.length+' طالب');return}return fxH1(e)};
FORMS.push({id:'dailynote',t:'استمارة الملاحظة الإرشادية اليومية'});
FORM_FIELDS.dailynote=[
{k:'pn',t:'الرقم الشخصي أو الرمز',ty:'pn'},
{k:'date',t:'تاريخ الملاحظة',ty:'date'},
{k:'status',t:'الحالة الدراسية',ty:'choice',opts:['مستقرة','غير مستقرة','تحتاج لمتابعة','متراجعة']},
{k:'desc',t:'وصف الملاحظة السلوكية',ty:'area'},
{k:'steps',t:'الخطوات المتخذة',ty:'area'},
{k:'recs',t:'التوصيات',ty:'area'}
];
FORMS.push({id:'behagree',t:'استمارة الاتفاقية السلوكية'});
FORM_FIELDS.behagree=[
{k:'agtype',t:'نوع الاتفاقية',ty:'choice',opts:['جديدة','متابعة']},
{k:'pn',t:'الرقم الشخصي أو الرمز',ty:'pn'},
{k:'grade',t:'الصف',ty:'text'},
{k:'date',t:'تاريخ الاتفاقية',ty:'date'},
{k:'target',t:'السلوك المستهدف',ty:'area'},
{k:'commit',t:'تفاصيل الالتزامات',ty:'area'},
{k:'duration',t:'مدة الاتفاق',ty:'text'},
{k:'nextdate',t:'موعد المراجعة القادم',ty:'date'},
{k:'recs',t:'توصيات المرشد الاجتماعي',ty:'area'}
];
var _onSearchCode=onSearch;
onSearch=function(v){var t=String(v||'').trim();if(t&&!normCode(t)){var box=document.getElementById('codeRes');box.style.display='block';var hits=records.filter(function(r){return String(r.name||'').indexOf(t)>-1});if(!hits.length){box.innerHTML='<p class="s-note" style="text-align:center;margin-top:14px">لا توجد سجلات بهذا الاسم.</p>';return}box.innerHTML=hits.slice(0,30).map(function(r){return '<div class="s-card" style="margin-top:10px"><div class="s-h"><h3>'+esc(formName(r.form))+'</h3><small>'+esc(r.date||'')+'</small></div><p class="s-note" style="margin:0">الطالب: '+esc(r.name||'—')+' · الرمز: '+esc(r.code||'—')+'</p><div class="row" style="margin-top:8px"><button class="b" onclick="openRecord(\''+r.id+'\')">عرض</button></div></div>'}).join('');return}return _onSearchCode(v)};
var _saveRecBase=saveRecord;
saveRecord=function(){if(fieldsOf(fxState.form).some(function(x){return x.k==='date'})&&!fxState.vals.date){toast('أدخل التاريخ أولاً');return}return _saveRecBase()};
function recordsCSV(){var H=['الرمز','الاستمارة','التاريخ','الاسم','الحالة'];var q=function(s){return '"'+String(s==null?'':s).replace(/"/g,'""')+'"'};var lines=[H.map(q).join(',')].concat(records.map(function(r){return [r.code,formName(r.form),r.date,r.name,r.status].map(q).join(',')}));return '﻿'+lines.join('\n')}
async function csvRecords(){try{var dl=await claude.use('downloads');if(!dl){toast('التصدير غير متاح على هذه الصفحة');return}await dl.save({filename:'athar-records.csv',data:recordsCSV()});toast('تم إنشاء ملف CSV')}catch(e){toast('تعذّر إنشاء الملف')}}
function fxH3(e){var b=e.target.closest('[data-fx]');if(b&&b.dataset.fx==='csvrecs'){csvRecords();return}return fxH2(e)};
var _exportBase=exportBackup;
exportBackup=async function(){await _exportBase();try{localStorage.setItem('athar-last-backup',String(Date.now()))}catch(e){}};
/* النسخة الاحتياطية تشمل السجلات أيضاً، والاستيراد يضيف السجلات الناقصة دون حذف الموجود */
exportBackup=async function(){try{var dl=await claude.use('downloads');if(!dl){toast('التصدير غير متاح على هذه الصفحة');return}await dl.save({filename:'athar-backup.json',data:JSON.stringify({athar_backup:3,settings:saved,records:records,codes:codes})});try{localStorage.setItem('athar-last-backup',String(Date.now()))}catch(e){}toast('تم إنشاء النسخة الاحتياطية')}catch(e){toast('تعذّر حفظ الملف')}};
importBackup=function(input){var f=input.files&&input.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);var st=d.athar_backup?d.settings:d;saved=Object.assign({},DEFAULT,st);draft=Object.assign({},saved);persist();var added=0;if(d.codes&&d.codes.map){var used={};Object.keys(codes.map).forEach(function(k){used[codes.map[k]]=1});Object.keys(d.codes.map).forEach(function(k){var c=d.codes.map[k];if(!codes.map[k]&&c&&!used[c]){codes.map[k]=c;used[c]=1}});codes.next=Math.max(+codes.next||1,+d.codes.next||1,Object.keys(codes.map).length+1);saveCodes();refreshCodes()}
if(Array.isArray(d.records)){var seen={};records.forEach(function(x){seen[x.id]=1});d.records.forEach(function(x){if(x&&!seen[x.id]){records.push(x);added++}});saveRecords()}fill();render();toast('تم استيراد النسخة، وأُضيف '+added+' سجل')}catch(e){toast('ملف النسخة غير صالح')}};r.readAsText(f);input.value=''};
setTimeout(function(){var l=+localStorage.getItem('athar-last-backup')||0;if(records.length&&Date.now()-l>7*864e5)toast('تذكير: صدّر نسخة احتياطية من الإعدادات')},4000);
FORMS.push({id:'transferdeputy',t:'تحويل متكرر الغياب والتأخر إلى وكيل شؤون الطلاب'});
FORM_FIELDS.transferdeputy=[
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'grade',t:'الصف',ty:'text'},
{k:'date',t:'تاريخ التحويل',ty:'date'},
{k:'period',t:'الحصة',ty:'text'},
{k:'absDays',t:'عدد أيام الغياب',ty:'text'},
{k:'lateDays',t:'عدد أيام التأخر',ty:'text'},
{k:'reason',t:'سبب التحويل',ty:'area'},
{k:'sigCounselor',t:'توقيع المرشد الاجتماعي',ty:'text'},
{k:'sigDeputy',t:'توقيع وكيل شؤون الطلاب',ty:'text'}
];
FORMS.push({id:'dailylate',t:'كشف الطلاب المتأخرين يومياً'});
GRID_HEADS.list=['م','اسم الطالب','الصف','وقت الوصول','سبب التأخر'];
FORM_FIELDS.dailylate=[
{k:'date',t:'التاريخ',ty:'date'},
{k:'list',t:'الطلاب المتأخرون',ty:'table',cols:['اسم الطالب','الصف','وقت الوصول','سبب التأخر']},
{k:'staff',t:'اسم الموظف المسؤول',ty:'text'}
];
FORMS.push({id:'parentnotice',t:'إبلاغ ولي الأمر عن حالة'});
FORM_FIELDS.parentnotice=[
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'guardian',t:'اسم ولي الأمر',ty:'text'},
{k:'date',t:'تاريخ الإبلاغ',ty:'date'},
{k:'case',t:'طبيعة الحالة',ty:'choice',opts:['سلوكية','دراسية','صحية','اجتماعية','نفسية','أخرى']},
{k:'desc',t:'وصف مختصر للحالة',ty:'area'},
{k:'action',t:'الإجراء المتخذ',ty:'area'},
{k:'meet',t:'موعد اللقاء المقترح',ty:'date'},
{k:'ack',t:'إقرار ولي الأمر بالاستلام',ty:'choice',opts:['تم الاستلام','لم يتم الاستلام']}
];
FORMS.push({id:'extref',t:'إحالة إلى جهة خارجية'});
FORM_FIELDS.extref=[
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'agency',t:'اسم الجهة المحال إليها',ty:'text'},
{k:'purpose',t:'الغرض من الإحالة',ty:'area'},
{k:'service',t:'الخدمة المطلوبة',ty:'text'},
{k:'consent',t:'موافقة الأسرة',ty:'choice',opts:['موافق','غير موافق']},
{k:'date',t:'تاريخ الإحالة',ty:'date'},
{k:'trackNo',t:'رقم متابعة الإحالة',ty:'text'}
];
FORMS.push({id:'semesterfollow',t:'متابعة الحالة الفصلية'});
GRID_HEADS.periods=['الفترة','الخدمات المقدمة','التقدم الدراسي'];
FORM_FIELDS.semesterfollow=[
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'term',t:'الفصل الدراسي',ty:'choice',opts:['الأول','الثاني','الثالث']},
{k:'periods',t:'الفترات',ty:'table',cols:['الفترة','الخدمات المقدمة','التقدم الدراسي']},
{k:'opinion',t:'رأي المرشد الاجتماعي',ty:'area'},
{k:'endDate',t:'تاريخ إنهاء الحالة (إن وُجد)',ty:'date'}
];
FORMS.push({id:'socialsummary',t:'كشف حصر الحالات الاجتماعية'});
GRID_HEADS.cases=['نوع الحالة','عدد الحالات','ملاحظات'];
FORM_FIELDS.socialsummary=[
{k:'year',t:'العام الدراسي',ty:'text'},
{k:'term',t:'الفصل الدراسي',ty:'choice',opts:['الأول','الثاني','الثالث']},
{k:'cases',t:'الحالات (كل نوع في سطر: نوع الحالة | عدد الحالات | ملاحظات)',ty:'area'},
{k:'total',t:'إجمالي الحالات',ty:'text'}
];
FORMS.push({id:'remotefollow',t:'متابعة العمل الإرشادي خلال الفترة الاستثنائية'});
FORM_FIELDS.remotefollow=[
{k:'period',t:'الفترة الزمنية',ty:'text'},
{k:'i1',t:'متابعة الطلبة الذين يواجهون صعوبة في الدخول إلى المنصة، وتقديم الخدمات المناسبة لكل حالة، وتوثيق ذلك',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'i2',t:'متابعة متكرري الغياب والتأخر عن المنصة، وتقديم الخدمات المناسبة لهم',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'i3',t:'متابعة المواقف اليومية المتكررة من خلال رصد المعلمين، وتقديم الخدمات المناسبة لكل حالة',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'i4',t:'حصر الطلبة الذين يعانون من مشكلات صحية أو تربوية أو نفسية أو اجتماعية، وتقديم الخدمات المناسبة لهم بالوسائل المتاحة',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'i5',t:'متابعة الطلبة المتأخرين دراسياً ورعايتهم، وتقديم الخدمات المناسبة لهم',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'i6',t:'عقد ثلاثة اجتماعات افتراضية على الأقل مع أولياء الأمور خلال الفصل الدراسي',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'i7',t:'توعية الطلبة والمعلمين وأولياء الأمور بخصائص النمو لكل مرحلة عمرية',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'i8',t:'تكوين لجنة استشارية من أولياء الأمور والمعلمين لمناقشة الصعوبات التي تواجه التعليم عن بُعد',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'i9',t:'تنفيذ المهام المسندة من مدير المدرسة',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'i10',t:'تهيئة الطلبة نفسياً وتربوياً لاختبارات نهاية الفصل',ty:'choice',opts:['نفّذ','لم يُنفّذ']},
{k:'notes',t:'التوجيهات والملاحظات',ty:'area'}
];
FORMS.push({id:'groupreport',t:'تقرير فنية الإرشاد الجمعي'});
GRID_HEADS.roster=['م','اسم الطالب','الصف','التوقيع','ملاحظات'];
FORM_FIELDS.groupreport=[
{k:'title',t:'عنوان الجلسة',ty:'text'},
{k:'target',t:'الفئة المستهدفة',ty:'text'},
{k:'reason',t:'السبب',ty:'text'},
{k:'roster',t:'كشف الطلاب',ty:'table',cols:['اسم الطالب','الصف','التوقيع','ملاحظات']},
{k:'g1',t:'بناء علاقة إيجابية يسودها جو من الألفة بين أفراد المجموعة',ty:'choice',opts:['تم','لم يتم']},
{k:'g2',t:'تعريف الطلاب بالإرشاد الجمعي وتصحيح المفاهيم الخاطئة عنه',ty:'choice',opts:['تم','لم يتم']},
{k:'g3',t:'تحديد أهداف المجموعة وتوطيد العلاقة بين أفرادها',ty:'choice',opts:['تم','لم يتم']},
{k:'g4',t:'التعرف على أهداف البرنامج',ty:'choice',opts:['تم','لم يتم']},
{k:'g5',t:'مساعدة الطلاب على تحديد مستوى أدائهم الحالي',ty:'choice',opts:['تم','لم يتم']},
{k:'g6',t:'تطوير مهارات معرفية حول الطرق التي تحقق الأهداف',ty:'choice',opts:['تم','لم يتم']},
{k:'g7',t:'الاتفاق على مكان الاجتماعات وزمنها وتأكيد ضرورة الالتزام بها',ty:'choice',opts:['تم','لم يتم']},
{k:'p1',t:'التعرف على مشكلة الأثر الدراسي',ty:'choice',opts:['تم','لم يتم']},
{k:'p2',t:'أسباب ضعف الطالب الدراسي',ty:'choice',opts:['تم','لم يتم']},
{k:'p3',t:'مناقشة المعوقات التي قد تقف في طريق نجاح الطالب',ty:'choice',opts:['تم','لم يتم']},
{k:'p4',t:'طريقة المذاكرة السليمة',ty:'choice',opts:['تم','لم يتم']},
{k:'r1',t:'تشخيص المشكلات المرتبطة بالواجبات المدرسية',ty:'choice',opts:['تم','لم يتم']},
{k:'r2',t:'متابعة فصول خاصة للطلاب المتأخرين دراسياً',ty:'choice',opts:['تم','لم يتم']},
{k:'r3',t:'تقويم التحسن ومتابعته',ty:'choice',opts:['تم','لم يتم']},
{k:'homework',t:'الواجب الأول: يقدم كل طالب ملخصاً عن أسباب التأخر الدراسي وآثاره',ty:'area'}
];
FORMS.push({id:'summons',t:'خطاب استدعاء ولي الأمر'}); FORM_FIELDS.summons=[{k:'name',t:'اسم الطالب',ty:'text'},{k:'grade',t:'الصف',ty:'text'},{k:'date',t:'تاريخ الخطاب',ty:'date'},{k:'guardian',t:'اسم ولي الأمر',ty:'text'},{k:'phone',t:'رقم الهاتف',ty:'text'},{k:'reasons',t:'سبب الاستدعاء (يمكن اختيار أكثر من سبب)',ty:'multi',opts:['الغياب المتكرر لأكثر من خمسة أيام بدون عذر','التأخر الصباحي المتكرر بدون عذر','مشكلة سلوكية','مشكلة دراسية / تدني التحصيل','عدم إحضار الكتب أو أداء الواجبات','حالة صحية تستدعي المتابعة','تكريم وتعزيز إيجابي']},{k:'mdate',t:'موعد الحضور: التاريخ',ty:'date'},{k:'mtime',t:'الساعة',ty:'text'},{k:'place',t:'مكان المقابلة',ty:'text'},{k:'attended',t:'هل حضر ولي الأمر؟',ty:'choice',opts:['حضر','لم يحضر']},{k:'deliv',t:'تاريخ التسليم الفعلي',ty:'date'},{k:'notes',t:'ملاحظات',ty:'area'}]; FORMS.push({id:'groupsreg',t:'سجل الجماعات المدرسية'}); GRID_HEADS.cgroups=['م','اسم الجماعة','المجال','رائد الجماعة','عدد الأعضاء','مكان الاجتماع','دورية اللقاء']; GRID_HEADS.cprog=['م','الجماعة','البرنامج المنفذ','التاريخ','عدد المشاركين','الشاهد','مستوى التفعيل']; FORM_FIELDS.groupsreg=[{k:'year',t:'العام الدراسي (ميلادي)',ty:'text'},{k:'name',t:'رائد النشاط',ty:'text'},{k:'date',t:'تاريخ التعبئة',ty:'date'},{k:'cgroups',t:'الجماعات المشكّلة (كل جماعة في سطر: اسم الجماعة | المجال | رائد الجماعة | عدد الأعضاء | مكان الاجتماع | دورية اللقاء)',ty:'area'},{k:'cprog',t:'برامج الجماعات (كل برنامج في سطر: الجماعة | البرنامج المنفذ | التاريخ | عدد المشاركين | الشاهد | مستوى التفعيل)',ty:'area'},{k:'gcount',t:'عدد الجماعات',ty:'text'},{k:'gactive',t:'المفعّلة',ty:'text'},{k:'gtotal',t:'إجمالي المشاركين',ty:'text'},{k:'recs',t:'التوصيات',ty:'area'}]; FORMS.push({id:'emergency',t:'سجل الحالات الطارئة'}); GRID_HEADS.ecases=['م','التاريخ','الوقت','الاسم','الصف / الوظيفة','نوع الحالة','الإسعاف المقدم','إبلاغ ولي الأمر','الجهة المحوّلة إليها','النتيجة']; FORM_FIELDS.emergency=[{k:'semester',t:'الفصل الدراسي',ty:'choice',opts:['الأول','الثاني','الثالث']},{k:'year',t:'العام الدراسي (ميلادي)',ty:'text'},{k:'name',t:'مسؤول السجل',ty:'text'},{k:'ecases',t:'رصد الحالات (كل حالة في سطر: التاريخ | الوقت | الاسم | الصف / الوظيفة | نوع الحالة | الإسعاف المقدم | إبلاغ ولي الأمر | الجهة المحوّلة إليها | النتيجة)',ty:'area'},{k:'etotal',t:'إجمالي الحالات',ty:'text'},{k:'eschool',t:'الحالات المعالجة بالمدرسة',ty:'text'},{k:'ehosp',t:'الحالات المحوّلة للمستشفى',ty:'text'}]; var KEEP_FORMS=['f1','f4','approval','dailylate','remotefollow','summons','groupreport','sessrep','casestudy','caseresearch','extratask','daily','sessionlog','achieve','incident','lateform','monthly','closecase','aidsupport','dailynote','behagree'];
var FORM_ORDER=['approval','f1','sessrep','sessionlog','group','casestudy','caseresearch','achieve','behagree','f4','closecase','aidsupport','extratask','daily','dailynote','incident','lateform','monthly','dailylate','remotefollow','groupreport','summons'];FORMS=FORMS.filter(function(f){return KEEP_FORMS.indexOf(f.id)>-1}).sort(function(a,b){return FORM_ORDER.indexOf(a.id)-FORM_ORDER.indexOf(b.id)});
formsSel=formsSel.filter(function(id){return KEEP_FORMS.indexOf(id)>-1}); 
try{localStorage.setItem('athar-forms',JSON.stringify(formsSel))}catch(e){}
/* الاستمارات الافتراضية الجديدة: تُطبَّق مرة واحدة على كل جهاز */
if(!localStorage.getItem('athar-forms-v3')){formsSel=['casestudy','approval','sessrep','daily','incident','lateform'];try{localStorage.setItem('athar-forms-v3','1');localStorage.setItem('athar-forms-v2',JSON.stringify(formsSel))}catch(e){}}
var FILE_GUIDE='ما هي: ملف يجمع كل سجلات الطالب تحت رمزه.\nكيف تستخدمها: اكتب رمز الطالب في الخانة مثل 2026-0001، فتظهر جميع السجلات المحفوظة له، واضغط «عرض» لفتح أي سجل.';
function fileView(){
  return '<div class="s-card"><div class="s-h"><h3>ملف الطالب</h3><small>ابحث برمز الطالب</small></div>'+
    '<div class="s-note" style="white-space:pre-line;margin:0 0 14px;background:#f4f7f6;border-radius:12px;padding:12px 14px"><b style="color:#234f5b">دليل الاستخدام</b><br>'+esc(FILE_GUIDE)+'</div>'+
    '<div class="search-outer"><div class="search-inner"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="q" type="text" autocomplete="off" placeholder="ابحث برمز الطالب مثل 2026-0001" oninput="onSearch(this.value)"></div></div>'+
    '<div id="codeRes" style="display:none"></div>'+
    '</div>';
}
function toggleFileGuide(){var g=document.getElementById('fileGuide');if(g)g.style.display=g.style.display==='none'?'block':'none'}
function openPerf(){ensureFx();fxState.tab='perf';fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();renderPerf();renderPerfUpd();fx.classList.add('open');fx.scrollTop=0}
function openFile(){ensureFx();fxState.tab='file';fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();fx.classList.add('open');fx.scrollTop=0}
function openJob(){openInfo('الوصف الوظيفي للمرشد الاجتماعي','مسودة المهام الوظيفية للهيكل المستحدث للمدارس\nمرشد اجتماعي\n\n• يشخص حالات الطالب، ويرتبها حسب أولوياتها المرتبطة بعملية التعليم والتعلم، ويبني البرامج الكفيلة بتذليل الصعوبات التي تحد من تحصيل الطالب.\n• يشارك في توجيه الطلبة ضمن إعدادهم المستقبلي، وبخاصة في المرحلة الإعدادية، ويرشدهم إلى الدراسة التي تناسب ميولهم وقدراتهم، ويعمل على توعية أولياء أمورهم حول المسارات الأكاديمية المناسبة لأبنائهم.\n• يشرف على الإسعافات الأولية للطلبة، وينسق مع المراكز الصحية لعلاج الطالب قبل وبعد إرساله إليها.\n• يجري دراسات ميدانية عن مشكلات الطلبة الاجتماعية والمنزلية، ويتصل بأولياء الأمور في هذا الشأن كما ينسق مع الجهات المختصة في حل المشكلات النفسية لحالات الطلبة مراعياً لحفظ كافة الأسرار المرتبطة بالطلبة وأسرهم.\n• يفعّل الحصص الإرشادية بما يخدم قيم المدرسة.\n• يساهم في تقديم الخدمات الإرشادية والتوجيهية النمائية والوقائية والعلاجية لمجموعات الطلبة حول المشكلات النفسية والأكاديمية وسبل الوقاية منها.\n• يحتفظ بقاعدة بيانات شاملة لطلبة المدرسة ويوظفها في عمل المدرسة فقط.\n• يعد جداول تصنيف للطلبة حسب التحصيل الدراسي، والوضع الأسري، والوضع الاقتصادي، والوضع الصحي.\n• يكون عضواً ضمن لجنة تحصيل المساعدات المادية للطلبة المحتاجين.\n• يكون عضواً ضمن لجنة تنظيم اليوم المفتوح، والاجتماعات، واللقاءات، والحفلات، وغيرها.\n• يساهم بشكل أساسي في انتظام ودعم العلاقات الاجتماعية بين الطلبة فيما بينهم، وبين الطلبة ومعلميهم، وبين الطلبة وذويهم.\n• يتابع مشكلات الطلبة السلوكية ويدرس أسبابها ويقدم مقترحات علاجها ويوثقها في السجلات المخصصة لذلك، مثل تكرار الغياب والتأخير الصباحي والهروب من الحصص والمشاغبات والإهمال وسوء الفهم مع المعلمين وغيرها.\n• يتعاون مع هيئات الطب الجسمي والنفسي والعمل الاجتماعي الوقائي، ويحيل إليها مختلف الحالات التي تقتضي وقتاً أطول من المعتاد في المعالجة والمتابعة.\n• يشارك في تنظيم الزيارات العلمية والاستطلاعية والرحلات الاجتماعية والترفيهية بالتعاون مع إدارة المدرسة والمعلمين.\n• يطور مجال عمله من خلال تقديم التقارير الفنية التي توضح العقبات التي تعيق عمله والمقترحات لحلها لإدارة المدرسة.\n• يشترك في عضوية لجان المدرسة ومجلس إدارة المدرسة ومجالس الآباء وغيرها، ويسهم في إثراء قراراتها ويبذل أقصى جهد ممكن من أجل ذلك.\n• يؤدي ما يسند إليه من مهام ضمن اختصاص وظيفته.')}
function closeForms(){var el=document.getElementById('fx');if(el)el.classList.remove('open')}

/* ===== التاريخ والساعة وبطاقة الترحيب ===== */
function fmtNow(){
  var d=new Date();
  var o={timeZone:'Asia/Bahrain'};
  var day=d.toLocaleDateString('ar-BH',Object.assign({weekday:'long'},o));
  var date=d.toLocaleDateString('ar-BH',Object.assign({day:'numeric',month:'long',year:'numeric'},o));
  var time=d.toLocaleTimeString('ar-BH',Object.assign({hour:'2-digit',minute:'2-digit',second:'2-digit'},o));
  return day+' · '+date+' · '+time;
}
function tickClock(){var el=document.getElementById('clock');if(el)el.textContent=fmtNow();var g=document.getElementById('greet');if(g){if(!saved.callname){g.innerHTML=''}else{var ym=new Date().toISOString().slice(0,7);var n=records.filter(function(r){return String(r.date||'').slice(0,7)===ym}).length;g.innerHTML='<div>أهلاً وسهلاً بـ أ. '+esc(saved.callname)+'</div>'+(saved.welFilled?'<div class="g-sub" style="color:#234f5b;font-size:12px">'+esc(saved.t_officer)+'</div>':'')+'<div class="g-sub">العام الدراسي <span dir="ltr">2026-2027</span> · لديك '+n+' سجلاً محفوظاً هذا الشهر</div>'}}}
setInterval(tickClock,1000);tickClock();

var GENDER_ICON={
  male:'<svg viewBox="0 0 24 24"><circle cx="10" cy="14" r="5"/><path d="M14 10l6-6M15 4h5v5"/></svg>',
  female:'<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/></svg>'
};
var WEL_IDS={wName:'callname',wJob:'t_officer',wSchool:'school'};
var welDraft={};
function welFromSaved(){return {callname:saved.callname||'',t_officer:saved.t_officer||'',school:saved.school||'',gender:saved.gender==='female'?'female':'male'}}
function welRead(){Object.keys(WEL_IDS).forEach(function(id){var el=document.getElementById(id);if(el)welDraft[WEL_IDS[id]]=el.value})}
function renderWelcome(mode){
  var box=document.getElementById('welcome');
  box.style.display='block';
  if(mode==='done'){
    var g=saved.gender==='female'?'female':'male';
    var label=g==='male'?'ذكور':'إناث';
    box.innerHTML='<div class="wel-card"><div class="wel-ic" title="'+label+'" aria-label="'+label+'">'+GENDER_ICON[g]+'</div>'+
      '<h3>أهلاً وسهلاً بك'+(saved.callname?' أ. '+esc(saved.callname):'')+' في عالمنا الإرشادي الجميل.</h3>'+
      '<p class="wel-sign">مع تحيات :<br>أ. فتحي ربيع | أخصائي جودة حياة | مدرسة مدينة حمد الإعدادية للبنين</p>'+
      '<div class="row" style="margin-top:14px"><button class="b" data-wel="edit">تعديل البيانات</button></div></div>';
    return;
  }
  var d=welDraft;
  box.innerHTML='<div class="wel-card"><div class="wel-ic">'+GENDER_ICON[d.gender==='female'?'female':'male']+'</div>'+
    '<h3>بماذا تُحب أن نناديك؟</h3>'+
    '<span class="lbl">الاسم</span><div class="wel-name"><span class="pref">أ.</span><input id="wName" value="'+esc(d.callname)+'" placeholder="الاسم"></div>'+
    '<span class="lbl">الوصف الوظيفي</span><input id="wJob" value="'+esc(d.t_officer)+'">'+
    '<span class="lbl">اسم المدرسة</span><input id="wSchool" value="'+esc(d.school)+'">'+
    '<span class="lbl">نوع المدرسة</span><div class="seg">'+
      '<button class="b'+(d.gender==='male'?' on':'')+'" data-wel="gender" data-v="male">ذكور</button>'+
      '<button class="b'+(d.gender==='female'?' on':'')+'" data-wel="gender" data-v="female">إناث</button></div>'+
    '<div class="row" style="margin-top:16px"><button class="b" data-wel="ignore">تجاهل</button><button class="b dark" data-wel="save">حفظ التغييرات</button></div></div>';
}
document.getElementById('welcome').addEventListener('click',function(e){
  var b=e.target.closest('[data-wel]');if(!b)return;
  var a=b.dataset.wel;
  if(a==='edit'){welDraft=welFromSaved();renderWelcome('edit');return}
  if(a==='ignore'){saved.welcomed=true;persist();document.getElementById('welcome').style.display='none';return}
  if(a==='gender'){welRead();welDraft.gender=b.dataset.v;renderWelcome('edit');return}
  if(a==='save'){
    welRead();
    ['callname','t_officer','school','gender'].forEach(function(k){saved[k]=welDraft[k];draft[k]=welDraft[k]});
    saved.welcomed=true;persist();
    saved.welFilled=true;persist();renderWelcome('done');toast('تم حفظ التغييرات');
    clearTimeout(window._welT);window._welT=setTimeout(function(){document.getElementById('welcome').style.display='none'},6000);
  }
});
document.getElementById('welcome').addEventListener('input',function(){
  welRead();
  ['callname','t_officer','school'].forEach(function(k){saved[k]=welDraft[k];draft[k]=welDraft[k]});
  persist();
});
welDraft=welFromSaved();
if(!saved.welcomed)renderWelcome('edit');

/* ===== تحويل الكلمات حسب نوع المدرسة (ذكور / إناث) ===== */
var GENDER_PAIRS=[['المرشد','المرشدة'],['مرشد','مرشدة'],['الاجتماعي','الاجتماعية'],['اجتماعي','اجتماعية'],['أخصائي','أخصائية'],['المدير','المديرة'],['مدير','مديرة'],['المساعد','المساعدة'],['مساعد','مساعدة'],['المسؤول','المسؤولة'],['مسؤول','مسؤولة'],['الطالب','الطالبة'],['طالب','طالبة'],['الطلاب','الطالبات'],['طلاب','طالبات'],['للبنين','للبنات'],['البنين','البنات'],['بنين','بنات'],['للذكور','للإناث'],['الذكور','الإناث']];
var gAp=false;
function applyGender(){
  if(gAp)return;gAp=true;
  try{
    var female=saved.gender==='female';
    var list=female?GENDER_PAIRS:GENDER_PAIRS.map(function(p){return [p[1],p[0]]});
    var re=list.map(function(p){return [new RegExp('(?<![\\u0621-\\u064A])'+p[0]+'(?![\\u0621-\\u064A])','g'),p[1]]});
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var t=n.parentNode&&n.parentNode.nodeName;return (t==='SCRIPT'||t==='STYLE'||t==='TEXTAREA'||t==='INPUT'||t==='OPTION')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
    var nodes=[],n;while((n=w.nextNode()))nodes.push(n);
    nodes.forEach(function(node){var s=node.nodeValue,o=s;re.forEach(function(r){s=s.replace(r[0],r[1])});if(s!==o)node.nodeValue=s});
  }finally{gAp=false}
}
var gObs=new MutationObserver(function(){applyGender()});
gObs.observe(document.body,{childList:true,subtree:true,characterData:true});
var _saveSettingsOrig=saveSettings;
saveSettings=function(){_saveSettingsOrig();applyGender()};
applyGender();

(function(){var s=document.getElementById('الأقسام'),g=s&&s.querySelector('.grid'),f=document.querySelector('.fcard'),ps=document.querySelector('.points-search');if(g&&f)g.appendChild(f);if(ps&&ps.children.length===0)ps.remove();document.querySelectorAll('.fcard .search-outer,.fcard #empty,.fcard #codeRes,.fcard button').forEach(function(n){n.remove()})})();
function renderPerf(){
  var box=document.getElementById('perf');if(!box||typeof records==='undefined')return;
  var now=new Date();
  var month=now.toLocaleDateString('ar-BH',{month:'long',year:'numeric',timeZone:'Asia/Bahrain'});
  var ym=now.toISOString().slice(0,7);
  var GOAL=20;
  var total=records.length;
  var thisMonth=records.filter(function(r){return String(r.date||'').slice(0,7)===ym}).length;
  var seen={};records.forEach(function(r){if(r.code)seen[r.code]=1});
  var students=Object.keys(seen).length;
  var C=2*Math.PI*34;
  var off=(C*(1-Math.min(thisMonth/GOAL,1))).toFixed(1);
  var ring='<svg class="pf-ring" viewBox="0 0 84 84" width="84" height="84" role="img" aria-label="'+thisMonth+' من '+GOAL+'"><circle cx="42" cy="42" r="34" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="7"/><circle class="fg" cx="42" cy="42" r="34" fill="none" stroke="#F2CD6B" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+off+'" transform="rotate(-90 42 42)"/><text x="42" y="48" text-anchor="middle" font-size="18" font-weight="800" fill="#F2CD6B">'+thisMonth+'</text></svg>';
  var head='<div class="pf-top"><div class="pf-h">'+ring+'<div><h3>متابعة أدائك في التوثيق</h3><small>هدف الشهر: '+GOAL+' سجلاً · '+esc(month)+'</small></div></div></div>';
  if(!total){var e=head+'<p class="pf-empty">لم تبدأ التوثيق بعد. ابدأ بأول استمارة، وستظهر أرقامك هنا.</p>';if(box.dataset.k!==e){box.dataset.k=e;box.innerHTML=e}return}
  var states=[['متحسن','#7fd3cb'],['مستقر','#F2CD6B'],['يحتاج متابعة','#f09a86']].map(function(s){var n=records.filter(function(r){return r.status===s[0]}).length;return {t:s[0],c:s[1],n:n,p:Math.round(n/total*100)}});
  var stack=states.map(function(s){return '<i style="width:'+s.p+'%;background:'+s.c+'" title="'+s.t+'"></i>'}).join('');
  var legend=states.map(function(s){return '<span><i style="background:'+s.c+'"></i>'+s.t+' '+s.n+'</span>'}).join('');
  var cnt={};records.forEach(function(r){cnt[r.form]=(cnt[r.form]||0)+1});
  var top=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]})[0];
  var sorted=records.slice().sort(function(a,b){return a.date<b.date?1:-1});
  var html=head+
    '<div class="pf-kpis"><div><b>'+total+'</b><span>إجمالي السجلات</span></div><div><b>'+students+'</b><span>عدد الطلاب</span></div><div><b>'+states[0].p+'٪</b><span>نسبة المتحسنين</span></div></div>'+
    '<div class="pf-stack">'+stack+'</div><div class="pf-legend">'+legend+'</div>'+
    '<p class="pf-foot">أكثر استمارة استخداماً: <b>'+esc(formName(top))+'</b> · آخر توثيق: <b>'+esc(sorted[0].date||'—')+'</b></p>';
  var MEDALS=[[5,'بداية موفقة','🌱'],[20,'مثابر','🔥'],[50,'متميز','⭐'],[100,'نجم التوثيق','🏆'],[1000,'أسطورة التوثيق','👑']];
  var nxI=-1;MEDALS.some(function(m,k){if(total<m[0]){nxI=k;return true}return false});
  html+='<div class="pf-medals"><h4 class="pf-mh">أوسمتك</h4><div class="pf-mgrid">'+MEDALS.map(function(m){var on=total>=m[0];return '<div class="pf-medal'+(on?' on':'')+'"><span class="pf-mc">'+(on?m[2]:'🔒')+'</span><b>'+m[1]+'</b><small>'+m[0]+' سجل</small></div>'}).join('')+'</div>'+(nxI>-1?'<div class="pf-mnext"><div class="pf-mbar"><i style="width:'+Math.min(100,Math.round(total/MEDALS[nxI][0]*100))+'%"></i></div><p>أحسنت، تبقّى '+(MEDALS[nxI][0]-total)+' سجلاً للوسام التالي: '+MEDALS[nxI][1]+' 💪</p></div>':'<p class="pf-mnext">أكملت كل الأوسمة، أنت فخر لمدرستك 👏</p>')+'</div>';
  if(box.dataset.k!==html){box.dataset.k=html;box.innerHTML=html}
}
(function(){document.querySelectorAll('.bb-item').forEach(function(b){if(b.textContent.indexOf('التقويم')>-1){b.innerHTML='<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg><span>الوصف الوظيفي</span>';b.onclick=function(){openJob()}}})})();
function showJobPanel(t,d){
  var old=document.getElementById('jobp');if(old)old.remove();
  var lines=String(d||'').split('\n').map(function(x){return x.replace(/^[\-•\s]+/,'').trim()}).filter(Boolean);
  var wrap=document.createElement('div');wrap.id='jobp';
  wrap.innerHTML='<div class="jp-sheet"><div class="jp-head"><div class="jp-ic"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg></div><div><h3>'+esc(t)+'</h3><small id="jpc">0 من '+lines.length+' تمّ</small></div><button class="jp-x" aria-label="إغلاق">×</button></div><div class="jp-bar"><i id="jpb"></i></div><div class="jp-tl">'+lines.map(function(x,i){return '<button class="jp-step" style="animation-delay:'+(i*0.08)+'s" data-i="'+i+'"><span class="jp-dot">'+(i+1)+'</span><span class="jp-t">'+esc(x)+'</span></button>'}).join('')+'</div></div>';
  document.body.appendChild(wrap);
  requestAnimationFrame(function(){wrap.classList.add('open')});
  function upd(){var n=wrap.querySelectorAll('.jp-step.on').length;document.getElementById('jpc').textContent=n+' من '+lines.length+' تمّ';document.getElementById('jpb').style.width=(lines.length?n/lines.length*100:0)+'%'}
  wrap.addEventListener('click',function(e){
    if(e.target===wrap||e.target.closest('.jp-x')){wrap.classList.remove('open');setTimeout(function(){wrap.remove()},250);return}
    var it=e.target.closest('.jp-step');if(it){it.classList.toggle('on');upd()}
  });
}
var _openJobOld=openJob;
openJob=function(){
  var cap=null,orig=openInfo;
  openInfo=function(t,d){cap={t:t,d:d}};
  try{_openJobOld()}finally{openInfo=orig}
  if(cap)showJobPanel(cap.t,cap.d.split('\n').filter(function(x){return x.trim()}).slice(2).join('\n'));
};
function hcUpdate(){
  var a=document.getElementById('hc1'),b=document.getElementById('hc2'),c=document.getElementById('hc3');
  if(a)a.innerHTML='<b>'+formsSel.length+'</b> استمارة مختارة';
  if(typeof records!=='undefined'){
    var ym=new Date().toISOString().slice(0,7);
    var m=records.filter(function(x){return String(x.date||'').slice(0,7)===ym}).length;
    var seen={};records.forEach(function(x){if(x.code)seen[x.code]=1});
    if(b)b.innerHTML='<b>'+records.length+'</b> سجل · <b>'+m+'</b> هذا الشهر';
    if(c)c.innerHTML='<b>'+Object.keys(seen).length+'</b> طالب';
  }
}
hcUpdate();setInterval(hcUpdate,1000);
renderPerf();setInterval(function(){renderPerf();renderPerfUpd()},1000);
function latestByCode(){var m={};records.forEach(function(r){if(!r.code)return;var c=m[r.code];if(!c||String(r.date||'')>String(c.date||''))m[r.code]=r});return m}
function dueFollowUps(){var L=latestByCode(),now=Date.now();return Object.keys(L).map(function(k){var r=L[k];return {r:r,d:Math.floor((now-new Date(r.date||now).getTime())/86400000)}}).filter(function(x){return (x.r.status==='يحتاج متابعة'&&x.d>=7)||(x.r.status==='مستقر'&&x.d>=30)}).sort(function(a,b){return b.d-a.d})}
function renderPerfUpd(){
  var box=document.getElementById('perfUpd');if(!box||typeof records==='undefined')return;
  if(!records.length){box.innerHTML='';return}
  var due=dueFollowUps();
  var dueRows=due.length?due.map(function(x){return '<div class="pu-row"><div><b>'+esc(formName(x.r.form))+'</b><small>'+esc(x.r.code)+' · '+esc(x.r.status||'')+'</small></div><div class="pu-side"><span class="pu-due">منذ '+x.d+' يوماً</span><br><button class="b sm" style="margin-top:6px" onclick="openRecord(\''+x.r.id+'\')">فتح</button></div></div>'}).join(''):'<p class="s-note" style="margin:0">لا توجد متابعات مستحقة الآن.</p>';
  var sorted=records.slice().sort(function(a,b){return (b.date||'')>(a.date||'')?1:-1});
  var rows=sorted.slice(0,5).map(function(r){return '<div class="pu-line"><span class="pu-ln"><b>'+esc(formName(r.form))+'</b> <small>'+esc(r.name||'—')+' · '+esc(r.code||'—')+'</small></span><em>'+esc(r.status||'—')+'</em><small class="pu-dt">'+esc(r.date||'')+'</small></div>'}).join('');
  var cnt={};records.forEach(function(r){cnt[r.form]=(cnt[r.form]||0)+1});
  var forms=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]}).map(function(f){return '<div class="pu-stat pu-sline"><span>'+esc(formName(f))+'</span><b>'+cnt[f]+'</b></div>'}).join('');
  var html='<div class="pu-card"><div class="pu-top"><h3>تقرير الشهر</h3><button class="b dark" style="margin-top:0;width:auto" onclick="monthReport()">تنزيل تقرير A4</button></div><p class="s-note" style="margin:0">ملف جاهز للطباعة يضم المؤشرات وتوزيع الحالات وآخر حالة لكل طالب.</p></div>'+
    '<div class="pu-card"><h3>المتابعات المستحقة ('+due.length+')</h3>'+dueRows+'</div>'+
    '<div class="pu-card"><h3>آخر التوثيقات</h3>'+rows+'</div><div class="pu-card"><h3>توزيع الاستمارات</h3>'+forms+'</div>';
  if(box.dataset.k!==html){box.dataset.k=html;box.innerHTML=html}
}
function monthReport(){
  if(!records.length){toast('لا توجد سجلات لتقريرها بعد');return}
  var now=new Date();
  var month=now.toLocaleDateString('ar-BH',{month:'long',year:'numeric',timeZone:'Asia/Bahrain'});
  var ym=now.toISOString().slice(0,7);
  var mine=records.filter(function(r){return String(r.date||'').slice(0,7)===ym}).length;
  var L=latestByCode();var codes=Object.keys(L);
  var st=['متحسن','مستقر','يحتاج متابعة'].map(function(s){return '<tr><td>'+s+'</td><td>'+records.filter(function(r){return r.status===s}).length+'</td></tr>'}).join('');
  var stu=codes.map(function(k){var r=L[k];return '<tr><td>'+esc(k)+'</td><td>'+esc(formName(r.form))+'</td><td>'+esc(r.status||'—')+'</td><td>'+esc(r.date||'')+'</td></tr>'}).join('')||'<tr><td colspan="4">لا توجد بيانات</td></tr>';
  var due=dueFollowUps().length;
  var body='<div class="a4p" style="padding:12mm;box-sizing:border-box;gap:4mm"><h2>تقرير التوثيق الإرشادي · '+esc(month)+'</h2><p>'+esc(saved.school||'')+' · مكتب الإرشاد الاجتماعي</p>'+
    '<p>إجمالي السجلات: <b>'+records.length+'</b> · سجلات الشهر: <b>'+mine+'</b> · عدد الطلاب: <b>'+codes.length+'</b> · متابعات مستحقة: <b>'+due+'</b></p>'+
    '<h3>توزيع الحالات</h3><table class="tbl"><tr><th>الحالة</th><th>العدد</th></tr>'+st+'</table>'+
    '<h3>آخر حالة لكل طالب (بالرمز)</h3><table class="tbl"><tr><th>الرمز</th><th>الاستمارة</th><th>الحالة</th><th>التاريخ</th></tr>'+stu+'</table>'+
    '<p>'+esc(saved.callname||'')+'</p></div>';
  fxPrint('تقرير الشهر',body,'athar-monthly-report.html');
}
/* ===== استمارة توثيق الفعاليات المدرسية · تُفتح من زر وثّق + فقط ===== */
var SCHOOL=DEFAULT.school;
var EV_FIELDS=[
  {k:'prog',t:'اسم البرنامج / الفعالية',ty:'text',g:'basic'},
  {k:'date',t:'التاريخ',ty:'date',g:'basic'},
  {k:'time',t:'الوقت',ty:'text',g:'basic'},
  {k:'day',t:'اليوم',ty:'text',g:'basic'},
  {k:'count',t:'عدد المشاركين',ty:'text',g:'basic'},
  {k:'target',t:'الفئة المستهدفة',ty:'text',g:'basic'},
  {k:'by',t:'الجهة المنفذة',ty:'text',g:'basic'},
  {k:'with',t:'الجهة / الجهات المشاركة',ty:'text',g:'basic'},
  {k:'ptype',t:'نوع البرنامج',ty:'choice',opts:['فعالية','حملة','ورشة','لقاء','مبادرة','برنامج']},
  {k:'goals',t:'2. أهداف البرنامج / الفعالية',ty:'area',g:'long'},
  {k:'exec',t:'3. وصف التنفيذ',ty:'area',g:'long'},
  {k:'tools',t:'4. الأدوات والوسائل المستخدمة',ty:'area',g:'long'},
  {k:'kpi',t:'5. مؤشرات النجاح وقياس الأثر',ty:'area',g:'long'},
  {k:'results',t:'6. أبرز النتائج / الأثر المتحقق',ty:'area',g:'long'},
  {k:'challenges',t:'7. التحديات والملاحظات',ty:'area',g:'long'},
  {k:'recs',t:'8. التوصيات والمقترحات',ty:'area',g:'long'}
];
var EV_PT=EV_FIELDS.filter(function(x){return x.ty==='choice'})[0];
var EV_DESIGNS=[{id:'classic',t:'كلاسيكي'},{id:'stripe',t:'شريط ملوّن'},{id:'double',t:'إطار مزدوج'}];
var EV_COLORS=['#1B7F79','#2B5E8C','#2A3A5A','#2D6A3E','#0B0B0B','#7A3B2E','#B5874A','#6A2FA0'];
var evS={design:'classic',color:'#1B7F79',v:{},photo:'',editId:null,confirmDel:null};
try{var evD=JSON.parse(localStorage.getItem('athar-event-draft')||'null');if(evD)evS=Object.assign(evS,evD)}catch(e){}
function evSave(){try{localStorage.setItem('athar-event-draft',JSON.stringify({design:evS.design,color:evS.color,v:evS.v,photo:evS.photo}))}catch(e){}}
/* removed duplicate definition */
/* removed duplicate definition */
function evPreviewCol(){
  var designs=EV_DESIGNS.map(function(d){return '<button class="b'+(evS.design===d.id?' on':'')+'" data-ev="design" data-v="'+d.id+'">'+d.t+'</button>'}).join('');
  var cols=EV_COLORS.map(function(c){return '<button class="sw'+(evS.color===c?' on':'')+'" data-ev="color" data-v="'+c+'" style="background:'+c+'" aria-label="'+c+'"></button>'}).join('');
  return '<div class="s-card"><div class="s-h"><h3>التصميم واللون</h3><small>٣ تصاميم وعدة ألوان</small></div>'+
    '<div class="seg" style="grid-template-columns:repeat(3,1fr)">'+designs+'</div><span class="lbl">اللون</span><div class="sws">'+cols+'</div></div>'+
    '<div class="s-card ev-prev"><div class="s-h"><h3>المعاينة</h3><small>تتحدث أثناء الكتابة</small></div><div id="evPrev">'+evSheet(evS.v,evS.design,evS.color,evS.photo)+'</div></div>';
}
function evList(){
  var L=evEvents();
  if(!L.length)return '<p class="s-note" style="margin:0">لا توجد فعاليات محفوظة بعد.</p>';
  return L.slice().reverse().map(function(r){return '<div class="stat"><span>'+esc(r.v.prog||'بدون اسم')+' · '+esc(r.v.date||'')+'</span><span class="row" style="flex:none"><button class="b sm" data-ev="open" data-v="'+r.id+'">فتح</button><button class="b sm" data-ev="del" data-v="'+r.id+'">'+(evS.confirmDel===r.id?'تأكيد الحذف':'حذف')+'</button></span></div>'}).join('');
}
function evRender(){
  var el=document.getElementById('evf');
  el.innerHTML='<div class="s-head"><button class="s-circ" data-ev="close"><i><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></i>تراجع</button><button class="s-circ" data-ev="close">الرئيسية</button></div>'+
    '<div class="s-wrap" style="max-width:1200px"><div class="split-x"><div>'+evPreviewCol()+'</div><div class="s-card"><div class="s-h"><h3>استمارة توثيق فعالية مدرسية</h3><small>عبّئ الحقول، وتظهر المعاينة في الجهة اليسرى</small></div>'+evForm()+'</div></div>'+
    '<div class="s-card" style="margin-top:16px"><div class="s-h"><h3>الفعاليات المحفوظة</h3><small>'+evEvents().length+' فعالية على هذا الجهاز</small></div>'+evList()+'</div></div>';
}
function evClick(e){
  var b=e.target.closest('[data-ev]');if(!b)return;
  var a=b.dataset.ev,v=b.dataset.v;
  if(a==='close'){document.getElementById('evf').classList.remove('open');return}
  if(a==='choice'){evS.v.ptype=evS.v.ptype===v?'':v;evSave();evRender();return}
  if(a==='design'){evS.design=v;evSave();evRender();return}
  if(a==='color'){evS.color=v;evSave();evRender();return}
  if(a==='clear'){evS.v={};evS.photo='';evS.editId=null;evSave();evRender();toast('تم مسح الحقول');return}
  if(a==='rmphoto'){evS.photo='';evSave();evRender();return}
  if(a==='save'){evStore();return}
  if(a==='print'){var body=evSheet(evS.v,evS.design,evS.color,evS.photo).replace('class="a4p ','class="a4p ev-print ');return fxPrint('استمارة توثيق فعالية مدرسية',body,'athar-event-form.html')}
  if(a==='open'){var r=evEvents().filter(function(x){return x.id===v})[0];if(r){evS={design:r.design||evS.design,color:r.color||evS.color,v:Object.assign({},r.v),photo:r.photo||'',editId:r.id,confirmDel:null};evSave();evRender();toast('تم فتح الفعالية')}return}
  if(a==='del'){if(evS.confirmDel===v){evSaveList(evEvents().filter(function(x){return x.id!==v}));evS.confirmDel=null;evRender();toast('تم الحذف')}else{evS.confirmDel=v;evRender()}return}
}
function evInput(e){
  var t=e.target;if(t.dataset.evIn===undefined)return;
  evS.v[t.dataset.evIn]=t.value;evSave();
  var p=document.getElementById('evPrev');if(p)p.innerHTML=evSheet(evS.v,evS.design,evS.color,evS.photo);
}
function evChange(e){
  var t=e.target;if(!t.hasAttribute('data-ev-photo'))return;
  var f=t.files&&t.files[0];if(!f)return;
  var r=new FileReader();r.onload=function(){evS.photo=r.result;evSave();evRender();toast('تم تحميل الصورة')};r.readAsDataURL(f);
}
function evStore(){
  if(!evS.v.prog){toast('أدخل اسم البرنامج أولاً');return}
  var L=evEvents();var id=evS.editId||String(Date.now());
  var rec={id:id,v:Object.assign({},evS.v),photo:evS.photo,design:evS.design,color:evS.color};
  var i=-1;L.forEach(function(x,n){if(x.id===id)i=n});
  if(i>-1)L[i]=rec;else L.push(rec);
  if(!evSaveList(L)){toast('تعذّر الحفظ، ربما الصورة كبيرة جداً');return}
  evS.editId=id;evRender();toast('تم حفظ التغييرات');
}
function openEventForm(){
  var el=document.getElementById('evf');
  if(!el){el=document.createElement('div');el.className='forms';el.id='evf';document.body.appendChild(el);el.addEventListener('click',function(e){evClick(e)});el.addEventListener('input',evInput);el.addEventListener('change',evChange)}
  evRender();el.classList.add('open');el.scrollTop=0;
}
function openForms(){openEventForm()}
function evGuideHtml(){var S=['اكتب اسم البرنامج والتاريخ والوقت والفئة المستهدفة والجهات، ثم اختر نوع البرنامج (يمكن اختيار أكثر من نوع).','عبّئ الحقول من الأهداف حتى التوصيات، وتظهر النتيجة فوراً في المعاينة.','أضف صورة اختيارية من زر تحميل الصورة.','اختر التصميم واللون من الجهة اليمنى.','احفظ الفعالية لتظهر في دفتر السجلات، أو اطبعها بصيغة A4.'];return '<div class="pg-guide" style="background:#fff;border:2px solid #b8955a;border-radius:20px;overflow:hidden;box-shadow:0 0 0 4px #f5efe0,0 10px 24px rgba(35,79,91,.12);margin:0 0 16px"><div style="display:flex;align-items:center;gap:12px;background:#234f5b;padding:16px 20px"><span style="flex:none;width:44px;height:44px;border-radius:12px;background:#F2CD6B;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#234f5b" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg></span><div><b style="display:block;font-size:20px;color:#F2CD6B;font-weight:800">دليل استمارة توثيق الفعالية</b><small style="display:block;font-size:13px;color:#d8e6e4">آلية الاستخدام والخطوات</small></div></div><ol style="margin:0;padding:16px 20px 18px;list-style:none;display:grid;gap:12px">'+S.map(function(x,i){return '<li style="display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.8;color:#1d2b2f"><span style="flex:none;width:24px;height:24px;border-radius:50%;background:#234f5b;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center">'+(i+1)+'</span><span>'+x+'</span></li>'}).join('')+'</ol></div>';}
var _evRenderGuide=evRender;
evRender=function(){_evRenderGuide();var w=document.querySelector('#evf .s-wrap');if(w&&!w.querySelector('.pg-guide'))w.insertAdjacentHTML('afterbegin',evGuideHtml());};
var _sheetInnerBase=sheetInner;
sheetInner=function(f,v,photo){var cd=(v&&v.pn&&codes.map[String(v.pn).trim()])||'يُولَّد تلقائياً';return _sheetInnerBase(f,v,photo).replace(/<div class="sh-row"><span>[^<]*<\/span><b>—<\/b><\/div>/g,'').replace(/<div class="sh-row"><span>الرقم الشخصي[^<]*<\/span><b>[^<]*<\/b><\/div>/g,'<div class="sh-row"><span>الرمز</span><b>'+esc(cd)+'</b></div>')};
EV_DESIGNS=[{id:'info',t:'بطاقة معلومات'}];evS.design='info';
var _evSheetInfoBase=evSheet;
evSheet=function(v,d,c,photo){
  var sel=Array.isArray(v.ptype)?v.ptype:[];
  var rows=EV_FIELDS.filter(function(x){return x.g==='basic'}).map(function(x){
    var val=x.ty==='multi'?sel.join('، '):(v[x.k]||'');
    if(!val)return '';
    return '<div class="ev-ic"><span>'+esc(x.t)+'</span><b>'+esc(val)+'</b></div>';
  }).join('');
  var secs=EV_FIELDS.filter(function(x){return x.g==='long'&&v[x.k]}).map(function(x){return '<div class="ev-ib"><h4>'+esc(x.t)+'</h4><p>'+esc(v[x.k])+'</p></div>'}).join('');
  return '<div class="a4p ev-info" style="--c:'+c+'">'+
    '<div class="ev-ihead"><div class="ev-ilogos"><img src="images/ministry-logo.png" alt="">'+(saved.logo?'<img src="'+saved.logo+'" alt="">':'')+'</div><div><b>'+esc(SCHOOL)+'</b><small>مكتب الإرشاد الاجتماعي</small></div></div>'+
    '<div class="ev-ititle">استمارة توثيق فعالية مدرسية</div>'+
    (photo?'<div class="a4p-photo"><img src="'+photo+'" alt=""></div>':'')+
    '<div class="ev-igrid">'+rows+'</div>'+secs+
    '<div class="a4p-f">'+(saved.callname?'المرشد: أ. '+esc(saved.callname):'')+'</div></div>';
};
/* ===== ترحيل الفعاليات إلى دفتر السجلات والتقارير ===== */
(function(){try{var old=JSON.parse(localStorage.getItem('athar-events')||'[]');if(old.length){old.forEach(function(x){if(!records.some(function(r){return r.id===x.id})){records.push({id:x.id,form:'events',name:(x.v&&x.v.prog)||'',code:'',date:(x.v&&x.v.date)||'',status:Array.isArray(x.v&&x.v.ptype)?x.v.ptype.join('، '):'',vals:x.v||{},photo:x.photo||'',design:x.design,color:x.color})}});saveRecords();localStorage.removeItem('athar-events')}}catch(e){}})();
function evEvents(){return records.filter(function(r){return r.form==='events'}).map(function(r){return {id:r.id,v:r.vals||{},photo:r.photo||'',design:r.design,color:r.color}})}
function evSaveList(L){
  records=records.filter(function(r){return r.form!=='events'}).concat(L.map(function(x){var v=x.v||{};return {id:x.id,form:'events',name:v.prog||'',code:'',date:v.date||new Date().toISOString().slice(0,10),status:Array.isArray(v.ptype)?v.ptype.join('، '):'',vals:v,photo:x.photo||'',design:x.design,color:x.color}}));
  return saveRecords();
}
function fxH4(e){
  var b=e.target.closest('[data-fx]');
  if(b&&b.dataset.fx==='openrec'){var r=records.filter(function(x){return x.id===b.dataset.v})[0];
    if(r&&r.form==='events'){evS={design:r.design||evS.design,color:r.color||evS.color,v:Object.assign({},r.vals||{}),photo:r.photo||'',editId:r.id,confirmDel:null};evSave();var f=document.getElementById('fx');if(f)f.classList.remove('open');openEventForm();return}}
  return fxH3(e);
};
function openReports(){ensureFx();fxState.tab='reports';fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();fx.classList.add('open');fx.scrollTop=0}
(function(){var c=document.querySelectorAll('.grid .card')[1];if(c)c.onclick=function(){openReports()}})();
function openFormsTab(){ensureFx();fxState.tab='forms';fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();fx.classList.add('open');fx.scrollTop=0}
(function(){var c=document.querySelectorAll('.grid .card')[0];if(c){c.removeAttribute('onclick');c.addEventListener('click',function(){openFormsTab()})}})();
FORM_FIELDS.f4=[
{k:'name',t:'اسم الطالب',ty:'text'},
{k:'pn',t:'الرقم الشخصي (يُحوَّل إلى رمز تلقائي)',ty:'pn'},
{k:'grade',t:'الصف والشعبة',ty:'text'},
{k:'date',t:'تاريخ تحويل الحالة',ty:'date'},
{k:'referrer',t:'المشرف المحوِّل للحالة',ty:'text'},
{k:'vtype',t:'نوع المخالفة',ty:'choice',opts:['النوع 1','النوع 2','النوع 3','النوع 4']},
{k:'vdesc',t:'وصف المخالفة السلوكية',ty:'area'},
{k:'interv',t:'معالجات المرشد الاجتماعي (يمكن اختيار أكثر من معالجة)',ty:'multi',opts:['مقابلة الطالب وتقديم الدعم المناسب','الاتصال بولي الأمر واطلاعه على تفاصيل المخالفة','عمل اتفاقية سلوكية من أجل ضبط السلوك المخالف','إشراكه في لجان مكتب الإرشاد الاجتماعي','مقابلة المعلمين وشرح ظروف الحالة','تكريم الطالب خلال الطابور الصباحي بناء على تحسن سلوكه','التواصل مع المعنيين في مدرسة الطالب السابقة','تكليف الطالب بمهام ذات طابع اجتماعي','إحالة الطالب لشؤون الطلاب بالمنطقة التعليمية','إحالة الطالب لإدارة الإرشاد ومصادر المعرفة']},
{k:'interv_other',t:'أخرى (تذكر هنا)',ty:'text'},
{k:'mdates',t:'مواعيد اللقاءات الفردية التي حدثت',ty:'area'},
{k:'followUp',t:'إجراءات المتابعة',ty:'area'},
{k:'status',t:'الحالة',ty:'choice',opts:['متحسن','مستقر','يحتاج متابعة']}
];
function fxH5(e){
  var b=e.target.closest('[data-fx]');
  if(b&&b.dataset.fx==='mchoice'){var k=b.dataset.k,arr=Array.isArray(fxState.vals[k])?fxState.vals[k].slice():[];var i=arr.indexOf(b.dataset.v);if(i>-1)arr.splice(i,1);else arr.push(b.dataset.v);fxState.vals[k]=arr;renderFx();return}
  return fxH4(e);
};
function openRecordsTab(){ensureFx();fxState.tab='records';fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();fx.classList.add('open');fx.scrollTop=0}
var _evStoreBase=evStore;
evStore=function(){if(!evS.v.prog){_evStoreBase();return}_evStoreBase();if(evEvents().some(function(x){return x.id===evS.editId})){var f=document.getElementById('evf');if(f)f.classList.remove('open');openRecordsTab()}};
/* ===== تعديل: نوع البرنامج بعد الاسم ومتعدد، شعار الوزارة يميناً، توقيع المسؤولين ===== */
if(evS.v&&typeof evS.v.ptype==='string')evS.v.ptype=evS.v.ptype?[evS.v.ptype]:[];
(function(){var _pt=EV_FIELDS[8];_pt.ty='multi';_pt.g='basic';EV_FIELDS=[EV_FIELDS[0],_pt].concat(EV_FIELDS.slice(1,8),EV_FIELDS.slice(9));EV_PT=_pt;_pt.opts.push('اجتماع','زيارة صفية','حصة إرشادية','جولة في الفسحة')})();
function evSheet(v,d,c,photo){
  var sel=Array.isArray(v.ptype)?v.ptype:[];
  var kv=EV_FIELDS.filter(function(x){return x.g==='basic'}).map(function(x){
    var val=x.ty==='multi'?sel.join('، '):(v[x.k]||'');
    return '<div class="ev-kv"><span>'+esc(x.t)+'</span><b>'+esc(val||'—')+'</b></div>';
  }).join('');
  var secs=EV_FIELDS.filter(function(x){return x.g==='long'}).map(function(x){return '<div class="ev-sec"><h4>'+esc(x.t)+'</h4><p>'+esc(v[x.k]||'—')+'</p></div>'}).join('');
  var sign=[['t_officer','n_officer'],['t_vice','n_vice'],['t_principal','n_principal']].map(function(r){return '<div class="ev-sg"><b>'+esc(saved[r[0]]||'')+'</b><span>'+esc(saved[r[1]]||'')+'</span><i></i></div>'}).join('');
  return '<div class="a4p ev-'+d+'" style="--c:'+c+'">'+
    '<div class="a4p-h"><div class="a4p-logos"><img src="images/ministry-logo.png" alt="وزارة التربية والتعليم"></div><div class="ev-hc"><b style="color:'+c+'">'+esc(SCHOOL)+'</b><small>مكتب الإرشاد الاجتماعي</small></div><div class="a4p-logos">'+(saved.logo?'<img src="'+saved.logo+'" alt="شعار المدرسة">':'')+'</div></div>'+
    '<div class="a4p-t" style="color:'+c+'">استمارة توثيق فعالية مدرسية</div>'+
    (photo?'<div class="a4p-photo"><img src="'+photo+'" alt=""></div>':'')+
    '<div class="a4p-b">'+kv+secs+'</div>'+
    '<div class="ev-sign">'+sign+'</div></div>';
}
function evForm(){
  var v=evS.v,sel=Array.isArray(v.ptype)?v.ptype:[];
  var html=EV_FIELDS.filter(function(x){return x.g==='basic'}).map(function(x){
    if(x.ty==='multi')return '<span class="lbl">'+esc(x.t)+' <small style="color:#8a8373;font-weight:400">(يمكن اختيار أكثر من نوع)</small></span><div class="ev-opts">'+x.opts.map(function(o){var on=sel.indexOf(o)>-1;return '<button class="chip'+(on?' on':'')+'" data-ev="choice" data-v="'+esc(o)+'">'+esc(o)+'</button>'}).join('')+'</div>';
    return '<span class="lbl">'+esc(x.t)+'</span><input'+(x.ty==='date'?' type="date"':'')+' value="'+esc(v[x.k]||'')+'" data-ev-in="'+x.k+'">';
  }).join('');
  var areas=EV_FIELDS.filter(function(x){return x.g==='long'}).map(function(x){
    return '<span class="lbl">'+esc(x.t)+'</span><textarea rows="3" data-ev-in="'+x.k+'">'+esc(v[x.k]||'')+'</textarea>';
  }).join('');
  var photo='<span class="lbl">تحميل الصورة (اختياري)</span><div class="row"><label class="b dark" style="margin-top:0;cursor:pointer">تحميل الصورة<input type="file" accept="image/*" data-ev-photo hidden></label><button class="b" data-ev="rmphoto">إزالة</button></div>';
  return html+areas+photo+
    '<div class="row" style="margin-top:16px"><button class="b" data-ev="clear">مسح الحقول</button><button class="b dark" data-ev="save">حفظ التغييرات</button></div>'+
    '<div class="row"><button class="b gold" data-ev="print">طباعة A4</button></div>';
}
var _evPrevBase=evPreviewCol;
evPreviewCol=_evPrevBase;
function _unusedFmtBtn(){return '<div class="s-card"><button class="b dark" data-ev="savefmt">حفظ النسق الحالي كإعداد افتراضي للاستمارات</button><p class="s-note">يُطبَّق هذا التصميم واللون على كل استمارة تفتحها.</p></div>'};
if(!localStorage.getItem('athar-event-draft')){if(saved.evDesign)evS.design=saved.evDesign;if(saved.evColor)evS.color=saved.evColor}
var _evClickBase=evClick;
evClick=function(e){
  var b=e.target.closest('[data-ev]');
  if(b&&b.dataset.ev==='savefmt'){saved.evDesign=evS.design;saved.evColor=evS.color;persist();toast('تم حفظ النسق كإعداد افتراضي للاستمارات');return}
  if(b&&b.dataset.ev==='choice'){var arr=Array.isArray(evS.v.ptype)?evS.v.ptype.slice():[];var i=arr.indexOf(b.dataset.v);if(i>-1)arr.splice(i,1);else arr.push(b.dataset.v);evS.v.ptype=arr;evSave();evRender();return}
  return _evClickBase(e);
};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeDrawer();closeInfo();closeForms();var _ev=document.getElementById('evf');if(_ev)_ev.classList.remove('open')}});

(function(){
  try{
    var sec=document.getElementById('الأقسام');
    var g=sec&&sec.querySelector('.grid');
    var f=document.querySelector('.fcard');
    var ps=document.querySelector('.points-search');
    if(g&&f&&f.parentNode!==g){g.appendChild(f)}
    if(f){f.querySelectorAll('.search-outer,#empty,#codeRes,button').forEach(function(n){n.remove()})}
    if(ps&&ps.children.length===0)ps.remove();
  }catch(e){}
})();
/* ===== تنبيه المتابعات المعلّقة في الصفحة الرئيسية ===== */
var PM_HTML='<div class="pm-wrap"><button class="menu-btn pm-b" aria-label="القائمة" onclick="var m=this.nextElementSibling;m.hidden=!m.hidden"><i></i><i></i><i></i></button><div class="pm-menu" hidden><button onclick="pmGo(&#39;forms&#39;)">الاستمارات</button><button onclick="pmGo(&#39;records&#39;)">سجلاتي</button><button onclick="pmGo(&#39;perf&#39;)">أدائي</button><button onclick="pmGo(&#39;reports&#39;)">التقارير</button></div></div>';
function pmGo(t){var e=document.getElementById('evf');if(e)e.classList.remove('open');if(t==='forms')openFormsTab();else if(t==='records')openRecordsTab();else if(t==='reports')openReports();else openPerfTab()}
function openPerfTab(){ensureFx();fxState.tab='perf';fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();fx.classList.add('open');fx.scrollTop=0}
var PG_NEW={
  forms:['اختر الاستمارة التي تحتاجها من البطاقات.','تظهر على كل بطاقة عدد السجلات وتاريخ آخر توثيق.','من «تعديل الاختيارات» تحدد الاستمارات التي تظهر لك.'],
  form:['في الحاسوب، الحقول على اليمين والورقة على اليسار.','على الجوال، استخدم «تعديل» و«معاينة الورقة» في الشريط السفلي.','أضف الشواهد صوراً مع وصف لكل صورة، ثم احفظ السجل.','اطبع الاستمارة بصيغة A4 من زر الطباعة.'],
  records:['السجلات مجمّعة حسب التاريخ، والأحدث أولاً.','اضغط «عرض» لفتح السجل وتعديله.','اضغط «حذف» مرتين للتأكيد.','صدّر جدول CSV أو اطبع دفتر السجلات.'],
  reports:['تعرض عدد الاستمارات المحفوظة لكل نوع.','تعرض نسب الحالات: متحسن، ومستقر، ويحتاج متابعة.','الأرقام تتحدث تلقائياً مع كل سجل تحفظه.'],
  perf:['تعرض مؤشراتك: إجمالي السجلات وسجلات الشهر وعدد الطلاب.','حلقة الشهر تقيس الهدف الشهري وهو 20 سجلاً.','الأوسمة تُفتح عند 5 و20 و50 و100 و1000 سجل.','المتابعات التي لم تُغلق منذ أكثر من 7 أيام تظهر تنبيهاً في الرئيسية.']
};
function pgGuide(){
  var k=fxState.form?'form':fxState.tab;
  var L=PG_NEW[k];
  if(!L)return '';
  return '<div class="pg-guide" style="background:#fff;border:1px solid #cfdcdb;border-radius:16px;padding:12px 16px;margin-bottom:12px;font-size:14px;color:#1d2b2f"><p style="margin:0;font-weight:700;color:#234f5b">دليل هذه الصفحة</p><ul style="margin:8px 0 0;padding-inline-start:18px;line-height:1.8">'+L.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>';
}
function pmAdd(sel){
  if(sel!=='#fx')return;
  document.querySelectorAll('#fx .s-wrap>.chips').forEach(function(n){n.remove()});
  var w=document.querySelector('#fx .s-wrap');
  if(w&&!w.querySelector('.pg-guide')){var g=pgGuide();if(g)w.insertAdjacentHTML('afterbegin',g)}
}
var _renderFxPM=renderFx;
renderFx=function(){_renderFxPM();pmAdd('#fx')};
var _evRenderPM=evRender;
evRender=function(){_evRenderPM();pmAdd('#evf')};
(function(){
  document.querySelectorAll('.drawer a').forEach(function(a){
    var h=a.getAttribute('href')||'';
    var t=a.textContent||'';
    if(h.indexOf('mailto:')===0||t.indexOf('تواصل معنا')>-1||t.indexOf('الوصف الوظيفي')>-1)a.remove();
  });
})();
(function(){
  var links=[].slice.call(document.querySelectorAll('.drawer a'));
  var gi=links.filter(function(a){return (a.textContent||'').indexOf('التعليمات العامة')>-1})[0];
  if(gi)gi.remove();
  var g=document.querySelector('.grid');
  if(!g)return;
  var c=document.createElement('div');
  c.className='gen-card';c.setAttribute('role','button');c.setAttribute('tabindex','0');
  c.innerHTML='<span class="gen-ic"><svg viewBox="0 0 24 24"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg></span><span class="gen-tx"><b>التعليمات العامة</b><small>واجهة المنصة: كيف تبدأ وما الذي تفعله كل صفحة</small></span><span class="gen-go">عرض</span>';
  c.addEventListener('click',function(){if(gi)gi.click()});
  g.insertBefore(c,g.firstChild);
})();
(function(){
  var card=document.querySelector('.gen-card');
  if(!card)return;
  var n=card.cloneNode(false);
  n.innerHTML='<div class="gen-h"><span class="gen-ic"><svg viewBox="0 0 24 24"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg></span><div class="gen-tx"><b>التعليمات العامة</b><small>آخر تحديثات المنصة وإرشادات الاستخدام</small></div></div>'+
    '<ul class="gen-ul">'+
    '<li><b>رموز الطلاب:</b> يُولَّد الرمز تلقائياً من الرقم الشخصي، ويظهر في الاستمارات بدلاً منه. لطباعة سجل الرموز فعّل القفل السري أولاً من الإعدادات ← الأمان.</li>'+
    '<li><b>ابدأ بالإعدادات:</b> من القائمة اختر «الإعدادات»، وأدخل اسمك واسم المدرسة ونوعها، وارفع شعارها إن أردت، ثم اضغط «حفظ التغييرات». بهذا تظهر الاستمارات والطباعة بالهوية الصحيحة.</li>'+
    '<li><b>حفظ البيانات على متصفحك:</b> كل ما تُدخله من سجلات وإعدادات يُحفظ على متصفح هذا الجهاز فقط، ولا يُرسل إلى أي خادم أو جهة أخرى</li>'+
    '<li><b>كل متصفح له بياناته:</b> السجلات المحفوظة على الهاتف لا تظهر على الحاسوب، لذلك استخدم الجهاز نفسه والمتصفح نفسه دائماً.</li>'+
    '<li><b>احذر مسح البيانات:</b> مسح بيانات المتصفح يمحو السجلات نهائياً، فصدّر نسخة احتياطية من الإعدادات بانتظام من «النسخ الاحتياطي».</li>'+
    '<li><b>ملف الطالب:</b> ابحث برمز الطالب مثل 2026-0001 لتظهر كل سجلاته، واضغط «عرض» لفتح أي منها.</li>'+
    '<li><b>الوصف الوظيفي:</b> صفحة ثابتة، ومعها زر معاينة وزر طباعة A4 عند الحاجة.</li>'+
    '<li>الشريط السفلي: الرئيسية، وسجلاتي، ووثّق +، وأدائي، والوصف الوظيفي.</li>'+
    '<li>الاستمارات: على الحاسوب تُعبّأ الحقول والورقة معاً، وعلى الجوال تتنقل بين «تعديل» و«معاينة الورقة» من الشريط السفلي.</li>'+
    '<li>السجلات المحفوظة تظهر في دفتر السجلات مجمّعة حسب التاريخ، والحذف يتطلب تأكيداً.</li>'+
    '<li>التقارير: عدد الاستمارات ونسب الحالات، وتتحدث تلقائياً مع كل سجل تحفظه.</li>'+
    '<li>أدائي: حلقة الهدف الشهري (20 سجلاً)، والأوسمة عند 5 و20 و50 و100 و1000 سجل.</li>'+
    '<li>المتابعات التي لم تُغلق منذ أكثر من 7 أيام تظهر تنبيهاً في الصفحة الرئيسية.</li>'+
    '<li>داخل كل صفحة، دليل مختصر أعلى الصفحة يشرح خطواتها.</li>'+
    '<li>التنقل داخل الصفحات الداخلية يتم بزري «تراجع» و«الرئيسية».</li>'+
    '</ul>';
  card.parentNode.replaceChild(n,card);
})();
(function(){var c=document.querySelector('.gen-card');if(!c)return;c.setAttribute('style','grid-column:1/-1;display:block;border:2px solid #b8955a;border-radius:20px;overflow:hidden;background:#fff;padding:0 0 18px;margin:0 0 4px;box-shadow:0 0 0 4px #f5efe0,0 10px 24px rgba(35,79,91,.12);cursor:default');var h=c.querySelector('.gen-h');if(h)h.setAttribute('style','display:flex;align-items:center;gap:12px;background:#234f5b;margin:0 0 14px;padding:16px 20px;border-radius:0');var ic=c.querySelector('.gen-ic');if(ic)ic.setAttribute('style','width:44px;height:44px;min-width:44px;flex:none;display:flex;align-items:center;justify-content:center;background:#F2CD6B;border:0;border-radius:12px');var s=c.querySelector('.gen-ic svg');if(s){s.setAttribute('width','22');s.setAttribute('height','22');s.setAttribute('style','display:block;fill:none;stroke:#234f5b;stroke-width:2;stroke-linecap:round;stroke-linejoin:round')}var t=c.querySelector('.gen-tx b');if(t)t.setAttribute('style','display:block;color:#F2CD6B;font-size:20px;font-weight:800');var sm=c.querySelector('.gen-tx small');if(sm)sm.setAttribute('style','display:block;color:#d8e6e4;font-size:13px');var ul=c.querySelector('.gen-ul');if(ul)ul.setAttribute('style','margin:0;padding:0 20px;font-size:14px;line-height:1.9;color:#1d2b2f')})();
(function(){var u=document.querySelector('.gen-ul');if(!u)return;u.innerHTML=[['ابدأ بالإعدادات','أدخل اسمك واسم المدرسة ثم اضغط «حفظ التغييرات».'],['بياناتك على متصفحك','تُحفظ على هذا الجهاز فقط، ولا تُرسل إلى أي جهة.'],['احفظ نسخة احتياطية','مسح بيانات المتصفح يمحو السجلات، فصدّرها من «النسخ الاحتياطي».'],['ملف الطالب','ابحث برمز الطالب مثل 2026-0001 لعرض كل سجلاته.'],['الرموز والقفل','فعّل القفل من الإعدادات ← الأمان قبل طباعة سجل الرموز.']].map(function(x){return '<li><b>'+x[0]+':</b> '+x[1]+'</li>'}).join('');u.style.fontSize='13.5px';u.style.color='#4d483d'})();
pgGuide=function(){
  var k=fxState.form?'form':fxState.tab;
  var G={
    form:['دليل استمارة: '+(fxState.form?formName(fxState.form):''),['اختر الحقول من الجهة اليمنى، وتظهر النتيجة فوراً في المعاينة.','على الجوال تتنقل بين «تعديل» و«معاينة الورقة» من الشريط السفلي.','احفظ السجل في دفتر السجلات، أو اطبعه بصيغة A4.']],
    forms:['الاستمارات',['اختر الاستمارة من البطاقات، وتفتح مباشرة نافذة التعبئة.','عبّئ الحقول، وراجع المعاينة على اليسار أو عبر «معاينة الورقة» على الجوال.','احفظ السجل في دفتر السجلات، أو اطبعه بصيغة A4.','من «تعديل الاختيارات» أخفِ الاستمارات التي لا تحتاجها.']],
    records:['دفتر السجلات',['السجلات مرتبة حسب التاريخ، والأحدث أولاً.','اضغط «عرض» لفتح السجل وتعديله ثم حفظه.','اضغط «حذف» مرتين لإزالة السجل بعد التأكيد.','صدّر جدول CSV أو اطبع الدفتر من أعلى الصفحة.']],
    reports:['التقارير',['عدد الاستمارات لكل نوع يظهر في البطاقة الأولى.','نسب الحالات من إجمالي السجلات تظهر مع أشرطة توضيحية.','تتحدث الأرقام تلقائياً مع كل سجل تحفظه.']],
    perf:['أدائي',['حلقة الهدف الشهري تبيّن تقدمك نحو الهدف.','الأوسمة تُفتح عند 5 و20 و50 و100 و1000 سجل.','المتابعات التي لم تُغلق منذ أكثر من 7 أيام تظهر في الرئيسية.','تقرير الشهر جاهز للطباعة من أسفل الصفحة.']]
  };
  var g=G[k];
  if(!g)return '';
  var steps=g[1].map(function(x,i){return '<li style="display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.8;color:#1d2b2f"><span style="flex:none;width:24px;height:24px;border-radius:50%;background:#234f5b;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center">'+(i+1)+'</span><span>'+x+'</span></li>'}).join('');
  return '<div class="pg-guide" style="background:#fff;border:2px solid #b8955a;border-radius:20px;overflow:hidden;box-shadow:0 0 0 4px #f5efe0,0 10px 24px rgba(35,79,91,.12);margin:0 0 16px">'+
    '<div style="display:flex;align-items:center;gap:12px;background:#234f5b;padding:16px 20px"><span style="flex:none;width:44px;height:44px;border-radius:12px;background:#F2CD6B;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#234f5b" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg></span><div><b style="display:block;font-size:20px;color:#F2CD6B;font-weight:800">'+g[0]+'</b><small style="display:block;font-size:13px;color:#d8e6e4">آلية الاستخدام والخطوات</small></div></div>'+
    '<ol style="margin:0;padding:16px 20px 18px;list-style:none;display:grid;gap:12px">'+steps+'</ol></div>';
};
var JOB_CAP=(function(){var cap=null,orig=openInfo;openInfo=function(t,d){cap={t:t,d:d}};try{_openJobOld()}finally{openInfo=orig}return cap})();
function jobLines(){return String(JOB_CAP&&JOB_CAP.d||'').split('\n').map(function(x){return x.trim()}).filter(Boolean).slice(2).map(function(x){return x.replace(/^•\s*/,'')})}
function jobSheet(){var L=jobLines();return `<div class="a4p"><div class="a4p-h"><div><b>${esc(SCHOOL)}</b><small>مكتب الإرشاد الاجتماعي · مملكة البحرين</small></div><div class="a4p-logos"><img src="images/ministry-logo.png" alt="وزارة التربية والتعليم"></div></div><div class="a4p-t">${esc(JOB_CAP?JOB_CAP.t:'الوصف الوظيفي')}</div><div class="a4p-b"><ol style="margin:0;padding-inline-start:18px;font-size:10pt;line-height:1.7">${L.map(function(x){return '<li style="margin-bottom:1mm">'+esc(x)+'</li>'}).join('')}</ol></div><div class="a4p-f">${esc(saved.callname?'المرشد: أ. '+saved.callname:'')}</div></div>`}
function jobView(){var L=jobLines();return `<div class="s-card"><div class="s-h"><h3>الوصف الوظيفي للمرشد الاجتماعي</h3><small>${L.length} مهام</small></div><div style="display:grid;gap:10px">${L.map(function(x,i){return '<div style="display:flex;gap:12px;align-items:flex-start;background:#fdfcf8;border:1px solid #ebe1c7;border-right:4px solid #b8955a;border-radius:14px;padding:12px 14px;box-shadow:0 3px 10px rgba(60,50,30,.05)"><span style="flex:none;width:30px;height:30px;border-radius:50%;background:#234f5b;color:#F2CD6B;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">'+(i+1)+'</span><span style="font-size:15px;line-height:1.8;color:#1d2b2f">'+esc(x)+'</span></div>'}).join('')}</div></div><div class="s-card"><div class="row"><button class="b" data-fx="jobprev">معاينة</button><button class="b dark" data-fx="jobprint">طباعة A4</button></div><div id="jobPrev" style="display:none;margin-top:14px">${jobSheet()}</div></div>`}
var _renderFxJobBase=renderFx;
renderFx=function(){if(fxState.tab==='job'){var el=ensureFx();el.innerHTML=`<div class="s-head"><button class="s-circ" data-fx="back"><i><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></i>تراجع</button><button class="s-circ" data-fx="close">الرئيسية</button></div><div class="s-wrap">${jobView()}</div>`;return}return _renderFxJobBase()};
openJob=function(){ensureFx();fxState.tab='job';fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();fx.classList.add('open');fx.scrollTop=0};
function fxH6(e){var b=e.target.closest('[data-fx]');if(b&&b.dataset.fx==='jobprev'){var p=document.getElementById('jobPrev');if(p)p.style.display=p.style.display==='none'?'block':'none';return}if(b&&b.dataset.fx==='jobprint'){return fxPrint('الوصف الوظيفي',jobSheet(),'athar-job-description.html')}return fxH5(e)};
(function(){
  function pinBanner(){
    var b=document.getElementById('pinBanner');
    if(!b){b=document.createElement('div');b.id='pinBanner';b.style.cssText='max-width:640px;margin:18px auto 0;padding:0 6%';var sec=document.getElementById('الأقسام');if(sec&&sec.parentNode)sec.parentNode.insertBefore(b,sec)}
    if(saved.pin){b.style.display='none';b.innerHTML='';return}
    b.style.display='block';
    b.innerHTML='<div style="background:#fffbef;border:1px solid #e9d8a6;border-right:5px solid #b8955a;border-radius:16px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><b style="font-size:15px;color:#5b4a1d">لم تُفعّل قفل الرمز السري بعد</b><small style="display:block;font-size:12px;color:#7a6a3a">مطلوب لطباعة سجل الرموز. فعّله من الإعدادات ← الأمان.</small></div><button class="b sm dark" onclick="openSettings()">فتح الإعدادات</button></div>';
  }
  pinBanner();setInterval(pinBanner,60000);
})();
(function(){if(!saved.pin)setTimeout(function(){toast('فعّل قفل الرمز السري من الإعدادات ← الأمان')},1500)})();
var CAL_EVENTS=[
['2026-09-01','','عودة الهيئات التعليمية والإدارية','عمل'],
['2026-09-02','2026-09-03','الأيام التعريفية للعام الدراسي الجديد','مناسبات'],
['2026-09-03','','بدء الفصل الدراسي الأول','فصول'],
['2026-09-08','2026-09-22','تسجيل طلبة الانتساب (المنازل)','تسجيل'],
['2026-10-04','2026-10-08','الامتحان التجريبي IELTS','امتحانات'],
['2026-10-05','','يوم المعلم','مناسبات'],
['2026-10-18','2026-10-31','تسجيل الطلبة المستجدين للعام الدراسي 2027/2028','تسجيل'],
['2026-11-20','','يوم الطفل العالمي','مناسبات'],
['2026-12-01','2026-12-14','امتحانات نهاية الفصل لمراكز التعليم المستمر','امتحانات'],
['2026-12-03','','اليوم الدولي للأشخاص ذوي الإعاقة','مناسبات'],
['2026-12-16','2026-12-17','العيد الوطني وذكرى قيام الدولة','عطلات رسمية'],
['2026-12-18','','يوم اللغة العربية','مناسبات'],
['2026-12-21','2027-01-12','امتحان نهاية الفصل للثانوي العام والمهني','امتحانات'],
['2026-12-24','2027-01-12','امتحانات نهاية الفصل للشهادة الإعدادية الدينية','امتحانات'],
['2026-12-28','2027-01-12','امتحانات نهاية الفصل للشهادة الإعدادية العامة','امتحانات'],
['2026-12-31','2027-01-12','امتحانات نهاية الفصل لصفوف النقل','امتحانات'],
['2027-01-01','','رأس السنة الميلادية','عطلات رسمية'],
['2027-01-12','','آخر يوم دراسي لجميع الطلبة','فصول'],
['2027-01-17','2027-01-28','عطلة منتصف العام الدراسي','عطلات مدرسية'],
['2027-01-31','','بدء الفصل الدراسي الثاني','فصول'],
['2027-02-08','2027-03-08','شهر رمضان المبارك','مناسبات'],
['2027-02-14','','ذكرى ميثاق العمل الوطني','مناسبات'],
['2027-02-15','2027-02-22','تسجيل طلبة الانتساب (المتوقع تخرجهم)','تسجيل'],
['2027-03-09','2027-03-11','عيد الفطر المبارك','عطلات رسمية'],
['2027-03-19','','اليوم الدولي للتعلم الرقمي','مناسبات'],
['2027-03-21','2027-03-25','الامتحان البعدي IELTS','امتحانات'],
['2027-04-02','','اليوم العالمي لاضطراب التوحد','مناسبات'],
['2027-04-15','2027-04-21','فتح باب التقدم لبرنامج البكالوريا الدولية MYP','تسجيل'],
['2027-04-25','2027-05-05','امتحانات نهاية الفصل لمراكز التعليم المستمر','امتحانات'],
['2027-05-01','','يوم العمال العالمي','مناسبات'],
['2027-05-03','2027-05-27','امتحان نهاية الفصل الثاني للثانوي العام والمهني','امتحانات'],
['2027-05-09','2027-05-27','امتحانات نهاية الفصل الثاني للشهادة الإعدادية الدينية','امتحانات'],
['2027-05-11','2027-05-27','امتحانات نهاية الفصل الثاني للشهادة الإعدادية العامة','امتحانات'],
['2027-05-13','2027-05-27','امتحانات نهاية الفصل الثاني لصفوف النقل والحلقتين','امتحانات'],
['2027-05-15','','يوم الوقوف بعرفة','مناسبات'],
['2027-05-16','2027-05-18','عيد الأضحى المبارك','عطلات رسمية'],
['2027-05-27','','آخر يوم دراسي لجميع الطلبة','فصول'],
['2027-06-06','','أول السنة الهجرية','مناسبات'],
['2027-06-07','2027-06-20','امتحانات الدور الثاني لمراكز التعليم المستمر','امتحانات'],
['2027-06-14','2027-06-15','عطلة عاشوراء','عطلات رسمية'],
['2027-06-20','2027-06-24','امتحانات الدور الثاني لجميع المراحل','امتحانات'],
['2027-06-20','2027-06-24','تسليم الكتب الدراسية للطلبة','عمل'],
['2027-06-30','','آخر يوم دوام للهيئات التعليمية والإدارية','عمل'],
['2027-06-30','','نهاية الفصل الدراسي الثاني','فصول'],
['2027-07-01','2027-09-02','العطلة الصيفية','عطلات مدرسية']
];
function calStatus(s,e){var now=Date.now();var t=Date.parse(s+'T00:00:00');var te=Date.parse((e||s)+'T23:59:59');if(now>te)return {k:'past'};if(now>=t)return {k:'now'};return {k:'soon',days:Math.ceil((t-now)/864e5)}}
function calNear(){return CAL_EVENTS.map(function(x){return {s:x[0],e:x[1],t:x[2],c:x[3],st:calStatus(x[0],x[1])}}).filter(function(x){return x.st.k!=='past'}).sort(function(a,b){return Date.parse(a.s+'T00:00:00')-Date.parse(b.s+'T00:00:00')})}
function calFmt(s){return new Date(Date.parse(s+'T00:00:00')).toLocaleDateString('ar-BH',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Bahrain'})}
function calWhen(x){var a=calFmt(x.s);return x.e?a+' - '+calFmt(x.e):a}
function calCard(){var box=document.getElementById('hcCal');if(!box)return;var n=calNear();if(!n.length){box.textContent='لا توجد مواعيد قادمة';return}var f=n[0];box.innerHTML=(f.st.k==='now'?'<b>جارية</b> ':'بعد <b>'+f.st.days+'</b> يوم ')+esc(f.t)}
function calView(){
  var near=calNear().filter(function(x){return x.st.k==='now'||(x.st.k==='soon'&&x.st.days<=14)});
  var alerts=near.length?near.map(function(x){var label=x.st.k==='now'?'جارية الآن':'بعد '+x.st.days+' يوم';return `<div class="stat"><span>${esc(x.t)}<small style="display:block;color:#6e7f83">${esc(calWhen(x))}</small></span><b>${label}</b></div>`}).join(''):'<p class="s-note" style="margin:0">لا توجد مواعيد خلال الأسبوعين القادمين.</p>';
  var order=['امتحانات','فصول','تسجيل','عطلات رسمية','عطلات مدرسية','عمل','مناسبات'];
  var groups=order.map(function(g){var L=CAL_EVENTS.filter(function(x){return x[3]===g}).map(function(x){return {s:x[0],e:x[1],t:x[2],c:x[3],st:calStatus(x[0],x[1])}});if(!L.length)return '';return `<div class="s-card"><div class="s-h"><h3>${g}</h3><small>${L.length} موعد</small></div>${L.map(function(x){var st=x.st.k==='past'?'انتهى':x.st.k==='now'?'جارية':'بعد '+x.st.days+' يوم';return `<div class="stat"><span>${esc(x.t)}<small style="display:block;color:#6e7f83">${esc(calWhen(x))}</small></span><b>${st}</b></div>`}).join('')}</div>`}).join('');
  return `<div class="s-card" style="background:#fffbef;border-color:#e9d8a6"><div class="s-h"><h3>التقويم الوزاري 2026/2027</h3><small>مسودة للمراجعة</small></div><p class="s-note" style="margin:0">هذه التواريخ من مسودة الوزارة للمراجعة الداخلية، وتُعتمد بعد صدور الصيغة الرسمية.</p></div><div class="s-card"><div class="s-h"><h3>تنبيهات ذكية</h3><small>خلال 14 يوماً</small></div>${alerts}</div>${groups}`;
}
function openCalendar(){ensureFx();fxState.tab='calendar';fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();fx.classList.add('open');fx.scrollTop=0}
var _renderFxCalBase=renderFx;
renderFx=function(){if(fxState.tab==='calendar'){var el=ensureFx();el.innerHTML=`<div class="s-head"><button class="s-circ" data-fx="back"><i><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></i>تراجع</button><button class="s-circ" data-fx="close">الرئيسية</button></div><div class="s-wrap">${calView()}</div>`;return}return _renderFxCalBase()};
(function(){var g=document.querySelector('#الأقسام .grid');if(!g)return;var c=document.createElement('div');c.className='card';c.onclick=function(){openCalendar()};c.innerHTML=`<div class="ico" style="--c:#2B5E8C"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></div><div class="num">04</div><h3>التقويم الوزاري ٢٠٢٦-٢٠٢٧</h3><div class="hc-cnt" id="hcCal"></div><p>المناسبات والامتحانات والعطل مرتبة، مع تنبيهات قبل كل موعد.</p>`;g.appendChild(c);calCard();setInterval(calCard,60000)})();
(function(){var g=document.querySelector('#الأقسام .grid');if(!g)return;var c=document.createElement('div');c.className='card';c.onclick=function(){openJob()};c.innerHTML=`<div class="ico" style="--c:#b8955a"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg></div><div class="num">05</div><h3>الوصف الوظيفي للمرشد الاجتماعي</h3><p>وصف مهام المرشد الاجتماعي، مع معاينة وطباعة A4.</p>`;g.appendChild(c)})();
(function(){var g=document.querySelector('#الأقسام .grid');if(!g)return;var c=document.createElement('div');c.className='card';c.onclick=function(){openBadge()};c.innerHTML=`<div class='ico' style='--c:#5b4a1d'><svg viewBox='0 0 24 24'><rect x='4' y='3' width='16' height='18' rx='2'/><circle cx='12' cy='10' r='3'/><path d='M8 18c.8-1.6 2-2.4 4-2.4s3.2.8 4 2.4'/></svg></div><div class='num'>06</div><h3>البطاقة التعريفية للمرشد | الطالب</h3><p>بطاقات تعريفية للمرشد والطلاب بثلاثة تصاميم، مع تعبئة جماعية وطباعة A4.</p>`;g.appendChild(c)})();

var BG_CATS=['الحالات الخاصة','الأمراض المزمنة','الإعاقات','الحافلات الوزارية','اللجان الطلابية العاملة','التكليفات الخاصة'];
var BG_HOLDERS=['طالب','مرشد اجتماعي'];
var BG_DS=[{c:'#234f5b',a:'#b8955a'},{c:'#8a6d2f',a:'#b8955a'},{c:'#3f7f73',a:'#3f7f73'}];
var BG_GRADES=['الأول الإعدادي','الثاني الإعدادي','الثالث الإعدادي'];
var BGS={holder:'طالب',cat:'الحالات الخاصة',design:'1',name:'',grade:'',cls:'',note:'',year:'2026 / 2027',size:'m',w:'85',h:'54',mlogo:'',slogo:'',photo:'',title:'مرشد اجتماعي'};
var BG_SIZES={s:{w:54,h:86},m:{w:85,h:54},l:{w:100,h:70}};
function bgDims(){return {w:85,h:54};if(BGS.size==='c'){var w=parseFloat(BGS.w),h=parseFloat(BGS.h);if(!(w>0))w=85;if(!(h>0))h=54;return {w:Math.min(200,Math.max(30,w)),h:Math.min(200,Math.max(30,h))}}return BG_SIZES[BGS.size]||BG_SIZES.m}
var BG_LIST=[];var BG_MODE='card';
var BG_KEY_CFG='athar-badge-cfg';var BG_KEY_LIST='athar-badge-list';
var BG_CSS='.bg-card{position:relative;container-type:inline-size;width:100%;aspect-ratio:85/54;background:#fff;color:#1d2b2f;border-radius:3.5%;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 14px rgba(0,0,0,.12);text-align:right}.bg-top{background:var(--c);color:#fff;display:flex;align-items:center;gap:3cqw;padding:3cqw 4.5cqw}.bg-top img{height:11cqw;width:auto;background:#fff;border-radius:1.5cqw;padding:.8cqw;flex:none}.bg-top b{display:block;font-size:4cqw;line-height:1.35}.bg-top small{display:block;font-size:2.9cqw;opacity:.9}.bg-body{flex:1;padding:3cqw 4.5cqw;display:flex;flex-direction:column;justify-content:center;gap:1.2cqw;min-height:0}.bg-h{font-size:2.9cqw;color:var(--c);font-weight:700}.bg-name{font-size:6.4cqw;font-weight:800;color:var(--c);line-height:1.2;overflow-wrap:anywhere}.bg-meta{font-size:3.4cqw;color:#4b5557}.bg-cat{align-self:flex-start;font-size:3cqw;color:#fff;background:var(--a);padding:.6cqw 2.6cqw;border-radius:99px}.bg-main{flex:1;display:flex;align-items:center;gap:3cqw;min-height:0}.bg-pho{flex:none;width:35.3cqw;height:35.3cqw;border-radius:1.5cqw;border:.4cqw solid var(--a);background:#f3f5f4 center/cover no-repeat}.bg-slogo{height:9cqw;width:auto;background:#fff;border-radius:1cqw;padding:.6cqw;flex:none;margin-inline-start:2cqw}.bg-foot{display:flex;justify-content:space-between;font-size:2.7cqw;color:#6e7f83;padding:1.6cqw 4.5cqw 2.2cqw;border-top:.3cqw solid #e6e1d6}.bg-d2{border:1.2cqw solid var(--a)}.bg-d2 .bg-top{background:#fffdf6;color:var(--c);border-bottom:.4cqw solid var(--a)}.bg-d2 .bg-top b{color:var(--c)}.bg-d2 .bg-top small{color:#6e7f83}.bg-d2 .bg-top img{background:none}.bg-d2 .bg-body{align-items:center;text-align:center}.bg-d2 .bg-cat{align-self:center}.bg-d3{border-right:5cqw solid var(--c)}.bg-d3 .bg-top{background:#fff;color:var(--c);border-bottom:.3cqw solid #e6e1d6}.bg-d3 .bg-top b{color:var(--c)}.bg-d3 .bg-top small{color:#6e7f83}.bg-d3 .bg-top img{background:none}.bgp-sheet .bg-sheet{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bgp-sheet .bg-card{box-shadow:0 2px 8px rgba(0,0,0,.1)}#bgPrev .bg-card{max-width:320px;margin:0 auto}.bg-sheet.bg-print{display:grid;grid-template-columns:repeat(2,85mm);gap:6mm;justify-content:center;padding:10mm 0}.bg-sheet.bg-print .bg-card{width:85mm;height:54mm;aspect-ratio:auto;box-shadow:none}.bg-cell{position:relative;width:calc(var(--w) + 6mm);height:calc(var(--h) + 6mm);background-image:linear-gradient(#000,#000),linear-gradient(#000,#000),linear-gradient(#000,#000),linear-gradient(#000,#000),linear-gradient(#000,#000),linear-gradient(#000,#000),linear-gradient(#000,#000),linear-gradient(#000,#000);background-repeat:no-repeat;background-position:0 2.9mm,2.9mm 0,calc(var(--w) + 4mm) 2.9mm,calc(var(--w) + 2.9mm) 0,0 calc(var(--h) + 2.9mm),2.9mm calc(var(--h) + 4mm),calc(var(--w) + 4mm) calc(var(--h) + 2.9mm),calc(var(--w) + 2.9mm) calc(var(--h) + 4mm);background-size:2mm .2mm,.2mm 2mm,2mm .2mm,.2mm 2mm,2mm .2mm,.2mm 2mm,2mm .2mm,.2mm 2mm}.bg-cell .bg-card{position:absolute;left:3mm;top:3mm;margin:0}';
function bgLoad(){try{var c=JSON.parse(localStorage.getItem(BG_KEY_CFG)||'null');if(c){Object.keys(c).forEach(function(k){if(k in BGS)BGS[k]=c[k]})}var l=JSON.parse(localStorage.getItem(BG_KEY_LIST)||'[]');BG_LIST=Array.isArray(l)?l:[]}catch(e){}}
function bgWrite(){try{localStorage.setItem(BG_KEY_LIST,JSON.stringify(BG_LIST))}catch(e){}}
function bgCardOf(d,p){var D=BG_DS[(+d.design||1)-1]||BG_DS[0];var Z=bgDims();var SZ=p?('width:'+Z.w+'mm;height:'+Z.h+'mm'):('aspect-ratio:'+Z.w+' / '+Z.h);var meta=d.holder==='مرشد اجتماعي'?'':[d.grade,d.cls?'فصل '+d.cls:''].filter(Boolean).join(' - ');return `<div class='bg-card bg-d${+d.design||1}' style='--c:${D.c};--a:${D.a};${SZ}'><div class='bg-top'><img src='${BGS.mlogo||'images/ministry-logo.png'}' alt=''>${(BGS.slogo||saved.logo)?`<img class='bg-slogo' src='${BGS.slogo||saved.logo}' alt=''>`:''}<div><b>مدرسة مدينة حمد<br>الإعدادية للبنين</b><small>مكتب الإرشاد الاجتماعي</small></div></div><div class='bg-main'>${d.photo?`<div class='bg-pho' style='background-image:url(${d.photo})'></div>`:(p?'':`<div class='bg-pho' data-bga='photo' style='background:#f4f1ea;display:flex;align-items:center;justify-content:center;color:#6e6657;font-size:11px;cursor:pointer'>+ صورة</div>`)}<div class='bg-body'><small class='bg-h'>${esc(d.holder==='مرشد اجتماعي'&&BGS.title?BGS.title:d.holder)}</small><b class='bg-name'>${esc(d.name||'الاسم')}</b><span class='bg-meta'>${esc(meta)}</span>${d.holder==='مرشد اجتماعي'?'':`<span class='bg-cat'>${esc(d.cat)}${d.note?' · '+esc(d.note):''}</span>`}</div></div><div class='bg-foot'><span>${esc(d.year)}</span><span>بطاقة تعريف</span></div></div>`}
function bgPaint(){var p=document.getElementById('bgPrev');if(!p)return;var mt=document.getElementById('bgModeTxt'),pb=document.getElementById('bgPrevBtn'),ct=document.getElementById('bgCount');if(BG_MODE==='sheet'){var L=BG_LIST.length?BG_LIST:[BGS];p.innerHTML='<div class="bgp-sheet"><div class="bg-sheet">'+L.map(function(x){return bgCardOf(x)}).join('')+'</div></div>';if(mt)mt.textContent=L.length+' بطاقة في ورقة A4'}else{p.innerHTML=bgCardOf(BGS);if(mt)mt.textContent='بطاقة واحدة'}if(pb)pb.textContent=BG_MODE==='sheet'?'معاينة البطاقة':'معاينة';if(ct)ct.textContent=BG_LIST.length}
function bgMarks(){document.querySelectorAll('[data-bgk]').forEach(function(el){el.classList.toggle('on',String(BGS[el.getAttribute('data-bgk')])===el.getAttribute('data-bgv'))});var cu=document.getElementById('bgCustom');if(cu)cu.style.display=BGS.size==='c'?'flex':'none';var tw=document.getElementById('bgTitleWrap');if(tw)tw.style.display=BGS.holder==='مرشد اجتماعي'?'block':'none';var cw=document.getElementById('bgCatWrap');if(cw)cw.style.display=BGS.holder==='مرشد اجتماعي'?'none':'block'}
function bgSet(k,v){BGS[k]=v;bgMarks();bgPaint()}
function bgPreview(){BG_MODE=BG_MODE==='sheet'?'card':'sheet';bgPaint()}
function bgSave(){try{localStorage.setItem(BG_KEY_CFG,JSON.stringify({holder:BGS.holder,cat:BGS.cat,design:BGS.design,year:BGS.year,size:BGS.size,w:BGS.w,h:BGS.h,mlogo:BGS.mlogo,slogo:BGS.slogo,title:BGS.title}))}catch(e){}if(BGS.name&&BGS.name.trim()){var r={holder:BGS.holder,cat:BGS.cat,design:BGS.design,year:BGS.year,name:BGS.name.trim(),grade:BGS.grade,cls:BGS.cls,phone:BGS.phone,note:BGS.note,photo:BGS.photo};var i=BG_LIST.findIndex(function(x){return x.name===r.name&&x.cat===r.cat});if(i>=0)BG_LIST[i]=r;else BG_LIST.push(r);bgWrite()}toast('تم حفظ التغييرات');bgPaint()}
function bgClear(){BGS.name='';BGS.grade='';BGS.cls='';BGS.note='';['bgName','bgCls','bgNote','bgBulk'].forEach(function(id){var el=document.getElementById(id);if(el)el.value=''});var gs=document.querySelector('[data-bgi=grade]');if(gs)gs.value='';bgPaint();toast('تم مسح الحقول')}
function bgAddBulk(){var ta=document.getElementById('bgBulk');var rows=(ta?ta.value:'').split('\n').map(function(s){return s.trim()}).filter(Boolean);if(!rows.length){toast('اكتب اسم طالب واحداً على الأقل');return}var n=0;rows.forEach(function(row){var p=row.split('|').map(function(s){return s.trim()});if(!p[0])return;n++;BG_LIST.push({holder:BGS.holder,cat:BGS.cat,design:BGS.design,year:BGS.year,name:p[0],grade:p[1]||'',cls:p[2]||'',note:BGS.note})});bgWrite();if(ta)ta.value='';BG_MODE='sheet';bgPaint();toast('أُضيف '+n+' طالب')}
function bgRows(text){var out=[];String(text||'').split('\n').forEach(function(ln){ln=ln.replace(/\r$/,'');if(!ln.trim())return;var p=ln.indexOf('\t')>-1?ln.split('\t'):(ln.indexOf('|')>-1?ln.split('|'):ln.split(','));p=p.map(function(s){return s.trim()});if(!p[0]||p[0]==='الاسم'||p[0]==='اسم الطالب')return;out.push({name:p[0],grade:p[1]||'',cls:p[2]||'',cat:BG_CATS.indexOf(p[3])>-1?p[3]:BGS.cat,note:p[4]||''})});return out}
function bgAddBulk2(){var ta=document.getElementById('bgBulk');var rows=bgRows(ta?ta.value:'');if(!rows.length){toast('الصق الأسماء أولاً، أو نزّل القالب وعبّئه');return}rows.forEach(function(r){BG_LIST.push({holder:BGS.holder,cat:r.cat,design:BGS.design,year:BGS.year,name:r.name,grade:r.grade,cls:r.cls,note:r.note})});bgWrite();if(ta)ta.value='';BG_MODE='sheet';bgPaint();toast('أُضيف '+rows.length+' طالب')}
async function bgTemplate(){var csv='الاسم,الصف,الفصل,الفئة,التفاصيل\nمثال الطالب,الأول الإعدادي,1,الإعاقات,نوع الإعاقة\n';try{var dl=await claude.use('downloads');if(!dl){toast('التنزيل غير متاح على هذه الصفحة');return}await dl.save({filename:'قالب البطاقات.csv',data:csv});toast('تم تنزيل القالب')}catch(e){toast('تعذّر تنزيل القالب')}}
function bgClearList(){BG_LIST=[];bgWrite();bgPaint();toast('تم مسح قائمة الطلاب')}
function bgPrint(){var L=BG_LIST.length?BG_LIST:[BGS];var Z=bgDims();var CW=Z.w+6,CH=Z.h+6;var C=Math.max(1,Math.floor((210-20)/CW)),R=Math.max(1,Math.floor((297-20)/CH)),per=C*R;var pages=[];for(var i=0;i<L.length;i+=per)pages.push(L.slice(i,i+per));var body='<style>'+BG_CSS+'</style>'+pages.map(function(pg,pi){return '<div class="bg-page" style="width:210mm;height:297mm;box-sizing:border-box;padding:10mm;display:grid;grid-template-columns:repeat('+C+','+CW+'mm);grid-auto-rows:'+CH+'mm;align-content:start;justify-content:center;overflow:hidden;'+(pi<pages.length-1?'page-break-after:always;':'')+'">'+pg.map(function(x){return '<div class=bg-cell style=--w:'+Z.w+'mm;--h:'+Z.h+'mm>'+bgCardOf(x,true)+'</div>'}).join('')+'</div>'}).join('');fxPrint('بطاقات الهوية البصرية',body,'بطاقات الهوية البصرية.html')}
function bgShrink(src,type,cb){var im=new Image();im.onload=function(){var s=Math.min(1,600/Math.max(im.width,im.height));var c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL(type,0.85))};im.src=src}
function bgReadFile(input,k){var f=input.files&&input.files[0];input.value='';if(!f)return;if(k==='photo'){var fr0=new FileReader();fr0.onload=function(){bgCropOpen(fr0.result)};fr0.readAsDataURL(f);return;}var r=new FileReader();r.onload=function(){bgShrink(r.result,k==='photo'?'image/jpeg':'image/png',function(d){BGS[k]=d;bgPaint();toast('تمت إضافة الصورة، احفظ التغييرات لتثبيتها')})};r.readAsDataURL(f)}
function bgClrImg(){BGS.mlogo='';BGS.slogo='';BGS.photo='';try{localStorage.setItem(BG_KEY_CFG,JSON.stringify({holder:BGS.holder,cat:BGS.cat,design:BGS.design,year:BGS.year,size:BGS.size,w:BGS.w,h:BGS.h,mlogo:'',slogo:'',title:BGS.title}))}catch(e){}bgPaint();toast('أُزيلت الشعارات والصورة')}
function bgPhotoAsk(){var o=document.createElement('div');o.id='bgPhAsk';o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;z-index:9999;padding:16px';o.innerHTML='<div style="background:#fff;border-radius:18px;padding:14px;width:100%;max-width:360px;display:grid;gap:10px;direction:rtl"><button class="b dark" data-pha="cam">التقاط صورة بالكاميرا</button><button class="b" data-pha="file">اختيار صورة من الهاتف</button><button class="b ghost" data-pha="x">إلغاء</button></div>';o.addEventListener('click',function(e){var t=e.target.closest('[data-pha]');if(!t&&e.target!==o)return;var k=t?t.getAttribute('data-pha'):'x';o.remove();if(k==='x')return;var pi=document.querySelector('input[data-bgf=photo]');if(!pi)return;if(k==='cam')pi.setAttribute('capture','environment');else pi.removeAttribute('capture');pi.click()});document.body.appendChild(o)}
function bgClick(e){var t=e.target.closest('[data-bgk],[data-bga]');if(!t)return;if(t.hasAttribute('data-bgk')){bgSet(t.getAttribute('data-bgk'),t.getAttribute('data-bgv'));return}var a=t.getAttribute('data-bga');if(a==='photo'){bgPhotoAsk();return}if(a==='preview')bgPreview();else if(a==='print')bgPrint();else if(a==='save')bgSave();else if(a==='clear')bgClear();else if(a==='bulk')bgAddBulk2();else if(a==='tpl')bgTemplate();else if(a==='clearlist')bgClearList();else if(a==='clrimg')bgClrImg();else if(a==='names')bgNamesPrint()}
function bgInput(e){var fk=e.target.getAttribute('data-bgf');if(fk){bgReadFile(e.target,fk);return}var k=e.target.getAttribute('data-bgi');if(!k)return;BGS[k]=e.target.value;bgPaint()}
function bgPage(){var hold=BG_HOLDERS.map(function(h){return `<button class='chip' data-bgk='holder' data-bgv='${h}'>${h}</button>`}).join('');var cats=BG_CATS.map(function(c){return `<button class='chip' data-bgk='cat' data-bgv='${c}'>${c}</button>`}).join('');var names=['كحلي','ذهبي','أزرق'];var des=[1,2,3].map(function(n){return `<button class='b' data-bgk='design' data-bgv='${n}'>تصميم ${n} · ${names[n-1]}</button>`}).join('');var grades=`<option value=''>اختر الصف</option>`+BG_GRADES.map(function(g){return `<option value='${g}'${BGS.grade===g?' selected':''}>${g}</option>`}).join('');return `<div class='s-head'><button class='s-circ' data-fx='back'><i><svg viewBox='0 0 24 24'><path d='M15 6l-6 6 6 6'/></svg></i>تراجع</button><button class='s-circ' data-fx='close'>الرئيسية</button></div><div class='s-wrap'><div class='s-card' style='margin:0;padding:0;overflow:hidden;border:2px solid #b8955a;border-radius:20px'><div style='background:#234f5b;padding:14px 20px;color:#F2CD6B;font-weight:800;font-size:17px'>دليل البطاقات التعريفية</div><ol style='margin:0;padding:14px 22px 16px 20px;font-size:14px;line-height:1.8;color:#1d2b2f;display:grid;gap:8px'><li>اختر الجهة (طالب أو مرشد اجتماعي)، ثم الفئة.</li><li>اختر التصميم والمقاس، ومقاساً مخصصاً إن احتجت أبعاداً غير المعتادة.</li><li>اكتب الاسم والصف والفصل والتفاصيل، وارفع الشعارات وصورة الطالب إن لزم.</li><li>راجع البطاقة في المعاينة، واضغط «معاينة» لرؤية ورقة A4 كاملة.</li><li>للتعبئة الجماعية اكتب كل طالب في سطر: الاسم | الصف | الفصل، ثم اضغط «تعبئة طلاب بشكل جماعي».</li><li>اضغط «حفظ التغييرات» لحفظ البطاقة وإعداداتها، ثم «طباعة A4».</li><li>«مسح الحقول» يفرغ الخانات فقط، ولا يحذف القائمة المحفوظة، ولحذفها استخدم «مسح القائمة».</li></ol></div><div class='split-x'><div class='s-card'><div class='s-h'><h3>بيانات البطاقة</h3><small>الحقول هنا والمعاينة على اليسار</small></div><span class='lbl'>الجهة</span><div class='chips'>${hold}</div><div id='bgCatWrap'><span class='lbl'>الفئة</span><div class='chips'>${cats}</div></div><span class='lbl'>التصميم</span><div class='seg'>${des}</div><span class='lbl'>المقاس</span><div class='seg'><button class='b' data-bgk='size' data-bgv='s'>صغيرة 54×86</button><button class='b' data-bgk='size' data-bgv='m'>قياسية 85×54</button><button class='b' data-bgk='size' data-bgv='l'>كبيرة 100×70</button><button class='b' data-bgk='size' data-bgv='c'>مقاس مخصص</button></div><div id='bgCustom' class='row' style='display:none'><input data-bgi='w' value='${esc(BGS.w)}' placeholder='العرض بالمم' inputmode='numeric'><input data-bgi='h' value='${esc(BGS.h)}' placeholder='الارتفاع بالمم' inputmode='numeric'></div><div id='bgTitleWrap' style='display:none'><span class='lbl'>المسمى الوظيفي</span><input data-bgi='title' value='${esc(BGS.title)}' placeholder='مثال: مرشد اجتماعي'></div><span class='lbl'>الاسم</span><input id='bgName' data-bgi='name' value='${esc(BGS.name)}' placeholder='اسم الطالب أو المرشد'><span class='lbl'>الصف</span><select data-bgi='grade'>${grades}</select><span class='lbl'>الفصل</span><input id='bgCls' data-bgi='cls' value='${esc(BGS.cls)}'><span class='lbl'>التفاصيل</span><input id='bgNote' data-bgi='note' value='${esc(BGS.note)}' placeholder='مثال: نوع الإعاقة أو المرض أو رقم الحافلة أو اسم اللجنة'><span class='lbl'>العام الدراسي</span><input data-bgi='year' value='${esc(BGS.year)}'><span class='lbl'>الشعارات والصورة</span><div class='seg'><label class='b gold' style='cursor:pointer'>شعار الوزارة<input type='file' accept='image/*' data-bgf='mlogo' hidden></label><label class='b gold' style='cursor:pointer'>شعار المدرسة<input type='file' accept='image/*' data-bgf='slogo' hidden></label><label class='b gold' style='cursor:pointer'>صورة الطالب<input type='file' accept='image/*' data-bgf='photo' hidden></label><button class='b ghost wide' data-bga='clrimg'>إزالة الشعارات والصورة</button></div><p class='s-note'>صورة الطالب تُحفظ مع السجل عند الحفظ، أما التعبئة الجماعية فتُنشأ بلا صور.</p><div class='row' style='margin-top:14px'><button class='b' id='bgPrevBtn' data-bga='preview'>معاينة</button><button class='b dark' data-bga='print'>تنزيل PDF للطباعة</button></div><div class='row'><button class='b dark' data-bga='save'>إضافة إلى الورقة</button><button class='b ghost' data-bga='clear'>مسح الحقول</button></div><div style='margin-top:20px;border-top:1px dashed #dde7e6;padding-top:14px'><span class='lbl' style='margin-top:0'>تعبئة طلاب بشكل جماعي</span><textarea id='bgBulk' rows='4' placeholder='الصق من Excel: الاسم | الصف | الفصل | الفئة | التفاصيل (سطر لكل طالب)'></textarea><div class='row'><button class='b gold' data-bga='tpl'>تنزيل قالب Excel</button><button class='b dark' data-bga='bulk'>تعبئة طلاب بشكل جماعي</button><button class='b gold' data-bga='names'>ورقة الأسماء</button><button class='b ghost' data-bga='clearlist'>مسح القائمة</button></div><p class='s-note'>عدد البطاقات المحفوظة: <b id='bgCount'>0</b></p></div></div><div class='s-card' style='position:sticky;top:12px;align-self:start'><div class='s-h'><h3>المعاينة</h3><small id='bgModeTxt'></small></div><div id='bgPrev'></div></div></div></div>`}
bgPage=function(){var hold=BG_HOLDERS.map(function(h){return `<button class='chip' data-bgk='holder' data-bgv='${h}'>${h}</button>`}).join('');var cats=BG_CATS.map(function(c){return `<button class='chip' data-bgk='cat' data-bgv='${c}'>${c}</button>`}).join('');var dn=['أخضر مزرق','ذهبي','أخضر فاتح'];var des=[1,2,3].map(function(n){return `<button class='chip' data-bgk='design' data-bgv='${n}'>${dn[n-1]}</button>`}).join('');var sizes=[['s','صغيرة 54×86'],['m','قياسية 85×54'],['l','كبيرة 100×70'],['c','مخصص']].map(function(s){return `<button class='chip' data-bgk='size' data-bgv='${s[0]}'>${s[1]}</button>`}).join('');var grades=`<option value=''>اختر الصف</option>`+BG_GRADES.map(function(g){return `<option value='${g}'${BGS.grade===g?' selected':''}>${g}</option>`}).join('');var css=`<style>.bgx{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:14px;align-items:start}.bgf{display:grid;gap:12px;min-width:0}.bgsec{background:#fff;border:0.5px solid #e6e1d6;border-radius:14px;padding:14px;min-width:0}.bgsec h4{margin:0 0 10px;font-size:14px;font-weight:700;color:#234f5b}.bgr{display:grid;gap:6px}.bgr.c2{grid-template-columns:1fr 1fr}.bgr.c3{grid-template-columns:repeat(3,minmax(0,1fr))}.bgr .chip,.bgr .b{margin:0;width:100%;text-align:center}.bgg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bgg .full{grid-column:1/-1}.bgprev{position:sticky;top:12px;align-self:start;background:#fff;border:0.5px solid #e6e1d6;border-radius:14px;padding:14px;min-width:0}.bgbar{position:sticky;bottom:0;background:#fff;border-top:0.5px solid #e6e1d6;padding:10px 0 4px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.bgbar .b{margin:0;text-align:center}@media(max-width:760px){.bgx{grid-template-columns:1fr}.bgprev{position:static}.bgbar{grid-template-columns:repeat(2,minmax(0,1fr))}}</style>`;var guide=`<div style='margin:0 0 14px;border:2px solid #b8955a;border-radius:20px;overflow:hidden;background:#fff'><div style='background:#234f5b;padding:14px 20px;color:#F2CD6B;font-weight:800;font-size:17px'>دليل البطاقات التعريفية</div><ol style='margin:0;padding:14px 22px 16px 20px;font-size:14px;line-height:1.8;color:#1d2b2f;display:grid;gap:8px'><li>اختر الجهة (طالب أو مرشد اجتماعي)، ثم الفئة للطالب.</li><li>اختر التصميم، وتُطبع كل بطاقة بمقاس 85×54 ملم.</li><li>اكتب الاسم، وللطالب الصف والفصل ورقم التواصل والتفاصيل، وارفع الشعارات وصورة الطالب أو المرشد إن لزم.</li><li>راجع البطاقة في المعاينة، واضغط «معاينة» لرؤية ورقة A4 كاملة.</li><li>اضغط «إضافة إلى الورقة» لحفظ البطاقة في الورقة، ثم «تنزيل PDF للطباعة».</li><li>«مسح الحقول» يفرغ الخانات فقط، ولا يحذف البطاقات المضافة إلى الورقة.</li></ol></div>`;var s1=`<div class='bgsec'><h4>الجهة والفئة</h4><div class='bgr c2'>${hold}</div><div id='bgCatWrap' style='margin-top:10px'><span class='lbl' style='margin-top:0'>الفئة</span><div class='bgr c2'>${cats}</div></div></div>`;var s2=`<div class='bgsec'><h4>التصميم</h4><div class='bgr c3'>${des}</div></div>`;var s3=`<div class='bgsec'><h4>بيانات البطاقة</h4><div id='bgTitleWrap' style='display:none;margin-bottom:8px'><span class='lbl' style='margin-top:0'>المسمى الوظيفي</span><input data-bgi='title' value='${esc(BGS.title)}' placeholder='مثال: مرشد اجتماعي'></div><div class='bgg'><div class='full'><span class='lbl' style='margin-top:0'>الاسم</span><input id='bgName' data-bgi='name' value='${esc(BGS.name)}' placeholder='اسم الطالب أو المرشد'></div><div><span class='lbl' style='margin-top:0'>الصف</span><input data-bgi='grade' value='${esc(BGS.grade)}' placeholder='اكتب الصف أو المستوى بحرية'></div><div><span class='lbl' style='margin-top:0'>الفصل</span><input id='bgCls' data-bgi='cls' value='${esc(BGS.cls)}'></div><div><span class='lbl' style='margin-top:0'>رقم التواصل</span><input data-bgi='phone' value='${esc(BGS.phone)}' inputmode='tel'></div><div class='full'><span class='lbl' style='margin-top:0'>التفاصيل</span><input id='bgNote' data-bgi='note' value='${esc(BGS.note)}' placeholder='مثال: نوع الإعاقة أو رقم الحافلة أو اسم اللجنة'></div><div class='full'><span class='lbl' style='margin-top:0'>العام الدراسي</span><input data-bgi='year' value='${esc(BGS.year)}'></div><div class='full'><span class='lbl' style='margin-top:0'>صورة الطالب (اختياري)</span><label class='b' style='cursor:pointer;display:block;text-align:center;margin:0'>إضافة صورة الطالب<input type='file' accept='image/*' data-bgf='photo' hidden></label></div><div class='full'><button class='b dark' data-bga='save' style='margin:0'>إضافة إلى الورقة</button></div></div></div>`;var s4=`<div class='bgsec'><h4>الشعارات والصورة</h4><div class='bgr c2'><label class='b gold' style='cursor:pointer;text-align:center;margin:0'>شعار الوزارة<input type='file' accept='image/*' data-bgf='mlogo' hidden></label><label class='b gold' style='cursor:pointer;text-align:center;margin:0'>شعار المدرسة<input type='file' accept='image/*' data-bgf='slogo' hidden></label><button class='b ghost' data-bga='clrimg' style='margin:0'>إزالة الشعارات والصورة</button></div><p class='s-note'>صورة الطالب تُحفظ مع السجل عند الحفظ، أما التعبئة الجماعية فتُنشأ بلا صور.</p></div>`;var s5=`<div class='bgsec'><h4>تعبئة طلاب بشكل جماعي</h4><textarea id='bgBulk' rows='4' placeholder='الصق من Excel: الاسم | الصف | الفصل | الفئة | التفاصيل (سطر لكل طالب)'></textarea><div class='bgr c2' style='margin-top:8px'><button class='b gold' data-bga='tpl'>تنزيل قالب Excel</button><button class='b' data-bga='bulk'>تعبئة الطلاب</button><button class='b ghost' data-bga='clearlist'>مسح القائمة</button></div><p class='s-note'>عدد البطاقات المحفوظة: <b id='bgCount'>0</b></p></div>`;var bar=`<div class='bgbar'><button class='b' id='bgPrevBtn' data-bga='preview'>معاينة</button><button class='b ghost' data-bga='clear'>مسح الحقول</button><button class='b gold' data-bga='print'>طباعة A4</button></div>`;var prev=`<div class='bgprev'><div class='s-h'><h3>المعاينة</h3><small id='bgModeTxt'></small></div><div id='bgPrev'></div><p class='s-note' style='margin:10px 0 0'>معاينة البطاقة الحالية · المقاس 85×54 ملم · اضغط على مربع الصورة (3×3 سم) لإضافتها</p></div>`;return `<div class='s-head'><button class='s-circ' data-fx='back'><i><svg viewBox='0 0 24 24'><path d='M15 6l-6 6 6 6'/></svg></i>تراجع</button><button class='s-circ' data-fx='close'>الرئيسية</button></div><div class='s-wrap'>${guide}${css}<div class='bgx'><div class='bgf'>${s1}${s2}${s3}${s4}${bar}</div>${prev}</div>${bgNamesSection()}${bgA4Section()}</div>`};
var BG_CROP={src:'',img:null,rot:0,zoom:1,dx:0,dy:0};
function bgCropOpen(src){var im=new Image();im.onload=function(){BG_CROP={src:src,img:im,rot:0,zoom:1,dx:0,dy:0};bgCropShow()};im.src=src}
function bgCropShow(){var m=document.getElementById('bgCropM');if(!m){m=document.createElement('div');m.id='bgCropM';m.style.cssText='position:fixed;inset:0;background:rgba(10,30,36,.6);z-index:95;display:flex;align-items:center;justify-content:center;padding:16px';document.body.appendChild(m)}m.innerHTML=`<div style="background:#fff;border-radius:20px;padding:18px;width:min(380px,100%);direction:rtl"><b style="color:#234f5b;font-size:17px">اضبط صورة الطالب</b><p class="s-note" style="margin:6px 0 10px">اسحب الصورة لتحريكها. الإطار المربع هو ما يُطبع على البطاقة.</p><div id="bgCropBox" style="position:relative;width:100%;aspect-ratio:1/1;overflow:hidden;border:2px solid #b8955a;border-radius:12px;background:#f3f5f4;touch-action:none;cursor:grab"><img id="bgCropImg" src="${BG_CROP.src}" draggable="false" style="position:absolute;left:50%;top:50%;max-width:none;user-select:none;pointer-events:none"></div><span class="lbl">التكبير</span><input id="bgCropZ" type="range" min="1" max="3" step="0.01" value="${BG_CROP.zoom}" style="width:100%"><div class="row" style="margin-top:10px"><button class="b" id="bgCropRot">تدوير 90°</button><button class="b ghost" id="bgCropNo">إلغاء</button><button class="b dark" id="bgCropOk">تم</button></div></div>`;m.style.display='flex';bgCropBind();bgCropLayout()}
function bgCropGeo(S){var im=BG_CROP.img;var nw=im.naturalWidth,nh=im.naturalHeight;var odd=(BG_CROP.rot%180)!==0;var ew=odd?nh:nw,eh=odd?nw:nh;var b=S/Math.min(ew,eh);return {nw:nw,nh:nh,ew:ew,eh:eh,k:b*BG_CROP.zoom}}
function bgCropLayout(){var box=document.getElementById('bgCropBox'),img=document.getElementById('bgCropImg');if(!box||!img||!BG_CROP.img)return;var S=box.clientWidth;var g=bgCropGeo(S);var maxX=Math.max(0,(g.ew*g.k-S)/2),maxY=Math.max(0,(g.eh*g.k-S)/2);BG_CROP.dx=Math.max(-maxX,Math.min(maxX,BG_CROP.dx));BG_CROP.dy=Math.max(-maxY,Math.min(maxY,BG_CROP.dy));img.style.width=(g.nw*g.k)+'px';img.style.height=(g.nh*g.k)+'px';img.style.transform='translate(calc(-50% + '+BG_CROP.dx+'px), calc(-50% + '+BG_CROP.dy+'px)) rotate('+BG_CROP.rot+'deg)'}
function bgCropBind(){var box=document.getElementById('bgCropBox'),z=document.getElementById('bgCropZ'),r=document.getElementById('bgCropRot'),n=document.getElementById('bgCropNo'),o=document.getElementById('bgCropOk'),drag=null;box.onpointerdown=function(e){drag={x:e.clientX,y:e.clientY,dx:BG_CROP.dx,dy:BG_CROP.dy};box.setPointerCapture(e.pointerId);box.style.cursor='grabbing'};box.onpointermove=function(e){if(!drag)return;BG_CROP.dx=drag.dx+(e.clientX-drag.x);BG_CROP.dy=drag.dy+(e.clientY-drag.y);bgCropLayout()};box.onpointerup=box.onpointercancel=function(){drag=null;box.style.cursor='grab'};z.oninput=function(){BG_CROP.zoom=+z.value;bgCropLayout()};r.onclick=function(){BG_CROP.rot=(BG_CROP.rot+90)%360;BG_CROP.dx=0;BG_CROP.dy=0;bgCropLayout()};n.onclick=function(){document.getElementById('bgCropM').style.display='none'};o.onclick=bgCropFinish}
function bgCropFinish(){var box=document.getElementById('bgCropBox');if(!box||!BG_CROP.img)return;var sz=box.clientWidth,OUT=600,f=OUT/sz;var g=bgCropGeo(sz);var c=document.createElement('canvas');c.width=OUT;c.height=OUT;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,OUT,OUT);x.translate(OUT/2+BG_CROP.dx*f,OUT/2+BG_CROP.dy*f);x.rotate(BG_CROP.rot*Math.PI/180);x.drawImage(BG_CROP.img,-g.nw*g.k*f/2,-g.nh*g.k*f/2,g.nw*g.k*f,g.nh*g.k*f);BGS.photo=c.toDataURL('image/jpeg',0.85);document.getElementById('bgCropM').style.display='none';bgPaint();toast('تمت إضافة الصورة، احفظ التغييرات لتثبيتها')}
/* removed duplicate definition */
var _renderFxBadgeBase=renderFx;
renderFx=function(){if(fxState.tab==='badge'){var el=ensureFx();el.innerHTML='<style>'+BG_CSS+'</style>'+bgPage();bgMarks();bgPaint();if(!el.dataset.bgOn){el.dataset.bgOn='1';el.addEventListener('click',bgClick);el.addEventListener('input',bgInput);el.addEventListener('change',bgInput)}return}return _renderFxBadgeBase()};
function openBadge(){ensureFx();fxState.tab='badge';fxState.form=null;fxState.direct=false;fxState.edit=false;renderFx();fx.classList.add('open');fx.scrollTop=0}
BGS.phone=BGS.phone||'';
var NS_CSS='.nsheet{background:#fff;border:1px solid #d8c09a;border-radius:6px;overflow:hidden;color:#2b1a07;margin:0 0 12px}.nsh-h{background:#e8913a;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px}.nsh-h img{height:50px;width:auto;flex:none}.nsh-h div{text-align:center;color:#2b1a07;font-weight:800;font-size:15px;line-height:1.5}.nsh-t{text-align:center;font-size:19px;font-weight:800;padding:12px 10px 2px}.nsh-c{text-align:center;font-size:12px;color:#7a5a2a;margin-bottom:6px}.nsh-m{display:flex;justify-content:space-between;font-size:11px;color:#7a5a2a;padding:0 10px 6px}.nsh-tb{width:100%;border-collapse:collapse;font-size:12px;table-layout:fixed}.nsh-tb th{background:#2b1a07;color:#f7ead2;padding:7px 4px;font-weight:700}.nsh-tb td{border:1px solid #d8c09a;padding:5px 4px;text-align:center;height:22px;overflow:hidden}.nsh-tb td:nth-child(2){text-align:right}.nsh-tb tr:nth-child(even) td{background:#fcefdc}';
function nsSheet(L,p,pages){var per=24,S=L.slice(p*per,(p+1)*per),rows='';for(var i=0;i<per;i++){var x=S[i]||{};rows+='<tr><td>'+(p*per+i+1)+'</td><td>'+esc(x.name||'')+'</td>'+(BGS.holder==='مرشد اجتماعي'?'':'<td>'+esc(x.grade||'')+'</td><td>'+esc(x.phone||'')+'</td>')+'</tr>'}return '<div class="nsheet"><div class="nsh-h"><img src="images/ministry-logo.png" alt=""><div>مدرسة مدينة حمد<br>الإعدادية للبنين</div><img src="'+(saved.logo||'images/logo-transparent.png')+'" alt=""></div><div class="nsh-t">'+(BGS.holder==='مرشد اجتماعي'?'كشف المرشدين':'كشف الطلبة')+'</div><div class="nsh-c">الفئة: '+esc(BGS.cat)+'</div><div class="nsh-m"><span>الصفحة '+(p+1)+' من '+pages+'</span><span>عدد الطلاب: '+L.length+'</span></div><table class="nsh-tb"><tr><th>م</th><th>'+(BGS.holder==='مرشد اجتماعي'?'اسم المرشد':'اسم الطالب')+'</th>'+(BGS.holder==='مرشد اجتماعي'?'':'<th>الصف</th><th>رقم التواصل</th>')+'</tr>'+rows+'</table></div>'}
function bgNamesHtml(){var L=BG_LIST.filter(function(x){return x.cat===BGS.cat}),st='<style>'+NS_CSS+'</style>';if(!L.length)return st+'<p class="s-note" style="margin:0 0 10px;text-align:center">لا يوجد طلاب في فئة «'+esc(BGS.cat)+'» بعد. تظهر أسماؤهم هنا تلقائياً عند إضافتهم بنفس الفئة.</p>';var n=Math.ceil(L.length/24),o='';for(var p=0;p<n;p++)o+=nsSheet(L,p,n);return st+o}
function bgNamesSection(){return '<div class="bgsec" style="margin-top:16px"><div class="s-h"><h3>كشف الطلبة</h3><small>مرتبط بالفئة المختارة أعلاه</small></div><div id="bgNames"></div><button class="b" data-bga="names" style="margin-top:12px">تنزيل PDF كشف الطلبة</button></div>'}
var _bgPaintNS=bgPaint;bgPaint=function(){_bgPaintNS();var n=document.getElementById('bgNames');if(n)n.innerHTML=bgNamesHtml()};
function bgNamesPrint(){var L=BG_LIST.filter(function(x){return x.cat===BGS.cat});if(!L.length){toast('لا يوجد طلاب في هذه الفئة');return}var n=Math.ceil(L.length/24),body='<style>'+NS_CSS+'</style><div style="width:190mm;margin:0 auto">';for(var p=0;p<n;p++)body+='<div style="'+(p<n-1?'page-break-after:always;':'')+'">'+nsSheet(L,p,n)+'</div>';body+='</div>';fxPrint('كشف الطلبة',body,'athar-student-list.html')}
var A4_CSS='.a4m{background:#fff;border:2px solid #d8c9ad;border-radius:10px;padding:5% 6%;aspect-ratio:210/297;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(5,1fr);gap:0;box-shadow:0 8px 20px rgba(0,0,0,.08);max-width:320px;margin:0 auto}.a4c{border:1px dashed #cfd8d7;display:flex;align-items:center;justify-content:center;padding:3px;min-width:0;min-height:0}.a4c .bg-card{width:100%;box-shadow:none}';
function bgA4Html(){var n=BG_LIST.length,pages=Math.max(1,Math.ceil(n/10)),L=BG_LIST.slice(0,10),cells='';for(var i=0;i<10;i++){cells+='<div class="a4c">'+(L[i]?bgCardOf(L[i]):'')+'</div>'}return '<style>'+BG_CSS+A4_CSS+'</style><p class="s-note" style="margin:0 0 10px">'+(n?'عدد البطاقات: '+n+'. تتسع كل ورقة لـ 10 بطاقات.':'لم تُضف أي بطاقة بعد. تتسع كل ورقة لـ 10 بطاقات.')+'</p><div class="a4m">'+cells+'</div><p class="s-note" style="text-align:center;margin:8px 0 0">الورقة 1 من '+pages+'</p>'}
function bgA4Section(){return '<div class="bgsec" style="margin-top:16px"><div class="s-h"><h3>أوراق A4</h3><small>10 بطاقات في كل ورقة</small></div><div id="bgA4"></div><button class="b" data-bga="print" style="margin-top:12px">تنزيل PDF للطباعة</button><p class="s-note" style="margin-top:12px">اطبع الملف بحجم فعلي 100٪ (Actual size) دون تصغير، ليبقى مقاس البطاقة 85×54 ملم. علامات القص في هوامش الورقة.</p></div>'}
var _bgPaintA4=bgPaint;bgPaint=function(){_bgPaintA4();var n=document.getElementById('bgA4');if(n)n.innerHTML=bgA4Html()};
function nsList(){return BG_LIST.filter(function(x){return BGS.holder==='مرشد اجتماعي'?x.holder==='مرشد اجتماعي':(x.cat===BGS.cat&&x.holder!=='مرشد اجتماعي')})}
bgNamesHtml=function(){var L=nsList(),st='<style>'+NS_CSS+'</style>';if(!L.length)return st+'<p class="s-note" style="margin:0 0 10px;text-align:center">'+(BGS.holder==='مرشد اجتماعي'?'لا يوجد مرشدون في القائمة بعد.':'لا يوجد طلاب في فئة «'+esc(BGS.cat)+'» بعد.')+'</p>';var n=Math.ceil(L.length/24),o='';for(var p=0;p<n;p++)o+=nsSheet(L,p,n);return st+o};
bgNamesPrint=function(){var L=nsList();if(!L.length){toast('لا توجد أسماء في هذا الكشف');return}var n=Math.ceil(L.length/24),body='<style>'+NS_CSS+'</style><div style="width:190mm;margin:0 auto">';for(var p=0;p<n;p++)body+='<div style="'+(p<n-1?'page-break-after:always;':'')+'">'+nsSheet(L,p,n)+'</div>';body+='</div>';fxPrint(BGS.holder==='مرشد اجتماعي'?'كشف المرشدين':'كشف الطلبة',body,'athar-list.html')};
var _bgPaintT=bgPaint;bgPaint=function(){_bgPaintT();var h=document.getElementById('bgNames');if(h&&h.parentNode){var t=h.parentNode.querySelector('h3');if(t)t.textContent=BGS.holder==='مرشد اجتماعي'?'كشف المرشدين':'كشف الطلبة'}};
var _bgMarksT=bgMarks;bgMarks=function(){_bgMarksT();var isC=BGS.holder==='مرشد اجتماعي';var g=document.querySelector('[data-bgi=grade]'),c=document.getElementById('bgCls'),ph=document.querySelector('[data-bgf=photo]');if(g&&g.parentNode)g.parentNode.style.display=isC?'none':'';if(c&&c.parentNode)c.parentNode.style.display=isC?'none':'';['[data-bgi=phone]','#bgNote'].forEach(function(s){var el=document.querySelector(s);if(el&&el.parentNode)el.parentNode.style.display=isC?'none':''});if(ph){var lb=ph.parentNode;if(lb.firstChild&&lb.firstChild.nodeType===3)lb.firstChild.nodeValue=isC?'إضافة صورة المرشد':'إضافة صورة الطالب';var hd=lb.parentNode.querySelector('.lbl');if(hd)hd.textContent=isC?'صورة المرشد (اختياري)':'صورة الطالب (اختياري)'}};
bgLoad();
(function(){
  var DAYS=7;
  function due(){
    var now=Date.now();
    return records.filter(function(r){
      if(r.status!=='يحتاج متابعة')return false;
      var t=Date.parse(r.date||'');
      return !isNaN(t)&&(now-t)/86400000>=DAYS;
    }).sort(function(a,b){return Date.parse(a.date)-Date.parse(b.date)});
  }
  function render(){
    var box=document.getElementById('followAlert');
    if(!box){
      box=document.createElement('div');box.id='followAlert';
      box.style.cssText='display:none;max-width:640px;margin:18px auto 0;padding:0 6%';
      var sec=document.getElementById('الأقسام');
      if(sec&&sec.parentNode)sec.parentNode.insertBefore(box,sec);
      box.addEventListener('click',function(e){if(e.target.closest('[data-fa]'))openRecordsTab()});
    }
    var L=due();
    if(!L.length){box.style.display='none';box.innerHTML='';return}
    box.style.display='block';
    box.innerHTML='<div style="background:#fffbef;border:1px solid #e9d8a6;border-right:5px solid #b8955a;border-radius:16px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">'+
      '<div><b style="font-size:15px;color:#5b4a1d">لديك '+L.length+' '+(L.length===1?'متابعة لم تُغلق':'متابعات لم تُغلق')+'</b>'+
      '<small style="display:block;font-size:12px;color:#7a6a3a">أقدمها: '+esc(L[0].name||'بدون اسم')+' · منذ أكثر من '+DAYS+' أيام</small></div>'+
      '<button class="b sm dark" data-fa="open">عرض السجلات</button></div>';
  }
  render();
  setInterval(render,60000);
})();
(function(){
  var strip=document.createElement('div');strip.id='todayStrip';strip.style.cssText='max-width:720px;margin:18px auto 0;padding:0 6%';
  var sec=document.getElementById('الأقسام');
  function ym(){return new Date().toISOString().slice(0,7)}
  function paint(){
    if(typeof records==='undefined')return;
    var m=records.filter(function(r){return String(r.date||'').slice(0,7)===ym()}).length;
    var due=(typeof dueFollowUps==='function')?dueFollowUps().length:0;
    var hi=saved.callname?'مرحباً أ. '+esc(saved.callname):'مرحباً بك';
    strip.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:#234f5b;color:#fff;border-radius:16px;padding:14px 18px"><div><b style="display:block;font-size:15px;color:#F2CD6B">'+hi+'</b><small style="font-size:12px;color:#d8e6e4">ملخص اليوم</small></div><div style="display:flex;gap:16px;font-size:12px;color:#d8e6e4"><span><b style="font-size:18px;color:#fff">'+m+'</b> هذا الشهر</span><span><b style="font-size:18px;color:'+(due?'#F2CD6B':'#fff')+'">'+due+'</b> متابعة مستحقة</span></div></div>';
  }
  paint();setInterval(paint,5000);var _rf=renderFx;renderFx=function(){var r=_rf.apply(this,arguments);if(typeof fxState!=='undefined'&&fxState&&fxState.tab==='records'&&typeof fx!=='undefined'&&fx){var pg=fx.querySelector('.pg-guide');var hd=fx.querySelector('.s-head');if(pg)pg.parentNode.insertBefore(strip,pg.nextSibling);else if(hd)hd.parentNode.insertBefore(strip,hd.nextSibling);paint();}return r};
  var b=document.getElementById('hc2');
  if(b)setInterval(function(){if(typeof records!=='undefined')b.innerHTML='<b>'+records.length+'</b> سجل'},1000);
  document.querySelectorAll('#الأقسام .grid .card,#الأقسام .grid .fcard').forEach(function(c){
    var t=((c.querySelector('h3')||{}).textContent||'').trim();var ico=c.querySelector('.ico');if(!ico)return;
    var ref=['التقويم الوزاري ٢٠٢٦-٢٠٢٧','الوصف الوظيفي للمرشد الاجتماعي','البطاقة التعريفية للمرشد | الطالب'].indexOf(t)>-1;
    ico.style.setProperty('--c',ref?'#b8955a':'#234f5b');
  });
  document.querySelectorAll('.bb-item').forEach(function(x){if((x.textContent||'').indexOf('الوصف الوظيفي')>-1)x.remove()});
  var gc=document.querySelector('.gen-card');
  if(gc){
    var gh=gc.querySelector('.gen-h'),ul=gc.querySelector('.gen-ul');
    if(ul)ul.style.display='block';
    if(gh){
      var tg=document.createElement('span');tg.textContent='عرض';
      tg.style.cssText='margin-inline-start:auto;flex:none;border:1px solid #F2CD6B;color:#F2CD6B;border-radius:999px;padding:6px 14px;font-size:13px';
      gh.style.cursor='pointer';
      gh.addEventListener('click',function(){return;var o=ul&&ul.style.display==='none';if(ul)ul.style.display=o?'block':'none';tg.textContent=o?'إخفاء':'عرض'});
    }
  }
})();
(function(){
  var g=document.querySelector('#الأقسام .grid');if(!g)return;
  var refT=['التقويم الوزاري ٢٠٢٦-٢٠٢٧','الوصف الوظيفي للمرشد الاجتماعي','البطاقة التعريفية للمرشد | الطالب'];
  var cards=[].slice.call(g.children).filter(function(c){return (c.classList.contains('card')||c.classList.contains('fcard'))});
  function title(c){return ((c.querySelector('h3')||{}).textContent||'').trim()}
  var work=cards.filter(function(c){return refT.indexOf(title(c))<0});
  var ref=cards.filter(function(c){return refT.indexOf(title(c))>-1});
  function band(t,s){var d=document.createElement('div');d.className='sec-band';d.style.cssText='grid-column:1/-1;margin:14px 0 0;padding:0 2px 8px;border-bottom:1px solid #d9d4c8';d.innerHTML='<b style="display:block;font-size:17px;color:#234f5b">'+t+'</b><small style="font-size:13px;color:#6e6657">'+s+'</small>';return d}
  function place(list){list.forEach(function(c,i){c.style.gridColumn=(i===list.length-1&&list.length%2===1)?'1/-1':'';g.appendChild(c)})}
  g.appendChild(band('يوميات مرشد اجتماعي','الأدوات التي تستخدمها كل يوم'));
  place(work);
  g.appendChild(band('المراجع والأدوات','مواعيد ومستندات وتصميم عند الحاجة'));
  place(ref);
  var S='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="24" height="24" aria-hidden="true">';
  var IC=[
    ['استمار',S+'<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4h6v3H9z"/><path d="M9 12h6M9 16h4"/></svg>'],
    ['سجل',S+'<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6z"/><path d="M6 18a2 2 0 0 1 2-2h9"/><path d="M9 8h5"/></svg>'],
    ['تقرير',S+'<path d="M4 20h16"/><rect x="6" y="11" width="3" height="7" rx="1"/><rect x="11" y="7" width="3" height="11" rx="1"/><rect x="16" y="4" width="3" height="14" rx="1"/></svg>'],
    ['التقويم',S+'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'],
    ['الوصف',S+'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/></svg>'],
    ['البطاقة',S+'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2.2"/><path d="M6.5 16c.6-1.2 1.4-1.8 2.5-1.8s1.9.6 2.5 1.8M14 10h4M14 13.5h3"/></svg>']
  ];
  document.querySelectorAll('#الأقسام .grid .card,#الأقسام .grid .fcard').forEach(function(c){
    var t=((c.querySelector('h3')||{}).textContent||'').trim();var ico=c.querySelector('.ico');if(!ico)return;
    var hit=IC.filter(function(x){return t.indexOf(x[0])>-1})[0];if(hit)ico.innerHTML=hit[1];
  });
})();
;
(function(){
function fixIco(){
document.querySelectorAll('#الأقسام .grid>.card,#الأقسام .grid>.fcard').forEach(function(c){
var i=c.querySelector('.ico');if(!i)return;
var s=i.style;
s.setProperty('position','static','important');
s.setProperty('width','56px','important');
s.setProperty('height','56px','important');
s.setProperty('min-width','56px','important');
s.setProperty('max-width','56px','important');
s.setProperty('min-height','56px','important');
s.setProperty('max-height','56px','important');
s.setProperty('align-self','center','important');
s.setProperty('justify-self','center','important');
s.setProperty('border-radius','50%','important');
s.setProperty('margin','0 auto','important');
});
}
function fixCards(){
var g=document.querySelector('.search-section .grid');if(!g)return;
var bands=0;
[].forEach.call(g.children,function(c){
if(c.classList.contains('sec-band')){bands++;return}
if(!(c.classList.contains('card')||c.classList.contains('fcard')))return;
if(c.classList.contains('file-card'))return;
var hero=false;
var s=c.style;
s.setProperty('display','flex','important');
s.setProperty('flex-direction','column','important');
s.setProperty('grid-template-columns','none','important');
s.setProperty('column-gap','0','important');
s.setProperty('row-gap','8px','important');
s.setProperty('align-items','center','important');
s.setProperty('justify-items','center','important');
s.setProperty('text-align','center','important');
s.setProperty('width','100%','important');
s.setProperty('min-height','170px','important');
s.setProperty('height','auto','important');
s.setProperty('padding','16px 10px','important');
s.setProperty('box-sizing','border-box','important');
s.setProperty('border-radius','18px','important');
s.setProperty('border','1.5px solid #234f5b','important');
s.setProperty('background',hero?'#234f5b':'#fff','important');
s.setProperty('box-shadow','inset 0 -3px 0 '+(hero?'#163740':'#1f2a2d'),'important');
var h=c.querySelector('h3');
if(h){h.style.setProperty('margin','0','important');h.style.setProperty('color',hero?'#fff':'#1d2b2f','important');h.style.setProperty('font-size','15px','important');h.style.setProperty('text-align','center','important');}
var hc=c.querySelector('.hc-cnt');
if(hc){hc.style.setProperty('margin','0','important');}
var ic=c.querySelector('.ico');
if(ic&&hero){ic.style.setProperty('background','#fff','important');var sv=ic.querySelector('svg');if(sv)sv.style.setProperty('stroke','#234f5b','important');}
});
}
fixCards();setTimeout(fixCards,300);setTimeout(fixCards,1200);
fixIco();setTimeout(fixIco,300);setTimeout(fixIco,1200);
})();
;
(function(){
  var rep=function(h){return String(h).split('أخصائي جودة حياة أو المرشد الاجتماعي').join('المرشد الاجتماعي').replace(/المرشد: /g,'المرشد الاجتماعي'+': ')};
  var _si=sheetInner;sheetInner=function(){return rep(_si.apply(this,arguments))};
  var _ev=evSheet;evSheet=function(){return rep(_ev.apply(this,arguments))};
  var _js=jobSheet;jobSheet=function(){return rep(_js.apply(this,arguments))};
})();
;
(function(){
  try{
    if(saved&&saved.t_counselors&&String(saved.t_counselors).indexOf('أخصائي')>-1){saved.t_counselors='المرشد الاجتماعي';persist();}
  }catch(e){}
})();
;
(function(){
var M={'المرشدين':'المرشدات','مرشدين':'مرشدات','المرشد':'المرشدة','مرشد':'مرشدة','الاجتماعي':'الاجتماعية','اجتماعي':'اجتماعية','الأخصائي':'الأخصائية','أخصائي':'أخصائية','المدير المساعد':'المديرة المساعدة','مدير':'مديرة','المدير':'المديرة','المساعد':'المساعدة','مساعد':'مساعدة','المعلمين':'المعلمات','المعلم':'المعلمة','معلم':'معلمة','الطلاب':'الطالبات','طلاب':'طالبات','الطلبة':'الطالبات','طلبة':'طالبات','الطالب':'الطالبة','طالب':'طالبة','المستفيدين':'المستفيدات','المستفيدون':'المستفيدات','المستفيد':'المستفيدة','مستفيد':'مستفيدة','المسؤول':'المسؤولة','مسؤول':'مسؤولة','الموظفين':'الموظفات','الموظف':'الموظفة','موظف':'موظفة','المشرف':'المشرفة','مشرف':'مشرفة','المحاضر':'المحاضرة','المنفذ':'المنفذة','منفذ':'منفذة','المنظم':'المنظمة','الراعي':'الراعية','المعتمد':'المعتمدة','معتمد':'معتمدة','المتأخرين':'المتأخرات','المتأخر':'المتأخرة','متأخر':'متأخرة','متفوق':'متفوقة','المتفوق':'المتفوقة','المستقر':'المستقرة','مستقر':'مستقرة','المتحسن':'المتحسنة','متحسن':'متحسنة','المختص':'المختصة','مختص':'مختصة','ملتزم':'ملتزمة','المعنيين':'المعنيات','للبنين':'للبنات','يساهم':'تساهم','يتولى':'تتولى','يشارك':'تشارك','يتابع':'تتابع','يقوم':'تقوم'};
var keys=Object.keys(M).sort(function(a,b){return b.length-a.length});
var re=new RegExp('(^|[^\\u0621-\\u064A])('+keys.join('|')+')(?![\\u0621-\\u064A])','g');
function tx(s){return String(s).replace(re,function(m,p,w){return p+M[w]})}
var FEM=localStorage.getItem('athar-gender')==='female';
var pendingG=null;
function walk(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),list=[],n;while((n=w.nextNode())){var pn=n.parentNode;if(pn&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(pn.nodeName))continue;list.push(n)}list.forEach(function(t){var o=t.nodeValue,v=tx(o);if(v!==o)t.nodeValue=v})}
function attrs(){document.querySelectorAll('[placeholder]').forEach(function(el){var p=el.getAttribute('placeholder'),q=tx(p);if(q!==p)el.setAttribute('placeholder',q)})}
function run(){if(!FEM)return;walk();attrs()}
var pend=false;
var mo=new MutationObserver(function(){if(!FEM||pend)return;pend=true;setTimeout(function(){pend=false;run()},80)});
mo.observe(document.body,{childList:true,subtree:true,characterData:true});
var fb=document.querySelector('button[data-g="female"]');if(fb)fb.textContent='مدرسة للإناث';
var _fp=fxPrint;
fxPrint=function(t,b,f){if(FEM){t=tx(t);b=tx(b)}return _fp(t,b,f)};
document.addEventListener('click',function(e){
  var g=e.target.closest('[data-g]');if(g){pendingG=g.getAttribute('data-g');return}
  var b=e.target.closest('button');
  if(b&&pendingG&&b.textContent.indexOf('حفظ التغييرات')>-1){var want=pendingG;pendingG=null;if((localStorage.getItem('athar-gender')||'male')!==want){localStorage.setItem('athar-gender',want);setTimeout(function(){location.reload()},300)}}
},true);
if(FEM){run();setTimeout(run,300);setTimeout(run,1200);mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
})();
;
(function(){
  function fix(root){root.querySelectorAll('.gtbl td').forEach(function(td){if(td.textContent.trim()==='–'){td.textContent='لم يُدخل';td.style.color='#9aa3ab';td.style.fontSize='9px';}})}
  var pend=false;
  new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;fix(document)},60)}).observe(document.body,{childList:true,subtree:true,characterData:true});
  fix(document);
})();
;
(function(){
var KEY='athar-notices';
var BELL='<svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6.5 2 7.5H4c0-1 2-2.5 2-7.5z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')||[]}catch(e){return []}}
function store(L){try{localStorage.setItem(KEY,JSON.stringify(L));return true}catch(e){return false}}
function when(ts){return new Date(ts).toLocaleString('ar-BH',{timeZone:'Asia/Bahrain',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function share(n){var txt=n.t+'\n\nتاريخ الإرسال: '+when(n.at);if(navigator.share){navigator.share({text:txt}).catch(function(){});return}try{navigator.clipboard.writeText(txt).then(function(){toast('تم نسخ الرسالة، الصقها في المحادثة')},function(){toast('تعذّر النسخ')})}catch(e){toast('تعذّر النسخ')}}
function html(){var L=load();var list=L.length?L.map(function(n){return '<div class="nt-item"><p>'+esc(n.t)+'</p><small>تاريخ الإرسال: '+esc(when(n.at))+'</small><div class="nt-acts"><button class="b sm" data-nt="share" data-v="'+n.id+'">مشاركة</button><button class="b sm" data-nt="del" data-v="'+n.id+'">حذف</button></div></div>'}).join(''):'<p class="s-note" style="margin:0">لا توجد رسائل مرسلة بعد.</p>';return '<div class="s-head"><button class="s-circ" data-nt="close"><i><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></i>تراجع</button></div><div class="s-wrap"><div class="s-card"><div class="s-h"><h3>إشعارات للمرشدين</h3><small>'+L.length+' رسالة</small></div><p class="s-note">تُحفظ كل رسالة مع تاريخ إرسالها. الأداة تعمل على الجهاز دون خادم، لذلك تُرسل الرسالة بالمشاركة عبر واتساب أو البريد أو غيرهما.</p><span class="lbl">نص الرسالة</span><textarea id="ntText" rows="4" placeholder="اكتب الرسالة للمرشدين"></textarea><div class="row" style="margin-top:12px"><button class="b dark" data-nt="send">إرسال</button></div></div><div class="s-card"><div class="s-h"><h3>الرسائل المرسلة</h3><small>الأحدث أولاً</small></div>'+list+'</div></div>';}
function panel(){var p=document.getElementById('ntPanel');if(!p){p=document.createElement('div');p.id='ntPanel';p.className='forms';p.style.zIndex='96';document.body.appendChild(p);p.addEventListener('click',click)}return p}
function open(){var p=panel();p.innerHTML=html();p.classList.add('open');p.scrollTop=0}
function click(e){var b=e.target.closest('[data-nt]');if(!b)return;var a=b.dataset.nt,v=b.dataset.v;var p=panel();if(a==='close'){p.classList.remove('open');return}if(a==='send'){var t=(document.getElementById('ntText').value||'').trim();if(!t){toast('اكتب نص الرسالة أولاً');return}var n={id:String(Date.now()),t:t,at:Date.now()};var L=load();L.unshift(n);if(!store(L)){toast('تعذّر الحفظ');return}p.innerHTML=html();share(n);return}if(a==='share'){var r=load().filter(function(x){return x.id===v})[0];if(r)share(r);return}if(a==='del'){store(load().filter(function(x){return x.id!==v}));p.innerHTML=html();toast('تم الحذف');return}}
function mount(){var c=document.querySelector('.gen-card');if(!c||c.querySelector('.nt-bell'))return;c.style.position='relative';var b=document.createElement('button');b.className='nt-bell';b.setAttribute('aria-label','إشعارات المرشدين');b.innerHTML=BELL;b.onclick=open;c.appendChild(b)}
mount();setTimeout(mount,500);setTimeout(mount,1500);
})();
;
;
(function(){
  var box=null,lastPin=null;
  function esc2(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function rows(){return Object.keys(codes.map).map(function(pn){return {pn:pn,c:codes.map[pn]}}).sort(function(a,b){return a.c<b.c?-1:1})}
  function tbl(){
    var el=document.getElementById('codeSearch');var q=el?el.value.trim():'';
    var all=rows();
    var L=all.filter(function(r){return !q||r.pn.indexOf(q)>-1||r.c.indexOf(q)>-1});
    var body=L.length?L.map(function(r,i){var R=records.filter(function(x){return x.code===r.c});var last=R.map(function(x){return x.date||''}).sort().slice(-1)[0]||'—';return '<tr><td>'+(i+1)+'</td><td><b>'+esc2(r.c)+'</b></td><td>'+esc2(r.pn)+'</td><td>'+R.length+'</td><td>'+esc2(last)+'</td></tr>'}).join(''):'<tr><td colspan="5">'+(all.length?'لا توجد نتائج مطابقة':'لا توجد رموز بعد. تُولَّد تلقائياً عند كتابة رقم شخصي في أي استمارة.')+'</td></tr>';
    var t=document.getElementById('codeTbl');
    if(t)t.innerHTML='<div style="overflow-x:auto"><table class="gtbl"><tr><th>م</th><th>الرمز</th><th>الرقم الشخصي</th><th>عدد السجلات</th><th>آخر توثيق</th></tr>'+body+'</table></div><p class="s-note" style="margin:8px 0 0">إجمالي الرموز: '+all.length+'</p>';
  }
  function savePin(){
    var el=document.getElementById('newPinIn');var v=(el&&el.value||'').trim();
    if(!/^\d{4}$/.test(v)){toast('أدخل رمزاً من 4 أرقام');return}
    saved.pin=v;if(typeof draft!=='undefined'&&draft)draft.pin=v;persist();
    toast('تم حفظ الرمز السري على هذا المتصفح');paint(true);
  }
  function paint(force){
    if(!box)return;
    var hasPin=!!saved.pin;
    if(force||hasPin!==lastPin){
      lastPin=hasPin;
      var el=document.getElementById('codeSearch');var q=el?el.value:'';
      box.innerHTML=(hasPin?'':'<div style="background:#fffbef;border:1px solid #e9d8a6;border-radius:14px;padding:12px 14px;margin-bottom:12px"><b style="font-size:14px;color:#5b4a1d">أنشئ الرمز السري للطباعة</b><small style="display:block;font-size:12px;color:#7a6a3a;margin:4px 0 10px">رمز من 4 أرقام يُحفظ على هذا المتصفح، ويُطلب عند طباعة سجل الرموز.</small><div class="row"><input id="newPinIn" type="password" inputmode="numeric" maxlength="4" placeholder="4 أرقام" style="height:46px;border:1.5px solid #d9d4c8;border-radius:12px;padding:0 14px;font-size:15px;box-sizing:border-box"><button class="b dark" data-pinset="1">حفظ الرمز</button></div></div>')+'<input id="codeSearch" placeholder="ابحث بالرمز أو الرقم الشخصي" value="'+esc2(q)+'" style="width:100%;height:46px;border:1.5px solid #d9d4c8;border-radius:12px;padding:0 14px;font-size:15px;box-sizing:border-box;margin-bottom:10px"><div id="codeTbl"></div>';
    }
    tbl();
  }
  function build(){
    if(box)return;
    var cnt=document.getElementById('codeCount');if(!cnt)return;
    var anchor=cnt.closest('p')||cnt.parentNode;
    box=document.createElement('div');box.id='codeListBox';box.style.cssText='margin-top:14px';
    anchor.parentNode.insertBefore(box,anchor.nextSibling);
    box.addEventListener('input',function(e){if(e.target.id==='codeSearch')tbl()});
    box.addEventListener('click',function(e){if(e.target.closest('[data-pinset]'))savePin()});
    paint(true);
  }
  var _rc=refreshCodes;
  refreshCodes=function(){_rc();paint()};
  build();setTimeout(build,500);setInterval(function(){paint()},4000);
})();
;
(function(){
  var KEY='athar-roster';
  var XURL='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
  function ee(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function loadRoster(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return []}}
  function parseCSV(text){
    text=String(text).replace(/^﻿/,'');
    var lines=text.split(/\r?\n/).filter(function(l){return l.trim()});
    if(!lines.length)return [];
    var first=lines[0];
    var sep=first.split(';').length>first.split(',').length?';':',';
    return lines.map(function(l){return l.split(sep).map(function(c){return c.trim().replace(/^"|"$/g,'')})});
  }
  function readXlsx(buf){
    return new Promise(function(res,rej){
      function go(){try{var wb=window.XLSX.read(new Uint8Array(buf),{type:'array'});var ws=wb.Sheets[wb.SheetNames[0]];res(window.XLSX.utils.sheet_to_json(ws,{header:1,raw:false,defval:''}).map(function(r){return r.map(function(c){return String(c==null?'':c)})}))}catch(e){rej(e)}}
      if(window.XLSX){go();return}
      var s=document.createElement('script');s.src=XURL;s.onload=go;s.onerror=function(){rej(new Error('lib'))};document.head.appendChild(s);
    });
  }
  function normCode(c){c=String(c||'').trim();if(!c)return '';var yc=/^(\d{4})-(\d{1,4})$/.exec(c.replace(/\s/g,''));if(yc)return yc[1]+'-'+String(parseInt(yc[2],10)).padStart(4,'0');var m=/(\d+)\s*$/.exec(c);if(!m)return c;return 'ط-'+String(+m[1]).padStart(3,'0')}
  function count(){var el=document.getElementById('rosterCount');if(el)el.textContent='عدد الطلبة المرفوعين: '+loadRoster().length}
  function finish(rows){
    if(!rows.length){toast('الملف فارغ');return}
    var h=rows[0].map(function(x){return String(x)});
    var idx=function(w){return h.findIndex(function(c){return c.indexOf(w)>-1})};
    var iN=idx('اسم'),iP=idx('شخصي'),iC=idx('رمز'),iG=idx('الصف'),iK=idx('الفصل');
    if(iN<0||iP<0){toast('لم أجد عمودي اسم الطالب والرقم الشخصي في الصف الأول');return}
    var oldBy={};loadRoster().forEach(function(x){oldBy[x.pn]=x});
    var list=[];
    rows.slice(1).forEach(function(r){
      var nm=String(r[iN]||'').trim(),pn=String(r[iP]||'').trim();
      if(!nm&&!pn)return;
      list.push({name:nm,pn:pn,code:iC>=0?normCode(r[iC]):'',grade:iG>=0?String(r[iG]||'').trim():'',cls:iK>=0?String(r[iK]||'').trim():''});
    });
    var taken={};list.forEach(function(x){if(x.code)taken[x.code]=1});
    var n=1;
    function free(){while(n<=1500){var c='ط-'+String(n).padStart(3,'0');n++;if(!taken[c]){taken[c]=1;return c}}return ''}
    var over=false;
    list.forEach(function(x){if(!x.code){var prev=oldBy[x.pn];x.code=(prev&&prev.code)||free();if(!x.code)over=true}});
    if(over){toast('تجاوز عدد الطلبة 1500 رمزاً');return}
    localStorage.setItem(KEY,JSON.stringify(list));
    list.forEach(function(x){if(x.pn&&x.code)codes.map[x.pn]=x.code});
    var max=0;Object.keys(codes.map).forEach(function(k){var m=/(\d+)$/.exec(codes.map[k]);if(m)max=Math.max(max,+m[1])});
    codes.next=Math.max(codes.next||1,max+1);saveCodes();
    count();refreshCodes();toast('تم رفع '+list.length+' طالباً وتثبيت رموزهم');
  }
  function onFile(f){
    var rd=new FileReader();
    if(/\.xlsx?$/i.test(f.name)){
      rd.onload=function(){readXlsx(rd.result).then(finish,function(){toast('تعذّر قراءة الإكسل، احفظ الملف كـ CSV وارفعه')})};
      rd.readAsArrayBuffer(f);
    }else{
      rd.onload=function(){finish(parseCSV(rd.result))};
      rd.readAsText(f,'utf-8');
    }
  }
  function build(){
    if(document.getElementById('rosterBox'))return;
    var box=document.getElementById('codeListBox');if(!box)return;
    var rb=document.createElement('div');rb.id='rosterBox';rb.style.cssText='margin-top:14px;background:#fff;border:1.5px solid #cfdcdb;border-radius:14px;padding:12px 14px';
    rb.innerHTML='<b style="font-size:14px;color:#234f5b">كشف الطلبة</b><small style="display:block;font-size:12px;color:#6e7f83;margin:4px 0 10px">ارفع ملف الطلبة (اسم الطالب، الرقم الشخصي، الرمز). الرموز الموجودة لن تتغير عند الرفع من جديد.</small><label class="b dark" style="cursor:pointer;display:inline-block;margin:0">رفع ملف الطلبة<input type="file" accept=".csv,.xlsx,.xls" hidden id="rosterFile"></label><small id="rosterCount" style="margin-inline-start:10px;color:#6e7f83"></small>';
    box.parentNode.insertBefore(rb,box);
    rb.addEventListener('change',function(e){if(e.target.id==='rosterFile'&&e.target.files&&e.target.files[0]){onFile(e.target.files[0]);e.target.value=''}});
    count();
  }
  document.addEventListener('input',function(e){
    var t=e.target;
    if(!t||!t.dataset||t.dataset.fxIn!=='name')return;
    var roster=loadRoster(),v=String(t.value||'').trim();
    t.setAttribute('list','rosterNames');
    var dl=document.getElementById('rosterNames');
    if(!dl){dl=document.createElement('datalist');dl.id='rosterNames';document.body.appendChild(dl)}
    dl.innerHTML=v?roster.filter(function(x){return x.name.indexOf(v)>-1}).slice(0,20).map(function(x){return '<option value="'+ee(x.name)+'">'}).join(''):'';
    var hit=roster.filter(function(x){return x.name===v})[0];
    if(!hit||typeof fxState==='undefined'||!fxState.form)return;
    fxState.vals.pn=hit.pn;
    if(hit.grade)fxState.vals.grade=hit.grade;
    var pnIn=document.querySelector('[data-fx-in="pn"]');if(pnIn)pnIn.value=hit.pn;
    var gIn=document.querySelector('[data-fx-in="grade"]');if(gIn&&hit.grade)gIn.value=hit.grade;
    var pc=document.getElementById('pnCode');if(pc)pc.textContent='الرمز: '+(codes.map[hit.pn]||hit.code);
    var p=document.getElementById('fxPrev');if(p)p.innerHTML=sheetInner(fxState.form,fxState.vals,fxState.photo);
  });
  setTimeout(build,1000);setTimeout(build,2500);
})();
;
(function(){
  var H2P='https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.2/dist/html2pdf.bundle.min.js';
  var TBL_CSS='.tbl{border-collapse:collapse;width:100%}.tbl td,.tbl th{border:1px solid #999;padding:6px;text-align:center}';
  var PRINT_CSS='@page{size:A4;margin:0}html,body{margin:0!important;padding:0!important;background:#fff;direction:rtl}.a4p{box-shadow:none!important;page-break-after:always}.a4p:last-child{page-break-after:auto}.bottombar,.toast,#fx,#evf,.settings,.forms,.overlay,.drawer,.modal,.frame{display:none!important}';
  function ee(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function pageCss(){return Array.prototype.map.call(document.querySelectorAll('style'),function(s){return s.textContent}).join('\n')}
  function printHtml(title,body){
    var f=document.createElement('iframe');
    f.style.cssText='position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;visibility:hidden';
    document.body.appendChild(f);
    var d=f.contentDocument||f.contentWindow.document;
    d.open();d.write('<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>'+ee(title)+'</title><style>'+pageCss()+PRINT_CSS+TBL_CSS+'</style></head><body>'+body+'</body></html>');d.close();
    setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast('تعذّرت الطباعة')}setTimeout(function(){f.remove()},2000)},700);
  }
  function loadLib(){
    if(window.html2pdf)return Promise.resolve();
    return new Promise(function(res,rej){var s=document.createElement('script');s.src=H2P;s.onload=function(){res()};s.onerror=function(){rej(new Error('lib'))};document.head.appendChild(s)});
  }
  function pdfDownload(title,body,filename){
    toast('جارٍ إنشاء ملف PDF...');
    loadLib().then(function(){
      var box=document.createElement('div');
      box.style.cssText='position:fixed;left:-10000px;top:0;width:210mm;background:#fff;direction:rtl';
      box.innerHTML='<style>'+TBL_CSS+'</style>'+body;
      document.body.appendChild(box);
      return window.html2pdf().set({margin:0,filename:filename,image:{type:'jpeg',quality:0.95},html2canvas:{scale:2,useCORS:true},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'}}).from(box).save().then(function(){box.remove()},function(err){box.remove();throw err});
    }).then(function(){toast('تم تنزيل ملف PDF')},function(){toast('تعذّر إنشاء PDF، جرّب زر الطباعة')});
  }
  function recordsBody(){
    var rows=records.map(function(r){return '<tr><td>'+ee(r.code||'—')+'</td><td>'+ee(formName(r.form))+'</td><td>'+ee(r.date||'')+'</td><td>'+ee(r.name||'')+'</td><td>'+ee(r.status||'')+'</td></tr>'}).join('');
    return '<div class="a4p" style="padding:12mm;box-sizing:border-box"><h2>دفتر السجلات · '+ee(SCHOOL)+'</h2><table class="tbl"><tr><th>الرمز</th><th>الاستمارة</th><th>التاريخ</th><th>الاسم</th><th>الحالة</th></tr>'+rows+'</table></div>';
  }
  function codesBody(){
    var rows=Object.keys(codes.map).map(function(pn){return {c:codes.map[pn],pn:pn}}).sort(function(a,b){return a.c<b.c?-1:1}).map(function(r){return '<tr><td>'+ee(r.c)+'</td><td>'+ee(r.pn)+'</td></tr>'}).join('');
    return '<div class="a4p" style="padding:12mm;box-sizing:border-box"><h2>سجل رموز الطلاب · للمرشد وحده</h2><table class="tbl"><tr><th>الرمز</th><th>الرقم الشخصي</th></tr>'+rows+'</table></div>';
  }
  function pinOk(){
    var pb=document.getElementById('pinCheck');
    if(!saved.pin){toast('فعّل القفل برمز من 4 أرقام أولاً');return false}
    if(!pb||pb.value.trim()!==saved.pin){toast('الرمز السري غير صحيح');return false}
    pb.value='';return true;
  }
  fxPrint=function(title,body){printHtml(title,body)};
  recordsPrint=function(){if(!records.length){toast('لا توجد سجلات للطباعة');return}printHtml('دفتر السجلات',recordsBody())};
  printCodes=function(){
    if(!pinOk())return;
    if(!Object.keys(codes.map).length){toast('لا يوجد طلاب في السجل بعد');return}
    printHtml('سجل رموز الطلاب',codesBody());
    try{localStorage.setItem('athar-prints',String((parseInt(localStorage.getItem('athar-prints')||'0',10)||0)+1));refreshPrints()}catch(e){}
  };
  function addPdfButtons(){
    document.querySelectorAll('[data-fx="print"],[data-fx="printrecs"]').forEach(function(p){
      var n=p.nextElementSibling;if(n&&n.dataset.fx==='pdf')return;
      var b=document.createElement('button');b.className='b';b.dataset.fx='pdf';b.dataset.src=p.dataset.fx==='print'?'form':'records';b.textContent='تحميل PDF';
      p.parentNode.insertBefore(b,p.nextSibling);
    });
    document.querySelectorAll('button').forEach(function(p){
      if((p.textContent||'').trim()!=='طباعة سجل الرموز')return;
      var n=p.nextElementSibling;if(n&&n.dataset.src==='codes')return;
      var b=document.createElement('button');b.className='b';b.dataset.fx='pdf';b.dataset.src='codes';b.textContent='تحميل PDF';
      p.parentNode.insertBefore(b,p.nextSibling);
    });
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-fx="pdf"]');if(!b)return;
    e.preventDefault();e.stopPropagation();
    var s=b.dataset.src;
    if(s==='form'){if(fxState.form)pdfDownload(formName(fxState.form),sheetInner(fxState.form,fxState.vals,fxState.photo),'athar-form.pdf')}
    else if(s==='records'){if(!records.length){toast('لا توجد سجلات');return}pdfDownload('دفتر السجلات',recordsBody(),'athar-records.pdf')}
    else if(s==='codes'){if(!pinOk())return;if(!Object.keys(codes.map).length){toast('لا يوجد طلاب في السجل بعد');return}pdfDownload('سجل رموز الطلاب',codesBody(),'athar-codes.pdf')}
  },true);
  new MutationObserver(function(){addPdfButtons()}).observe(document.body,{childList:true,subtree:true});
  addPdfButtons();
})();
;
(function(){
  function removeGen(){
    var pn=document.getElementById('pnIn');if(pn)pn.remove();
    var co=document.getElementById('codeOut');if(co)co.remove();
    document.querySelectorAll('button[onclick*="addPN"]').forEach(function(b){b.remove()});
  }
  removeGen();setTimeout(removeGen,600);setTimeout(removeGen,2000);
})();
;
(function(){
  function swap(){
    document.querySelectorAll('.logo-min img').forEach(function(im){
      if(im.closest('.settings,.forms,.modal'))return;
      im.setAttribute('src','images/signature.png');
      im.removeAttribute('srcset');
      im.style.cssText+=';height:auto;width:min(260px,70%);max-height:110px;object-fit:contain;display:block;margin:12px auto 0;animation:none;transform:none;';
    });
  }
  swap();window.addEventListener('load',swap);setTimeout(swap,800);
})();
;
(function(){
  var RE=/فكر[ةه]\s*و\s*تصميم/;
  function sig(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
    var nodes=[];
    while(w.nextNode()){
      var n=w.currentNode;
      if(n.nodeValue && RE.test(n.nodeValue) && !(n.parentNode && n.parentNode.closest && n.parentNode.closest('script,style'))) nodes.push(n);
    }
    nodes.forEach(function(n){
      var parts=n.nodeValue.split(new RegExp(RE.source,'g'));
      var frag=document.createDocumentFragment();
      parts.forEach(function(p,i){
        if(i>0){
          var im=document.createElement('img');
          im.src='images/signature.png';
          im.alt='توقيع';
          im.style.cssText='height:44px;width:auto;vertical-align:middle;display:inline-block;margin:0 6px;';
          frag.appendChild(im);
        }
        if(p) frag.appendChild(document.createTextNode(p));
      });
      var host=n.parentNode;
      host.replaceChild(frag,n);
      if(host.textContent.length<300){
        host.style.textAlign='center';
        Array.prototype.forEach.call(host.childNodes,function(c){
          if(c.nodeType===3){c.nodeValue='';}
          else if(c.nodeType===1 && c.tagName!=='IMG' && !c.querySelector('img')){c.style.display='none';}
        });
      }
    });
  }
  sig();window.addEventListener('load',sig);setTimeout(sig,800);setTimeout(sig,2000);
})();
;
(function(){
  function rm(){
    document.querySelectorAll('#الأقسام .card,#الأقسام .fcard').forEach(function(c){
      if(/البطاقة التعريفية/.test(c.textContent)) c.remove();
    });
  }
  rm();window.addEventListener('load',rm);setTimeout(rm,800);setTimeout(rm,2000);
})();
;
(function(){
  function rmDiv(){
    document.querySelectorAll('#الأقسام *').forEach(function(e){
      if(e.children.length===0 && ['المراجع والأدوات','يوميات مرشد اجتماعي'].indexOf(e.textContent.trim())>-1){
        var p=e.parentElement;
        if(p && p.id!=='الأقسام' && !p.querySelector('.card,.fcard') && p.textContent.length<200){p.remove();}
        else{e.remove();}
      }
    });
  }
  rmDiv();window.addEventListener('load',rmDiv);setTimeout(rmDiv,800);setTimeout(rmDiv,2000);
})();
;
(function(){
  function hideMoved(){
    document.querySelectorAll('#الأقسام .card,#الأقسام .fcard').forEach(function(c){
      var t=c.textContent;
      if(t.indexOf('الوصف الوظيفي')>-1 || t.indexOf('التقويم الوزاري')>-1){c.style.setProperty('display','none','important');}
    });
  }
  /* الإخفاء الأصلي أُلغي: البطاقات تُعرض داخل الفواصل */
})();
;
(function(){
  function mv(){
    var g=document.querySelector('#الأقسام .grid');
    if(!g)return;
    ['التقويم الوزاري','الوصف الوظيفي'].forEach(function(k){
      var c=Array.prototype.find.call(g.children,function(x){return /card/.test(x.className) && x.textContent.indexOf(k)>-1;});
      if(c) g.insertBefore(c,g.firstChild);
    });
  }
  mv();window.addEventListener('load',mv);setTimeout(mv,800);setTimeout(mv,2000);
})();
;
(function(){
  var ITEMS=[['الوصف الوظيفي','الوصف الوظيفي للمرشد الاجتماعي'],['التقويم الوزاري','التقويم الوزاري ٦٠٢٦-٦٠٢٧']];
  function find(k){
    return Array.prototype.find.call(document.querySelectorAll('#الأقسام .card,#الأقسام .fcard'),function(x){return x.textContent.indexOf(k)>-1;});
  }
  function add(){
    var d=document.querySelector('.drawer');
    if(!d || d.dataset.extra)return;
    d.dataset.extra='1';
    ITEMS.forEach(function(it){
      var a=document.createElement('a');
      a.textContent=it[1];
      a.addEventListener('click',function(){
        d.classList.remove('open');
        var o=document.querySelector('.overlay');if(o)o.classList.remove('open');
        var c=find(it[0]);if(c)c.click();
      });
      d.appendChild(a);
      var c=find(it[0]);if(c)c.style.display='none';
    });
  }
  add();window.addEventListener('load',add);setTimeout(add,800);setTimeout(add,2000);
})();
;
(function(){
  function saveFile(name,text,type){
    try{
      var blob=new Blob([text],{type:type});
      var url=URL.createObjectURL(blob);
      var a=document.createElement('a');
      a.href=url;a.download=name;document.body.appendChild(a);a.click();
      setTimeout(function(){URL.revokeObjectURL(url);a.remove()},1500);
      return true;
    }catch(e){return false}
  }
  exportBackup=async function(){
    if(!saveFile('athar-backup.json',JSON.stringify(saved,null,2),'application/json')){toast('تعذّر حفظ الملف');return}
    try{localStorage.setItem('athar-last-backup',String(Date.now()))}catch(e){}
    toast('تم تنزيل النسخة الاحتياطية');
  };
  csvRecords=async function(){
    if(!records.length){toast('لا توجد سجلات للتصدير');return}
    if(!saveFile('athar-records.csv',recordsCSV(),'text/csv;charset=utf-8')){toast('تعذّر إنشاء الملف');return}
    toast('تم تنزيل ملف CSV');
  };
})();
;
(function(){
  var TYPES={html:'text/html;charset=utf-8',json:'application/json;charset=utf-8',csv:'text/csv;charset=utf-8',txt:'text/plain;charset=utf-8',md:'text/markdown;charset=utf-8'};
  function typeOf(name){var m=/\.([a-z0-9]+)$/i.exec(String(name||''));return (m&&TYPES[m[1].toLowerCase()])||'application/octet-stream'}
  function fileSave(o){
    var blob=new Blob([o.data],{type:typeOf(o.filename)});
    var url=URL.createObjectURL(blob);
    var a=document.createElement('a');
    a.href=url;a.download=o.filename||'athar-file';document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(url);a.remove()},1500);
    return Promise.resolve();
  }
  var base=window.claude||{};
  var origUse=base.use;
  window.claude=base;
  base.use=async function(name){
    if(name==='downloads')return {save:fileSave};
    return origUse?origUse.apply(base,arguments):null;
  };
})();
;
(function(){
  function fit(){
    var h=0;
    document.querySelectorAll('body *').forEach(function(el){
      var s=getComputedStyle(el);
      if(s.position==='fixed' && parseFloat(s.bottom)<=24){
        var r=el.getBoundingClientRect();
        if(r.height>0 && r.height<300){ h=Math.max(h, r.height+parseFloat(s.bottom||0)); }
      }
    });
    var ref=document.querySelector('.my-band')||document.querySelector('#الأقسام .grid');
    if(ref){
      var rr=ref.getBoundingClientRect();
      document.querySelectorAll('body *').forEach(function(el){
        var s=getComputedStyle(el);
        if(s.position==='fixed' && parseFloat(s.bottom)<=24 && el.getBoundingClientRect().height<300){
          el.style.setProperty('left',rr.left+'px','important');
          el.style.setProperty('right','auto','important');
          el.style.setProperty('width',rr.width+'px','important');
          el.style.setProperty('max-width','none','important');
          el.style.setProperty('transform','none','important');
        }
      });
    }
    document.body.style.paddingBottom=(h+28)+'px';
  }
  window.addEventListener('load',fit);
  window.addEventListener('resize',fit);
  setTimeout(fit,500);
  setTimeout(fit,2000);
  setInterval(fit,1500);
})();
;
(function(){
  var BANDS=[
    {t:'يوميات مرشد اجتماعي',titles:['استمارات العمل الإرشادي','التقارير والإحصاءات']}
  ];
  function wrapTx(c){
    if(c.querySelector(':scope > .my-tx'))return;
    var tx=document.createElement('div');tx.className='my-tx';
    [].slice.call(c.children).forEach(function(k){if(!k.classList.contains('ico')&&!k.classList.contains('frame'))tx.appendChild(k)});
    c.appendChild(tx);
  }
  function build(){
    var sec=document.getElementById('الأقسام');
    if(!sec)return;
    var g=sec.querySelector('.grid');
    if(!g)return;
    sec.querySelectorAll('.sec-band').forEach(function(b){var t=b.textContent||'';if(t.indexOf('يوميات')>-1||t.indexOf('المراجع')>-1)b.remove()});
    var cards=[].slice.call(sec.querySelectorAll('.card,.fcard')).filter(function(c){return !c.classList.contains('gen-card')});
    var last=g;
    BANDS.forEach(function(b,bi){
      var band=sec.querySelector('.my-band[data-band="'+bi+'"]');
      if(!band){
        band=document.createElement('div');band.className='my-band';band.setAttribute('data-band',bi);
        band.innerHTML='<div class="my-band-h">'+b.t+'</div><div class="my-band-g"></div>';
        last.parentNode.insertBefore(band,last.nextSibling);
      }else if(!band.querySelector('.my-band-h')){
        band.insertAdjacentHTML('afterbegin','<div class="my-band-h">'+b.t+'</div>');
      }
      last=band;
      var box=band.querySelector('.my-band-g');
      b.titles.forEach(function(t){
        var c=cards.filter(function(x){var h=x.querySelector('h3');return h&&h.textContent.indexOf(t)>-1})[0];
        if(!c)return;
        c.style.display='';
        if(c.parentNode!==box)box.appendChild(c);
        wrapTx(c);
      });
    });
    [].slice.call(sec.querySelectorAll('.card,.fcard')).forEach(function(c){var t=c.textContent||'';if(!c.closest('.my-band-g')||true){if(t.indexOf('التقويم الوزاري')>-1||t.indexOf('الوصف الوظيفي')>-1){c.style.display='none'}}});
    var crd=document.querySelector('.site-credit');if(crd&&sec&&crd.parentNode!==sec)sec.appendChild(crd);
    var hu=document.getElementById('heroUpd');if(hu){hu.textContent='آخر تحديث للأداة التوثيقية: الإصدار رقم 1 : 12-12-2026'}
    var b0el=sec.querySelector('.my-band[data-band="0"]');
    if(b0el&&!b0el.querySelector('.sec-pct')){var pe=document.createElement('div');pe.className='sec-pct';pe.innerHTML='<div class="hero-pct"><span>نسبة توثيق الشهر</span><div class="hero-bar"><i id="heroFill"></i></div><b id="heroPct">0%</b></div>';var bx=b0el.querySelector('.my-band-g');b0el.insertBefore(pe,bx)}
    var ctaC=sec.querySelector('.cta-card');var ctaBox=sec.querySelector('.my-band[data-band="0"] .my-band-g');
    if(ctaC&&ctaBox&&ctaC.parentNode!==ctaBox)ctaBox.insertBefore(ctaC,ctaBox.firstChild);
    if(ctaC&&!window.__ctaBound){window.__ctaBound=1;document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.cta-card');if(!t)return;e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();openEventForm()},true)}
    var navC=[].slice.call(sec.querySelectorAll('.nav-card'));navC.forEach(function(nc){if(nc.getAttribute('data-go')!=='set'&&ctaBox&&nc.parentNode!==ctaBox)ctaBox.appendChild(nc)});
    if(!window.__navBound){window.__navBound=1;document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.nav-card');if(!t)return;e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();var g=t.getAttribute('data-go');if(g==='rec'){openRecordsTab()}else if(g==='set'){openSettings()}else{openPerfTab()}},true)}
    if(ctaC){ctaC.style.setProperty('background','linear-gradient(135deg,#F2CD6B,#e0b14f)','important');ctaC.style.setProperty('border-color','#b8862b','important');ctaC.style.setProperty('color','#163740','important')}
    var fb=document.querySelector('.points-search.file-block');
    var b0=sec.querySelector('.my-band[data-band="0"] .my-band-g');
    if(fb&&b0){
      var fc=document.createElement('div');
      fc.className='card file-card';
      fc.innerHTML='<div class="ico" style="--c:#0F4C5C"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.2 1.6-2 3-2s2.4.8 3 2M14 10h4M14 14h3"/></svg></div>';
      var tx=document.createElement('div');tx.className='my-tx';
      while(fb.firstChild){tx.appendChild(fb.firstChild)}
      fc.appendChild(tx);
      b0.appendChild(fc);
      fb.remove();
    }
    var ff=g.querySelector('.fcard');if(ff)ff.remove();
    cards.forEach(function(c){if(c.parentNode===g)wrapTx(c)});
  }
  build();
  window.addEventListener('load',build);
  setTimeout(build,800);setTimeout(build,2000);
  setInterval(build,1500);
})();
;
(function(){
  var cache='';
  function text(){
    var ul=document.querySelector('.gen-ul');
    if(!ul)return '';
    return [].slice.call(ul.querySelectorAll('li')).map(function(li){return '- '+li.textContent.trim()}).join('\n');
  }
  function go(){
    var t=text();
    if(t)cache=t;
    var dr=document.getElementById('drawer');
    if(dr&&!dr.querySelector('[data-gi]')){
      var a=document.createElement('a');
      a.setAttribute('data-gi','1');
      a.textContent='التعليمات العامة';
      a.onclick=function(){closeDrawer();openInfo('التعليمات العامة',cache)};
      var last=dr.querySelector('a:last-of-type');
      dr.insertBefore(a,last?last.nextSibling:null);
    }
    var gc=document.querySelector('#الأقسام .gen-card');
    if(gc)gc.remove();
  }
  go();window.addEventListener('load',go);setTimeout(go,800);setTimeout(go,2000);
})();
;
(function(){
  var MAP=[
    ['استمارات العمل الإرشادي','استمارات جاهزة للتعبئة والاعتماد. على الحاسوب تُعبّأ الحقول والورقة معاً، وعلى الجوال تتنقل بين «تعديل» و«معاينة الورقة».'],
    ['التقارير والإحصاءات','عدد الاستمارات لكل نوع ونسب الحالات، وتتحدث تلقائياً مع كل سجل تحفظه.'],
    ['التقويم الوزاري','المناسبات والامتحانات والعطل مرتبة، وتظهر تنبيهات لكل موعد خلال 14 يوماً.'],
    ['الوصف الوظيفي للمرشد الاجتماعي','صفحة ثابتة، ومعها زر معاينة وزر طباعة A4 عند الحاجة.']
  ];
  var FILE_TXT='ابحث برمز الطالب مثل 2026-0001 لتظهر كل سجلاته، واضغط «عرض» لفتح أي منها.';
  function apply(){
    document.querySelectorAll('.drawer a').forEach(function(a){
      var t=a.textContent||'';
      if(t.indexOf('التقويم')>-1||t.indexOf('الوصف الوظيفي')>-1)a.remove();
    });
    document.querySelectorAll('#الأقسام .card,#الأقسام .fcard').forEach(function(c){
      var h=c.querySelector('h3');
      if(!h)return;
      var t=h.textContent.trim();
      MAP.forEach(function(m){
        if(t.indexOf(m[0])>-1){
          var p=c.querySelector('p');
          if(p&&p.textContent!==m[1])p.textContent=m[1];
        }
      });
    });
    var po=document.getElementById('perfOld');if(po)po.remove();
    var fp=document.querySelector('.file-head p');
    if(fp&&fp.textContent!==FILE_TXT)fp.textContent=FILE_TXT;
  }
  apply();window.addEventListener('load',apply);setTimeout(apply,1000);setInterval(apply,1500);
})();

/* موزّع الأحداث الموحد لـ data-fx (كان سلسلة استبدالات متتالية) */
function fxClick(e){return fxH6(e)}

function drawerItem(t){var a=[].slice.call(document.querySelectorAll('#drawer a')).filter(function(x){return x.textContent.trim()===t})[0];if(a)a.click()}

/* الإعدادات: فتح البطاقة عند الضغط على عنوانها فقط */
(function(){
  document.querySelectorAll('#settings .s-card:not(.ctr)').forEach(function(c){
    var h=c.querySelector(':scope>.s-h'); if(!h) return;
    h.addEventListener('click',function(e){ e.stopPropagation(); c.classList.toggle('open-card') });
  });
})();

/* الإعدادات: قائمة بطاقات مثل تبويب الخدمات، وكل بطاقة تفتح قسمها */
(function(){
  var GROUPS=[
    {k:'school',t:'المدرسة',tile:1,c:'#f0a7a7',ic:'<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',idx:[3,4,5,6]},
    {k:'safety',t:'الأمان',tile:1,c:'#dfe9b8',ic:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>',idx:[11]},
    {k:'data',t:'البيانات',tile:1,c:'#9fd6dc',ic:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',idx:[16,17,18]},
    {k:'guide',t:'دليل الاستخدام',ic:'<path d="M4 5c3-1 5 0 8 2 3-2 5-3 8-2v13c-3-1-5 0-8 2-3-2-5-3-8-2z"/>',idx:[8]},
    {k:'me',t:'حسابي والأداة',ic:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',idx:[9]},
    {k:'print',t:'الطباعة والسجلات',ic:'<rect x="6" y="3" width="12" height="6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',idx:[12,13,14]},
    {k:'about',t:'عن الأداة',ic:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',idx:[20,21]}
  ];
  var wrap,menu,back,kids=[],inited=false;
  function svg(p){return '<svg viewBox="0 0 24 24">'+p+'</svg>'}
  function init(){
    if(inited)return; inited=true;
    wrap=document.querySelector('#settings .s-wrap'); if(!wrap)return;
    kids=[].slice.call(wrap.children);
    if(kids[0])kids[0].classList.add('open-card');
    menu=document.createElement('div'); menu.id='setMenu';
    menu.innerHTML='<div class="sm-tiles">'+GROUPS.filter(function(g){return g.tile}).map(function(g){
        return '<button class="sm-tile" data-sv="'+g.k+'"><span class="sm-tc" style="background:'+g.c+'">'+svg(g.ic)+'</span>'+g.t+'</button>'}).join('')+
      '</div><div class="sm-grid">'+GROUPS.filter(function(g){return !g.tile}).map(function(g){
        return '<button class="sm-card" data-sv="'+g.k+'"><span class="sm-ic">'+svg(g.ic)+'</span>'+g.t+'</button>'}).join('')+'</div>';
    back=document.createElement('div'); back.id='setBack';
    back.innerHTML='<button class="b ghost" onclick="setView(null)">رجوع إلى الإعدادات</button><span id="setTitle"></span>';
    wrap.insertBefore(menu,kids[1]||null); wrap.insertBefore(back,kids[0]);
    menu.addEventListener('click',function(e){var b=e.target.closest('[data-sv]'); if(b)setView(b.getAttribute('data-sv'))});
  }
  window.setView=function(k){
    init(); if(!wrap)return;
    var g=k?GROUPS.filter(function(x){return x.k===k})[0]:null;
    var member={}; if(g)g.idx.forEach(function(i){member[i]=1});
    kids.forEach(function(e,i){
      var vis;
      if(e.classList.contains('gsec')) vis=false;
      else if(i===22) vis=true;                // زر الحفظ يبقى ظاهراً
      else if(!g) vis=(i===0);                 // في القائمة: شرح عام فقط
      else vis=!!member[i];
      e.style.display=vis?'':'none';
      if(g&&vis&&e.classList.contains('s-card'))e.classList.add('open-card');
    });
    menu.style.display=g?'none':'';
    wrap.classList.toggle('sv-detail',!!g);
    back.style.display=g?'':'none';
    document.getElementById('setTitle').textContent=g?g.t:'';
    var s=document.getElementById('settings'); if(s)s.scrollTop=0;
  };
  var _open=openSettings;
  openSettings=function(){ _open.apply(this,arguments); init(); setView(null); };
})();

/* ألوان بطاقات الواجهة: لون فاتح للخلفية وآخر للإطار والأيقونة */
(function(){
var PAL=[['#eef6f5','#234f5b'],['#fbf4e4','#a87a22'],['#eef1fb','#3b5bb0'],['#f3eefb','#7a4fb0'],['#eaf6ee','#2f8a5b'],['#fdeeee','#b84a4a'],['#fff4e8','#c96a1f'],['#e9f5fb','#2a7fa8']];
function paint(){
  document.querySelectorAll('.file-card').forEach(function(c){c.style.setProperty('display','none','important')});
  document.querySelectorAll('#الأقسام .grid>.card,#الأقسام .grid>.fcard').forEach(function(c,i){
    if(c.classList.contains('file-card')) return;
    var p=PAL[i%PAL.length];
    c.style.setProperty('background',p[0],'important');
    c.style.setProperty('border','1.5px solid '+p[1],'important');
    c.style.setProperty('color','#1d2b2f','important');
    var ic=c.querySelector('.ico');
    if(ic){ic.style.setProperty('background',p[1],'important');ic.style.setProperty('box-shadow','0 0 0 4px '+p[0]+',0 0 0 5px '+p[1],'important')}
  });
}
paint();setInterval(paint,1500);
})();

/* بطاقة ملف الطالب تظهر داخل تبويب سجلاتي بدلاً من الواجهة الرئيسية */
(function(){
  var _recBase=recordsView;
  recordsView=function(){return fileView()+_recBase()};
  var _paintBase=typeof paint==='function'?null:null;
})();

/* رموز السنة الدراسية: 2026-0001 لكل طالب جديد، والرموز القديمة تبقى كما هي */
function acadYear(){try{var y=localStorage.getItem('athar-year');return /^\d{4}$/.test(y||'')?y:'2026'}catch(e){return '2026'}}
function setYear(v){v=String(v||'').trim();if(!/^\d{4}$/.test(v)){toast('أدخل السنة من 4 أرقام، مثل 2026');return}try{localStorage.setItem('athar-year',v)}catch(e){}toast('السنة الدراسية للرموز: '+v)}
codeFor=function(pn){pn=String(pn||'').trim();if(!pn)return '';if(!codes.map[pn]){codes.map[pn]=acadYear()+'-'+String(codes.next).padStart(4,'0');codes.next++;saveCodes()}return codes.map[pn]};

/* رفع ملف الطلاب CSV: الصف، الاسم، الرقم الشخصي (اختياري). المفتاح = الرقم الشخصي إن وُجد وإلا الاسم */
function importStudents(input){
  var f=input.files&&input.files[0];if(!f)return;
  var r=new FileReader();
  r.onload=function(){
    try{
      var lines=String(r.result||'').replace(/^\uFEFF/,'').split(/\r?\n/);
      var added=0,skipped=0;
      lines.forEach(function(line){
        if(!line.trim())return;
        var c=line.split(/[,\t|]/).map(function(x){return x.trim().replace(/^"|"$/g,'')});
        if(/الصف|الاسم/.test(c[0]+c[1]))return;
        var name=c[1]||'',pn=c[2]||'';
        var key=pn||name;
        if(!key){skipped++;return}
        if(codes.map[key]){skipped++;return}
        codeFor(key);added++;
      });
      refreshCodes();
      toast('تم توليد '+added+' رمز جديد'+(skipped?'، وتخطّي '+skipped+' موجود أو فارغ':''));
    }catch(e){toast('تعذّر قراءة الملف')}
    input.value='';
  };
  r.readAsText(f);
}

/* الإشعارات العامة: تُضاف هنا وتُنشر مع الصفحة، وتظهر لكل من يفتح الأداة */
var NOTICES=[
  {t:Date.UTC(2026,11,11,12,33),text:'أهلاً بك في عالمنا الإرشادي "أثر"؛ جولة شيّقة وتوثيق يتكلم عن عملك المتقن 💕🌷'}
];
(function(){
  var list=NOTICES.slice().sort(function(x,y){return y.t-x.t});
  var SEEN='athar-notice-seen';
  var cnt,panel,lst;
  function esc2(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function seen(){try{return +localStorage.getItem(SEEN)||0}catch(e){return 0}}
  function fmt(t){try{return new Date(t).toLocaleString('ar-BH',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Bahrain'})}catch(e){return new Date(t).toLocaleString()}}
  function paintBell(){var s=seen(),u=list.filter(function(n){return n.t>s}).length;if(cnt){cnt.textContent=u>9?'9+':String(u);cnt.hidden=!u}}
  function renderList(){
    if(!lst)return;
    lst.innerHTML=list.length?list.map(function(n){return '<div class="np-item"><div class="np-d">'+esc2(fmt(n.t))+'</div><div class="np-t">'+esc2(n.text)+'</div></div>'}).join(''):'<p class="np-empty">لا توجد إشعارات حالياً.</p>';
  }
  window.openNotices=function(){if(!panel)return;cnt=document.getElementById('bellN');renderList();panel.hidden=false;try{localStorage.setItem(SEEN,String(Date.now()))}catch(e){}paintBell()};
  window.closeNotices=function(){if(panel)panel.hidden=true};
  function init(){cnt=document.getElementById('bellN');panel=document.getElementById('noticePanel');lst=document.getElementById('noticeList');paintBell()}
  init();
})();


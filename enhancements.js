(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,cls,html)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(html)n.innerHTML=html;return n;};
document.title='لعبة تعليمية | معهد الفنون الجميلة للبنين';
const home=$('#view-home'),hero=$('.hero',home||document);
if(home&&hero&&!$('.institution-banner',home)){
 const banner=el('div','institution-banner',`<span class="institution-directorate">مديرية تربية ديالى</span><h1>لعبة تعليمية لطلبة<br><strong>معهد الفنون الجميلة للبنين</strong></h1><p>تعلّم المهارات الفنية والتربوية من خلال التدريب والألعاب والتحديات التفاعلية.</p>`);
 hero.before(banner);
 const h=$('.hero-copy h1',hero);if(h)h.innerHTML='تعلّم، تدرّب، وأبدع<br><em>خطوة بعد خطوة</em>';
 const p=$('.hero-copy p',hero);if(p)p.textContent='اختر إحدى المهارات الثلاث، وابدأ بالتعلّم من خلال أنشطة عملية واختبارات قصيرة.';
 const e=$('.hero-copy .eyebrow',hero);if(e)e.textContent='مرحبًا بك في رحلتك التعليمية';
}
const bs=$('.brand strong');if(bs)bs.textContent='معهد الفنون الجميلة للبنين';
const bm=$('.brand small');if(bm)bm.textContent='مديرية تربية ديالى';
const fs=$('.footer-brand strong');if(fs)fs.textContent='لعبة المهارات التعليمية';
function credits(id,title,people){
 const section=document.getElementById(id),intro=$('.page-intro',section||document);
 if(!section||!intro||$('.section-credits',section))return;
 const card=el('aside','section-credits',`<div class="credits-mark" aria-hidden="true">✦</div><div class="credits-content"><h3>${title}</h3><div class="credits-people">${people.map(x=>`<div class="credit-person"><strong>${x[0]}</strong><span>${x[1]}</span></div>`).join('')}</div></div>`);
 intro.after(card);
}
credits('view-handwriting','تصميم البرنامج التعليمي',[['ايمان خلف مهدي','اختصاص علوم نفسية وتربوية']]);
credits('view-drawing','الإشراف العلمي والتخصصي – قسم الرسم',[
 ['أ.د أحلام فاضل مصلح','طرائق تدريس اللغة العربية'],
 ['م.م نادية ظاهر حسين النجار','فنون تشكيلية'],
 ['أ.م.د وليد علي حبيب','طرائق تدريس الفنية']
]);
credits('view-assessment','الإشراف العلمي والتخصصي – قسم القياس والتقويم',[['أ.د أحلام فاضل مصلح','طرائق تدريس اللغة العربية']]);

const practice=$('#practice-text'),guide=$('#paper-guide');
if(practice&&guide&&!$('#writing-mode')){
 const label=$('label[for="practice-text"]');if(label)label.textContent='الجملة التي ستتدرب عليها';
 const controls=el('div','writing-extra-controls',`
 <label class="field-label" for="writing-mode">نوع التدريب</label>
 <select id="writing-mode"><option value="letter">تدريب على حرف</option><option value="sentence" selected>تدريب على جملة</option></select>
 <div id="letter-choice-wrap" class="writing-control-sub hidden"><label class="field-label" for="practice-letter">اختر الحرف</label><select id="practice-letter"></select></div>
 <div class="writing-control-sub"><label class="field-label" for="writing-font-size">حجم الخط الإرشادي</label><select id="writing-font-size"><option value="32">صغير</option><option value="42" selected>متوسط</option><option value="54">كبير</option><option value="68">كبير جدًا</option></select></div>`);
 practice.after(controls);
 const mode=$('#writing-mode'),wrap=$('#letter-choice-wrap'),letter=$('#practice-letter'),size=$('#writing-font-size'),lab=$('label[for="practice-text"]');
 const alphabet=[...'ابتثجحخدذرزسشصضطظعغفقكلمنهويء'];
 const sentences=['العلم نورٌ والجهل ظلام','بالعلم نرتقي ونبني المستقبل','خطّي الجميل يعكس صبري','أحب القراءة والتعلّم','الفن مرآة الجمال والإبداع','بالصبر والمثابرة يتحقق النجاح'];
 alphabet.forEach(ch=>{const o=document.createElement('option');o.value=ch;o.textContent=ch;letter.appendChild(o);});
 function refresh(){
  const isLetter=mode.value==='letter';
  wrap.classList.toggle('hidden',!isLetter);practice.classList.toggle('hidden',isLetter);if(lab)lab.classList.toggle('hidden',isLetter);
  guide.textContent=isLetter?(letter.value||'ا'):(practice.value||sentences[0]);
  guide.classList.toggle('single-letter-guide',isLetter);
  guide.style.fontSize=(size.value||42)+'px';
 }
 practice.innerHTML='';sentences.forEach(s=>{const o=document.createElement('option');o.value=s;o.textContent=s;practice.appendChild(o);});
 practice.value=sentences[0];
 mode.addEventListener('change',refresh);letter.addEventListener('change',refresh);size.addEventListener('change',refresh);practice.addEventListener('change',refresh);refresh();
}
const phrase=$('#writing-challenge-phrase'),challenge=$('.challenge-card'),newBtn=$('#new-writing-challenge');
if(phrase&&challenge&&newBtn&&!$('#writing-challenge-mode')){
 const modeWrap=el('div','challenge-mode-wrap',`<label class="field-label" for="writing-challenge-mode">نوع الاختبار</label><select id="writing-challenge-mode"><option value="letter">اختبار الحروف</option><option value="sentence" selected>اختبار الجمل</option></select>`);
 const desc=$('p',challenge);if(desc)desc.after(modeWrap);
 const mode=$('#writing-challenge-mode'),alphabet=[...'ابتثجحخدذرزسشصضطظعغفقكلمنهويء'];
 const sentences=['النظام أساس النجاح','الأمانة طريق الثقة','من جدّ وجد','بالعلم والعمل تزدهر الحياة','الجمال في دقة التفاصيل'];
 function next(){
  const pool=mode.value==='letter'?alphabet:sentences;
  phrase.textContent=pool[Math.floor(Math.random()*pool.length)];
  phrase.classList.toggle('single-letter-guide',mode.value==='letter');
  const h=$('h2',challenge);if(h)h.textContent=mode.value==='letter'?'هل تستطيع كتابة الحرف؟':'هل تستطيع كتابة العبارة؟';
  const p=$('p',challenge);if(p)p.textContent=mode.value==='letter'?'اكتب الحرف الظاهر أمامك في لوحة الاختبار، ثم قيّم وضوحه وتناسقه.':'اكتب العبارة الظاهرة أمامك في لوحة الاختبار، ثم قيّم أداءك وفق المعايير الأربعة.';
 }
 newBtn.addEventListener('click',next);mode.addEventListener('change',next);next();
}
$$('.course-card').forEach((card,i)=>{card.classList.add('course-card-enhanced');const b=$('.round-arrow',card);if(b)b.setAttribute('aria-label',['افتح قسم الخط والتدريب على الحروف والجمل','افتح قسم الرسم والتصميم','افتح قسم القياس والتقويم'][i]||'افتح القسم');});
})();
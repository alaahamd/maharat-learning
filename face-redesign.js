(() => {
'use strict';
const root = document.getElementById('view-drawing');
if (!root || root.dataset.faceRedesign === 'ready') return;
root.dataset.faceRedesign = 'ready';
root.innerHTML = `
  <div class="face-course">
    <header class="face-course-head">
      <div class="face-kicker">قسم الرسم والتصميم · دروس تطبيقية</div>
      <h1>تعلم رسم وجه الإنسان</h1>
      <p>اتبع مراحل بناء الوجه بالتسلسل، من الشكل البيضاوي والخطوط الإرشادية إلى الملامح والتفاصيل النهائية. يمكنك الانتقال بين المراحل والتدرب بنفسك.</p>
    </header>

    <section class="face-credits" aria-label="الإشراف العلمي والتخصصي">
      <div class="face-credits-title">الإشراف العلمي والتخصصي</div>
      <div class="face-credit-list">
        <div><strong>أ.د أحلام فاضل مصلح</strong><span>طرائق تدريس اللغة العربية</span></div>
        <div><strong>م.م نادية ظاهر حسين النجار</strong><span>فنون تشكيلية</span></div>
        <div><strong>أ.م.د وليد علي حبيب</strong><span>طرائق تدريس الفنية</span></div>
      </div>
    </section>

    <section class="face-lesson-card">
      <div class="face-lesson-top">
        <div><span class="face-small-label">الدرس العملي</span><h2 id="face-step-title">المرحلة الأولى: رسم الشكل البيضاوي</h2></div>
        <div class="face-step-count" id="face-step-count">1 / 9</div>
      </div>
      <div class="face-progress"><span id="face-progress-fill"></span></div>
      <div class="face-layout">
        <div class="face-visual-wrap">
          <svg id="face-demo" viewBox="0 0 500 540" role="img" aria-label="رسم توضيحي تدريجي لمراحل رسم وجه الإنسان">
            <rect x="8" y="8" width="484" height="524" rx="24" fill="#fffdf9"/>
            <g class="face-layer" data-layer="1">
              <ellipse cx="250" cy="250" rx="132" ry="184" fill="#f4dfc9" fill-opacity=".25" stroke="#324a69" stroke-width="4"/>
            </g>
            <g class="face-layer" data-layer="2">
              <line x1="250" y1="52" x2="250" y2="442" stroke="#e06b57" stroke-width="2.5" stroke-dasharray="9 7"/>
              <text x="266" y="90" fill="#c25042" font-size="14">المحور العمودي</text>
            </g>
            <g class="face-layer" data-layer="3">
              <line x1="104" y1="218" x2="396" y2="218" stroke="#4384b8" stroke-width="2" stroke-dasharray="8 6"/>
              <line x1="120" y1="316" x2="380" y2="316" stroke="#4384b8" stroke-width="2" stroke-dasharray="8 6"/>
              <line x1="135" y1="370" x2="365" y2="370" stroke="#4384b8" stroke-width="2" stroke-dasharray="8 6"/>
              <text x="405" y="222" fill="#3977a8" font-size="13">العينان</text>
              <text x="405" y="320" fill="#3977a8" font-size="13">الأنف</text>
              <text x="405" y="374" fill="#3977a8" font-size="13">الفم</text>
            </g>
            <g class="face-layer" data-layer="4" fill="none" stroke="#263c59" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M158 204 Q183 184 219 204 Q188 231 158 204Z"/>
              <path d="M281 204 Q317 184 342 204 Q312 231 281 204Z"/>
              <ellipse cx="188" cy="205" rx="8" ry="12" fill="#324a69" stroke="none"/>
              <ellipse cx="312" cy="205" rx="8" ry="12" fill="#324a69" stroke="none"/>
              <path d="M157 185 Q185 171 220 184"/>
              <path d="M280 184 Q315 171 343 185"/>
              <g stroke="#d99b42" stroke-width="2.5" stroke-dasharray="5 5">
                <line x1="158" y1="244" x2="219" y2="244"/>
                <line x1="219" y1="244" x2="281" y2="244"/>
                <line x1="281" y1="244" x2="343" y2="244"/>
              </g>
              <g fill="#a36c27" stroke="none" font-size="12">
                <text x="184" y="261" text-anchor="middle">عين</text>
                <text x="250" y="261" text-anchor="middle">فراغ</text>
                <text x="312" y="261" text-anchor="middle">عين</text>
              </g>
            </g>
            <g class="face-layer" data-layer="5" fill="none" stroke="#263c59" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M250 225 Q246 273 230 303 Q250 319 270 303"/>
              <path d="M230 303 Q238 311 246 306 M254 306 Q263 311 270 303"/>
            </g>
            <g class="face-layer" data-layer="6" fill="none" stroke="#263c59" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M205 365 Q228 350 250 360 Q272 350 295 365 Q271 390 250 382 Q228 390 205 365Z"/>
              <path d="M214 366 Q250 374 286 366" stroke-width="2.5"/>
            </g>
            <g class="face-layer" data-layer="7" fill="none" stroke="#263c59" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M119 226 Q87 208 90 260 Q92 301 122 302"/>
              <path d="M381 226 Q413 208 410 260 Q408 301 378 302"/>
              <path d="M108 251 Q117 235 121 259 Q116 279 108 267"/>
              <path d="M392 251 Q383 235 379 259 Q384 279 392 267"/>
            </g>
            <g class="face-layer" data-layer="8" fill="none" stroke="#263c59" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M119 286 Q132 374 204 421 Q250 451 296 421 Q368 374 381 286" stroke-width="3.5"/>
              <path d="M204 421 Q250 438 296 421" stroke="#d99b42" stroke-width="2.5"/>
            </g>
            <g class="face-layer" data-layer="9" fill="none" stroke="#263c59" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M118 205 Q112 112 178 78 Q250 38 322 78 Q388 112 382 205"/>
              <path d="M120 160 Q165 105 210 105 M290 105 Q337 105 380 160" stroke-width="2.5"/>
              <path d="M122 286 Q135 350 154 377 M378 286 Q365 350 346 377" stroke-width="2"/>
              <path d="M172 434 Q250 458 328 434" stroke="#d99b42" stroke-width="2" stroke-dasharray="5 5"/>
            </g>
          </svg>
          <div class="face-visual-caption">رسم إرشادي توضيحي — تظهر العناصر تدريجيًا مع كل مرحلة</div>
        </div>
        <div class="face-instruction">
          <div class="face-stage-icon" id="face-stage-icon">✏️</div>
          <div class="face-small-label">ماذا تفعل في هذه المرحلة؟</div>
          <h3 id="face-stage-heading">ابدأ بالشكل الأساسي</h3>
          <p id="face-stage-description">ارسم شكلاً بيضاويًا طوليًا وخفيفًا؛ فهو يمثل البناء الأولي للوجه ويساعدك على تحديد حدوده.</p>
          <div class="face-tip" id="face-stage-tip">نصيحة: اجعل الخطوط الأولية خفيفة حتى يسهل تعديلها لاحقًا.</div>
          <div class="face-stage-nav">
            <button type="button" class="face-btn face-btn-light" id="face-prev" disabled>السابق</button>
            <button type="button" class="face-btn face-btn-primary" id="face-next">المرحلة التالية</button>
          </div>
        </div>
      </div>
      <div class="face-stage-list" id="face-stage-list" aria-label="مراحل رسم الوجه"></div>
    </section>

    <section class="face-rule-card">
      <div class="face-rule-symbol">⅓</div>
      <div><h3>قاعدة تناسب العينين المهمة</h3>
      <p><strong>المسافة بين العينين تساوي عرض عين ثالثة.</strong> أي أن عرض العين اليمنى والفراغ بين العينين وعرض العين اليسرى تكون متساوية تقريبًا في الرسم الأمامي المتوازن.</p>
      <div class="face-eye-measure" aria-label="عين ثم فراغ بعرض عين ثم عين"><span>العين الأولى</span><span>عرض عين ثالثة</span><span>العين الثانية</span></div></div>
    </section>

    <section class="face-practice-card">
      <div class="face-practice-head"><div><span class="face-small-label">طبّق بنفسك</span><h2>لوحة التدريب على الرسم</h2><p>ارسم فوق مساحة التدريب باستخدام إصبعك على الهاتف أو الفأرة على الحاسوب.</p></div></div>
      <div class="face-tools">
        <label>لون القلم <input type="color" id="face-pen-color" value="#243a58"></label>
        <label>سمك القلم <input type="range" id="face-pen-size" min="1" max="18" value="4"></label>
        <button type="button" class="face-btn face-btn-light" id="face-eraser">ممحاة</button>
        <button type="button" class="face-btn face-btn-light" id="face-clear">مسح اللوحة</button>
        <button type="button" class="face-btn face-btn-primary" id="face-download">حفظ الرسم</button>
      </div>
      <canvas id="face-draw-canvas" width="900" height="600" aria-label="مساحة رسم الطالب"></canvas>
      <div class="face-practice-foot">ابدأ برسم البيضاوي والمحور العمودي والخطوط الإرشادية، ثم أكمل الملامح مع مراعاة التناسب.</div>
    </section>

    <section class="face-quiz-card">
      <div class="face-small-label">اختبر فهمك</div><h2>اختبار مراحل رسم الوجه</h2>
      <p>أجب عن الأسئلة القصيرة للتأكد من فهم خطوات البناء والتناسب.</p>
      <div id="face-quiz-area"></div>
      <div class="face-quiz-result" id="face-quiz-result" aria-live="polite"></div>
      <button type="button" class="face-btn face-btn-primary" id="face-quiz-restart">إعادة الاختبار</button>
    </section>
  </div>
`;

const stages = [
 {title:'المرحلة الأولى: رسم الشكل البيضاوي',heading:'ابدأ بالشكل الأساسي',desc:'ارسم شكلاً بيضاويًا طوليًا وخفيفًا؛ فهو يمثل البناء الأولي للوجه ويساعدك على تحديد حدوده الخارجية.',tip:'اجعل الخطوط الأولية خفيفة حتى يسهل تعديلها لاحقًا.',icon:'🥚'},
 {title:'المرحلة الثانية: تحديد المحور العمودي',heading:'قسّم الوجه إلى نصفين متساويين',desc:'ارسم محورًا عموديًا يمر بمنتصف الشكل البيضاوي من الأعلى إلى الأسفل. يساعدك هذا المحور على توزيع الملامح بصورة متوازنة.',tip:'تأكد أن المحور يمر بمنتصف البيضاوي تمامًا.',icon:'↕️'},
 {title:'المرحلة الثالثة: رسم الخطوط الأفقية الإرشادية',heading:'حدّد مواقع الملامح',desc:'أضف خطوطًا أفقية إرشادية لتحديد مواقع العينين والأنف والفم. استخدمها كعلامات تنظيمية قبل رسم التفاصيل.',tip:'لا تضغط بالقلم على هذه الخطوط؛ فهي خطوط مساعدة قابلة للمسح.',icon:'📏'},
 {title:'المرحلة الرابعة: رسم العينين والحاجبين',heading:'ارسم العينين وراعِ التناسب',desc:'حدد شكل العينين والحاجبين على خط العينين، ووزّع العينين حول المحور العمودي مع الحفاظ على التماثل.',tip:'قاعدة أساسية: المسافة بين العينين تساوي عرض عين ثالثة.',icon:'👁️'},
 {title:'المرحلة الخامسة: رسم الأنف',heading:'حدّد موقع الأنف وحجمه',desc:'ارسم الأنف على المحور العمودي، مستفيدًا من الخط الأفقي الإرشادي المخصص له. ابدأ بتحديد طرف الأنف وجناحيه برسم خفيف.',tip:'حافظ على وقوع الأنف في منتصف الوجه، ووازن حجمه مع العينين.',icon:'〰️'},
 {title:'المرحلة السادسة: تحديد شكل الفم',heading:'ارسم الفم وعلاقته بالأنف والذقن',desc:'ارسم الفم على الخط الإرشادي الخاص به، وراعِ عرض الفم وموقعه بالنسبة إلى الأنف والذقن.',tip:'قارن المسافات بين قاعدة الأنف والفم والذقن قبل تثبيت الشكل النهائي.',icon:'👄'},
 {title:'المرحلة السابعة: رسم الأذنين',heading:'حدّد موضع الأذنين',desc:'ارسم الأذنين على جانبي الرأس، مع مراعاة التوازن بينهما وارتباط موضعهما بمستوى العينين والأنف.',tip:'اجعل الأذنين متقاربتين في الحجم والارتفاع على جانبي الوجه.',icon:'👂'},
 {title:'المرحلة الثامنة: تحديد الفك والذقن',heading:'أكمل الشكل الخارجي للوجه',desc:'حدّد جانبي الفك واتجاههما نحو الذقن، ثم راجع استدارة الوجه وتناسق حدوده الخارجية.',tip:'تأكد من اتصال جانبي الفك بالذقن بسلاسة ومن دون زوايا حادة غير مقصودة.',icon:'▽'},
 {title:'المرحلة التاسعة: إضافة الشعر والتفاصيل التعبيرية',heading:'أتمم الرسم بالتفاصيل النهائية',desc:'أضف الشعر والتفاصيل التعبيرية والخطوط النهائية، ثم امسح خطوط البناء الزائدة بعد التأكد من صحة التناسب.',tip:'راجع التوازن العام للوجه قبل تظليل الرسم أو تلوينه.',icon:'✨'}
];
const quiz = [
 {q:'ما الشكل الذي نبدأ به رسم الوجه؟',a:['مربع','شكل بيضاوي','مثلث'],correct:1,why:'نبدأ بالشكل البيضاوي لأنه يحدد البناء العام للوجه.'},
 {q:'ما وظيفة المحور العمودي؟',a:['تقسيم الوجه إلى نصفين متساويين','تحديد طول الشعر','تحديد عرض الفم'],correct:0,why:'يمر المحور العمودي بمنتصف الوجه ليساعد على توزيع الملامح بشكل متوازن.'},
 {q:'كم يبلغ الفراغ المناسب بين العينين تقريبًا؟',a:['نصف عرض عين','عرض عين ثالثة','عرض عينين'],correct:1,why:'المسافة بين العينين تساوي تقريبًا عرض عين واحدة إضافية.'},
 {q:'أين يُرسم الأنف في البناء الأمامي؟',a:['على المحور العمودي','خارج حدود الوجه','على مستوى الحاجبين'],correct:0,why:'يوضع الأنف على المحور العمودي مع الاستفادة من خطه الأفقي الإرشادي.'},
 {q:'متى نضيف الشعر والتفاصيل التعبيرية؟',a:['قبل رسم البيضاوي','بعد بناء الملامح وتحديد الفك والذقن','قبل تحديد المحور'],correct:1,why:'تأتي التفاصيل النهائية بعد بناء الوجه وتحديد الملامح الأساسية.'}
];
let current=0, quizIndex=0, score=0, answered=false;
const $=id=>document.getElementById(id);
const $all=sel=>[...root.querySelectorAll(sel)];
function setStage(n){
 current=Math.max(0,Math.min(stages.length-1,n));
 const s=stages[current];
 $('face-step-title').textContent=s.title;
 $('face-step-count').textContent=(current+1)+' / '+stages.length;
 $('face-stage-heading').textContent=s.heading;
 $('face-stage-description').textContent=s.desc;
 $('face-stage-tip').textContent=s.tip;
 $('face-stage-icon').textContent=s.icon;
 $('face-progress-fill').style.width=((current+1)/stages.length*100)+'%';
 $all('.face-layer').forEach(g=>{g.style.display=Number(g.dataset.layer)<=current+1?'':'none';});
 $('face-prev').disabled=current===0;
 $('face-next').textContent=current===stages.length-1?'الانتقال إلى الاختبار':'المرحلة التالية';
 $all('.face-stage-jump').forEach((b,i)=>{b.classList.toggle('active',i===current);b.setAttribute('aria-current',i===current?'step':'false');});
}
const stageList=$('face-stage-list');
stages.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='face-stage-jump';b.textContent=(i+1)+'. '+s.title.replace('المرحلة '+['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة'][i]+': ','');b.addEventListener('click',()=>setStage(i));stageList.appendChild(b);});
$('face-prev').addEventListener('click',()=>setStage(current-1));
$('face-next').addEventListener('click',()=>{if(current<stages.length-1)setStage(current+1);else $('face-quiz-area').scrollIntoView({behavior:'smooth',block:'center'});});
setStage(0);

const canvas=$('face-draw-canvas'),ctx=canvas.getContext('2d');
ctx.lineCap='round';ctx.lineJoin='round';
let drawing=false,eraser=false,last=null;
function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};}
canvas.addEventListener('pointerdown',e=>{drawing=true;last=point(e);canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drawing)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.strokeStyle=eraser?'#ffffff':$('face-pen-color').value;ctx.lineWidth=Number($('face-pen-size').value)*(canvas.width/canvas.getBoundingClientRect().width);ctx.stroke();last=p;});
function stop(){drawing=false;last=null;}
canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);canvas.addEventListener('lostpointercapture',stop);
$('face-eraser').addEventListener('click',()=>{eraser=!eraser;$('face-eraser').textContent=eraser?'إلغاء الممحاة':'ممحاة';});
$('face-clear').addEventListener('click',()=>ctx.clearRect(0,0,canvas.width,canvas.height));
$('face-download').addEventListener('click',()=>{const a=document.createElement('a');a.download='تدريب-رسم-الوجه.png';a.href=canvas.toDataURL('image/png');a.click();});

function renderQuiz(){
 const area=$('face-quiz-area');area.innerHTML='';
 if(quizIndex>=quiz.length){$('face-quiz-result').textContent='نتيجتك: '+score+' من '+quiz.length+'. '+(score>=4?'أحسنت! أتقنت أساسيات بناء الوجه.':'واصل التدريب، ثم أعد الاختبار لتحسين نتيجتك.');$('face-quiz-restart').style.display='inline-flex';return;}
 $('face-quiz-restart').style.display='none';answered=false;
 const q=quiz[quizIndex];const card=document.createElement('div');card.className='face-question';
 const count=document.createElement('div');count.className='face-question-count';count.textContent='السؤال '+(quizIndex+1)+' من '+quiz.length;
 const title=document.createElement('h3');title.textContent=q.q;card.append(count,title);
 q.a.forEach((a,i)=>{const b=document.createElement('button');b.type='button';b.className='face-answer';b.textContent=a;b.addEventListener('click',()=>{if(answered)return;answered=true;const ok=i===q.correct;if(ok)score++;b.classList.add(ok?'correct':'wrong');[...card.querySelectorAll('.face-answer')].forEach((x,j)=>{x.disabled=true;if(j===q.correct)x.classList.add('correct');});const feed=document.createElement('p');feed.className='face-answer-feedback';feed.textContent=(ok?'إجابة صحيحة. ':'الإجابة الصحيحة: '+q.a[q.correct]+'. ')+q.why;card.appendChild(feed);const next=document.createElement('button');next.type='button';next.className='face-btn face-btn-primary';next.textContent=quizIndex===quiz.length-1?'عرض النتيجة':'السؤال التالي';next.addEventListener('click',()=>{quizIndex++;renderQuiz();});card.appendChild(next);});card.appendChild(b);});
 area.appendChild(card);
}
$('face-quiz-restart').addEventListener('click',()=>{quizIndex=0;score=0;$('face-quiz-result').textContent='';renderQuiz();});
$('face-quiz-result').textContent='';renderQuiz();
})();
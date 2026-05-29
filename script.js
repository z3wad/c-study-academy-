
document.addEventListener
("contextmenu", e =>{
  e.preventDefault();
  alert("right click n disabled");
})
document.addEventListener("keydown",
  e=>{
    if(e.key === "F12")
    {
      e.preventDefault();
      alert("F12 disabled")
    }
  }
)
/* ─── DATA ─── */
const TOPICS = [
  {id:1,icon:'🔤',title:'مقدمة في C#',lvl:'b',
   desc:'التعرف على لغة C# ومميزاتها واستخداماتها في تطوير البرامج.',
   code:`using System;

class Hello {
    static void Main(string[] args) {
        Console.WriteLine("مرحباً بالعالم!");
        Console.ReadLine();
    }
}`},
  {id:2,icon:'📦',title:'أنواع البيانات والمتغيرات',lvl:'b',
   desc:'أنواع int, double, string, bool, char وكيفية تعريف المتغيرات واستخدامها.',
   code:`int age = 20;
double gpa = 3.75;
string name = "أحمد";
bool isStudent = true;
char grade = 'A';

Console.WriteLine($"الاسم: {name}، العمر: {age}");
Console.WriteLine($"المعدل: {gpa}");`},
  {id:3,icon:'🔀',title:'الجمل الشرطية',lvl:'b',
   desc:'استخدام if/else وswitch للتحكم في تدفق البرنامج.',
   code:`int score = 85;
if      (score >= 90) Console.WriteLine("ممتاز");
else if (score >= 80) Console.WriteLine("جيد جداً");
else if (score >= 70) Console.WriteLine("جيد");
else                  Console.WriteLine("راسب");

string day = "Monday";
switch (day) {
    case "Monday": Console.WriteLine("الإثنين"); break;
    default:       Console.WriteLine("يوم آخر");  break;
}`},
  {id:4,icon:'🔁',title:'الحلقات التكرارية',lvl:'b',
   desc:'for, while, do-while, foreach — التكرار والمرور على مجموعات.',
   code:`for (int i = 1; i <= 5; i++)
    Console.WriteLine($"رقم {i}");

int n = 10;
while (n > 0) { Console.Write(n + " "); n -= 2; }

string[] fruits = {"تفاح","برتقال","عنب"};
foreach (string f in fruits)
    Console.WriteLine(f);`},
  {id:5,icon:'📋',title:'المصفوفات',lvl:'b',
   desc:'المصفوفات أحادية وثنائية الأبعاد وعمليات البحث والفرز.',
   code:`int[] grades = {90, 85, 92, 78, 88};
Console.WriteLine($"العدد: {grades.Length}");

double sum = 0;
foreach(int g in grades) sum += g;
Console.WriteLine($"المعدل: {sum/grades.Length:F1}");

int[,] matrix = { {1,2,3}, {4,5,6} };
Console.WriteLine(matrix[0, 1]); // 2`},
  {id:6,icon:'🧩',title:'الدوال والتوابع',lvl:'m',
   desc:'تعريف الدوال مع المعاملات، قيم الإرجاع، والمعاملات الاختيارية.',
   code:`static int Add(int a, int b) => a + b;

static void Greet(string name, string msg = "مرحبا") {
    Console.WriteLine($"{msg} {name}!");
}

static (int min, int max) MinMax(int[] arr)
    => (arr.Min(), arr.Max());

// الاستدعاء
int result = Add(10, 20);          // 30
Greet("سارة");                      // مرحبا سارة!
var (mn, mx) = MinMax(new[]{3,1,5}); // 1, 5`},
  {id:7,icon:'🏛️',title:'البرمجة الكائنية OOP',lvl:'m',
   desc:'التغليف والوراثة والتعددية الشكلية والاستخلاص.',
   code:`class Animal {
    public string Name { get; set; }
    public virtual void Speak() =>
        Console.WriteLine($"{Name} يصدر صوتاً");
}

class Dog : Animal {
    public override void Speak() =>
        Console.WriteLine($"{Name}: هاو هاو!");
}

Dog d = new Dog { Name = "ريكس" };
d.Speak(); // ريكس: هاو هاو!`},
  {id:8,icon:'🔗',title:'الواجهات Interfaces',lvl:'m',
   desc:'تعريف العقود البرمجية وتطبيق الواجهات على الفئات.',
   code:`interface IShape {
    double Area();
    double Perimeter();
}

class Circle : IShape {
    public double R;
    public double Area()      => Math.PI * R * R;
    public double Perimeter() => 2 * Math.PI * R;
}

IShape s = new Circle { R = 5 };
Console.WriteLine($"المساحة: {s.Area():F2}");`},
  {id:9,icon:'⚠️',title:'معالجة الأخطاء',lvl:'m',
   desc:'try/catch/finally والاستثناءات المخصصة لإدارة الأخطاء.',
   code:`try {
    int[] arr = new int[3];
    arr[5] = 10; // خطأ!
} catch (IndexOutOfRangeException e) {
    Console.WriteLine($"خطأ: {e.Message}");
} finally {
    Console.WriteLine("finally يعمل دائماً");
}

static int Divide(int a, int b) {
    if (b == 0) throw new DivideByZeroException();
    return a / b;
}`},
  {id:10,icon:'📂',title:'التجميعات Collections',lvl:'m',
   desc:'List, Dictionary, HashSet وعمليات CRUD عليها.',
   code:`List<string> names = new() {"علي","هند","سامي"};
names.Add("ريم");
names.Remove("هند");

Dictionary<string,int> scores = new();
scores["علي"]  = 90;
scores["سامي"] = 85;

foreach(var kvp in scores)
    Console.WriteLine($"{kvp.Key}: {kvp.Value}");

var top = scores.Where(x => x.Value > 87).ToList();`},
  {id:11,icon:'🔍',title:'LINQ',lvl:'a',
   desc:'Language Integrated Query — استعلامات قوية على مجموعات البيانات.',
   code:`int[] nums = {1,2,3,4,5,6,7,8,9,10};

var evens = nums.Where(n => n % 2 == 0)
                .OrderByDescending(n => n);

var sumOddSq = nums.Where(n => n % 2 != 0)
                   .Select(n => n * n)
                   .Sum();

var people = new[] {
    new { Name="أحمد", City="عمّان" },
    new { Name="سارة", City="إربد"  }
};
var byCity = people.GroupBy(p => p.City);`},
  {id:12,icon:'⚡',title:'Async / Await',lvl:'a',
   desc:'البرمجة غير المتزامنة بـ async/await وTask لتحسين الأداء.',
   code:`using System.Net.Http;

static async Task<string> FetchAsync(string url) {
    using HttpClient client = new();
    return await client.GetStringAsync(url);
}

static async Task Main() {
    Console.WriteLine("جارٍ جلب البيانات...");
    string data = await FetchAsync("https://api.example.com");
    Console.WriteLine("تم!");

    // انتظار متوازٍ
    await Task.WhenAll(Task.Delay(1000), Task.Delay(2000));
}`}
];

const QUESTIONS = [
  {q:'ما نوع البيانات المناسب لتخزين رقم صحيح في C#؟', opts:['double','string','int','bool'], ans:2, exp:'int للأرقام الصحيحة كـ 1، -5، 100.'},
  {q:'الجملة الصحيحة لطباعة نص على الشاشة في C#؟', opts:['print("مرحبا")','Console.WriteLine("مرحبا")','echo("مرحبا")','System.out.println("مرحبا")'], ans:1, exp:'C# تستخدم Console.WriteLine() لطباعة نص مع سطر جديد.'},
  {q:'ما ناتج: int x = 10 / 3 في C#؟', opts:['3.33','3','4','خطأ وقت التشغيل'], ans:1, exp:'قسمة int على int تعطي int، الكسر يُحذف: 10/3 = 3.'},
  {q:'أي منها حلقة for صحيحة في C#؟', opts:['for i in range(5):','for (int i=0; i<5; i++)','loop i from 1 to 5','repeat 5 times'], ans:1, exp:'البنية: for (تهيئة; شرط; تحديث) { ... }'},
  {q:'ماذا تعني OOP؟', opts:['Only One Program','Object Oriented Programming','Output Of Process','Online Open Platform'], ans:1, exp:'OOP = Object-Oriented Programming = البرمجة الكائنية التوجه.'},
  {q:'الكلمة المفتاحية لتعريف فئة في C#؟', opts:['object','define','class','type'], ans:2, exp:'نكتب: class MyClass { } لتعريف فئة.'},
  {q:'أي نوع يخزن true أو false فقط؟', opts:['int','char','string','bool'], ans:3, exp:'bool (Boolean) له قيمتان فقط: true أو false.'},
  {q:'ما وظيفة try/catch؟', opts:['تكرار الكود','معالجة الأخطاء والاستثناءات','تعريف الدوال','إنشاء الكائنات'], ans:1, exp:'try/catch يلتقط الاستثناءات ويمنع توقف البرنامج.'},
  {q:'ما قيمة "Hello".Length في C#؟', opts:['6','5','4','خطأ'], ans:1, exp:'"Hello" = 5 أحرف، لذا Length = 5.'},
  {q:'كيف تُعرّف قائمة ديناميكية في C#؟', opts:['int[] list = new int[5]','List<int> list = new()','dynamic list = []','ArrayList list[]'], ans:1, exp:'List<T> مجموعة ديناميكية تنمو تلقائياً، الأكثر استخداماً.'}
];

const RESOURCES = [
  {icon:'🌐',type:'موقع',title:'Microsoft Docs — C#',tag:'رسمي',desc:'التوثيق الرسمي من مايكروسوفت لجميع مواضيع C#.',link:'https://learn.microsoft.com/dotnet/csharp/'},
  {icon:'🌐',type:'موقع',title:'W3Schools C#',tag:'مبتدئ',desc:'شرح مبسط مع أمثلة تفاعلية مثالية للمبتدئين.',link:'https://www.w3schools.com/cs/'},
  {icon:'🌐',type:'موقع',title:'.NET Fiddle',tag:'تفاعلي',desc:'بيئة C# في المتصفح بدون تثبيت.',link:'https://dotnetfiddle.net/'},
  {icon:'🎬',type:'فيديو',title:'Programming with Mosh',tag:'يوتيوب',desc:'دورة C# شاملة بالإنجليزية مع شرح واضح.',link:'https://www.youtube.com/c/programmingwithmosh'},
  {icon:'🎬',type:'فيديو',title:'Elzero Web School',tag:'عربي',desc:'شرح C# بالعربية بأسلوب سلس ومنهجية واضحة.',link:'https://www.youtube.com/@ElzeroWebSchool'},
  {icon:'📗',type:'كتاب',title:'C# in Depth — Jon Skeet',tag:'متقدم',desc:'من أفضل الكتب لتعلم C# بعمق.'},
  {icon:'📗',type:'كتاب',title:'Head First C#',tag:'مبتدئ',desc:'كتاب تفاعلي ممتع مثالي للبداية مع C#.'},
  {icon:'🛠',type:'أداة',title:'Visual Studio Community',tag:'IDE',desc:'بيئة تطوير مجانية من مايكروسوفت — الأقوى لـ C#.',link:'https://visualstudio.microsoft.com/'},
  {icon:'🛠',type:'أداة',title:'VS Code + C# Extension',tag:'IDE',desc:'محرر خفيف مع إضافة C# للتطوير السريع.',link:'https://code.visualstudio.com/'},
  {icon:'🌐',type:'موقع',title:'LeetCode',tag:'تدريب',desc:'تحديات برمجية بـ C# لتقوية مهارات حل المسائل.',link:'https://leetcode.com/'},
  {icon:'🌐',type:'موقع',title:'Exercism — C# Track',tag:'تدريب',desc:'تمارين C# مع مراجعة من المجتمع.',link:'https://exercism.org/tracks/csharp'},
  {icon:'🎬',type:'فيديو',title:'IAmTimCorey on YouTube',tag:'يوتيوب',desc:'دروس C# متقدمة وأفضل الممارسات.',link:'https://www.youtube.com/c/IAmTimCorey'},
];

/* ─── NAVIGATION ─── */
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.page === page));
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({top:0, behavior:'smooth'});

  if (page === 'home')      initHome();
  if (page === 'topics')    renderTopics('all');
  if (page === 'progress')  renderProgress();
  if (page === 'resources') renderResources();
  if (page === 'contact')   initContact();
  if (page === 'quiz')      { if (!quizStarted) initQuiz(); }
}

/* ─── PAGE: HOME ─── */
let homeInited = false;
function initHome() {
  if (homeInited) return; homeInited = true;
  // counters
  animCount('cnt1', 12); animCount('cnt2', 10); animCount('cnt3', 12);
  // typing
  const code = `using System;
using System.Linq;

class Program {
    static void Main() {
        int[] marks = {85,92,78,96,88};

        double avg = marks.Average();
        int top = marks.Max();

        Console.WriteLine(
          $"المعدل: {avg:F1}"
        );
        Console.WriteLine(
          $"أعلى علامة: {top}"
        );
    }
}`;
  let i = 0; const el = document.getElementById('typingEl');
  (function type(){ if(i<code.length){ el.textContent+=code[i++]; setTimeout(type,28); } })();
  // preview grid
  const grid = document.getElementById('homeTopicGrid');
  TOPICS.slice(0,6).forEach(t => {
    const div = document.createElement('div');
    div.className = 'card';
    div.style.cssText = 'text-align:center;cursor:pointer;padding:1.2rem';
    div.innerHTML = `<span style="font-size:2rem;display:block;margin-bottom:.5rem">${t.icon}</span>
      <h4 style="font-size:.9rem;margin-bottom:.4rem">${t.title}</h4>
      <span class="badge badge-${t.lvl}">${t.lvl==='b'?'مبتدئ':t.lvl==='m'?'متوسط':'متقدم'}</span>`;
    div.onclick = () => { navigate('topics'); setTimeout(()=>showDetail(t.id),350); };
    grid.appendChild(div);
  });
}
function animCount(id, target) {
  let c=0; const step=Math.max(1,Math.ceil(target/50));
  const iv=setInterval(()=>{ c=Math.min(c+step,target); document.getElementById(id).textContent=c+(target>=100?'+':''); if(c>=target)clearInterval(iv); },30);
}

/* ─── PAGE: TOPICS ─── */
let currentTopicFilter='all', currentTopicId=null;
function filterTopics(f, btn) {
  currentTopicFilter=f;
  document.querySelectorAll('#page-topics .fbtn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderTopics(f);
  closeDetail();
}
function renderTopics(f) {
  const list = f==='all' ? TOPICS : TOPICS.filter(t=>t.lvl===f);
  const body = document.getElementById('topicsBody');
  body.innerHTML = '';
  list.forEach(t => {
    const lbl = t.lvl==='b'?'مبتدئ':t.lvl==='m'?'متوسط':'متقدم';
    const done = localStorage.getItem('done_'+t.id)==='1';
    body.innerHTML += `<tr>
      <td>${t.id}</td>
      <td>${t.icon} ${t.title}</td>
      <td><span class="badge badge-${t.lvl}">${lbl}</span></td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${t.desc}</td>
      <td>
        <button class="btn btn-primary btn-sm" onclick="showDetail(${t.id})">عرض</button>
        ${done?'<span style="color:var(--green);font-size:.78rem;margin-right:.4rem"> ✔ تمت</span>':''}
      </td></tr>`;
  });
}
function showDetail(id) {
  const t = TOPICS.find(x=>x.id===id); currentTopicId=id;
  document.getElementById('detailTitle').textContent = t.icon+' '+t.title;
  document.getElementById('detailDesc').textContent  = t.desc;
  document.getElementById('detailCode').textContent  = t.code;
  const p = document.getElementById('topicDetail');
  p.classList.add('open');
  setTimeout(()=>p.scrollIntoView({behavior:'smooth',block:'start'}),100);
}
function closeDetail() { document.getElementById('topicDetail').classList.remove('open'); }
function markTopicDone() {
  if(!currentTopicId) return;
  localStorage.setItem('done_'+currentTopicId,'1');
  renderTopics(currentTopicFilter);
  closeDetail();
}

/* ─── PAGE: QUIZ ─── */
let qIdx=0, qScore=0, qAnswers=[], quizStarted=false, qAnswered=false;
function initQuiz() {
  quizStarted=true; qIdx=0; qScore=0; qAnswers=[]; qAnswered=false;
  document.getElementById('quizCard').style.display='block';
  document.getElementById('quizResult').style.display='none';
  document.getElementById('reviewBody').innerHTML='';
  document.getElementById('qScore').textContent='النتيجة: 0';
  loadQuestion();
}
function loadQuestion() {
  qAnswered=false;
  const q=QUESTIONS[qIdx];
  document.getElementById('qCounter').textContent=`سؤال ${qIdx+1}/${QUESTIONS.length}`;
  document.getElementById('quizBar').style.width=((qIdx+1)/QUESTIONS.length*100)+'%';
  document.getElementById('qText').textContent=`${qIdx+1}. ${q.q}`;
  const opts=document.getElementById('qOptions'); opts.innerHTML='';
  q.opts.forEach((o,i)=>{
    const b=document.createElement('button');
    b.className='option-btn'; b.textContent=o;
    b.onclick=()=>selectAnswer(i);
    opts.appendChild(b);
  });
  const fb=document.getElementById('qFeedback');
  fb.classList.remove('fb-show'); fb.style.background='';
  document.getElementById('nextBtn').style.display='none';
}
function selectAnswer(idx) {
  if(qAnswered) return; qAnswered=true;
  const q=QUESTIONS[qIdx];
  document.querySelectorAll('.option-btn').forEach((b,i)=>{
    b.disabled=true;
    if(i===q.ans) b.classList.add('opt-correct');
    if(i===idx && idx!==q.ans) b.classList.add('opt-wrong');
  });
  const ok=idx===q.ans; if(ok) qScore++;
  document.getElementById('qScore').textContent='النتيجة: '+qScore;
  const fb=document.getElementById('qFeedback');
  fb.textContent=(ok?'✅ إجابة صحيحة! ':'❌ إجابة خاطئة. ')+q.exp;
  fb.style.cssText=`background:${ok?'rgba(16,185,129,.1)':'rgba(239,68,68,.1)'};color:${ok?'var(--green)':'var(--red)'};border:1px solid ${ok?'var(--green)':'var(--red)'};border-radius:8px;padding:.75rem 1rem`;
  fb.classList.add('fb-show');
  qAnswers.push({q:q.q,chosen:q.opts[idx],correct:q.opts[q.ans],ok});
  document.getElementById('nextBtn').style.display='inline-flex';
}
function nextQ() { qIdx++; qIdx<QUESTIONS.length ? loadQuestion() : showResult(); }
function showResult() {
  document.getElementById('quizCard').style.display='none';
  document.getElementById('quizResult').style.display='block';
  document.getElementById('finalScore').textContent=qScore;
  const msgs=['حاول مجدداً 💪','مقبول 📖','جيد 👍','ممتاز 🌟','رائع جداً 🏆'];
  document.getElementById('resultMsg').textContent=msgs[qScore<=2?0:qScore<=4?1:qScore<=6?2:qScore<=8?3:4];
  const body=document.getElementById('reviewBody');
  qAnswers.forEach((a,i)=>{ body.innerHTML+=`<tr>
    <td>${i+1}</td>
    <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a.q}</td>
    <td style="color:${a.ok?'var(--green)':'var(--red)'}">${a.chosen}</td>
    <td style="color:var(--green)">${a.correct}</td>
    <td>${a.ok?'✅':'❌'}</td></tr>`; });
  localStorage.setItem('lastQuiz', qScore);
}
function restartQuiz() { quizStarted=false; initQuiz(); }

/* ─── PAGE: PROGRESS ─── */
function renderProgress() {
  const done=TOPICS.filter(t=>localStorage.getItem('done_'+t.id)==='1').length;
  const pct=Math.round(done/TOPICS.length*100);
  const lastQuiz=localStorage.getItem('lastQuiz');

  // summary cards
  document.getElementById('progSummary').innerHTML=`
    <div class="card" style="text-align:center"><span class="card-icon">✅</span><h3 style="font-size:1.8rem;font-weight:900;color:var(--green)">${done}</h3><p>موضوع مكتمل</p></div>
    <div class="card" style="text-align:center"><span class="card-icon">📖</span><h3 style="font-size:1.8rem;font-weight:900;color:var(--primary)">${TOPICS.length-done}</h3><p>موضوع متبقي</p></div>
    <div class="card" style="text-align:center"><span class="card-icon">🏆</span><h3 style="font-size:1.8rem;font-weight:900;color:var(--yellow)">${lastQuiz!==null?lastQuiz+'/10':'—'}</h3><p>آخر نتيجة اختبار</p></div>
    <div class="card" style="text-align:center"><span class="card-icon">⭐</span><h3 style="font-size:1.8rem;font-weight:900;color:var(--cyan)">${pct}%</h3><p>الإنجاز الكلي</p></div>`;

  document.getElementById('overallPct').textContent=pct+'%';
  setTimeout(()=>{ document.getElementById('overallBar').style.width=pct+'%'; },100);

  // level bars
  const lvls=[{k:'b',lbl:'مبتدئ',icon:'🌱',color:'var(--green)'},{k:'m',lbl:'متوسط',icon:'⚡',color:'var(--yellow)'},{k:'a',lbl:'متقدم',icon:'🚀',color:'var(--red)'}];
  document.getElementById('levelBars').innerHTML=lvls.map(lv=>{
    const ts=TOPICS.filter(t=>t.lvl===lv.k), dn=ts.filter(t=>localStorage.getItem('done_'+t.id)==='1').length;
    const p=Math.round(dn/ts.length*100);
    return `<div class="prog-item">
      <span class="prog-item-icon">${lv.icon}</span>
      <div class="prog-item-info">
        <h4>${lv.lbl} (${dn}/${ts.length})</h4>
        <div class="prog-track" style="height:8px"><div class="prog-fill" style="width:${p}%;background:${lv.color}"></div></div>
      </div>
      <span class="prog-pct" style="color:${lv.color}">${p}%</span>
    </div>`;
  }).join('');

  // table
  const body=document.getElementById('progTableBody'); body.innerHTML='';
  TOPICS.forEach(t=>{
    const d=localStorage.getItem('done_'+t.id)==='1';
    const lbl=t.lvl==='b'?'مبتدئ':t.lvl==='m'?'متوسط':'متقدم';
    body.innerHTML+=`<tr>
      <td>${t.icon} ${t.title}</td>
      <td><span class="badge badge-${t.lvl}">${lbl}</span></td>
      <td class="${d?'st-done':'st-no'}">${d?'✔ مكتمل':'○ لم يُدرس'}</td>
      <td>${d
        ? `<button class="btn btn-sm" style="background:transparent;border:1px solid var(--red);color:var(--red);padding:.3rem .7rem" onclick="undone(${t.id})">تراجع</button>`
        : `<button class="btn btn-green btn-sm" onclick="markDone(${t.id})">تم</button>`
      }</td></tr>`;
  });
}
function markDone(id){ localStorage.setItem('done_'+id,'1'); renderProgress(); }
function undone(id)  { localStorage.removeItem('done_'+id);  renderProgress(); }
function resetProg() {
  if(!confirm('مسح جميع بيانات التقدم؟')) return;
  TOPICS.forEach(t=>localStorage.removeItem('done_'+t.id));
  localStorage.removeItem('lastQuiz');
  renderProgress();
}

/* ─── PAGE: RESOURCES ─── */
let resFilter='all';
function filterRes(f,btn){ resFilter=f; document.querySelectorAll('#page-resources .fbtn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); renderResources(); }
function renderResources(){
  const q=(document.getElementById('resSearch')?.value||'').trim();
  const list=RESOURCES.filter(r=>(resFilter==='all'||r.type===resFilter)&&(r.title.includes(q)||r.desc.includes(q)));
  const grid=document.getElementById('resGrid'); grid.innerHTML='';
  if(!list.length){ grid.innerHTML='<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:2rem">لا توجد نتائج</p>'; return; }
  list.forEach(r=>{ grid.innerHTML+=`<div class="res-card">
    <div style="display:flex;align-items:center;gap:.6rem;margin-bottom:.8rem">
      <span style="font-size:1.8rem">${r.icon}</span>
      <div><span class="res-type">${r.type}</span> <span class="res-tag">${r.tag}</span></div>
    </div>
    <h4 style="font-size:.95rem;margin-bottom:.4rem">${r.title}</h4>
    <p style="color:var(--muted);font-size:.85rem;margin-bottom:.8rem">${r.desc}</p>
    ${r.link?`<a href="${r.link}" target="_blank" class="btn btn-outline btn-sm">زيارة ←</a>`:''}
  </div>`; });
}

/* ─── PAGE: CONTACT ─── */
function initContact(){
  // responsive
  if(window.innerWidth<768) document.getElementById('contactGrid').style.gridTemplateColumns='1fr';
  // FAQ
  const faqs=[
    {q:'هل الموقع مجاني؟',a:'نعم، جميع المحتويات مجانية 100%.'},
    {q:'هل أحتاج خبرة سابقة؟',a:'لا، المحتوى يبدأ من الصفر تماماً.'},
    {q:'كيف أتتبع تقدمي؟',a:'توجه لصفحة "تقدّمي" لرؤية إنجازاتك.'},
    {q:'هل يوجد شهادات؟',a:'نعم، عند إتمام الاختبار بنتيجة 8/10 أو أكثر.'},
  ];
  const fl=document.getElementById('faqList'); fl.innerHTML='';
  faqs.forEach((f,i)=>{
    fl.innerHTML+=`<div class="faq-item">
      <button class="faq-btn" onclick="this.nextElementSibling.classList.toggle('open');this.querySelector('.farrow').textContent=this.nextElementSibling.classList.contains('open')?'▲':'▼'">
        ${f.q}<span class="farrow">▼</span>
      </button>
      <div class="faq-body">${f.a}</div>
    </div>`;
  });
}
function switchTab(t){
  document.getElementById('formContact').style.display  = t==='contact'  ?'block':'none';
  document.getElementById('formRegister').style.display = t==='register' ?'block':'none';
  document.getElementById('tabA').classList.toggle('active', t==='contact');
  document.getElementById('tabB').classList.toggle('active', t==='register');
}
function err(id,show){ document.getElementById(id).style.display=show?'block':'none'; }
function val(id){ return (document.getElementById(id)?.value||'').trim(); }
function isEmail(e){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function submitContact(){
  let ok=true;
  if(!val('f_fname')){err('e_fname',true);ok=false;}else err('e_fname',false);
  if(!val('f_lname')){err('e_lname',true);ok=false;}else err('e_lname',false);
  if(!isEmail(val('f_email'))){err('e_email',true);ok=false;}else err('e_email',false);
  if(!val('f_subj')){err('e_subj',true);ok=false;}else err('e_subj',false);
  if(val('f_msg').length<10){err('e_msg',true);ok=false;}else err('e_msg',false);
  if(!document.getElementById('f_agree').checked){err('e_agree',true);ok=false;}else err('e_agree',false);
  if(ok){
    const b=document.getElementById('successBox');
    b.textContent='🎉 تم إرسال رسالتك بنجاح! سنرد عليك قريباً.';
    b.style.display='block';
    ['f_fname','f_lname','f_email','f_subj','f_msg'].forEach(id=>document.getElementById(id).value='');
    document.getElementById('f_agree').checked=false;
  }
}
function checkStrength(){
  const p=val('r_pass'); let s=0;
  if(p.length>=6)s++; if(p.length>=10)s++; if(/[A-Z]/.test(p))s++; if(/[0-9]/.test(p))s++; if(/[^A-Za-z0-9]/.test(p))s++;
  const lbls=['','ضعيف','مقبول','جيد','قوي','ممتاز'];
  const cols=['','var(--red)','var(--yellow)','var(--yellow)','var(--green)','var(--green)'];
  document.getElementById('strengthLbl').textContent=lbls[s]||'—';
  document.getElementById('strengthLbl').style.color=cols[s]||'';
  document.getElementById('strengthBar').style.width=(s*20)+'%';
  document.getElementById('strengthBar').style.background=cols[s]||'var(--red)';
}
function submitRegister(){
  let ok=true;
  if(!val('r_name')){err('re_name',true);ok=false;}else err('re_name',false);
  if(!isEmail(val('r_email'))){err('re_email',true);ok=false;}else err('re_email',false);
  if(val('r_pass').length<6){err('re_pass',true);ok=false;}else err('re_pass',false);
  if(val('r_pass')!==val('r_pass2')){err('re_pass2',true);ok=false;}else err('re_pass2',false);
  if(ok){
    const b=document.getElementById('successBox');
    b.textContent='🎉 تم إنشاء حسابك بنجاح! مرحباً بك في C# Academy.';
    b.style.display='block';
  }
}

/* ─── INIT ─── */
window.addEventListener('DOMContentLoaded', ()=>{ navigate('home'); });

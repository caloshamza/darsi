/* الأسبوع 7 — ورشة المحترفين / Week 7 — The pro workshop */
D({d:43,
t:["ابحث وأصلح مثل محترف","Search and debug like a pro"],
s:["Google وMDN وقراءة الأخطاء","Google, MDN and reading errors"],
story:["لا يوجد مبرمج يحفظ كل شيء! حتى أمهر المبرمجين يبحثون في Google عشرات المرات كل يوم. الفرق بين المبتدئ والمحترف ليس الحفظ، بل معرفة كيف تبحث، وكيف تقرأ الخطأ، وكيف تسأل.",
"No programmer remembers everything! Even the best search Google dozens of times a day. The difference between a beginner and a pro isn't memory, it's knowing how to search, how to read errors and how to ask."],
pts:[
["ابحث بالإنجليزية غالبًا، وأضف اسم اللغة: `css center div` أو `javascript random number`.","Search in English mostly and add the language: `css center div` or `javascript random number`."],
["انسخ رسالة الخطأ الحمراء كما هي وابحث عنها.","Copy the red error message exactly and search for it."],
["MDN (developer.mozilla.org) المرجع الرسمي، وStack Overflow أسئلة وأجوبة المبرمجين.","MDN (developer.mozilla.org) is the official reference; Stack Overflow is programmers' Q&A."],
["`console.log` في كل مكان لترى ما يحدث خطوة بخطوة.","`console.log` everywhere to see what happens step by step."],
["طريقة «البطة المطاطية»: اشرح الكود بصوت عالٍ سطرًا سطرًا، وغالبًا ستجد الخطأ وحدك.","The “rubber duck” method: explain your code aloud line by line, and you'll often find the bug yourself."]],
code:`<script>
  // في هذا الكود 3 أخطاء. شغّله، اقرأ الكونسول، وأصلحها واحدًا واحدًا!
  const name = "سعيد";
  consol.log("مرحبًا " + name);
  console.log("العمر: " + age);
  let total = add(2, 3);
  console.log(total);
</script>`,
note:["اكتب «قاموس البحث»: 5 جمل بحث إنجليزية مفيدة، مثل `how to center a div css` و`javascript current date`.","Write a “search dictionary”: 5 useful English searches like `how to center a div css` and `javascript current date`."],
task:["أصلح الأخطاء الثلاثة في المثال. ثم ابحث بنفسك عن طريقة عرض تاريخ اليوم بـ JavaScript واعرضه في صفحتك.","Fix the three bugs in the example. Then search on your own how to show today's date with JavaScript and display it on your page."],
hint:["الكود يتوقف عند أول خطأ: أصلحه ثم شغّل مرة أخرى لترى الخطأ التالي. وللتاريخ: `new Date().toLocaleDateString(\"ar-MA\")`.","The code stops at the first error: fix it, run again to see the next one. For the date: `new Date().toLocaleDateString(\"ar-MA\")`."],
sol:`<p id="today"></p>
<script>
  const name = "سعيد";
  console.log("مرحبًا " + name);
  const age = 15;
  console.log("العمر: " + age);
  function add(a, b) {
    return a + b;
  }
  let total = add(2, 3);
  console.log(total);
  document.querySelector("#today").textContent = new Date().toLocaleDateString("ar-MA");
</script>`,
q:[
[["أفضل لغة للبحث عن مشاكل البرمجة غالبًا:","Best language to search coding problems, usually:"],[["الإنجليزية، لأن النتائج أكثر","English, because there are more results"],["لا يهم أبدًا","It never matters"],["الصينية","Chinese"]],0,["لكن ابحث بالعربية أيضًا إذا لم تفهم.","But search in Arabic too if you don't understand."]],
[["عندما يظهر خطأ أحمر، أول خطوة:","When a red error appears, the first step:"],[["أنسخه وأقرؤه وأبحث عنه","Copy it, read it, search it"],["أعيد تشغيل الحاسوب","Restart the computer"],["أبدأ المشروع من جديد","Start the project over"]],0,["الرسالة تقول اسم الخطأ ورقم السطر.","The message gives the error name and line number."]],
[["ما هي طريقة «البطة المطاطية»؟","What is the “rubber duck” method?"],[["شرح الكود بصوت عالٍ سطرًا سطرًا","Explaining code aloud line by line"],["لعبة أطفال","A kids' game"],["برنامج للرسم","A drawing app"]],0,["الشرح يكشف الأخطاء.","Explaining reveals bugs."]]],
comm:["عندما تطلب المساعدة: قل ماذا جرّبت، وماذا حدث، وماذا كنت تنتظر. السؤال الواضح يحترم وقت الآخرين.","When asking for help: say what you tried, what happened and what you expected. A clear question respects others' time."],
yt:"debugging javascript devtools"});

D({d:44,
t:["Git وGitHub: آلة الزمن","Git and GitHub: the time machine"],
s:["احفظ كل مراحل مشروعك","Save every stage of your project"],
story:["هل حذفت يومًا شيئًا مهمًا وتمنيت الرجوع إلى الوراء؟ Git آلة زمن لكودك: كل مرة تأخذ «لقطة» (commit)، ويمكنك الرجوع لأي لقطة. وGitHub هو الألبوم على الإنترنت الذي تضع فيه اللقطات ليراها العالم، وهو سيرتك الذاتية كمبرمج.",
"Have you ever deleted something important and wished you could go back? Git is a time machine for your code: each time you take a “snapshot” (commit) you can go back to it. GitHub is the online album where you put the snapshots for the world to see; it's your CV as a programmer."],
pts:[
["ثبّت Git من git-scm.com وأنشئ حسابًا مجانيًا على github.com.","Install Git from git-scm.com and create a free account on github.com."],
["`git init` يبدأ آلة الزمن في المجلد.","`git init` starts the time machine in the folder."],
["`git add .` يجهّز التغييرات، و`git commit -m \"رسالة\"` يأخذ اللقطة.","`git add .` prepares the changes; `git commit -m \"message\"` takes the snapshot."],
["`git push` يرفع اللقطات إلى GitHub.","`git push` uploads the snapshots to GitHub."],
["أسهل للمبتدئ: زر Source Control في VS Code يفعل كل هذا بالنقر.","Easier for beginners: the Source Control button in VS Code does all this with clicks."]],
run:false,
code:`git config --global user.name "Your Name"
git config --global user.email "you@example.com"

git init
git add .
git commit -m "First page: about me"

git branch -M main
git remote add origin https://github.com/USERNAME/my-web.git
git push -u origin main`,
note:["ارسم «خط الزمن» لمشروعك: نقاط على خط، كل نقطة commit برسالة: «الهيكل»، «الألوان»، «القائمة»...","Draw your project's “timeline”: dots on a line, each a commit with a message: “structure”, “colors”, “menu”..."],
task:["أنشئ حسابًا على GitHub ومستودعًا جديدًا اسمه `my-web`، وارفع مجلدك: بالأوامر، أو بزر Source Control، أو بسحب الملفات إلى صفحة المستودع (uploading an existing file).","Create a GitHub account and a new repository called `my-web`, then upload your folder: with commands, the Source Control button, or by dragging files onto the repository page (uploading an existing file)."],
hint:["إذا طلب منك تسجيل الدخول في VS Code، اختر «Sign in with GitHub».","If VS Code asks you to sign in, choose “Sign in with GitHub”."],
q:[
[["ماذا يفعل `git commit`؟","What does `git commit` do?"],[["يحذف المشروع","Deletes the project"],["يأخذ لقطة محفوظة للمشروع","Takes a saved snapshot of the project"],["يفتح المتصفح","Opens the browser"]],1,["يمكنك الرجوع إليها متى شئت.","You can go back to it anytime."]],
[["ما هو GitHub؟","What is GitHub?"],[["موقع لحفظ ومشاركة مشاريع Git","A site to store and share Git projects"],["لغة برمجة","A programming language"],["متصفح","A browser"]],0,["وأيضًا معرض لأعمالك.","And a showcase of your work."]],
[["أي رسالة commit أفضل؟","Which commit message is better?"],["\"update\"","\"Add contact form to about page\"","\"aaa\""],1,["الرسالة الجيدة تقول ماذا تغيّر.","A good message says what changed."]]],
comm:["في العمل الجماعي، أخبر فريقك بما فعلت بوضوح مثل رسالة commit جيدة: جملة قصيرة تقول ماذا تغيّر.","In teamwork, tell your team what you did clearly, like a good commit message: one short sentence saying what changed."],
yt:"git github for beginners"});

D({d:45,
t:["انشر موقعك على الإنترنت","Publish your website online"],
s:["رابط حقيقي يفتحه أي شخص","A real link anyone can open"],
story:["إلى الآن موقعك يعيش في حاسوبك فقط، مثل رسم جميل في درج مغلق. اليوم ستعلّقه في معرض عالمي: سيصبح له رابط ترسله لأي شخص في العالم ليفتحه من هاتفه!",
"Until now your site lives only on your computer, like a nice drawing in a closed drawer. Today you hang it in a world gallery: it gets a link you can send to anyone to open on their phone!"],
pts:[
["GitHub Pages مجاني ومباشر من مستودعك.","GitHub Pages is free, straight from your repository."],
["في المستودع: Settings ← Pages ← Deploy from a branch ← main ← Save.","In the repository: Settings → Pages → Deploy from a branch → main → Save."],
["بعد دقيقة أو اثنتين يظهر رابطك: `https://USERNAME.github.io/my-web/`.","After a minute or two your link appears: `https://USERNAME.github.io/my-web/`."],
["الصفحة الرئيسية يجب أن تُسمّى `index.html`.","The home page must be named `index.html`."],
["بديل سهل: Netlify Drop (app.netlify.com/drop): اسحب المجلد وأفلته. وبعد كل تعديل: commit ثم push فيتحدث الموقع.","Easy alternative: Netlify Drop (app.netlify.com/drop): drag and drop the folder. After each change: commit then push and the site updates."]],
code:`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>مشاريعي</title>
</head>
<body>
  <h1>مرحبًا، هذه مشاريعي</h1>
  <ul>
    <li><a href="about.html">من أنا</a></li>
    <li><a href="recipe.html">وصفة الطاجين</a></li>
    <li><a href="shop.html">صفحة المحل</a></li>
    <li><a href="game.html">لعبة خمّن الرقم</a></li>
  </ul>
</body>
</html>`,
note:["اكتب رابط موقعك المنشور في الصفحة الأولى من دفترك بخط كبير. هذا إنجاز حقيقي!","Write your published site's link on the first page of your notebook in big letters. This is a real achievement!"],
task:["اصنع `index.html` يربط كل مشاريعك، وانشر المجلد على GitHub Pages أو Netlify، وافتح الرابط من هاتفك، ثم أرسله لشخص تثق به.","Make an `index.html` linking all your projects, publish the folder on GitHub Pages or Netlify, open the link on your phone, then send it to someone you trust."],
hint:["إذا ظهرت صفحة 404، تأكد أن اسم الملف `index.html` بحروف صغيرة.","If you see a 404 page, make sure the file is named `index.html` in lowercase."],
q:[
[["ما اسم الملف الذي يفتح أولًا في موقعك؟","Which file opens first on your site?"],["home.html","index.html","main.css"],1,["index = الفهرس.","index = the start page."]],
[["أين نفعّل GitHub Pages؟","Where do we turn on GitHub Pages?"],[["Settings ← Pages في المستودع","Settings → Pages in the repository"],["في VS Code","In VS Code"],["في الكونسول","In the console"]],0,["ثم نختار الفرع main.","Then choose the main branch."]],
[["بعد تعديل الكود، كيف يتحدث الموقع المنشور؟","After editing, how does the published site update?"],[["تلقائيًا بعد commit وpush","Automatically after commit and push"],["لا يتحدث أبدًا","Never"],["يجب حذف المستودع","You must delete the repository"]],0,["ينتظر دقيقة أو اثنتين.","It takes a minute or two."]]],
comm:["عندما تشارك عملك، قدّمه بثقة وتواضع معًا: «هذا أول موقع لي، وأتمنى أن أسمع رأيك لأتحسن».","When you share your work, present it with confidence and humility: “This is my first site, I'd love your opinion so I can improve”."],
yt:"github pages deploy website"});

D({d:46,
t:["جلب البيانات: fetch وAPI","Getting data: fetch and APIs"],
s:["موقعك يكلم مواقع أخرى","Your site talks to other sites"],
story:["API مثل نادل يجلب لك بيانات بدل الأطباق: أحوال الطقس، أسعار العملات، معلومات المستخدمين... تكتب `fetch(العنوان)` فيذهب ويعود بالبيانات بصيغة JSON، ثم تعرضها في صفحتك.",
"An API is like a waiter bringing you data instead of dishes: weather, exchange rates, user info... You write `fetch(address)` and it goes and comes back with data in JSON format, then you show it on your page."],
pts:[
["`fetch(url)` يطلب البيانات من الإنترنت.","`fetch(url)` requests data from the internet."],
["`.then(response => response.json())` يحوّل الرد إلى كائن.","`.then(response => response.json())` turns the reply into an object."],
["`.then(data => { ... })` نستعمل البيانات هنا.","`.then(data => { ... })` is where we use the data."],
["`.catch(error => ...)` إذا انقطع الإنترنت أو حدث خطأ.","`.catch(error => ...)` if the internet fails or something goes wrong."],
["في الملعب هنا الاتصال بمواقع أخرى ممنوع، فجرّب هذا الدرس في ملفك على حاسوبك.","In this playground, connecting to other sites is blocked, so try this lesson in your own file."]],
run:false,
code:`<h2>قائمة المستخدمين</h2>
<ul id="users">جارٍ التحميل...</ul>
<script>
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(function (response) {
      return response.json();
    })
    .then(function (users) {
      const list = document.querySelector("#users");
      list.textContent = "";
      users.forEach(function (user) {
        const li = document.createElement("li");
        li.textContent = user.name + " - " + user.email;
        list.appendChild(li);
      });
    })
    .catch(function (error) {
      console.log("حدث خطأ: " + error);
    });
</script>`,
note:["ارسم موقعك يرسل «طلبًا» إلى خادم بعيد، والخادم يرد بـ JSON. اكتب على السهم الأول fetch وعلى الثاني json.","Draw your site sending a “request” to a far server, and the server answering with JSON. Label the first arrow fetch and the second json."],
task:["على حاسوبك: شغّل المثال، ثم غيّر العنوان إلى `https://jsonplaceholder.typicode.com/posts` واعرض أول 5 عناوين فقط.","On your laptop: run the example, then change the address to `https://jsonplaceholder.typicode.com/posts` and show only the first 5 titles."],
hint:["كل منشور فيه `title`. ولأخذ أول 5: `posts.slice(0, 5)`.","Each post has a `title`. To take the first 5: `posts.slice(0, 5)`."],
sol:`<ul id="posts"></ul>
<script>
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then(function (r) { return r.json(); })
    .then(function (posts) {
      const list = document.querySelector("#posts");
      posts.slice(0, 5).forEach(function (p) {
        const li = document.createElement("li");
        li.textContent = p.title;
        list.appendChild(li);
      });
    });
</script>`,
q:[
[["ماذا يفعل `fetch`؟","What does `fetch` do?"],[["يطلب بيانات من الإنترنت","Requests data from the internet"],["يحذف الصفحة","Deletes the page"],["يرسم دائرة","Draws a circle"]],0,["fetch = اذهب وأحضر.","fetch = go and bring."]],
[["بأي صيغة تأتي البيانات غالبًا؟","What format does the data usually come in?"],["JSON","MP3","PNG"],0,["تشبه كائنات JavaScript.","It looks like JavaScript objects."]],
[["ما فائدة `.catch`؟","What is `.catch` for?"],[["التعامل مع الخطأ إذا فشل الطلب","Handling the error if the request fails"],["تسريع الطلب","Speeding up the request"],["حفظ البيانات","Saving data"]],0,["مثل try/catch.","Like try/catch."]]],
comm:["مثل الـ API: إذا طلب منك أحد شيئًا اليوم، أجبه بوضوح وفي الوقت المناسب، ولا تتركه ينتظر بدون رد.","Like an API: if someone asks you for something today, answer clearly and on time, don't leave them waiting with no reply."],
yt:"javascript fetch api"});

D({d:47,proj:7,
t:["مشروع 7: تطبيق قائمة المهام","Project 7: a To-Do app"],
s:["تطبيق حقيقي يحفظ مهامك","A real app that saves your tasks"],
story:["كل مبرمج في العالم صنع يومًا تطبيق To-Do! إنه المشروع الذي يجمع كل شيء: HTML وCSS وJavaScript وlocalStorage. بعد اليوم ستكون صنعت «تطبيقًا» وليس مجرد صفحة.",
"Every programmer in the world has built a To-Do app! It's the project that combines everything: HTML, CSS, JavaScript and localStorage. After today you'll have built an “app”, not just a page."],
steps:[
["ارسم التطبيق: خانة كتابة، زر «أضف»، قائمة، وزر حذف بجانب كل مهمة.","Sketch the app: input, “Add” button, list, and a delete button next to each task."],
["HTML: `form` فيه `input` و`button`، و`ul` فارغة.","HTML: a `form` with an `input` and a `button`, and an empty `ul`."],
["مصفوفة `tasks` فيها كائنات `{ text, done }`.","A `tasks` array holding `{ text, done }` objects."],
["دالة `render()` تمسح القائمة وترسم كل المهام بـ `forEach`.","A `render()` function that clears the list and draws every task with `forEach`."],
["عند `submit`: أضف المهمة ثم `render()`.","On `submit`: add the task, then `render()`."],
["النقر على مهمة يقلب `done` ويشطبها بـ CSS.","Clicking a task flips `done` and strikes it through with CSS."],
["زر حذف لكل مهمة بـ `splice`.","A delete button per task using `splice`."],
["احفظ في localStorage، وارفع المشروع على GitHub وانشره.","Save in localStorage, then push the project to GitHub and publish it."]],
code:`<style>
  body { font-family: Tahoma, sans-serif; max-width: 420px; margin: 20px auto; }
  li { display: flex; justify-content: space-between; padding: 8px; border-bottom: 1px solid #eee; cursor: pointer; }
  .done span { text-decoration: line-through; color: #999; }
</style>
<h1>مهامي</h1>
<form id="form">
  <input id="text" placeholder="مهمة جديدة...">
  <button>أضف</button>
</form>
<ul id="list"></ul>
<script>
  let tasks = [{ text: "أتعلم الحلقات", done: true }, { text: "أساعد شخصًا اليوم", done: false }];
  const list = document.querySelector("#list");

  function render() {
    list.textContent = "";
    tasks.forEach(function (task, i) {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = task.text;
      li.appendChild(span);
      if (task.done) { li.className = "done"; }
      // أضف هنا: النقر لقلب done، وزر الحذف
      list.appendChild(li);
    });
  }

  document.querySelector("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    // أضف المهمة الجديدة هنا ثم render()
  });

  render();
</script>`,
sol:`<script>
  let tasks = [];
  try { tasks = JSON.parse(localStorage.getItem("tasks")) || []; } catch (e) {}
  const list = document.querySelector("#list");
  const input = document.querySelector("#text");

  function save() {
    try { localStorage.setItem("tasks", JSON.stringify(tasks)); } catch (e) {}
  }

  function render() {
    list.textContent = "";
    tasks.forEach(function (task, i) {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = task.text;
      li.appendChild(span);
      if (task.done) { li.className = "done"; }
      li.addEventListener("click", function () {
        task.done = !task.done;
        save();
        render();
      });
      const del = document.createElement("button");
      del.textContent = "حذف";
      del.addEventListener("click", function (e) {
        e.stopPropagation();
        tasks.splice(i, 1);
        save();
        render();
      });
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  document.querySelector("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    const text = input.value.trim();
    if (text === "") return;
    tasks.push({ text: text, done: false });
    input.value = "";
    save();
    render();
  });

  render();
</script>`,
note:["اكتب خوارزمية `render()` بالعربية: «امسح القائمة، ثم لكل مهمة: اصنع li، ضع النص، أضف زر حذف، ألصقها في القائمة».","Write the `render()` algorithm in words: “clear the list, then for each task: make an li, set the text, add a delete button, attach it”."],
comm:["استعمل تطبيقك فعلًا! ضع فيه مهمة «أساعد شخصًا اليوم» ونفّذها. البرمجة الحقيقية تخدم الحياة الحقيقية.","Actually use your app! Add the task “Help someone today” and do it. Real code serves real life."],
yt:"javascript todo app beginners"});

D({d:48,
t:["تعلّم وحدك: الذكاء الاصطناعي والعادات","Learning alone: AI and habits"],
s:["كيف تستمر بعد هذه الرحلة","How to keep going after this journey"],
story:["أقوى مهارة للمبرمج هي أن يتعلم وحده. الذكاء الاصطناعي يمكن أن يكون أستاذًا صبورًا يجيبك في الثالثة ليلًا، بشرط أن تطلب منه أن يعلّمك، لا أن يعمل بدلًا منك. مثل المدرب الرياضي: لا يجري مكانك، بل يعلمك كيف تجري.",
"A programmer's strongest skill is learning alone. AI can be a patient teacher who answers you at 3 a.m., as long as you ask it to teach you, not to do the work for you. Like a sports coach: he doesn't run for you, he teaches you to run."],
pts:[
["اطلب الشرح: «اشرح لي هذا الكود سطرًا سطرًا كأني مبتدئ».","Ask for explanations: “Explain this code line by line like I'm a beginner”."],
["اطلب السبب: «لماذا استعملت forEach هنا وليس for؟».","Ask why: “Why did you use forEach here and not for?”."],
["اطلب التمرين: «أعطني تمرينًا صغيرًا لأتأكد أني فهمت، ولا تعطني الحل».","Ask for practice: “Give me a small exercise to check I understood, without the answer”."],
["قاعدة الـ 20 دقيقة: حاول وحدك 20 دقيقة قبل أن تسأل.","The 20-minute rule: try alone for 20 minutes before asking."],
["ساعة كل يوم أفضل من 7 ساعات يوم الأحد. والتعليم أقوى طريقة للتعلم: اشرح لصديق.","One hour a day beats 7 hours on Sunday. Teaching is the best way to learn: explain to a friend."]],
code:`<script>
  // أمثلة لأسئلة جيدة للذكاء الاصطناعي (انسخها واستعملها)
  const goodQuestions = [
    "اشرح لي هذا الكود سطرًا سطرًا كأني مبتدئ",
    "لماذا يظهر هذا الخطأ؟ وكيف أفهمه وحدي في المرة القادمة؟",
    "أعطني 3 تمارين صغيرة عن الحلقات بدون حلول",
    "راجع الكود الذي كتبته وقل لي كيف أجعله أوضح",
    "ما الفرق بين let و const بمثال من الحياة؟"
  ];
  goodQuestions.forEach(function (q, i) {
    console.log((i + 1) + ". " + q);
  });
</script>`,
note:["اكتب «عقد التعلّم» مع نفسك: متى ستدرس كل يوم؟ كم دقيقة؟ ما المشروع القادم؟ ووقّعه.","Write a “learning contract” with yourself: when will you study each day? how many minutes? what's the next project? Then sign it."],
task:["اختر كودًا من مشاريعك لم تفهمه 100٪، واسأل الذكاء الاصطناعي أن يشرحه لك ويعطيك تمرينًا عليه. حلّ التمرين وحدك.","Pick some code from your projects you don't fully understand, ask an AI to explain it and give you an exercise on it. Solve the exercise alone."],
hint:["إذا أعطاك الحل مباشرة، قل له: «أريد أن أحاول وحدي أولًا».","If it gives you the answer directly, say: “I want to try on my own first”."],
q:[
[["أفضل طريقة لاستعمال الذكاء الاصطناعي في التعلم:","The best way to use AI for learning:"],[["أطلب منه كل الكود وأنسخه","Ask for all the code and copy it"],["أطلب منه أن يشرح ويعطيني تمارين","Ask it to explain and give me exercises"],["لا أستعمله أبدًا","Never use it"]],1,["أنت من يجب أن يفهم في النهاية.","In the end, you are the one who must understand."]],
[["ما هي قاعدة الـ 20 دقيقة؟","What is the 20-minute rule?"],[["أحاول وحدي 20 دقيقة قبل أن أسأل","Try alone 20 minutes before asking"],["أدرس 20 دقيقة في الشهر","Study 20 minutes a month"],["أنام 20 دقيقة","Sleep 20 minutes"]],0,["المحاولة تقوّي دماغك.","Trying makes your brain stronger."]],
[["أيهما أفضل؟","Which is better?"],[["ساعة كل يوم","One hour every day"],["7 ساعات يوم الأحد فقط","7 hours only on Sunday"],["لا فرق","No difference"]],0,["الاستمرارية أقوى من الحماس.","Consistency beats excitement."]]],
comm:["علّم شخصًا شيئًا واحدًا تعلمته في هذه الرحلة، بصبر ولطف. التعليم قمة حسن المعاملة.","Teach someone one thing you learned on this journey, with patience and kindness. Teaching is the peak of treating people well."],
yt:"how to learn programming on your own"});

D({d:49,proj:8,
t:["مشروع 8: موقعي الشخصي (النسخة النهائية)","Project 8: my portfolio (final version)"],
s:["موقع منشور يقدّمك للعالم","A published site that presents you to the world"],
story:["هذا هو المشروع الكبير: تطوير موقعك الشخصي من اليوم 28 وإضافة JavaScript إليه، ثم نشره. عندما يسألك أحد «ماذا تعرف أن تفعل؟»، سترسل له الرابط بفخر.",
"This is the big project: upgrade your portfolio from day 28 with JavaScript, then publish it. When someone asks “What can you do?”, you'll send them the link with pride."],
steps:[
["راجع موقع اليوم 28 واكتب في دفترك 5 تحسينات تريدها.","Review your day 28 site and write 5 improvements you want."],
["زر الوضع الليلي بـ `classList.toggle` ومتغيرات CSS، ويُحفظ في localStorage.","A dark mode button with `classList.toggle` and CSS variables, saved in localStorage."],
["بطاقات المشاريع تُرسم من مصفوفة كائنات بـ `forEach`.","Project cards drawn from an array of objects with `forEach`."],
["نموذج تواصل مع تحقق ورسالة شكر.","A contact form with validation and a thank-you message."],
["ترحيب حسب الوقت في الأعلى.","A time-based greeting at the top."],
["اختبر: الهاتف، `Tab`، التباين، الكونسول بلا أخطاء.","Test: phone, `Tab`, contrast, console without errors."],
["commit وpush، ثم انشر على GitHub Pages.","Commit and push, then publish on GitHub Pages."],
["أرسل الرابط لـ 3 أشخاص واطلب ملاحظة واحدة من كل واحد.","Send the link to 3 people and ask each for one note."]],
code:`<script>
  const projects = [
    { title: "من أنا", text: "أول صفحة HTML لي", link: "about.html" },
    { title: "صفحة المحل", text: "تصميم يعمل على الهاتف", link: "shop.html" },
    { title: "خمّن الرقم", text: "أول لعبة بـ JavaScript", link: "game.html" },
    { title: "مهامي", text: "تطبيق To-Do يحفظ البيانات", link: "todo.html" }
  ];

  const box = document.querySelector("#projects-list");
  projects.forEach(function (p) {
    const card = document.createElement("a");
    card.className = "card";
    card.href = p.link;
    const h3 = document.createElement("h3");
    h3.textContent = p.title;
    const txt = document.createElement("p");
    txt.textContent = p.text;
    card.appendChild(h3);
    card.appendChild(txt);
    box.appendChild(card);
  });
</script>
<!-- ضع هذا الكود في موقعك بعد <div id="projects-list" class="projects"></div> -->`,
run:false,
note:["ارسم «قبل» (موقع اليوم 28) و«بعد» (النسخة النهائية) جنبًا إلى جنب، واكتب كل ما أضفته.","Draw “before” (day 28 site) and “after” (final version) side by side, and list everything you added."],
comm:["عندما تتلقى ملاحظات على موقعك، اشكر صاحبها حتى لو كانت قاسية، ثم اختر بهدوء ما يفيدك منها.","When you get feedback on your site, thank the person even if it's harsh, then calmly pick what helps you."],
yt:"portfolio website javascript"});

D({d:50,final:1,
t:["اليوم 50: الامتحان النهائي وما بعده","Day 50: the final exam and what's next"],
s:["احتفل، ثم خطط للخطوة التالية","Celebrate, then plan the next step"],
story:["وصلت! قبل 50 يومًا لم تكن تعرف ما هو الوسم، واليوم عندك موقع منشور على الإنترنت، ولعبة، وتطبيق. اليوم: الامتحان النهائي، ثم شهادتك، ثم خريطة الطريق لما بعد.",
"You made it! 50 days ago you didn't know what a tag was, and today you have a published website, a game and an app. Today: the final exam, then your certificate, then the roadmap for what's next."],
pts:[
["الشهر القادم: أعد بناء مشروع من مشاريعك بشكل أفضل، وتعمّق في fetch والبيانات.","Next month: rebuild one of your projects better, and go deeper into fetch and data."],
["بعد ذلك: إطار عمل مثل React لبناء تطبيقات كبيرة.","After that: a framework like React to build big apps."],
["الخلفية (Backend): Node.js أو PHP وقواعد البيانات، لمواقع فيها حسابات وتسجيل دخول.","The backend: Node.js or PHP and databases, for sites with accounts and logins."],
["اصنع وانشر وشارك: مشروع صغير كل أسبوعين.","Build, publish, share: a small project every two weeks."],
["ساعد غيرك: اشرح ما تعلمته لصديق، فالشرح أقوى طريقة للتعلم.","Help others: explain what you learned to a friend; teaching is the strongest way to learn."]],
note:["اكتب رسالة لنفسك بعد سنة: ماذا تريد أن تكون قد صنعت؟ ثم أغلق الدفتر بفخر.","Write a letter to yourself one year from now: what do you want to have built? Then close the notebook with pride."],
comm:["اشكر كل من ساعدك في هذه الرحلة: عائلتك، أصدقاؤك، من جرّب مواقعك. الامتنان يجعل النجاح أجمل.","Thank everyone who helped on this journey: family, friends, people who tried your sites. Gratitude makes success sweeter."],
yt:"web developer roadmap"});

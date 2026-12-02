/* الأسبوع 5 — JavaScript: الدماغ / Week 5 — JavaScript: the brain */
D({d:29,
t:["مرحبًا JavaScript!","Hello JavaScript!"],
s:["أول سطر برمجة والكونسول","Your first line of code and the console"],
story:["إذا كان HTML جسمًا وCSS ملابس، فـ JavaScript هو الدماغ: يفكر ويقرر ويتفاعل. وأول صديق لك فيه هو «الكونسول» (Console): دفتر ملاحظات سري داخل المتصفح يكتب فيه البرنامج رسائله وأخطاءه.",
"If HTML is a body and CSS is clothes, JavaScript is the brain: it thinks, decides and reacts. Your first friend there is the console: a secret notebook inside the browser where the program writes its messages and errors."],
pts:[
["نكتب JavaScript داخل `<script>` في آخر `body`، أو في ملف `script.js` نربطه بـ `<script src=\"script.js\"></script>`.","We write JavaScript inside `<script>` at the end of `body`, or in a `script.js` file linked with `<script src=\"script.js\"></script>`."],
["`console.log(\"رسالة\")` يكتب رسالة في الكونسول.","`console.log(\"message\")` writes a message in the console."],
["في المتصفح: `F12` ثم تبويب Console. وهنا في الملعب، الكونسول تحت المعاينة.","In the browser: `F12` then the Console tab. Here in the playground, the console is under the preview."],
["الأخطاء تظهر بالأحمر: لا تخف منها، اقرأها! فهي تخبرك أين المشكلة.","Errors show in red: don't be scared, read them! They tell you where the problem is."],
["`//` تعليق في JavaScript.","`//` starts a comment in JavaScript."]],
code:`<h1>انظر إلى الكونسول تحت!</h1>
<script>
  // هذا تعليق: الحاسوب يتجاهله
  console.log("مرحبًا من JavaScript!");
  console.log(5 + 3);
  console.log("أنا أتعلم البرمجة");
</script>`,
note:["اكتب «الكونسول = دفتر البرنامج»، ثم اكتب 3 أسطر `console.log` بخط يدك وتوقّع ماذا ستطبع قبل أن تجربها.","Write “console = the program's notebook”, then write 3 `console.log` lines by hand and guess what they print before trying."],
task:["أنشئ `script.js` واربطه بصفحتك، واكتب فيه 3 رسائل. افتح `F12` ثم Console وابحث عنها. ثم اكتب خطأ متعمدًا مثل `consol.log` واقرأ الرسالة الحمراء.","Create `script.js`, link it to your page and write 3 messages in it. Open `F12`, Console, and find them. Then make a mistake on purpose like `consol.log` and read the red message."],
hint:["ضع سطر `<script src=\"script.js\"></script>` قبل `</body>` مباشرة.","Put `<script src=\"script.js\"></script>` right before `</body>`."],
sol:`// script.js
console.log("اسمي سعيد");
console.log("عمري " + 15);
console.log("اليوم 29 من رحلتي!");`,
q:[
[["ماذا يفعل `console.log`؟","What does `console.log` do?"],[["يغلق الصفحة","Closes the page"],["يكتب رسالة في الكونسول","Writes a message in the console"],["يلوّن النص","Colors the text"]],1,["أداة المبرمج الأولى لفهم ما يحدث.","The programmer's first tool to see what's happening."]],
[["أين نضع `<script>` عادة؟","Where do we usually put `<script>`?"],[["في آخر body","At the end of body"],["قبل DOCTYPE","Before DOCTYPE"],["داخل title","Inside title"]],0,["حتى تكون الصفحة جاهزة قبل تشغيله.","So the page is ready before it runs."]],
[["ماذا تفعل عندما ترى خطأ أحمر؟","What do you do when you see a red error?"],[["أغلق الحاسوب","Turn off the computer"],["أقرأ الرسالة لأفهم أين المشكلة","Read it to understand where the problem is"],["أحذف كل الكود","Delete all the code"]],1,["الخطأ صديق يدلك على الطريق.","An error is a friend showing you the way."]]],
comm:["عندما يخطئ أحد اليوم، صحّح له بلطف وعلى انفراد. وعندما تخطئ أنت قل ببساطة: «أخطأت، سأصلح ذلك».","When someone makes a mistake today, correct them kindly and in private. When you make one, simply say: “I was wrong, I'll fix it”."],
yt:"javascript for beginners console"});

D({d:30,
t:["المتغيرات: علب الذاكرة","Variables: memory jars"],
s:["let وconst وأنواع القيم","let, const and value types"],
story:["المتغير مثل علبة في المطبخ مكتوب عليها اسم: «سكر»، «ملح». تضع فيها شيئًا وتستعمله لاحقًا بندائها باسمها. `let` علبة يمكن تغيير ما فيها، و`const` علبة مغلقة لا يتغير ما فيها.",
"A variable is like a kitchen jar with a name on it: “sugar”, “salt”. You put something in it and use it later by calling its name. `let` is a jar whose content can change; `const` is a sealed jar that never changes."],
pts:[
["`let age = 15;` ويمكن تغييرها لاحقًا: `age = 16;`.","`let age = 15;` and you can change it later: `age = 16;`."],
["`const name = \"سعيد\";` ثابتة لا تتغير.","`const name = \"Said\";` is constant and never changes."],
["أنواع القيم: نص `\"...\"` (string)، رقم `42` (number)، صح/خطأ `true` و`false` (boolean).","Value types: text `\"...\"` (string), number `42`, true/false `true` and `false` (boolean)."],
["جمع النصوص: `\"مرحبًا \" + name`. و`typeof` يخبرك بنوع القيمة.","Joining text: `\"Hello \" + name`. `typeof` tells you a value's type."],
["أسماء المتغيرات بالإنجليزية وبلا مسافات: `myName` وليس `my name`.","Variable names are in English with no spaces: `myName`, not `my name`."]],
code:`<script>
  const name = "سعيد";
  let age = 15;
  let likesCode = true;

  console.log("اسمي " + name);
  console.log("عمري " + age);

  age = age + 1; // مرّت سنة!
  console.log("السنة القادمة سيصبح عمري " + age);

  console.log(typeof name);
  console.log(typeof age);
  console.log(typeof likesCode);
</script>`,
note:["ارسم 3 علب: `name` فيها اسمك، `age` فيها عمرك، `isStudent` فيها `true`. واكتب بجانب كل علبة نوعها.","Draw 3 jars: `name` with your name, `age` with your age, `isStudent` with `true`. Write each jar's type next to it."],
task:["اكتب برنامجًا فيه متغيرات: اسمك، مدينتك، وعدد أيام دراستك في هذه الرحلة. اطبع جملة كاملة: «أنا ... من ... ودرست ... يومًا».","Write a program with variables: your name, your city and the number of days you studied on this journey. Print a full sentence: “I am ... from ... and I studied ... days”."],
hint:["اجمع النصوص والمتغيرات بـ `+` ولا تنسَ المسافات داخل النص.","Join text and variables with `+` and don't forget the spaces inside the text."],
sol:`const myName = "سعيد";
const city = "فاس";
let days = 30;
console.log("أنا " + myName + " من " + city + " ودرست " + days + " يومًا");`,
q:[
[["أي كلمة لعلبة لا يتغير محتواها؟","Which keyword is for a jar that never changes?"],["let","const","change"],1,["const = constant = ثابت.","const = constant."]],
[["ما نوع القيمة `\"15\"` (بين علامتي تنصيص)؟","What type is `\"15\"` (in quotes)?"],["number","string","boolean"],1,["علامات التنصيص تجعلها نصًا.","Quotes make it text."]],
[["ماذا يطبع `console.log(\"5\" + 5)`؟","What does `console.log(\"5\" + 5)` print?"],["\"55\"","10",[ "خطأ","Error"]],0,["إذا كان أحدهما نصًا، الـ + تلصق ولا تجمع.","If one is text, + glues instead of adding."]]],
comm:["احفظ اليوم شيئًا صغيرًا عن شخص (اسم أخيه، رياضته المفضلة) واسأله عنه في المرة القادمة.","Remember something small about someone today (their brother's name, their favorite sport) and ask about it next time."],
yt:"javascript variables let const"});

D({d:31,
t:["النصوص والأرقام","Strings and numbers"],
s:["العمليات وMath والقوالب النصية","Operations, Math and template literals"],
story:["النص مثل عقد من الخرز: كل حرف خرزة. والأرقام مثل الآلة الحاسبة. JavaScript يعطيك أدوات جاهزة: يعدّ الحروف، يكبّرها، يبحث فيها، ويحسب كل العمليات، بل ويرمي النرد!",
"A string is like a necklace of beads: each letter is a bead. Numbers are like a calculator. JavaScript gives you ready tools: it counts letters, capitalizes them, searches inside them, does all the math, and even rolls dice!"],
pts:[
["العمليات: `+` و`-` و`*` و`/`، و`%` باقي القسمة.","Operations: `+`, `-`, `*`, `/`, and `%` is the remainder."],
["`text.length` عدد الحروف، و`text.toUpperCase()` حروف كبيرة، و`text.includes(\"x\")` هل يحتوي؟","`text.length` counts letters, `text.toUpperCase()` capitalizes, `text.includes(\"x\")` checks if it contains."],
["القالب النصي بعلامة ` (backtick) يدخل المتغيرات بسهولة.","A template literal uses backticks to put variables inside text easily."],
["`Math.round` تقريب، و`Math.floor` للأسفل، و`Math.random()` رقم عشوائي بين 0 و1.","`Math.round` rounds, `Math.floor` rounds down, `Math.random()` is a random number between 0 and 1."],
["`Number(\"5\")` يحوّل النص إلى رقم.","`Number(\"5\")` turns text into a number."]],
code:`<script>
  const name = "Said";
  console.log(name.length);
  console.log(name.toUpperCase());
  console.log("I love coding".includes("love"));

  const age = 15;
  console.log(\`مرحبًا \${name}، عمرك \${age} سنة\`);

  console.log(10 + 3, 10 - 3, 10 * 3, 10 / 3);
  console.log(10 % 3); // باقي القسمة
  console.log(Math.round(4.6));

  // نرد من 1 إلى 6
  const dice = Math.floor(Math.random() * 6) + 1;
  console.log("النرد: " + dice);

  console.log(Number("5") + 5);
</script>`,
note:["ارسم نردًا واكتب تحته المعادلة: `Math.floor(Math.random() * 6) + 1`، واشرح بكلماتك كل جزء.","Draw a die and write the formula under it: `Math.floor(Math.random() * 6) + 1`, and explain each part in your words."],
task:["اكتب «آلة حاسبة للمصروف»: متغير للمصروف اليومي وآخر لعدد الأيام، واطبع المجموع في جملة بقالب نصي. ثم ارمِ نردين واطبع مجموعهما.","Write a “pocket money calculator”: a variable for daily money and one for days, and print the total in a sentence with a template literal. Then roll two dice and print their sum."],
hint:["كل نرد معادلة مستقلة.","Each die is its own formula."],
sol:`const daily = 10;
const days = 7;
console.log(\`مصروف الأسبوع: \${daily * days} درهم\`);

const d1 = Math.floor(Math.random() * 6) + 1;
const d2 = Math.floor(Math.random() * 6) + 1;
console.log(\`النرد: \${d1} و \${d2} = \${d1 + d2}\`);`,
q:[
[["كم يعطي `\"hello\".length`؟","What is `\"hello\".length`?"],["4","5","6"],1,["5 حروف: h-e-l-l-o.","5 letters: h-e-l-l-o."]],
[["كم يعطي `10 % 3`؟","What is `10 % 3`?"],["1","3","0"],0,["10 = 3×3 + 1، الباقي 1.","10 = 3×3 + 1, remainder 1."]],
[["ماذا يعطي `Math.floor(4.9)`؟","What does `Math.floor(4.9)` give?"],["4","5","4.9"],0,["floor = الأرض: ينزل دائمًا.","floor always goes down."]]],
comm:["الأرقام لا تكذب، لكن الكلمات يمكن أن تجرح. اليوم، قبل أن تنتقد أحدًا، عدّ له 3 أشياء جيدة فيه.","Numbers don't lie, but words can hurt. Today, before criticizing someone, count 3 good things about them."],
yt:"javascript strings numbers math"});

D({d:32,
t:["الشروط: الحاسوب يقرر","Conditions: the computer decides"],
s:["if وelse والمقارنات","if, else and comparisons"],
story:["كل صباح تقرر: «إذا كانت السماء تمطر آخذ المظلة، وإلا آخذ نظارة الشمس». هذا هو `if/else`! الحاسوب يسأل سؤالًا جوابه صح أو خطأ، ثم يختار الطريق.",
"Every morning you decide: “If it's raining I take the umbrella, otherwise I take sunglasses”. That's `if/else`! The computer asks a question whose answer is true or false, then picks a path."],
pts:[
["`if (شرط) { ... } else { ... }`.","`if (condition) { ... } else { ... }`."],
["المقارنة: `===` يساوي، `!==` لا يساوي، `>` أكبر، `<` أصغر، `>=` أكبر أو يساوي.","Comparisons: `===` equals, `!==` not equal, `>` greater, `<` smaller, `>=` greater or equal."],
["انتبه: `=` للتخزين في علبة، و`===` للمقارنة.","Careful: `=` stores in a jar, `===` compares."],
["`else if` لأكثر من اختيارين.","`else if` for more than two choices."],
["`&&` تعني «و»، و`||` تعني «أو».","`&&` means “and”, `||` means “or”."]],
code:`<script>
  let score = 75;

  if (score >= 90) {
    console.log("ممتاز!");
  } else if (score >= 50) {
    console.log("ناجح، أحسنت!");
  } else {
    console.log("لا بأس، حاول مرة أخرى.");
  }

  let isRaining = true;
  let isCold = false;

  if (isRaining && isCold) {
    console.log("خذ المظلة والمعطف");
  } else if (isRaining || isCold) {
    console.log("خذ شيئًا واحدًا على الأقل");
  }
</script>`,
note:["ارسم شجرة قرار: «هل أنهيت واجباتي؟» ← نعم: ألعب / لا: أدرس. ثم حوّلها إلى `if/else` بخط يدك.","Draw a decision tree: “Did I finish my homework?” → yes: play / no: study. Then turn it into `if/else` by hand."],
task:["اكتب برنامج «ماذا ألبس؟»: متغير `temperature`؛ إذا كانت أكبر من 25 اطبع «قميص خفيف»، وإذا كانت بين 15 و25 «سترة»، وإلا «معطف».","Write a “What should I wear?” program: a `temperature` variable; above 25 print “T-shirt”, between 15 and 25 “jacket”, otherwise “coat”."],
hint:["ابدأ بأكبر حالة: `if (temperature > 25)` ثم `else if (temperature >= 15)`.","Start with the biggest case: `if (temperature > 25)` then `else if (temperature >= 15)`."],
sol:`let temperature = 18;

if (temperature > 25) {
  console.log("قميص خفيف");
} else if (temperature >= 15) {
  console.log("سترة");
} else {
  console.log("معطف");
}`,
q:[
[["ما الفرق بين `=` و`===`؟","What's the difference between `=` and `===`?"],[["لا فرق","None"],["`=` تخزين و`===` مقارنة","`=` stores, `===` compares"],["`===` أسرع فقط","`===` is just faster"]],1,["خطأ مشهور جدًا عند المبتدئين!","A very famous beginner mistake!"]],
[["إذا كان `score = 40`، ماذا يطبع المثال؟","If `score = 40`, what does the example print?"],[["ممتاز","Excellent"],["ناجح","Passed"],["لا بأس، حاول مرة أخرى","Try again"]],2,["40 أقل من 50 فيذهب إلى else.","40 is below 50, so it goes to else."]],
[["ماذا تعني `&&`؟","What does `&&` mean?"],[["أو","or"],["و","and"],["لا","not"]],1,["الشرطان يجب أن يكونا صحيحين.","Both conditions must be true."]]],
comm:["قبل أن تحكم على شخص اليوم، اسأل نفسك: «ربما هناك سبب لا أعرفه؟». مثل if، فكّر في الاحتمالات قبل القرار.","Before judging someone today, ask yourself: “Maybe there's a reason I don't know?”. Like if, consider the possibilities before deciding."],
yt:"javascript if else conditions"});

D({d:33,
t:["الدوال: وصفات تُعاد","Functions: reusable recipes"],
s:["function والمدخلات وreturn","function, parameters and return"],
story:["الدالة مثل وصفة الشاي: تكتبها مرة واحدة، ثم كلما أردت شايًا تقول «حضّر الشاي» بدل أن تعيد كل الخطوات. ويمكن أن تعطي الوصفة «مكونات» (مدخلات)، فتحضّر شايًا بالنعناع أو بالشيبة.",
"A function is like a tea recipe: you write it once, then whenever you want tea you say “make tea” instead of repeating all the steps. You can give the recipe ingredients (inputs), so you make mint tea or sage tea."],
pts:[
["التعريف: `function greet(name) { ... }`.","Define: `function greet(name) { ... }`."],
["النداء: `greet(\"مريم\");`.","Call: `greet(\"Mariam\");`."],
["المدخلات (parameters) بين القوسين.","Inputs (parameters) go between the parentheses."],
["`return` تعيد نتيجة: `function add(a, b) { return a + b; }`.","`return` gives back a result: `function add(a, b) { return a + b; }`."],
["الدوال تجعل الكود منظمًا وتمنع التكرار.","Functions keep code organized and avoid repetition."]],
code:`<script>
  function greet(name) {
    console.log("مرحبًا يا " + name + "!");
  }

  greet("مريم");
  greet("يوسف");

  function add(a, b) {
    return a + b;
  }

  let total = add(10, 5);
  console.log("المجموع: " + total);

  function makeTea(herb) {
    return "شاي بـ" + herb + " جاهز!";
  }
  console.log(makeTea("النعناع"));
</script>`,
note:["اكتب وصفة الشاي على شكل دالة: `function makeTea(herb) { ... }` واكتب الخطوات داخلها بالعربية.","Write the tea recipe as a function: `function makeTea(herb) { ... }` with the steps inside in your own words."],
task:["اكتب دالة `isAdult(age)` تعيد `true` إذا كان العمر 18 أو أكثر، وإلا `false`. ثم دالة `area(width, height)` تحسب مساحة مستطيل. جرّبهما بـ `console.log`.","Write `isAdult(age)` returning `true` if age is 18 or more, otherwise `false`. Then `area(width, height)` that computes a rectangle's area. Test both with `console.log`."],
hint:["`return age >= 18;` تعيد true أو false مباشرة.","`return age >= 18;` returns true or false directly."],
sol:`function isAdult(age) {
  return age >= 18;
}

function area(width, height) {
  return width * height;
}

console.log(isAdult(20)); // true
console.log(isAdult(12)); // false
console.log(area(5, 3)); // 15`,
q:[
[["كيف ننادي دالة اسمها `hello`؟","How do we call a function named `hello`?"],["hello","hello()","function hello"],1,["الأقواس () هي التي تشغّلها.","The parentheses () run it."]],
[["ماذا تفعل `return`؟","What does `return` do?"],[["تحذف الدالة","Deletes the function"],["تعيد نتيجة من الدالة","Gives back a result"],["تطبع في الصفحة","Prints on the page"]],1,["النتيجة يمكن تخزينها في متغير.","The result can be stored in a variable."]],
[["ماذا يطبع `console.log(add(2, 3))`؟","What does `console.log(add(2, 3))` print?"],["23","5","add"],1,["add تجمع الرقمين.","add sums the two numbers."]]],
comm:["اصنع «وصفة» للاعتذار الجيد: سمِّ الخطأ بوضوح، قل «آسف» بلا «لكن»، وقل ماذا ستفعل لإصلاحه.","Make a “recipe” for a good apology: name the mistake clearly, say “sorry” without “but”, and say what you'll do to fix it."],
yt:"javascript functions"});

D({d:34,
t:["DOM: JavaScript يحرّك الصفحة","The DOM: JavaScript moves the page"],
s:["querySelector والأحداث","querySelector and events"],
story:["الصفحة بالنسبة لـ JavaScript شجرة عائلة كبيرة اسمها DOM. كل وسم فرد في العائلة. JavaScript يستطيع أن ينادي أي فرد، ويغيّر نصه أو لونه، و«يستمع» إليه حتى يُضغط عليه.",
"To JavaScript, the page is a big family tree called the DOM. Every tag is a family member. JavaScript can call any member, change its text or color, and “listen” to it until it's clicked."],
pts:[
["`document.querySelector(\"#id\")` أو `(\".class\")` يمسك عنصرًا.","`document.querySelector(\"#id\")` or `(\".class\")` grabs an element."],
["`element.textContent = \"نص جديد\"` يغيّر النص.","`element.textContent = \"new text\"` changes the text."],
["`element.style.color = \"red\"` يغيّر التنسيق.","`element.style.color = \"red\"` changes the style."],
["`element.addEventListener(\"click\", function () { ... })` يستمع للنقر.","`element.addEventListener(\"click\", function () { ... })` listens for clicks."],
["`element.classList.toggle(\"dark\")` يضيف class أو يحذفه.","`element.classList.toggle(\"dark\")` adds or removes a class."]],
code:`<style>
  .dark { background-color: #222; color: white; }
  button { font-size: 18px; padding: 8px 16px; }
</style>
<h1 id="title">اضغط على الأزرار</h1>
<button id="hello">قل مرحبًا</button>
<button id="mode">الوضع الليلي</button>
<p id="count">عدد النقرات: 0</p>

<script>
  const title = document.querySelector("#title");
  const helloBtn = document.querySelector("#hello");
  const modeBtn = document.querySelector("#mode");
  const countText = document.querySelector("#count");
  let clicks = 0;

  helloBtn.addEventListener("click", function () {
    title.textContent = "مرحبًا بك يا بطل!";
    title.style.color = "#e8562a";
    clicks = clicks + 1;
    countText.textContent = "عدد النقرات: " + clicks;
  });

  modeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
  });
</script>`,
note:["ارسم شجرة DOM: في الأعلى `html`، تحته `head` و`body`، وتحت `body`: `h1` و`button` و`p`.","Draw the DOM tree: `html` on top, `head` and `body` under it, and under `body`: `h1`, `button`, `p`."],
task:["اصنع «عدّادًا»: رقم كبير في الوسط، زر «+1»، زر «-1»، وزر «تصفير».","Make a “counter”: a big number in the middle, a “+1” button, a “-1” button and a “reset” button."],
hint:["متغير واحد `count`، وبعد كل نقرة اكتب `number.textContent = count;`.","One `count` variable; after each click write `number.textContent = count;`."],
sol:`<h1 id="number">0</h1>
<button id="plus">+1</button>
<button id="minus">-1</button>
<button id="reset">تصفير</button>
<script>
  const number = document.querySelector("#number");
  let count = 0;
  document.querySelector("#plus").addEventListener("click", function () {
    count = count + 1;
    number.textContent = count;
  });
  document.querySelector("#minus").addEventListener("click", function () {
    count = count - 1;
    number.textContent = count;
  });
  document.querySelector("#reset").addEventListener("click", function () {
    count = 0;
    number.textContent = count;
  });
</script>`,
q:[
[["كيف نمسك عنصرًا له `id=\"box\"`؟","How do we grab an element with `id=\"box\"`?"],["document.querySelector(\"#box\")","document.querySelector(\"box\")","get(box)"],0,["مثل CSS: # للـ id.","Like CSS: # for id."]],
[["لتغيير نص عنصر نستعمل:","To change an element's text we use:"],["element.textContent","element.click","element.color"],0,["textContent = محتوى النص.","textContent = the text content."]],
[["ما هو `\"click\"` في `addEventListener(\"click\", ...)`؟","What is `\"click\"` in `addEventListener(\"click\", ...)`?"],[["اسم الحدث الذي ننتظره","The name of the event we wait for"],["اسم الزر","The button's name"],["لون الزر","The button's color"]],0,["هناك أحداث أخرى: input، keydown...","There are others: input, keydown..."]]],
comm:["«استمع» كما يستمع `addEventListener`: ضع هاتفك جانبًا اليوم عندما يكلمك أحد.","“Listen” like `addEventListener`: put your phone away today when someone talks to you."],
yt:"javascript dom events"});

D({d:35,proj:5,
t:["مشروع 5: صفحة ذكية","Project 5: a smart page"],
s:["ترحيب حسب الوقت + عدّاد + وضع ليلي","Greeting by time + counter + dark mode"],
story:["أول صفحة «تفكر»! ستقول «صباح الخير» أو «مساء الخير» حسب الساعة، وفيها عدّاد للماء الذي تشربه اليوم، وزر وضع ليلي. ستستعمل المتغيرات والشروط والدوال وDOM معًا.",
"Your first page that “thinks”! It says “Good morning” or “Good evening” depending on the time, has a counter for the glasses of water you drink today, and a dark mode button. You'll use variables, conditions, functions and the DOM together."],
steps:[
["ارسم الواجهة في دفترك: تحية، عدّاد الماء، زر الوضع الليلي.","Sketch the interface: greeting, water counter, dark mode button."],
["HTML: `h1` للتحية، رقم كبير، زر «+ كأس ماء»، زر «الوضع الليلي».","HTML: an `h1` for the greeting, a big number, a “+ glass” button, a “dark mode” button."],
["اقرأ الساعة: `const hour = new Date().getHours();`.","Read the hour: `const hour = new Date().getHours();`."],
["بـ `if/else`: قبل 12 «صباح الخير»، قبل 18 «مساء الخير»، وإلا «تصبح على خير».","With `if/else`: before 12 “Good morning”, before 18 “Good afternoon”, else “Good night”."],
["دالة `addGlass()` تزيد العدّاد وتكتب رسالة تشجيع عند 8 كؤوس.","A function `addGlass()` that increases the counter and shows a cheer message at 8 glasses."],
["الوضع الليلي بـ `classList.toggle` ومتغيرات CSS.","Dark mode with `classList.toggle` and CSS variables."],
["زيّنها بـ CSS: وسط الشاشة، أزرار كبيرة، حركة hover.","Style it: centered, big buttons, hover motion."],
["استعملها فعلًا اليوم!","Actually use it today!"]],
code:`<style>
  :root { --bg: #ffffff; --text: #1b1b1f; }
  .dark { --bg: #1b1b1f; --text: #f2f0ea; }
  body { background: var(--bg); color: var(--text); text-align: center; font-family: Tahoma, sans-serif; }
  #glasses { font-size: 64px; margin: 10px; }
  button { font-size: 18px; padding: 10px 18px; margin: 4px; border-radius: 10px; border: none; cursor: pointer; }
</style>
<h1 id="greet">...</h1>
<p>كؤوس الماء اليوم:</p>
<div id="glasses">0</div>
<button id="add">+ كأس ماء</button>
<button id="mode">الوضع الليلي</button>
<p id="msg"></p>
<script>
  const hour = new Date().getHours();
  const greet = document.querySelector("#greet");
  // 1. اكتب if/else للتحية هنا

  let glasses = 0;
  // 2. اكتب الدالة addGlass ثم اربطها بالزر

  // 3. الوضع الليلي
</script>`,
sol:`<script>
  const hour = new Date().getHours();
  const greet = document.querySelector("#greet");
  if (hour < 12) {
    greet.textContent = "صباح الخير!";
  } else if (hour < 18) {
    greet.textContent = "مساء الخير!";
  } else {
    greet.textContent = "تصبح على خير!";
  }

  let glasses = 0;
  const glassesEl = document.querySelector("#glasses");
  const msg = document.querySelector("#msg");
  function addGlass() {
    glasses = glasses + 1;
    glassesEl.textContent = glasses;
    if (glasses >= 8) {
      msg.textContent = "رائع! شربت ما يكفي اليوم.";
    }
  }
  document.querySelector("#add").addEventListener("click", addGlass);
  document.querySelector("#mode").addEventListener("click", function () {
    document.body.classList.toggle("dark");
  });
</script>`,
note:["اكتب «الخوارزمية» بالعربية قبل الكود: 1) اقرأ الساعة 2) اختر التحية 3) ... المبرمجون يفكرون على الورق أولًا.","Write the “algorithm” in words before coding: 1) read the hour 2) pick the greeting 3) ... Programmers think on paper first."],
comm:["قل «صباح الخير» اليوم لشخص لا تكلمه عادة: جار، حارس، بائع. التحية الصادقة تصنع يوم الآخرين.","Say “good morning” today to someone you don't usually talk to: a neighbor, a guard, a seller. A sincere greeting makes someone's day."],
yt:"javascript beginner project"});

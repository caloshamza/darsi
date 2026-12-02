/* الأسبوع 2 — HTML المتقدم وبداية CSS / Week 2 — More HTML and first CSS */
D({d:8,
t:["النماذج: كيف يكلمك الزائر","Forms: how visitors talk to you"],
s:["الخانات والأزرار","Inputs and buttons"],
story:["النموذج (form) مثل ورقة تسجيل في المدرسة: فيها خانات فارغة يملؤها الشخص ثم يسلّمها. في الويب، الخانة اسمها `input`، واسمها الصغير بجانبها `label`، وزر التسليم `button`.",
"A form is like a school registration sheet: it has empty boxes that a person fills in and hands back. On the web, a box is an `input`, its little name next to it is a `label`, and the hand-in button is a `button`."],
pts:[
["`<form>` هو الورقة كلها.","`<form>` is the whole sheet."],
["`<label>` اسم الخانة، و`<input>` الخانة نفسها.","`<label>` is the box's name, `<input>` is the box itself."],
["`type` يحدد نوع الخانة: `text` و`email` و`number` و`password` و`checkbox`.","`type` sets the kind of box: `text`, `email`, `number`, `password`, `checkbox`."],
["`placeholder` نص رمادي يساعد الزائر.","`placeholder` is grey helper text."],
["`<textarea>` لنص طويل. اربط label بالخانة: قيمة `for` = قيمة `id`.","`<textarea>` is for long text. Link a label to its box: `for` value = `id` value."]],
code:`<h2>استمارة التسجيل في النادي</h2>
<form>
  <label for="name">الاسم:</label>
  <input type="text" id="name" placeholder="اكتب اسمك">
  <br><br>
  <label for="age">العمر:</label>
  <input type="number" id="age">
  <br><br>
  <label for="msg">لماذا تريد الانضمام؟</label><br>
  <textarea id="msg" rows="3"></textarea>
  <br><br>
  <input type="checkbox" id="ok">
  <label for="ok">أوافق على قوانين النادي</label>
  <br><br>
  <button type="submit">سجّلني</button>
</form>`,
note:["ارسم استمارة تسجيل بخانات فارغة، واكتب بجانب كل خانة نوعها: text أو email أو number.","Draw a registration sheet with empty boxes, and write each box's type next to it: text, email or number."],
task:["اصنع نموذج «اتصل بنا»: الاسم (text)، البريد (email)، الرسالة (textarea)، وزر «أرسل».","Make a “Contact us” form: name (text), email (email), message (textarea), and a “Send” button."],
hint:["أعطِ كل خانة `id`، واكتب نفس القيمة في `for` داخل `label`.","Give each box an `id`, and write the same value in the label's `for`."],
sol:`<form>
  <label for="n">الاسم</label>
  <input type="text" id="n" placeholder="اسمك">
  <br><br>
  <label for="e">البريد</label>
  <input type="email" id="e" placeholder="name@example.com">
  <br><br>
  <label for="m">الرسالة</label><br>
  <textarea id="m" rows="4"></textarea>
  <br><br>
  <button type="submit">أرسل</button>
</form>`,
q:[
[["أي `type` مناسب لكتابة البريد الإلكتروني؟","Which `type` is right for an email?"],["text","email","number"],1,["email يتحقق تلقائيًا من وجود @.","email automatically checks for the @."]],
[["ما فائدة `placeholder`؟","What is `placeholder` for?"],[["نص مساعد رمادي داخل الخانة","Grey helper text inside the box"],["يرسل النموذج","Sends the form"],["يلوّن الخانة","Colors the box"]],0,["يختفي عندما يبدأ الزائر بالكتابة.","It disappears when the visitor starts typing."]],
[["لكتابة رسالة طويلة نستعمل:","For a long message we use:"],["`<input>`","`<textarea>`","`<label>`"],1,["textarea تقبل عدة أسطر.","textarea accepts many lines."]]],
comm:["عندما يشرح لك أحد شيئًا اليوم، أعد صياغة كلامه: «إذا فهمتك جيدًا، تقصد أن...».","When someone explains something to you today, repeat it in your words: “If I understand you well, you mean that...”."],
yt:"html forms"});

D({d:9,
t:["HTML الدلالي: غرف البيت","Semantic HTML: rooms of the house"],
s:["header وnav وmain وfooter","header, nav, main and footer"],
story:["البيت المرتب فيه غرف لها أسماء: مطبخ، غرفة نوم، صالون. والصفحة المرتبة كذلك: `<header>` رأس الصفحة، `<nav>` قائمة التنقل، `<main>` المحتوى الرئيسي، `<section>` قسم، `<footer>` أسفل الصفحة. تسمى «دلالية» لأن أسماءها تشرح معناها.",
"A tidy house has named rooms: kitchen, bedroom, living room. A tidy page too: `<header>` is the top, `<nav>` is the menu, `<main>` is the main content, `<section>` is a part, `<footer>` is the bottom. They are called semantic because their names explain their meaning."],
pts:[
["`header` و`nav` و`main` و`section` و`article` و`footer`.","`header`, `nav`, `main`, `section`, `article`, `footer`."],
["`<div>` علبة بلا معنى خاص لتجميع العناصر، و`<span>` علبة صغيرة داخل السطر.","`<div>` is a box with no special meaning to group things; `<span>` is a small box inside a line."],
["جوجل وقارئات الشاشة للمكفوفين تفهم الصفحة الدلالية أفضل.","Google and screen readers for blind people understand semantic pages better."],
["`main` واحد فقط في الصفحة.","Only one `main` per page."]],
code:`<header>
  <h1>مدونة سعيد</h1>
  <nav>
    <a href="#">الرئيسية</a> |
    <a href="#">مقالاتي</a> |
    <a href="#">تواصل</a>
  </nav>
</header>
<main>
  <section>
    <h2>آخر مقال</h2>
    <article>
      <h3>كيف بدأت تعلم البرمجة</h3>
      <p>كل شيء بدأ بسطر واحد...</p>
    </article>
  </section>
</main>
<footer>
  <p>جميع الحقوق محفوظة 2026</p>
</footer>`,
note:["ارسم صفحة مقسمة إلى غرف ولوّن كل غرفة: header في الأعلى، nav تحته، main في الوسط، footer في الأسفل.","Draw a page divided into rooms and color each: header on top, nav under it, main in the middle, footer at the bottom."],
task:["أعد ترتيب صفحة `about.html` باستعمال `header` و`main` و`section` لكل قسم و`footer`.","Reorganize your `about.html` with `header`, `main`, a `section` for each part, and a `footer`."],
hint:["الوسوم الدلالية لا تغيّر الشكل الآن، لكنها تنظّم الكود وتسهّل CSS لاحقًا.","Semantic tags don't change the look now, but they organize the code and make CSS easier later."],
sol:`<header>
  <h1>سعيد</h1>
</header>
<main>
  <section>
    <h2>هواياتي</h2>
    <ul><li>الرسم</li><li>كرة القدم</li></ul>
  </section>
  <section>
    <h2>حلمي</h2>
    <p>أن أصبح مبرمجًا.</p>
  </section>
</main>
<footer>
  <p>صنعته بيدي 2026</p>
</footer>`,
q:[
[["أي وسم لقائمة روابط التنقل؟","Which tag is for navigation links?"],["footer","nav","main"],1,["nav = navigation.","nav = navigation."]],
[["ما هو `<div>`؟","What is `<div>`?"],[["علبة بلا معنى خاص لتجميع العناصر","A box with no special meaning to group things"],["وسم للعناوين","A heading tag"],["وسم للروابط","A link tag"]],0,["نستعمله كثيرًا مع CSS.","We use it a lot with CSS."]],
[["لماذا نستعمل الوسوم الدلالية؟","Why use semantic tags?"],[["لأنها ملونة","Because they are colorful"],["لأن جوجل والمكفوفين يفهمون الصفحة أفضل","Because Google and blind people understand the page better"],["لأنها أقصر","Because they are shorter"]],1,["الكود المنظم يحترم كل الزوار.","Organized code respects every visitor."]]],
comm:["نظّم كلامك مثل صفحة دلالية: ابدأ بالفكرة الرئيسية، ثم التفاصيل، ثم خاتمة قصيرة. جرّب ذلك مرة اليوم.","Organize your words like a semantic page: start with the main idea, then the details, then a short ending. Try it once today."],
yt:"html semantic elements"});

D({d:10,
t:["CSS: نُلبس الصفحة","CSS: dressing the page"],
s:["المحدد والخاصية والقيمة","Selector, property and value"],
story:["HTML وحده مثل شخص بملابس بيضاء بسيطة. CSS هو خزانة الملابس: ألوان وأحجام وأماكن. قاعدة CSS لها ثلاثة أجزاء: مَن؟ (المحدد selector)، ماذا نغيّر؟ (الخاصية property)، إلى ماذا؟ (القيمة value).",
"HTML alone is like a person in plain white clothes. CSS is the wardrobe: colors, sizes and positions. A CSS rule has three parts: who? (the selector), what do we change? (the property), to what? (the value)."],
pts:[
["شكل القاعدة: `h1 { color: red; }`.","A rule looks like: `h1 { color: red; }`."],
["المحدد `h1` يعني: كل عناوين h1 في الصفحة.","The selector `h1` means: every h1 on the page."],
["كل سطر ينتهي بفاصلة منقوطة `;`.","Each line ends with a semicolon `;`."],
["`color` لون النص، و`background-color` لون الخلفية.","`color` is the text color, `background-color` is the background color."],
["مكان CSS: داخل `<style>`، أو الأفضل في ملف `style.css` نربطه بـ `<link rel=\"stylesheet\" href=\"style.css\">`.","Where CSS goes: inside `<style>`, or better in a `style.css` file linked with `<link rel=\"stylesheet\" href=\"style.css\">`."]],
code:`<style>
  body {
    background-color: #fff8e1;
  }
  h1 {
    color: #e8562a;
  }
  p {
    color: #333333;
    background-color: #ffe082;
  }
</style>

<h1>أول صفحة ملوّنة</h1>
<p>أصبح لصفحتي ألوان!</p>`,
note:["اكتب قاعدة CSS كبيرة ولوّن كل جزء بلون: المحدد بالأحمر، الخاصية بالأزرق، القيمة بالأخضر.","Write one big CSS rule and color each part: the selector in red, the property in blue, the value in green."],
task:["أنشئ ملف `style.css` بجانب `about.html` واربطه بها، ثم غيّر لون الخلفية ولون العناوين ولون الفقرات.","Create a `style.css` file next to `about.html`, link it, then change the background, heading and paragraph colors."],
hint:["ضع سطر `<link rel=\"stylesheet\" href=\"style.css\">` داخل `head`، وتأكد من اسم الملف.","Put `<link rel=\"stylesheet\" href=\"style.css\">` inside `head`, and check the file name."],
sol:`/* style.css */
body {
  background-color: #f0f7ff;
}
h1, h2 {
  color: #2a7de1;
}
p {
  color: #222222;
}`,
q:[
[["في `p { color: blue; }` ما هو المحدد؟","In `p { color: blue; }` what is the selector?"],["color","p","blue"],1,["المحدد يختار العناصر التي نلبسها.","The selector picks the elements we dress."]],
[["أي خاصية تغيّر لون الخلفية؟","Which property changes the background color?"],["color","background-color","font-color"],1,["color للنص فقط.","color is only for the text."]],
[["بماذا ينتهي كل سطر في CSS؟","What ends each CSS line?"],[["نقطة .","A period ."],["فاصلة منقوطة ;","A semicolon ;"],["نقطتان :","A colon :"]],1,["النقطتان بين الخاصية والقيمة، والفاصلة المنقوطة في الآخر.","The colon goes between property and value; the semicolon at the end."]]],
comm:["امدح شيئًا محددًا في شخص اليوم: بدل «أنت رائع» قل «أعجبتني طريقتك في شرح الدرس».","Praise something specific in someone today: instead of “you're great”, say “I liked how you explained the lesson”."],
yt:"css introduction"});

D({d:11,
t:["الخطوط والنصوص","Fonts and text"],
s:["الحجم والنوع والمحاذاة","Size, family and alignment"],
story:["الخط مثل صوت الكاتب: يمكن أن يكون جادًا أو مرحًا أو أنيقًا. CSS يتحكم في حجم الخط ونوعه وسمكه ومكانه في السطر.",
"A font is like the writer's voice: it can be serious, playful or elegant. CSS controls the font's size, family, thickness and place in the line."],
pts:[
["`font-size` حجم الخط، مثل `18px`.","`font-size` is the size, like `18px`."],
["`font-family` نوع الخط، مثل `\"Tajawal\", sans-serif` (الثاني احتياطي).","`font-family` is the typeface, like `\"Tajawal\", sans-serif` (the second is a backup)."],
["`font-weight` السمك: `400` عادي و`700` عريض.","`font-weight` is thickness: `400` normal, `700` bold."],
["`text-align` المحاذاة: `center` أو `right` أو `left`.","`text-align`: `center`, `right` or `left`."],
["`line-height: 1.8` مسافة مريحة بين الأسطر. وخطوط Google Fonts مجانية، منها خطوط عربية جميلة مثل Tajawal وCairo.","`line-height: 1.8` gives comfy space between lines. Google Fonts are free, including nice Arabic ones like Tajawal and Cairo."]],
code:`<style>
  body {
    font-family: Tahoma, sans-serif;
    line-height: 1.8;
  }
  h1 {
    font-size: 40px;
    text-align: center;
  }
  h2 {
    font-size: 16px;
    color: gray;
    font-weight: 400;
  }
  strong {
    font-weight: 700;
    color: #e8562a;
  }
</style>
<h1>عنوان في الوسط</h1>
<h2>عنوان صغير رمادي ورفيع</h2>
<p>نص مريح للقراءة لأن المسافة بين الأسطر <strong>كافية</strong>.</p>`,
note:["اكتب كلمة «مرحبا» بثلاثة أشكال: كبيرة عريضة، صغيرة رفيعة، وفي الوسط. واكتب بجانب كل واحدة خصائص CSS المناسبة.","Write “Hello” three ways: big and bold, small and thin, and centered. Next to each, write the matching CSS properties."],
task:["أضف خط Tajawal إلى صفحتك: ادخل fonts.google.com، ابحث عن Tajawal، انسخ سطر `<link>` إلى `head`، ثم اكتب `font-family: \"Tajawal\", sans-serif;` داخل `body`.","Add the Tajawal font: go to fonts.google.com, search Tajawal, copy the `<link>` line into `head`, then write `font-family: \"Tajawal\", sans-serif;` in `body`."],
hint:["إذا لم يتغير الخط، تأكد أن سطر link قبل ملف style.css.","If the font doesn't change, make sure the link line comes before style.css."],
sol:`body {
  font-family: "Tajawal", sans-serif;
  font-size: 18px;
  line-height: 1.8;
}
h1 {
  text-align: center;
  font-weight: 700;
}`,
q:[
[["أي خاصية تغيّر حجم الخط؟","Which property changes the text size?"],["font-size","text-size","font-weight"],0,["size = الحجم.","size = how big."]],
[["ماذا يفعل `text-align: center`؟","What does `text-align: center` do?"],[["يكبّر النص","Makes text bigger"],["يضع النص في الوسط","Centers the text"],["يلوّن النص","Colors the text"]],1,["align = محاذاة.","align = alignment."]],
[["لماذا نكتب `sans-serif` بعد اسم الخط؟","Why write `sans-serif` after the font name?"],[["للزينة","For decoration"],["خط احتياطي إذا لم يُحمَّل الأول","A backup if the first doesn't load"],["لجعله عريضًا","To make it bold"]],1,["المتصفح يجرب الخطوط بالترتيب.","The browser tries the fonts in order."]]],
comm:["انتبه لنبرة صوتك اليوم: تكلم بهدوء ووضوح وببطء قليلًا. نفس الكلمات بنبرة هادئة تُفهم أفضل.","Watch your tone today: speak calmly, clearly and a bit slowly. The same words in a calm tone are understood better."],
yt:"css fonts text"});

D({d:12,
t:["class و id: أسماء للعناصر","class and id: names for elements"],
s:["الفريق والشخص الواحد","The team and the single person"],
story:["في القسم يقول المعلم: «فريق الأزرق، قفوا» فيقف كل أعضاء الفريق: هذا هو `class`. ويقول: «أحمد، تعال» فيأتي شخص واحد: هذا هو `id`. الـ class يُستعمل عدة مرات، والـ id مرة واحدة فقط في الصفحة.",
"In class the teacher says: “Blue team, stand up” and the whole team stands: that's a `class`. He says: “Ahmed, come here” and one person comes: that's an `id`. A class can be used many times; an id only once per page."],
pts:[
["في HTML: `<p class=\"note\">` و`<div id=\"header\">`.","In HTML: `<p class=\"note\">` and `<div id=\"header\">`."],
["في CSS: الـ class بنقطة `.note`، والـ id بعلامة `#header`.","In CSS: a class with a dot `.note`, an id with a hash `#header`."],
["العنصر يأخذ عدة classes: `class=\"card gold\"`.","An element can take several classes: `class=\"card gold\"`."],
["استعمل class للتنسيق غالبًا، واترك id للحالات الخاصة وJavaScript.","Use classes for styling most of the time; keep ids for special cases and JavaScript."]],
code:`<style>
  .card {
    background-color: #e3f2fd;
    border: 2px solid #2a7de1;
    border-radius: 12px;
    padding: 12px;
    margin-bottom: 10px;
  }
  .gold {
    background-color: #fff3c4;
    border-color: #f2b705;
  }
  #title {
    color: #2a7de1;
  }
  .red-word {
    color: red;
  }
</style>
<h1 id="title">بطاقات الأصدقاء</h1>
<div class="card">سعيد: يحب كرة القدم.</div>
<div class="card gold">مريم: <span class="red-word">بطلة</span> الشطرنج.</div>
<div class="card">يوسف: يرسم بشكل رائع.</div>`,
note:["ارسم 3 أشخاص بقمصان زرقاء واكتب «class = فريق»، وشخصًا واحدًا بتاج واكتب «id = واحد فقط».","Draw 3 people in blue shirts and write “class = team”, and one person with a crown and write “id = only one”."],
task:["في `about.html` ضع كل قسم داخل `<section class=\"box\">` ونسّق `.box` بخلفية وحدود. وأعطِ اسمك `id=\"my-name\"` ولوّنه بلون مميز.","In `about.html`, give each section `class=\"box\"` and style `.box` with a background and a border. Give your name `id=\"my-name\"` and a special color."],
hint:["في CSS: `.box { ... }` و`#my-name { ... }`.","In CSS: `.box { ... }` and `#my-name { ... }`."],
sol:`.box {
  background-color: #f6f6f8;
  border: 2px solid #2a7de1;
  border-radius: 12px;
  padding: 16px;
}
#my-name {
  color: #e8562a;
}`,
q:[
[["كيف نختار class اسمه box في CSS؟","How do we select a class called box in CSS?"],["#box",".box","box"],1,["النقطة للـ class والـ # للـ id.","The dot is for class, # is for id."]],
[["أيهما يُستعمل مرة واحدة فقط في الصفحة؟","Which is used only once per page?"],["class","id","div"],1,["id مثل بطاقة الهوية: فريد.","An id is like an ID card: unique."]],
[["كم class يمكن أن يأخذ عنصر واحد؟","How many classes can one element have?"],[["واحد فقط","Only one"],["عدة classes مفصولة بمسافة","Several, separated by spaces"],["لا شيء","None"]],1,["مثل class=\"card gold\".","Like class=\"card gold\"."]]],
comm:["إذا اختلفت مع أحد اليوم، قل «أفهم وجهة نظرك، لكن أرى شيئًا آخر...». انتقد الفكرة، ولا تنتقد الشخص أبدًا.","If you disagree with someone today, say “I understand your point, but I see it differently...”. Criticize the idea, never the person."],
yt:"css class id selectors"});

D({d:13,
t:["أسرار الألوان","The secrets of colors"],
s:["RGB وHEX والتدرّجات","RGB, HEX and gradients"],
story:["كل لون على الشاشة خليط من ثلاثة أضواء: أحمر وأخضر وأزرق (RGB)، مثل خلط الألوان في الرسم. قوة كل ضوء من 0 إلى 255. وكود HEX مثل `#ff8800` هو نفس الفكرة: أول رقمين للأحمر، ثم الأخضر، ثم الأزرق.",
"Every color on a screen is a mix of three lights: red, green and blue (RGB), like mixing paint. Each light goes from 0 to 255. A HEX code like `#ff8800` is the same idea: the first two characters are red, then green, then blue."],
pts:[
["بالاسم: `tomato` و`gold` و`skyblue`.","By name: `tomato`, `gold`, `skyblue`."],
["`rgb(255, 0, 0)` أحمر كامل.","`rgb(255, 0, 0)` is full red."],
["`#ff0000` نفس الأحمر: `ff` أقصى قوة و`00` لا شيء.","`#ff0000` is the same red: `ff` is full power, `00` is nothing."],
["`rgba(0, 0, 0, 0.5)` الرقم الرابع للشفافية من 0 إلى 1.","`rgba(0, 0, 0, 0.5)`: the fourth number is transparency from 0 to 1."],
["`linear-gradient` تدرّج بين لونين. ودائمًا: نص داكن على خلفية فاتحة أو العكس.","`linear-gradient` blends two colors. And always: dark text on a light background, or the opposite."]],
code:`<style>
  div { padding: 14px; margin: 6px; border-radius: 8px; }
  .a { background-color: tomato; }
  .b { background-color: rgb(42, 125, 225); color: white; }
  .c { background-color: #ffd23f; }
  .d { background-color: rgba(0, 0, 0, 0.5); color: white; }
  .e { background: linear-gradient(to left, #e8562a, #ffd23f); }
</style>
<div class="a">اسم اللون: tomato</div>
<div class="b">rgb(42, 125, 225)</div>
<div class="c">#ffd23f</div>
<div class="d">شفافية 50٪ مع rgba</div>
<div class="e">تدرّج من البرتقالي إلى الأصفر</div>`,
note:["لوّن ثلاث دوائر بالأحمر والأخضر والأزرق، واكتب تحتها `#ff0000` و`#00ff00` و`#0000ff`.","Color three circles red, green and blue, and write `#ff0000`, `#00ff00` and `#0000ff` under them."],
task:["اختر لوحة من 3 ألوان لصفحتك (رئيسي، ثانوي، مميز) بموقع مثل coolors.co وطبّقها. أضف تدرّجًا لخلفية الـ header.","Pick a 3-color palette for your page (main, secondary, accent) with a site like coolors.co and apply it. Add a gradient to the header background."],
hint:["لون الخط يجب أن يكون واضحًا فوق الخلفية. جرّب أن تقرأ من بعيد.","Text must be clear on its background. Try reading it from far away."],
sol:`header {
  background: linear-gradient(to left, #2a7de1, #8fd3ff);
  color: white;
  padding: 20px;
}
a {
  color: #e8562a;
}`,
q:[
[["ما هو لون `#000000`؟","What color is `#000000`?"],[["أبيض","White"],["أسود","Black"],["أحمر","Red"]],1,["كل الأضواء مطفأة = أسود.","All lights off = black."]],
[["ما هو `rgb(0, 0, 255)`؟","What is `rgb(0, 0, 255)`?"],[["أزرق","Blue"],["أحمر","Red"],["أخضر","Green"]],0,["الرقم الثالث هو الأزرق.","The third number is blue."]],
[["أي اختيار أسهل للقراءة؟","Which is easiest to read?"],[["نص فاتح على خلفية فاتحة","Light text on a light background"],["نص داكن على خلفية فاتحة","Dark text on a light background"],["نص أصفر على أبيض","Yellow text on white"]],1,["هذا اسمه التباين (contrast).","This is called contrast."]]],
comm:["للكلمات ألوان أيضًا: نفس الجملة بنبرة لطيفة أو قاسية. اختر اليوم اللون «الفاتح» في كلامك حتى عندما تكون متعبًا.","Words have colors too: the same sentence in a kind or harsh tone. Today choose the “light” color in your words, even when you're tired."],
yt:"css colors hex rgb"});

D({d:14,proj:2,
t:["مشروع 2: صفحة وصفة طبخ","Project 2: a recipe page"],
s:["HTML دلالي + CSS + ألوان + خطوط","Semantic HTML + CSS + colors + fonts"],
story:["اليوم ستصنع صفحة جميلة لوصفة تحبها من مطبخ عائلتك. ستجمع كل شيء: هيكل دلالي، جدول المكونات، قائمة الخطوات، ألوان وخط من اختيارك.",
"Today you'll make a beautiful page for a recipe you love from your family's kitchen. You'll combine everything: a semantic structure, an ingredients table, a list of steps, your own colors and font."],
steps:[
["اختر وصفة واكتب في دفترك: اسمها، المكونات، الخطوات، و3 ألوان مناسبة لها.","Pick a recipe and write in your notebook: its name, ingredients, steps, and 3 colors that fit it."],
["`recipe.html` بهيكل كامل: `header` و`main` و`footer`.","`recipe.html` with a full structure: `header`, `main`, `footer`."],
["صورة للطبق مع `alt` يصفه.","A photo of the dish with an `alt` that describes it."],
["جدول المكونات: المكون والكمية.","An ingredients table: ingredient and quantity."],
["قائمة `ol` بخطوات التحضير.","An `ol` list of the preparation steps."],
["`style.css`: الألوان، خط من Google Fonts، `line-height` مريح.","`style.css`: colors, a Google font, comfy `line-height`."],
["class اسمه `.tip` لنصيحة الطباخ بخلفية مميزة.","A `.tip` class for the cook's tip with a special background."],
["أرِ الصفحة لمن علّمك الوصفة.","Show the page to the person who taught you the recipe."]],
code:`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>وصفة الطاجين</title>
  <style>
    body { font-family: Tahoma, sans-serif; line-height: 1.8; background: #fff8ef; color: #2b2118; }
    header { background: #c0392b; color: white; padding: 16px; text-align: center; }
    table { border-collapse: collapse; }
    td, th { border: 1px solid #d9b99b; padding: 6px 12px; }
    .tip { background: #ffe7a3; padding: 10px; border-radius: 8px; }
  </style>
</head>
<body>
  <header><h1>طاجين الدجاج بالليمون</h1></header>
  <main>
    <h2>المكونات</h2>
    <table>
      <tr><th>المكون</th><th>الكمية</th></tr>
      <tr><td>دجاج</td><td>1 كلغ</td></tr>
    </table>
    <h2>الطريقة</h2>
    <ol><li>...</li></ol>
    <p class="tip">نصيحة: ...</p>
  </main>
  <footer><p>وصفة من مطبخ أمي</p></footer>
</body>
</html>`,
note:["ارسم الصفحة قبل الكود، ولوّن رسمك بالألوان الثلاثة التي اخترتها.","Sketch the page before coding, and color your sketch with the three colors you chose."],
comm:["اسأل من علّمك الوصفة عن قصتها: من أين جاءت؟ القصص تقرّب الناس.","Ask the person who taught you the recipe about its story: where does it come from? Stories bring people closer."],
yt:"html css project recipe page"});

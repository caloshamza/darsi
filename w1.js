/* الأسبوع 1 — HTML: الهيكل / Week 1 — HTML: the structure */
D({d:1,
t:["ما هو الموقع؟","What is a website?"],
s:["كيف تصل الصفحة إلى شاشتك، وأول ملف لك","How a page reaches your screen, and your first file"],
story:["تخيّل أنك في مطعم. أنت الزبون، والمتصفح (مثل Chrome) هو النادل، والخادم (Server) هو المطبخ. عندما تكتب عنوان موقع، يذهب النادل إلى المطبخ ويعود إليك بطبق فيه ثلاثة أشياء: HTML وCSS وJavaScript. والموقع مثل بيت: HTML هو الجدران، وCSS هو الطلاء والأثاث، وJavaScript هو الكهرباء التي تجعل الأشياء تعمل.",
"Imagine you are in a restaurant. You are the customer, the browser (like Chrome) is the waiter, and the server is the kitchen. When you type a website address, the waiter goes to the kitchen and brings back a plate with three things: HTML, CSS and JavaScript. A website is like a house: HTML is the walls, CSS is the paint and furniture, and JavaScript is the electricity that makes things work."],
pts:[
["الموقع = ملفات نصية يقرؤها المتصفح ويحوّلها إلى صفحة.","A website = text files that the browser reads and turns into a page."],
["`HTML` يقول ماذا يوجد: عنوان، صورة، زر.","`HTML` says what is there: a title, an image, a button."],
["`CSS` يقول كيف يبدو: لون، حجم، مكان.","`CSS` says how it looks: color, size, position."],
["`JavaScript` يقول ماذا يفعل: ماذا يحدث عند الضغط على زر.","`JavaScript` says what it does: what happens when you click a button."],
["أدواتك المجانية: متصفح Chrome ومحرر الأكواد VS Code.","Your free tools: the Chrome browser and the VS Code code editor."]],
code:`<h1>مرحبًا بالعالم!</h1>
<p>هذه أول صفحة أصنعها بيدي.</p>`,
note:["ارسم بيتًا: اكتب على الجدران HTML، وعلى الطلاء CSS، وعلى المصباح JavaScript. ثم ارسم المطعم: الزبون ← النادل ← المطبخ.","Draw a house: write HTML on the walls, CSS on the paint and JavaScript on the lamp. Then draw the restaurant: customer → waiter → kitchen."],
task:["ثبّت VS Code من الموقع code.visualstudio.com. أنشئ على سطح المكتب مجلدًا اسمه `my-web` وفيه ملف اسمه `index.html`. الصق الكود، احفظ بـ `Ctrl+S`، ثم افتح الملف بنقرتين ليظهر في المتصفح.","Install VS Code from code.visualstudio.com. On your desktop, create a folder called `my-web` with a file called `index.html` inside. Paste the code, save with `Ctrl+S`, then double-click the file to open it in the browser."],
hint:["إذا ظهرت الحروف العربية غريبة فلا تقلق: سنصلح ذلك في اليوم 3 بسطر واحد.","If the Arabic letters look strange, don't worry: we fix that on day 3 with one line."],
sol:`<h1>مرحبًا بالعالم!</h1>
<p>اسمي سعيد، وأنا أتعلم صنع المواقع.</p>`,
q:[
[["أي لغة تحدد ماذا يوجد في الصفحة؟","Which language decides what is on the page?"],["HTML","CSS","JavaScript"],0,["HTML هو الهيكل: العناوين والفقرات والصور.","HTML is the structure: titles, paragraphs and images."]],
[["في مثال المطعم، من هو النادل؟","In the restaurant example, who is the waiter?"],[["الخادم","The server"],["المتصفح","The browser"],["أنت","You"]],1,["المتصفح يحمل طلبك إلى الخادم ويعود بالصفحة.","The browser carries your order to the server and brings the page back."]],
[["أي لغة تجعل الزر يفعل شيئًا عند الضغط عليه؟","Which language makes a button do something when clicked?"],["HTML","CSS","JavaScript"],2,["JavaScript هو الدماغ والكهرباء.","JavaScript is the brain and the electricity."]]],
comm:["عندما يكلمك أحد اليوم، انظر إليه واستمع حتى ينهي كلامه قبل أن ترد. لا تقاطعه ولو مرة واحدة.","When someone talks to you today, look at them and listen until they finish before you answer. Don't interrupt even once."],
yt:"html introduction"});

D({d:2,
t:["الوسوم: علب لها أسماء","Tags: boxes with names"],
s:["العناوين والفقرات والتعليقات","Headings, paragraphs and comments"],
story:["HTML يتكون من «وسوم» (tags). الوسم مثل علبة مكتوب عليها اسمها: علبة للعنوان وعلبة للفقرة. لكل علبة غطاء للفتح `<p>` وغطاء للإغلاق `</p>` (لاحظ الشرطة /)، وما بينهما هو المحتوى.",
"HTML is made of tags. A tag is like a box with its name written on it: one box for a heading, another for a paragraph. Each box has an opening lid `<p>` and a closing lid `</p>` (notice the slash /). What is between them is the content."],
pts:[
["`<h1>` إلى `<h6>` عناوين، و`h1` هو الأكبر والأهم (واحد فقط في الصفحة).","`<h1>` to `<h6>` are headings; `h1` is the biggest and most important (only one per page)."],
["`<p>` فقرة نص.","`<p>` is a paragraph of text."],
["الوسم يُفتح `<p>` ويُغلق `</p>`.","A tag opens with `<p>` and closes with `</p>`."],
["بعض الوسوم فارغة لا تُغلق: `<br>` سطر جديد، و`<hr>` خط فاصل.","Some tags are empty and never close: `<br>` is a new line, `<hr>` is a dividing line."],
["`<!-- تعليق -->` ملاحظة لك لا تظهر في الصفحة.","`<!-- comment -->` is a note for you that doesn't show on the page."]],
code:`<!-- هذا تعليق لا يظهر في الصفحة -->
<h1>كتابي المفضل</h1>
<h2>لماذا أحبه؟</h2>
<p>لأنه يحكي قصة مغامرة جميلة.</p>
<hr>
<h3>رأيي</h3>
<p>أنصح به كل أصدقائي.<br>وخصوصًا أخي الصغير.</p>`,
note:["ارسم 3 علب، واكتب على كل علبة اسم وسم: h1 وh2 وp. واكتب تحتها: الفتح `<p>` والإغلاق `</p>`.","Draw 3 boxes and write a tag name on each: h1, h2 and p. Under them write: opening `<p>` and closing `</p>`."],
task:["اصنع صفحة عن أكلتك المفضلة: عنوان `h1` باسم الأكلة، وفقرة `p` عن طعمها، وخط `hr`، ثم عنوان `h2` «المكونات» وفقرة تحته.","Make a page about your favorite food: an `h1` with its name, a `p` about its taste, an `hr` line, then an `h2` called “Ingredients” with a paragraph under it."],
hint:["كل عنوان أو فقرة يحتاج وسم فتح ووسم إغلاق. واستعمل `h1` مرة واحدة فقط.","Every heading or paragraph needs an opening and a closing tag. Use `h1` only once."],
sol:`<h1>الكسكس</h1>
<p>أكلة مغربية لذيذة نأكلها يوم الجمعة مع العائلة.</p>
<hr>
<h2>المكونات</h2>
<p>سميد، خضر، لحم أو دجاج، ومرق.</p>`,
q:[
[["أي وسم يعطي أكبر عنوان؟","Which tag gives the biggest heading?"],["`<h6>`","`<h1>`","`<p>`"],1,["h1 هو الأكبر و h6 هو الأصغر.","h1 is the biggest and h6 the smallest."]],
[["ما الخطأ في: `<p>مرحبا<p>`؟","What's wrong with: `<p>Hello<p>`?"],[["لا يوجد خطأ","Nothing"],["الإغلاق يحتاج شرطة: `</p>`","The closing tag needs a slash: `</p>`"],["يجب أن يكون h1","It must be h1"]],1,["وسم الإغلاق دائمًا فيه /.","A closing tag always has a /."]],
[["ماذا يفعل `<br>`؟","What does `<br>` do?"],[["يغلق الصفحة","Closes the page"],["ينزل إلى سطر جديد","Goes to a new line"],["يكبّر النص","Makes text bigger"]],1,["br اختصار break: كسر السطر.","br is short for break: a line break."]]],
comm:["قل «شكرًا» اليوم لثلاثة أشخاص على أشياء صغيرة، وانظر إلى وجوههم عندما تقولها.","Say “thank you” today to three people for small things, and look at their faces when you say it."],
yt:"html headings paragraphs"});

D({d:3,
t:["هيكل الصفحة الكاملة","The full page structure"],
s:["head وbody والحروف العربية","head, body and Arabic letters"],
story:["كل إنسان له رأس وجسم. وصفحة HTML كذلك: `<html>` هي الصفحة كلها، و`<head>` هو الرأس الذي فيه معلومات لا تظهر (مثل اسم الصفحة في تبويب المتصفح)، و`<body>` هو الجسم الذي يراه الزائر.",
"Every person has a head and a body. An HTML page too: `<html>` is the whole page, `<head>` is the head with hidden information (like the page name in the browser tab), and `<body>` is the body that the visitor sees."],
pts:[
["`<!DOCTYPE html>` أول سطر: يخبر المتصفح أنها صفحة HTML حديثة.","`<!DOCTYPE html>` is the first line: it tells the browser this is a modern HTML page."],
["`<html lang=\"ar\" dir=\"rtl\">` اللغة عربية والكتابة من اليمين إلى اليسار.","`<html lang=\"ar\" dir=\"rtl\">` means Arabic language, written right to left."],
["`<meta charset=\"UTF-8\">` لتظهر الحروف العربية بشكل صحيح.","`<meta charset=\"UTF-8\">` makes Arabic letters display correctly."],
["`<title>` النص الذي يظهر في تبويب المتصفح.","`<title>` is the text shown in the browser tab."],
["اختصار ذهبي في VS Code: اكتب `!` ثم اضغط `Tab` فيكتب الهيكل كاملًا.","Golden shortcut in VS Code: type `!` then press `Tab` to get the whole structure."]],
code:`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>صفحتي الأولى</title>
</head>
<body>
  <h1>أهلًا بك في صفحتي</h1>
  <p>هذه صفحة كاملة بهيكلها الصحيح.</p>
</body>
</html>`,
note:["ارسم شخصًا: اكتب على رأسه head وعلى جسمه body، وارسم حوله إطارًا كبيرًا اكتب عليه html. ثم انسخ الهيكل الكامل بخط يدك مرة واحدة.","Draw a person: write head on the head and body on the body, then draw a big frame around them and write html. Copy the full structure by hand once."],
task:["أعد كتابة صفحة الأكلة المفضلة داخل هيكل كامل، واجعل عنوان التبويب «أكلتي المفضلة». جرّب اختصار `!` ثم `Tab`، ثم غيّر `lang` إلى `ar` وأضف `dir=\"rtl\"`.","Rewrite your favorite food page inside a full structure, and set the tab title to “My favorite food”. Try the `!` then `Tab` shortcut, then change `lang` to `ar` and add `dir=\"rtl\"`."],
hint:["ابحث عن العنوان في أعلى تبويب المتصفح وليس داخل الصفحة.","Look for the title at the top, in the browser tab, not inside the page."],
sol:`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>أكلتي المفضلة</title>
</head>
<body>
  <h1>الكسكس</h1>
  <p>أكلة مغربية لذيذة.</p>
</body>
</html>`,
q:[
[["أين نضع المحتوى الذي يراه الزائر؟","Where do we put the content the visitor sees?"],["`<head>`","`<body>`","`<title>`"],1,["كل ما يظهر في الصفحة يكون داخل body.","Everything visible goes inside body."]],
[["ما فائدة `dir=\"rtl\"`؟","What is `dir=\"rtl\"` for?"],[["تكبير الخط","Bigger font"],["الكتابة من اليمين إلى اليسار","Writing right to left"],["تلوين الصفحة","Coloring the page"]],1,["rtl = right to left، مناسب للعربية.","rtl = right to left, right for Arabic."]],
[["أين يظهر نص `<title>`؟","Where does the `<title>` text appear?"],[["في تبويب المتصفح","In the browser tab"],["أسفل الصفحة","At the bottom of the page"],["لا يظهر أبدًا","Never"]],0,["title يظهر في التبويب وفي نتائج جوجل.","The title shows in the tab and in Google results."]]],
comm:["عندما تدخل مكانًا اليوم (بيتًا، قسمًا، متجرًا)، ابدأ بالسلام وابتسم قبل أي كلام آخر.","When you enter a place today (a home, a classroom, a shop), start with a greeting and a smile before anything else."],
yt:"html page structure"});

D({d:4,
t:["الروابط والصور","Links and images"],
s:["الأبواب السحرية واللوحات المعلقة","Magic doors and hanging pictures"],
story:["الرابط مثل باب سحري: تضغط عليه فينقلك إلى مكان آخر. والصورة مثل لوحة تعلّقها على الجدار. الوسوم يمكن أن تحمل «خصائص» (attributes): معلومات إضافية تُكتب داخل وسم الفتح، مثل عنوان الباب أو مكان اللوحة.",
"A link is like a magic door: click it and it takes you somewhere else. An image is like a picture you hang on the wall. Tags can carry attributes: extra information written inside the opening tag, like the door's address or where the picture is."],
pts:[
["الرابط: `<a href=\"العنوان\">النص</a>`، والخاصية `href` هي العنوان.","A link: `<a href=\"address\">text</a>`; the `href` attribute is the address."],
["`target=\"_blank\"` يفتح الرابط في تبويب جديد.","`target=\"_blank\"` opens the link in a new tab."],
["الصورة: `<img src=\"cat.jpg\" alt=\"وصف\">` ولا تُغلق.","An image: `<img src=\"cat.jpg\" alt=\"description\">` and it doesn't close."],
["`alt` وصف للصورة: يظهر إذا لم تُحمَّل، ويقرؤه المكفوفون وجوجل.","`alt` describes the image: it shows if the image fails, and blind people and Google read it."],
["في الملعب هنا لا تظهر الصور من الإنترنت (للأمان)، فسترى نص alt بدلها. جرّبها في ملفك على حاسوبك.","In this playground, images from the internet don't load (for safety), so you'll see the alt text instead. Try it in your own file on your laptop."]],
code:`<h1>روابطي المفضلة</h1>
<p><a href="https://www.wikipedia.org" target="_blank">ويكيبيديا</a></p>
<p><a href="https://developer.mozilla.org" target="_blank">مكتبة MDN للمبرمجين</a></p>
<img src="https://example.com/cat.jpg" alt="قطة صغيرة تلعب بكرة" width="300">`,
note:["ارسم بابًا واكتب عليه `<a href>`، ولوحة واكتب تحتها `<img src alt>`. واكتب: «الخاصية = معلومة إضافية داخل الوسم».","Draw a door and write `<a href>` on it, and a picture with `<img src alt>` under it. Write: “attribute = extra information inside the tag”."],
task:["ضع صورة في مجلد `my-web` (مثلًا `cat.jpg`) واعرضها في صفحتك مع `alt` جيد. ثم أضف رابطًا لموقعك المفضل يفتح في تبويب جديد.","Put an image in your `my-web` folder (for example `cat.jpg`) and show it on your page with a good `alt`. Then add a link to your favorite site that opens in a new tab."],
hint:["اسم الصورة في `src` يجب أن يطابق اسم الملف تمامًا، مع الامتداد `.jpg` أو `.png`.","The name in `src` must match the file name exactly, with the extension `.jpg` or `.png`."],
sol:`<img src="cat.jpg" alt="قطتي الصغيرة نائمة" width="300">
<p><a href="https://www.youtube.com" target="_blank">يوتيوب</a></p>`,
q:[
[["أي خاصية تحمل عنوان الرابط؟","Which attribute holds the link address?"],["src","href","alt"],1,["href للروابط، و src للصور.","href is for links, src is for images."]],
[["لماذا نكتب `alt`؟","Why do we write `alt`?"],[["لتكبير الصورة","To enlarge the image"],["لوصف الصورة إذا لم تظهر وللمكفوفين","To describe the image if it fails and for blind people"],["لتلوينها","To color it"]],1,["alt يجعل موقعك مفهومًا للجميع.","alt makes your site understandable for everyone."]],
[["هل يحتاج `<img>` وسم إغلاق؟","Does `<img>` need a closing tag?"],[["نعم `</img>`","Yes `</img>`"],["لا","No"],["فقط إذا كانت الصورة كبيرة","Only for big images"]],1,["img وسم فارغ مثل br.","img is an empty tag like br."]]],
comm:["نادِ الناس اليوم بأسمائهم: «شكرًا يا أحمد» أجمل من «شكرًا».","Call people by their names today: “Thanks, Ahmed” is nicer than “Thanks”."],
yt:"html links images"});

D({d:5,
t:["القوائم وتنسيق النص","Lists and text formatting"],
s:["قائمة التسوق وخطوات الوصفة","The shopping list and recipe steps"],
story:["عندما تذهب للتسوق تكتب قائمة. HTML يعطيك نوعين: قائمة نقاط لا يهم ترتيبها مثل قائمة التسوق، وقائمة مرقمة يهم ترتيبها مثل خطوات وصفة الطبخ.",
"When you go shopping you write a list. HTML gives you two kinds: a bullet list where order doesn't matter, like a shopping list, and a numbered list where order matters, like the steps of a recipe."],
pts:[
["`<ul>` قائمة نقاط (unordered).","`<ul>` is a bullet list (unordered)."],
["`<ol>` قائمة مرقمة (ordered).","`<ol>` is a numbered list (ordered)."],
["كل عنصر في القائمة داخل `<li>`.","Each item in a list goes inside `<li>`."],
["`<strong>` نص مهم عريض، و`<em>` نص مميز مائل.","`<strong>` is important bold text, `<em>` is emphasized italic text."],
["يمكن وضع قائمة داخل قائمة.","You can put a list inside a list."]],
code:`<h2>قائمة التسوق</h2>
<ul>
  <li>خبز</li>
  <li>حليب</li>
  <li>تفاح</li>
</ul>

<h2>طريقة تحضير الشاي</h2>
<ol>
  <li>اغلِ الماء.</li>
  <li>ضع <strong>الشاي</strong> والنعناع.</li>
  <li>اتركه <em>ثلاث دقائق</em> ثم قدّمه.</li>
</ol>`,
note:["اكتب قائمة «أهدافي في البرمجة» (ul) وقائمة «خطوات يومي الدراسي» (ol)، ثم اكتب الكود بجانبها بخط يدك.","Write a list “My coding goals” (ul) and a list “My study day steps” (ol), then write the code next to them by hand."],
task:["اصنع صفحة «أهدافي»: قائمة نقاط بثلاثة أهداف، وقائمة مرقمة بخطوات تحقيق الهدف الأول. اجعل كلمة واحدة مهمة بـ `strong`.","Make a “My goals” page: a bullet list with three goals and a numbered list with the steps for the first goal. Make one word important with `strong`."],
hint:["`ul` أو `ol` هي الإطار، وكل سطر داخلها `<li>...</li>`.","`ul` or `ol` is the frame, and each line inside is `<li>...</li>`."],
sol:`<h1>أهدافي</h1>
<ul>
  <li>أصنع موقعي الأول</li>
  <li>أتعلم الإنجليزية</li>
  <li>أساعد عائلتي</li>
</ul>
<h2>خطوات الهدف الأول</h2>
<ol>
  <li>أتعلم HTML</li>
  <li>أتعلم CSS</li>
  <li>أنشر موقعي على <strong>الإنترنت</strong></li>
</ol>`,
q:[
[["أي قائمة تُظهر أرقامًا 1، 2، 3؟","Which list shows numbers 1, 2, 3?"],["`<ul>`","`<ol>`","`<li>`"],1,["o = ordered = مرتبة بأرقام.","o = ordered = numbered."]],
[["في أي وسم يُكتب كل عنصر من القائمة؟","Which tag holds each list item?"],["`<li>`","`<item>`","`<p>`"],0,["li = list item.","li = list item."]],
[["لجعل كلمة مهمة وعريضة نستعمل:","To make a word important and bold we use:"],["`<em>`","`<strong>`","`<br>`"],1,["strong = قوي ومهم.","strong = strong and important."]]],
comm:["اسأل شخصًا اليوم سؤالًا مفتوحًا مثل «ما أجمل شيء حدث لك اليوم؟» ثم استمع لجوابه دون أن تحوّل الحديث إلى نفسك.","Ask someone an open question today, like “What was the best thing that happened to you today?”, then listen without turning the talk to yourself."],
yt:"html lists"});

D({d:6,
t:["الجداول","Tables"],
s:["مثل جدول الحصص في المدرسة","Like your school timetable"],
story:["الجدول مثل جدول الحصص في المدرسة: أسطر أفقية (صفوف) وأعمدة. في HTML نبني الجدول صفًا بعد صف: كل صف `<tr>`، وكل خانة `<td>`، وخانات العناوين `<th>`.",
"A table is like your school timetable: rows and columns. In HTML we build a table row by row: each row is `<tr>`, each cell is `<td>`, and header cells are `<th>`."],
pts:[
["`<table>` هو الإطار كله.","`<table>` is the whole frame."],
["`<tr>` صف (table row).","`<tr>` is a row (table row)."],
["`<th>` خانة عنوان عريضة، و`<td>` خانة عادية.","`<th>` is a bold header cell, `<td>` is a normal cell."],
["`border=\"1\"` مؤقتًا لرؤية الحدود، وسنستعمل CSS لاحقًا.","`border=\"1\"` is temporary to see the borders; we'll use CSS later."],
["الجداول لعرض البيانات فقط (أسعار، نتائج، مواعيد)، وليس لترتيب الصفحة.","Tables are only for data (prices, scores, times), not for page layout."]],
code:`<h2>جدول حصصي</h2>
<table border="1">
  <tr>
    <th>اليوم</th>
    <th>الحصة الأولى</th>
    <th>الحصة الثانية</th>
  </tr>
  <tr>
    <td>الإثنين</td>
    <td>رياضيات</td>
    <td>فيزياء</td>
  </tr>
  <tr>
    <td>الثلاثاء</td>
    <td>عربية</td>
    <td>إنجليزية</td>
  </tr>
</table>`,
note:["ارسم جدول أسبوعك في دفترك، واكتب على السطر الأول th وعلى كل صف tr وعلى خانة واحدة td.","Draw your weekly timetable in your notebook. Label the first row th, each row tr and one cell td."],
task:["اصنع جدولًا لـ 4 أكلات تحبها بثلاثة أعمدة: الاسم، الثمن، تقييمك من 10.","Make a table of 4 foods you love with three columns: name, price, your rating out of 10."],
hint:["ابدأ بصف العناوين `th`، ثم صف لكل أكلة.","Start with the header row of `th`, then one row per food."],
sol:`<table border="1">
  <tr><th>الأكلة</th><th>الثمن</th><th>تقييمي</th></tr>
  <tr><td>بيتزا</td><td>40 درهم</td><td>9</td></tr>
  <tr><td>طاجين</td><td>50 درهم</td><td>10</td></tr>
  <tr><td>حريرة</td><td>10 دراهم</td><td>8</td></tr>
  <tr><td>سلطة</td><td>20 درهم</td><td>7</td></tr>
</table>`,
q:[
[["ماذا يعني `<tr>`؟","What does `<tr>` mean?"],[["خانة","A cell"],["صف","A row"],["جدول","A table"]],1,["tr = table row.","tr = table row."]],
[["أي وسم لخانة العنوان العريضة؟","Which tag is a bold header cell?"],["td","th","tr"],1,["th = table header.","th = table header."]],
[["متى نستعمل الجداول؟","When do we use tables?"],[["لترتيب كل الصفحة","To lay out the whole page"],["لعرض البيانات مثل الأسعار والمواعيد","To show data like prices and times"],["للصور فقط","Only for images"]],1,["للترتيب سنتعلم Flexbox وGrid.","For layout we'll learn Flexbox and Grid."]]],
comm:["على مائدة الطعام اليوم، اسأل كل شخص سؤالًا واحدًا عن يومه، وأعطه وقته ليجيب.","At the table today, ask each person one question about their day, and give them time to answer."],
yt:"html tables"});

D({d:7,proj:1,
t:["مشروع 1: صفحة «من أنا»","Project 1: “About me” page"],
s:["أول مشروع حقيقي بكل ما تعلمته","Your first real project with everything you learned"],
story:["مبروك! أنهيت أسبوع الهيكل. اليوم ستبني صفحة تعرّف بك. لا تنسخ: اكتب بيدك، وأخطئ، وصحّح. هكذا يتعلم المبرمجون الحقيقيون.",
"Congratulations! You finished the structure week. Today you will build a page about yourself. Don't copy: type with your own hands, make mistakes and fix them. That's how real programmers learn."],
steps:[
["أنشئ ملف `about.html` بهيكل كامل (`!` ثم `Tab`) وعنوان تبويب باسمك.","Create `about.html` with a full structure (`!` then `Tab`) and your name as the tab title."],
["عنوان `h1` باسمك، وفقرة `p` تعرّف بنفسك في سطرين.","An `h1` with your name, and a `p` introducing yourself in two lines."],
["صورة لك أو لشيء تحبه مع `alt` جيد.","A picture of you or something you love, with a good `alt`."],
["عنوان `h2` «هواياتي» وقائمة `ul` بثلاث هوايات.","An `h2` “My hobbies” and a `ul` list with three hobbies."],
["عنوان `h2` «حلمي» وقائمة `ol` بخطوات تحقيقه.","An `h2` “My dream” and an `ol` list with the steps to reach it."],
["جدول صغير «أسبوعي» بثلاثة أيام.","A small table “My week” with three days."],
["رابط لموقع تحبه يفتح في تبويب جديد.","A link to a site you like that opens in a new tab."],
["افتح الصفحة وأرِها لشخص من عائلتك.","Open the page and show it to someone in your family."]],
code:`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>من أنا</title>
</head>
<body>
  <!-- 1. اسمك وتعريفك -->
  <h1>اكتب اسمك هنا</h1>
  <p>عرّف بنفسك في سطرين...</p>

  <!-- 2. صورة -->

  <!-- 3. هواياتي -->

  <!-- 4. حلمي -->

  <!-- 5. جدول أسبوعي -->

  <!-- 6. رابط -->
</body>
</html>`,
note:["قبل الكود، ارسم صفحتك في دفترك: أين العنوان؟ أين الصورة؟ أين القوائم؟ المحترفون يرسمون قبل أن يكتبوا.","Before coding, sketch your page in your notebook: where is the title? the image? the lists? Professionals sketch before they type."],
comm:["عندما تُري صفحتك لأحد، اطلب رأيه بصدق ثم قل «شكرًا على ملاحظتك» حتى لو لم تعجبك الملاحظة.","When you show your page to someone, honestly ask for their opinion, then say “thanks for your feedback” even if you don't like it."],
yt:"html project for beginners"});

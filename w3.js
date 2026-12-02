/* الأسبوع 3 — ترتيب الصفحة / Week 3 — Page layout */
D({d:15,
t:["نموذج الصندوق","The box model"],
s:["الهدية والورق والكرتون والمسافة","Gift, wrapping, cardboard and space"],
story:["كل عنصر في الصفحة صندوق هدية. في الوسط الهدية (المحتوى content)، حولها ورق الحماية (`padding`)، ثم الكرتون (`border`)، ثم المسافة بين هذا الصندوق والصناديق الأخرى (`margin`).",
"Every element on the page is a gift box. In the middle is the gift (the content), around it the wrapping (`padding`), then the cardboard (`border`), then the space between this box and the others (`margin`)."],
pts:[
["`padding` المسافة داخل الصندوق بين المحتوى والحدود.","`padding` is the space inside, between the content and the border."],
["`border: 2px solid black;` الحدود: سمك ونوع ولون.","`border: 2px solid black;` is the border: thickness, style, color."],
["`margin` المسافة خارج الصندوق بينه وبين جيرانه.","`margin` is the space outside, between the box and its neighbors."],
["`border-radius` يجعل الزوايا مستديرة.","`border-radius` rounds the corners."],
["سطر سحري ضعه دائمًا: `* { box-sizing: border-box; }`. وفي المتصفح اضغط `F12` ومرّر الفأرة على العناصر لترى صناديقها.","Magic line to always add: `* { box-sizing: border-box; }`. In the browser press `F12` and hover over elements to see their boxes."]],
code:`<style>
  * { box-sizing: border-box; }
  .gift {
    width: 250px;
    padding: 20px;
    border: 6px dashed #e8562a;
    margin: 30px;
    background-color: #fff3c4;
    border-radius: 16px;
  }
</style>
<div class="gift">أنا الهدية في الوسط!</div>
<div class="gift">وأنا صندوق آخر، بيننا margin.</div>`,
note:["ارسم صندوقًا من 4 طبقات متداخلة ولوّن كل طبقة: content في الوسط، ثم padding، ثم border، ثم margin. هذا من أهم رسومات دفترك!","Draw a box of 4 nested layers and color each: content in the middle, then padding, then border, then margin. One of the most important drawings in your notebook!"],
task:["أعطِ `.box` في صفحتك `padding: 20px` و`margin-bottom: 20px` و`border-radius: 12px`. ثم افتح `F12` وتأمّل الصناديق الملوّنة.","Give `.box` on your page `padding: 20px`, `margin-bottom: 20px` and `border-radius: 12px`. Then open `F12` and look at the colored boxes."],
hint:["في أدوات المطور، تبويب Elements، ستجد رسمًا للصندوق بالأرقام.","In the dev tools, Elements tab, you'll find a box drawing with the numbers."],
sol:`* { box-sizing: border-box; }
.box {
  padding: 20px;
  margin-bottom: 20px;
  border: 2px solid #2a7de1;
  border-radius: 12px;
}`,
q:[
[["المسافة بين المحتوى والحدود اسمها:","The space between content and border is:"],["margin","padding","border"],1,["padding = الحشوة الداخلية.","padding = inner stuffing."]],
[["المسافة بين صندوقين متجاورين اسمها:","The space between two boxes is:"],["margin","padding","width"],0,["margin = الهامش الخارجي.","margin = outer space."]],
[["ماذا يفعل `border-radius`؟","What does `border-radius` do?"],[["يغيّر اللون","Changes the color"],["يجعل الزوايا مستديرة","Rounds the corners"],["يكبّر الخط","Enlarges the font"]],1,["50% يصنع دائرة كاملة.","50% makes a full circle."]]],
comm:["اترك «مسافة» قبل الرد عندما تغضب: خذ نفسًا عميقًا وعدّ إلى خمسة. مثل margin، المسافة تحمي العلاقات.","Leave some “space” before answering when you're angry: breathe deeply and count to five. Like margin, space protects relationships."],
yt:"css box model"});

D({d:16,
t:["الأحجام والوحدات والعرض","Sizes, units and display"],
s:["block وinline و px و % و rem","block, inline, px, % and rem"],
story:["بعض العناصر مثل الطلاب في الطابور: كل واحد يأخذ سطرًا كاملًا (`block`) مثل `h1` و`p` و`div`. وبعضها مثل الكلمات في الجملة: تبقى في نفس السطر (`inline`) مثل `a` و`span` و`strong`.",
"Some elements are like students in a queue: each one takes a whole line (`block`), like `h1`, `p` and `div`. Others are like words in a sentence: they stay on the same line (`inline`), like `a`, `span` and `strong`."],
pts:[
["`display`: `block` أو `inline` أو `inline-block` أو `none` (مخفي).","`display`: `block`, `inline`, `inline-block` or `none` (hidden)."],
["`px` وحدة ثابتة، و`%` نسبة من عرض الأب.","`px` is fixed, `%` is a share of the parent's width."],
["`rem` حسب حجم الخط الأساسي (1rem = 16px غالبًا).","`rem` follows the base font size (1rem = 16px usually)."],
["`vw` و`vh` نسبة من عرض الشاشة وطولها.","`vw` and `vh` are a share of the screen's width and height."],
["`max-width` يمنع النص من أن يصبح عريضًا جدًا فيصعب قراءته.","`max-width` stops text from getting too wide to read."]],
code:`<style>
  .box { background: #ffd23f; margin: 6px 0; padding: 8px; }
  .half { width: 50%; }
  .fixed { width: 200px; }
  .big-text { font-size: 2rem; }
  .tag {
    display: inline-block;
    background: #2a7de1;
    color: white;
    padding: 4px 10px;
    border-radius: 20px;
  }
  .hidden { display: none; }
</style>
<div class="box half">عرضي 50٪ من الأب</div>
<div class="box fixed">عرضي 200px ثابت</div>
<p class="big-text">خط بحجم 2rem</p>
<p>هواياتي: <span class="tag">رسم</span> <span class="tag">كرة</span> <span class="tag">برمجة</span></p>
<p class="hidden">أنا مخفي، لن تراني!</p>`,
note:["ارسم طابورًا من الطلاب (block) وجملة من الكلمات (inline)، واكتب تحت كل رسم 3 وسوم من نوعه.","Draw a queue of students (block) and a sentence of words (inline), and write 3 tags of each kind under each drawing."],
task:["اجعل هواياتك في صفحتك «شارات» (tags) بـ `display: inline-block` وزوايا مستديرة، واجعل النص الرئيسي `max-width: 700px`.","Turn your hobbies into “tags” with `display: inline-block` and round corners, and give your main text `max-width: 700px`."],
hint:["ضع الهوايات داخل `span class=\"tag\"`.","Put the hobbies inside `span class=\"tag\"`."],
sol:`.tag {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  background: #e3f2fd;
}
main {
  max-width: 700px;
}`,
q:[
[["أي عنصر يأخذ سطرًا كاملًا؟","Which element takes a whole line?"],["inline","block","none"],1,["مثل h1 وp وdiv.","Like h1, p and div."]],
[["ماذا يفعل `display: none`؟","What does `display: none` do?"],[["يخفي العنصر","Hides the element"],["يكبّره","Enlarges it"],["يلوّنه","Colors it"]],0,["سنستعمله كثيرًا مع JavaScript.","We'll use it a lot with JavaScript."]],
[["`width: 50%` يعني:","`width: 50%` means:"],[["نصف عرض الأب","Half the parent's width"],["50 بكسل","50 pixels"],["نصف الشاشة دائمًا","Always half the screen"]],0,["النسبة تُحسب من العنصر الذي يحتويه.","The percent is of the element that contains it."]]],
comm:["أعطِ كل شخص مساحته: في أحاديث اليوم لاحظ هل تتكلم أكثر من اللازم، واجعلها 50٪ لك و50٪ له.","Give everyone their space: in today's talks, notice if you speak too much; aim for 50% you, 50% them."],
yt:"css display units"});

D({d:17,
t:["Flexbox: ترتيب الصناديق","Flexbox: arranging boxes"],
s:["المصوّر الذي يرتب الصورة الجماعية","The photographer arranging a group photo"],
story:["تخيّل أصدقاءك يقفون لصورة جماعية، والمصوّر يقول: «اقتربوا»، «توزّعوا بالتساوي»، «قفوا في الوسط». Flexbox هو هذا المصوّر: تكتب `display: flex` على العلبة الأم، فيرتب الأبناء بداخلها كما تريد.",
"Imagine your friends standing for a group photo while the photographer says: “come closer”, “spread out evenly”, “stand in the middle”. Flexbox is that photographer: write `display: flex` on the parent box, and it arranges the children inside as you want."],
pts:[
["`display: flex` على الأب، فيصطف الأبناء في سطر.","`display: flex` on the parent lines the children up in a row."],
["`justify-content` التوزيع على الطول: `center` و`space-between` و`space-around` و`flex-start` و`flex-end`.","`justify-content` spreads along the row: `center`, `space-between`, `space-around`, `flex-start`, `flex-end`."],
["`align-items` التوزيع على الارتفاع: `center` و`flex-start` و`flex-end`.","`align-items` places them vertically: `center`, `flex-start`, `flex-end`."],
["`flex-direction: column` يجعلهم في عمود.","`flex-direction: column` puts them in a column."],
["العب «رتّب الصناديق» في قسم الألعاب، ولعبة Flexbox Froggy!","Play “Arrange the boxes” in the games section, and Flexbox Froggy!"]],
code:`<style>
  .row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 160px;
    background-color: #e3f2fd;
    padding: 12px;
  }
  .kid {
    background-color: #2a7de1;
    color: white;
    padding: 16px;
    border-radius: 10px;
  }
</style>
<div class="row">
  <div class="kid">سعيد</div>
  <div class="kid">مريم</div>
  <div class="kid">يوسف</div>
</div>`,
note:["ارسم 3 صناديق في سطر 4 مرات، كل مرة بتوزيع مختلف (center، space-between، flex-start، flex-end)، واكتب الاسم تحت كل رسم.","Draw 3 boxes in a row 4 times, each with a different spread (center, space-between, flex-start, flex-end), and write the name under each."],
task:["في المثال، غيّر قيمة `justify-content` خمس مرات وقيمة `align-items` ثلاث مرات، ولاحظ الفرق كل مرة. ثم العب أول 10 مستويات في Flexbox Froggy.","In the example, change `justify-content` five times and `align-items` three times, and notice the difference each time. Then play the first 10 levels of Flexbox Froggy."],
hint:["في الصفحات العربية (rtl) يبدأ `flex-start` من اليمين.","On Arabic (rtl) pages, `flex-start` starts from the right."],
sol:`.row {
  display: flex;
  justify-content: center;
  align-items: flex-end;
}`,
q:[
[["أين نكتب `display: flex`؟","Where do we write `display: flex`?"],[["على الأبناء","On the children"],["على الأب الذي يحتويهم","On the parent that holds them"],["على body فقط","Only on body"]],1,["الأب هو المصوّر الذي يرتّب.","The parent is the photographer."]],
[["لتوزيع الصناديق مع أول وآخر صندوق على الطرفين:","To spread boxes with the first and last at the edges:"],["center","space-between","flex-start"],1,["between = المسافات بينها فقط.","between = space only between them."]],
[["أي خاصية تضع الأبناء في الوسط عموديًا؟","Which property centers the children vertically?"],["justify-content: center","align-items: center","text-align: center"],1,["align-items للمحور الآخر.","align-items works on the other axis."]]],
comm:["في أي عمل جماعي اليوم، اسأل الشخص الأكثر هدوءًا: «وأنت، ما رأيك؟». الجميع يستحق مكانًا في الصورة.","In any group activity today, ask the quietest person: “And you, what do you think?”. Everyone deserves a place in the photo."],
yt:"css flexbox"});

D({d:18,
t:["Flexbox 2: شريط التنقل والبطاقات","Flexbox 2: navbar and cards"],
s:["gap وflex-wrap وflex: 1","gap, flex-wrap and flex: 1"],
story:["اليوم سنبني شيئين تراهما في كل موقع: شريط تنقل في الأعلى، وبطاقات تنزل تلقائيًا إلى سطر جديد عندما يضيق المكان، مثل الكتب في رف: إذا امتلأ الرف تضعها في الرف التالي.",
"Today we build two things you see on every website: a top navigation bar, and cards that move to a new line by themselves when space runs out, like books on a shelf: when the shelf is full you put them on the next one."],
pts:[
["`gap: 16px` مسافة بين الأبناء.","`gap: 16px` puts space between the children."],
["`flex-wrap: wrap` ينزلهم إلى سطر جديد إذا ضاق المكان.","`flex-wrap: wrap` moves them to a new line when space runs out."],
["`flex: 1 1 150px` = يكبر، ويصغر، وعرضه الأساسي 150px.","`flex: 1 1 150px` = grow, shrink, base width 150px."],
["`text-decoration: none` يحذف الخط تحت الروابط.","`text-decoration: none` removes the underline from links."]],
code:`<style>
  nav {
    display: flex;
    gap: 16px;
    background: #1b1b1f;
    padding: 12px;
  }
  nav a { color: white; text-decoration: none; }
  .cards {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 12px;
  }
  .card {
    flex: 1 1 150px;
    background: #e3f2fd;
    padding: 16px;
    border-radius: 12px;
  }
</style>
<nav>
  <a href="#">الرئيسية</a>
  <a href="#">المنتجات</a>
  <a href="#">تواصل</a>
</nav>
<div class="cards">
  <div class="card">بطاقة 1</div>
  <div class="card">بطاقة 2</div>
  <div class="card">بطاقة 3</div>
  <div class="card">بطاقة 4</div>
</div>`,
note:["ارسم رفّ كتب ممتلئًا وكتبًا نزلت للرف التالي، واكتب `flex-wrap: wrap`.","Draw a full bookshelf with books moving to the next shelf, and write `flex-wrap: wrap`."],
task:["أضف إلى صفحتك `nav` فيه 4 روابط بـ Flexbox، وحوّل أقسامك إلى بطاقات تنزل تحت بعضها على الشاشة الضيقة. صغّر نافذة المعاينة لترى ذلك.","Add a `nav` with 4 links using Flexbox, and turn your sections into cards that wrap on narrow screens. Shrink the preview window to see it."],
hint:["زر «هاتف» فوق المعاينة يضيّق الشاشة.","The “Phone” button above the preview narrows the screen."],
sol:`nav {
  display: flex;
  gap: 20px;
  padding: 12px 16px;
  background: #2a7de1;
}
nav a { color: white; text-decoration: none; }
main {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
main section { flex: 1 1 250px; }`,
q:[
[["ماذا يفعل `flex-wrap: wrap`؟","What does `flex-wrap: wrap` do?"],[["يخفي الصناديق","Hides the boxes"],["ينزلها إلى سطر جديد عندما يضيق المكان","Moves them to a new line when space runs out"],["يلوّنها","Colors them"]],1,["بدونه تنضغط كلها في سطر واحد.","Without it they all squeeze into one line."]],
[["ماذا يفعل `gap`؟","What does `gap` do?"],[["مسافة بين الأبناء","Space between the children"],["مسافة حول الصفحة","Space around the page"],["خط تحت الروابط","A line under links"]],0,["أسهل من وضع margin لكل بطاقة.","Easier than a margin on every card."]],
[["لحذف الخط تحت الرابط:","To remove the line under a link:"],["text-decoration: none","border: none","display: none"],0,["display: none يخفي الرابط كله!","display: none would hide the whole link!"]]],
comm:["مثل البطاقات التي تفسح المكان لبعضها، اعرض المساعدة اليوم على شخص دون أن يطلبها.","Like cards making room for each other, offer help to someone today without being asked."],
yt:"css flexbox navbar cards"});

D({d:19,
t:["صفحة تعمل على الهاتف","Pages that work on phones"],
s:["Responsive وmedia queries وأدوات المطور","Responsive design, media queries and dev tools"],
story:["الماء يأخذ شكل الإناء الذي تضعه فيه: كوب أو قنينة أو صحن. والموقع الجيد مثل الماء: يتأقلم مع الشاشة، كبيرة كانت أو صغيرة. أغلب الناس يتصفحون من الهاتف، فهذا درس مهم جدًا.",
"Water takes the shape of whatever holds it: a cup, a bottle or a plate. A good website is like water: it adapts to the screen, big or small. Most people browse on phones, so this lesson is very important."],
pts:[
["سطر viewport في `head` ضروري: `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`.","The viewport line in `head` is essential: `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`."],
["`img { max-width: 100%; }` حتى لا تخرج الصور من الشاشة.","`img { max-width: 100%; }` so images never overflow the screen."],
["`@media (max-width: 600px) { ... }` قواعد تعمل على الشاشات الصغيرة فقط.","`@media (max-width: 600px) { ... }` holds rules for small screens only."],
["في المتصفح: `F12` ثم `Ctrl+Shift+M` لترى صفحتك كأنها على هاتف.","In the browser: `F12` then `Ctrl+Shift+M` to see your page as on a phone."]],
code:`<style>
  .boxes { display: flex; gap: 10px; }
  .box {
    flex: 1;
    background-color: #ffd23f;
    padding: 20px;
    text-align: center;
    border-radius: 10px;
  }
  @media (max-width: 500px) {
    .boxes { flex-direction: column; }
    .box { background-color: #8fd3ff; }
  }
</style>
<p>اضغط زر «هاتف» فوق المعاينة: ستنزل الصناديق تحت بعضها وتتغير ألوانها.</p>
<div class="boxes">
  <div class="box">1</div>
  <div class="box">2</div>
  <div class="box">3</div>
</div>`,
note:["ارسم صفحتك مرتين: على شاشة حاسوب عريضة (الصناديق بجانب بعض) وعلى هاتف (الصناديق تحت بعض).","Draw your page twice: on a wide laptop screen (boxes side by side) and on a phone (boxes stacked)."],
task:["افتح `about.html` بوضع الهاتف `Ctrl+Shift+M` وأصلح كل ما يخرج عن الشاشة: أضف `img { max-width: 100%; }` وmedia query تجعل `nav` عمودًا على الشاشات الصغيرة.","Open `about.html` in phone mode `Ctrl+Shift+M` and fix everything that overflows: add `img { max-width: 100%; }` and a media query that turns `nav` into a column on small screens."],
hint:["اكتب الـ media query في آخر ملف CSS.","Write the media query at the end of your CSS file."],
sol:`img { max-width: 100%; }

@media (max-width: 600px) {
  nav { flex-direction: column; }
  h1 { font-size: 28px; }
}`,
q:[
[["ما الذي يجعل القواعد تعمل على الشاشات الصغيرة فقط؟","What makes rules work only on small screens?"],["@media (max-width: 600px)","display: flex","font-size"],0,["media query = سؤال عن الشاشة.","A media query asks about the screen."]],
[["لماذا نكتب `img { max-width: 100%; }`؟","Why write `img { max-width: 100%; }`?"],[["لتكبير الصور","To enlarge images"],["حتى لا تخرج الصور عن عرض الشاشة","So images don't overflow the screen"],["لحذف الصور","To delete images"]],1,["الصورة لن تكون أعرض من علبتها.","The image is never wider than its box."]],
[["اختصار وضع الهاتف في أدوات المطور:","Shortcut for phone mode in dev tools:"],["Ctrl+S","Ctrl+Shift+M","Alt+F4"],1,["Alt+F4 يغلق النافذة، احذر!","Alt+F4 closes the window, careful!"]]],
comm:["تأقلم مع من تكلمه: مع طفل استعمل كلمات بسيطة، ومع شخص كبير كن أكثر احترامًا. مثل الموقع المتجاوب، الكلام الجيد يناسب صاحبه.","Adapt to who you talk to: simple words with a child, more respect with an elder. Like a responsive site, good speech fits its listener."],
yt:"css responsive media queries"});

D({d:20,
t:["CSS Grid: الشبكة","CSS Grid"],
s:["مثل ورقة المربعات في دفتر الرياضيات","Like squared paper in your math notebook"],
story:["Grid مثل ورقة المربعات في دفتر الرياضيات أو لوحة الشطرنج: تقسم المكان إلى أعمدة وصفوف، ثم يأخذ كل عنصر مربعاته. Flexbox ممتاز لسطر واحد، وGrid ممتاز للشبكات مثل معرض الصور.",
"Grid is like squared paper in a math notebook or a chessboard: you split the space into columns and rows, and each element takes its squares. Flexbox is great for one line; Grid is great for grids like a photo gallery."],
pts:[
["`display: grid` على الأب.","`display: grid` on the parent."],
["`grid-template-columns: 1fr 1fr 1fr` ثلاثة أعمدة متساوية، و`fr` جزء من المكان.","`grid-template-columns: 1fr 1fr 1fr` = three equal columns; `fr` is a fraction of the space."],
["`repeat(3, 1fr)` نفس الشيء بشكل أقصر.","`repeat(3, 1fr)` is the same, shorter."],
["`repeat(auto-fit, minmax(150px, 1fr))` سحر: عدد الأعمدة يتغير وحده حسب الشاشة.","`repeat(auto-fit, minmax(150px, 1fr))` is magic: the number of columns changes by itself."],
["`grid-column: span 2` يجعل عنصرًا يأخذ عمودين.","`grid-column: span 2` makes an item take two columns."]],
code:`<style>
  .gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }
  .item {
    background: #2a7de1;
    color: white;
    padding: 30px 10px;
    text-align: center;
    border-radius: 10px;
  }
  .wide {
    grid-column: span 2;
    background: #e8562a;
  }
</style>
<div class="gallery">
  <div class="item wide">صورة كبيرة</div>
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
  <div class="item">5</div>
</div>`,
note:["ارسم شبكة 3×3 على ورق المربعات، ولوّن عنصرًا يأخذ عمودين واكتب بجانبه `span 2`.","Draw a 3×3 grid on squared paper, color an item that takes two columns and write `span 2` next to it."],
task:["اصنع معرض «صور أحلامي» بـ 6 بطاقات في Grid مع `auto-fit`، واجعل أول بطاقة عريضة. جرّب زر «هاتف».","Make a “My dream pictures” gallery with 6 cards in a Grid using `auto-fit`, and make the first card wide. Try the “Phone” button."],
hint:["ابدأ من المثال وغيّر النصوص والألوان.","Start from the example and change the texts and colors."],
sol:`.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}
.gallery .card:first-child {
  grid-column: span 2;
}`,
q:[
[["ماذا تعني `fr`؟","What does `fr` mean?"],[["جزء من المكان المتاح","A fraction of the free space"],["فرنسي","French"],["بكسل","Pixel"]],0,["1fr 2fr = الثاني ضعف الأول.","1fr 2fr = the second is twice the first."]],
[["`repeat(3, 1fr)` يصنع:","`repeat(3, 1fr)` makes:"],[["3 أعمدة متساوية","3 equal columns"],["3 صفوف","3 rows"],["عمودًا واحدًا","One column"]],0,["repeat = كرّر.","repeat = do it again."]],
[["متى Grid أفضل من Flexbox؟","When is Grid better than Flexbox?"],[["لسطر واحد من الأزرار","For one row of buttons"],["لشبكة من الصفوف والأعمدة مثل معرض صور","For a grid of rows and columns like a gallery"],["لتغيير لون النص","To change text color"]],1,["Flexbox بُعد واحد، وGrid بُعدان.","Flexbox is one dimension; Grid is two."]]],
comm:["خطّط مثل الشبكة: قبل حديث صعب، اكتب على ورقة 3 نقاط تريد قولها بهدوء.","Plan like a grid: before a hard conversation, write on paper 3 points you want to say calmly."],
yt:"css grid"});

D({d:21,proj:3,
t:["مشروع 3: صفحة محل","Project 3: a shop landing page"],
s:["صفحة جميلة تعمل على الهاتف","A beautiful page that works on phones"],
story:["اليوم أنت مصمم حقيقي! اصنع صفحة تعريفية (landing page) لمحل حقيقي أو خيالي: مقهى، محل ملابس، حلويات... صفحة يمكن أن تريها لصاحب محل حقيقي.",
"Today you're a real designer! Make a landing page for a real or imaginary shop: a café, a clothes shop, a sweets shop... a page you could show to a real shop owner."],
steps:[
["اختر المحل واكتب في دفترك: اسمه، ماذا يبيع، 3 ألوان، وخطًا من Google Fonts.","Pick the shop and write: its name, what it sells, 3 colors and a Google font."],
["ارسم الصفحة: شريط علوي، قسم ترحيبي كبير، بطاقات منتجات، «أين نحن»، وتذييل.","Sketch: top bar, big welcome section, product cards, “Find us”, footer."],
["اكتب HTML الدلالي كاملًا أولًا بدون CSS.","Write the full semantic HTML first, without CSS."],
["`style.css`: الألوان، الخط، و`* { box-sizing: border-box; }`.","`style.css`: colors, font, and `* { box-sizing: border-box; }`."],
["`nav` بـ Flexbox.","A `nav` with Flexbox."],
["6 بطاقات منتجات في Grid مع `auto-fit`.","6 product cards in a Grid with `auto-fit`."],
["media query للهاتف، واختبرها بـ `Ctrl+Shift+M`.","A phone media query, tested with `Ctrl+Shift+M`."],
["اطلب رأي صديق واكتب ملاحظاته في دفترك.","Ask a friend's opinion and write their notes in your notebook."]],
code:`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>حلويات ياسمين</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Tahoma, sans-serif; color: #2b1b22; }
    nav { display: flex; gap: 16px; justify-content: space-between; padding: 14px 20px; background: #6d1f3c; }
    nav a { color: white; text-decoration: none; }
    .hero { background: #ffd6e0; padding: 60px 20px; text-align: center; }
    .products { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 14px; padding: 20px; }
    .card { border: 2px solid #ffd6e0; border-radius: 14px; padding: 16px; }
  </style>
</head>
<body>
  <nav><strong style="color:white">حلويات ياسمين</strong> <a href="#products">منتجاتنا</a></nav>
  <section class="hero">
    <h1>حلويات البيت، بطعم العيد</h1>
    <p>كعب الغزال، الشباكية، والبريوات كل يوم طازجة.</p>
  </section>
  <section class="products" id="products">
    <div class="card"><h3>كعب الغزال</h3><p>120 درهم للكيلو</p></div>
    <!-- أضف 5 بطاقات أخرى -->
  </section>
  <footer><p>الهاتف: 0600-000000 (مثال)</p></footer>
</body>
</html>`,
note:["اكتب «قصة المحل» في 3 أسطر، واختر له شعارًا بسيطًا وارسمه.","Write the shop's “story” in 3 lines, and draw a simple logo for it."],
comm:["اسأل صاحب محل قريب منك بأدب: «ما أكثر شيء يسأل عنه زبائنك؟». ستتعلم كيف تكلم الناس، وقد تجد أول عميل لك!","Politely ask a nearby shop owner: “What do your customers ask about most?”. You'll learn to talk to people, and maybe find your first client!"],
yt:"html css landing page project"});

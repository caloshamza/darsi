/* الأسبوع 4 — لمسات المصمم / Week 4 — The designer's touch */
D({d:22,
t:["position: أين يقف العنصر؟","position: where does it stand?"],
s:["relative وabsolute وfixed وsticky","relative, absolute, fixed and sticky"],
story:["تخيّل ملصقات على ثلاجة. `relative`: الملصق في مكانه ويمكن تحريكه قليلًا. `absolute`: ملصق تضعه في أي مكان داخل أقرب علبة لها `position: relative`. `fixed`: ملصق على زجاج نظارتك يبقى أمامك مهما تحركت. `sticky`: يمشي مع الصفحة ثم يلتصق في الأعلى.",
"Imagine stickers on a fridge. `relative`: the sticker stays in its place and can be nudged. `absolute`: you place it anywhere inside the nearest box that has `position: relative`. `fixed`: a sticker on your glasses that stays in front of you however you move. `sticky`: it scrolls with the page, then sticks at the top."],
pts:[
["`top` و`right` و`bottom` و`left` تحدد المكان بالضبط.","`top`, `right`, `bottom` and `left` set the exact spot."],
["`absolute` يحتاج أبًا عليه `position: relative`.","`absolute` needs a parent with `position: relative`."],
["`fixed` مفيد لزر «واتساب» في زاوية الشاشة.","`fixed` is handy for a “WhatsApp” button in the screen corner."],
["`sticky` مع `top: 0` لشريط تنقل يلتصق في الأعلى.","`sticky` with `top: 0` makes a navbar stick at the top."],
["`z-index` من فوق من؟ الرقم الأكبر يكون في الأمام.","`z-index` decides who's on top: the bigger number is in front."]],
code:`<style>
  .top {
    position: sticky;
    top: 0;
    background: #ffd23f;
    padding: 8px;
  }
  .card {
    position: relative;
    width: 220px;
    padding: 24px;
    background: #e3f2fd;
    border-radius: 12px;
    margin-top: 20px;
  }
  .badge {
    position: absolute;
    top: -10px;
    left: -10px;
    background: #e8562a;
    color: white;
    padding: 4px 10px;
    border-radius: 20px;
  }
</style>
<div class="top">أنا شريط ملتصق، مرّر للأسفل</div>
<div class="card">
  <span class="badge">جديد</span>
  منتج رائع
</div>
<p style="height: 600px">مساحة طويلة للتمرير...</p>`,
note:["ارسم ثلاجة عليها ملصق «جديد» في الزاوية، واكتب: الأب relative والملصق absolute.","Draw a fridge with a “new” sticker in the corner, and write: parent relative, sticker absolute."],
task:["أضف إلى بطاقات المحل شارة «جديد» أو «تخفيض» في الزاوية، واجعل `nav` يلتصق في الأعلى بـ `sticky`.","Add a “New” or “Sale” badge in the corner of your shop cards, and make `nav` stick to the top with `sticky`."],
hint:["لا تنسَ `position: relative` على البطاقة نفسها.","Don't forget `position: relative` on the card itself."],
sol:`.card { position: relative; }
.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #e8562a;
  color: white;
  padding: 2px 10px;
  border-radius: 20px;
}
nav { position: sticky; top: 0; }`,
q:[
[["`absolute` يتموضع نسبة إلى:","`absolute` is placed relative to:"],[["أقرب أب عليه position: relative","The nearest parent with position: relative"],["الفأرة","The mouse"],["آخر عنصر في الصفحة","The last element on the page"]],0,["وإلا فنسبة إلى الصفحة كلها.","Otherwise, to the whole page."]],
[["أي قيمة تُبقي العنصر في مكانه على الشاشة حتى مع التمرير؟","Which value keeps an element on screen even when scrolling?"],["relative","fixed","static"],1,["fixed = ثابت أمام عينيك.","fixed = stuck in front of your eyes."]],
[["ماذا يحدد `z-index`؟","What does `z-index` decide?"],[["من يكون فوق من","Who is on top of whom"],["حجم الخط","Font size"],["اللون","The color"]],0,["الرقم الأكبر في الأمام.","The bigger number is in front."]]],
comm:["كن «ثابتًا» في عادة طيبة: احترم وعدًا واحدًا اليوم مهما كان صغيرًا.","Be “fixed” in a good habit: keep one promise today, however small."],
yt:"css position"});

D({d:23,
t:["المرور والحركة الناعمة","Hover and smooth transitions"],
s:[":hover وtransition وtransform",":hover, transition and transform"],
story:["الفرق بين صفحة عادية وصفحة «واو» غالبًا تفاصيل صغيرة: زر يرتفع قليلًا عندما تمر عليه الفأرة، لون يتغير بنعومة، ظل خفيف. مثل الابتسامة: صغيرة لكنها تغيّر كل شيء.",
"The difference between a normal page and a “wow” page is often small details: a button that lifts a little when the mouse is over it, a color that changes softly, a light shadow. Like a smile: small, but it changes everything."],
pts:[
["`:hover` تنسيق يعمل عندما تمر الفأرة فوق العنصر.","`:hover` styles apply when the mouse is over an element."],
["`transition: all 0.3s;` يجعل التغيير ناعمًا بدل أن يكون فجائيًا.","`transition: all 0.3s;` makes the change smooth instead of sudden."],
["`transform`: `scale(1.1)` يكبّر، `rotate(10deg)` يدير، `translateY(-5px)` يرفع.","`transform`: `scale(1.1)` enlarges, `rotate(10deg)` rotates, `translateY(-5px)` lifts."],
["`box-shadow: 0 4px 12px rgba(0,0,0,0.15);` ظل ناعم.","`box-shadow: 0 4px 12px rgba(0,0,0,0.15);` is a soft shadow."],
["القاعدة الذهبية: حركة قليلة ولطيفة أفضل من حركات كثيرة مزعجة.","Golden rule: a little gentle motion beats a lot of annoying motion."]],
code:`<style>
  .btn {
    background-color: #2a7de1;
    color: white;
    border: none;
    padding: 14px 28px;
    font-size: 18px;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s;
  }
  .btn:hover {
    background-color: #e8562a;
    transform: translateY(-4px) scale(1.05);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
</style>
<button class="btn">مرّر الفأرة فوقي</button>`,
note:["ارسم زرًا في حالتين: «عادي» و«عند المرور»، واكتب الفروق: اللون، الظل، الحجم.","Draw a button in two states: “normal” and “hover”, and write the differences: color, shadow, size."],
task:["أضف إلى بطاقات المحل تأثير hover: ترتفع قليلًا ويظهر ظل ناعم مع `transition`. وأضف تأثيرًا على روابط `nav`.","Give your shop cards a hover effect: they lift a little with a soft shadow and a `transition`. Add an effect to the `nav` links too."],
hint:["ضع `transition` على الحالة العادية، وليس على `:hover` فقط.","Put `transition` on the normal state, not only on `:hover`."],
sol:`.card {
  transition: transform 0.3s, box-shadow 0.3s;
}
.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
}
nav a:hover {
  color: #ffd23f;
}`,
q:[
[["ما الذي يجعل التغيير ناعمًا؟","What makes a change smooth?"],["transition","hover","display"],0,["transition = انتقال تدريجي.","transition = gradual change."]],
[["متى يعمل `:hover`؟","When does `:hover` work?"],[["عند تحميل الصفحة","When the page loads"],["عندما تمر الفأرة فوق العنصر","When the mouse is over the element"],["عند الكتابة","When typing"]],1,["على الهاتف لا توجد فأرة، فلا تخفِ معلومات مهمة خلف hover.","Phones have no mouse, so don't hide important info behind hover."]],
[["ماذا يفعل `transform: scale(1.2)`؟","What does `transform: scale(1.2)` do?"],[["يكبّر العنصر 20٪","Enlarges it by 20%"],["يديره","Rotates it"],["يخفيه","Hides it"]],0,["1 = الحجم الأصلي.","1 = original size."]]],
comm:["الابتسامة هي «hover» العلاقات: ابتسم اليوم لكل شخص تتعامل معه، حتى في المتجر.","A smile is the “hover” of relationships: smile today at everyone you deal with, even at the shop."],
yt:"css hover transition transform"});

D({d:24,
t:["الرسوم المتحركة","Animations"],
s:["@keyframes: حركة تتكرر وحدها","@keyframes: motion that repeats by itself"],
story:["الرسوم المتحركة مثل دفتر الصور المتحركة (flipbook): ترسم المشهد الأول والمشهد الأخير، والمتصفح يرسم ما بينهما. `@keyframes` يحدد المشاهد، و`animation` يشغّلها.",
"Animations are like a flipbook: you draw the first and the last scene, and the browser draws everything in between. `@keyframes` defines the scenes and `animation` plays them."],
pts:[
["`@keyframes name { from {...} to {...} }` المشهد الأول والأخير.","`@keyframes name { from {...} to {...} }` = first and last scene."],
["يمكن استعمال النسب: `0%` و`50%` و`100%`.","You can use percentages: `0%`, `50%`, `100%`."],
["`animation: name 1s infinite alternate;` الاسم والمدة والتكرار والذهاب والإياب.","`animation: name 1s infinite alternate;` = name, duration, repeat, back and forth."],
["`@media (prefers-reduced-motion: reduce)` لإيقاف الحركة لمن يزعجهم ذلك.","`@media (prefers-reduced-motion: reduce)` turns motion off for people it bothers."]],
code:`<style>
  .ball {
    width: 50px;
    height: 50px;
    background-color: #ffd23f;
    border-radius: 50%;
    margin: 50px 20px 10px;
    animation: jump 0.6s infinite alternate;
  }
  @keyframes jump {
    from { transform: translateY(0); }
    to { transform: translateY(-40px); }
  }
  .loader {
    width: 40px;
    height: 40px;
    border: 5px solid #e3f2fd;
    border-top-color: #2a7de1;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  .hello { animation: appear 1.5s; }
  @keyframes appear {
    from { opacity: 0; }
    to { opacity: 1; }
  }
</style>
<div class="ball"></div>
<div class="loader"></div>
<h2 class="hello">أظهر ببطء!</h2>`,
note:["اصنع flipbook صغيرًا في زاوية دفترك: كرة تقفز في 6 صفحات، ثم قلّب الصفحات بسرعة.","Make a tiny flipbook in your notebook corner: a ball jumping over 6 pages, then flip them fast."],
task:["اجعل عنوان صفحتك يظهر تدريجيًا عند الفتح، وأضف دائرة تحميل (loader) دوّارة. ثم جرّب تغيير المدة والقيم.","Make your page title fade in when it opens, and add a spinning loader. Then try changing the duration and values."],
hint:["`opacity: 0` شفاف تمامًا و`1` ظاهر تمامًا.","`opacity: 0` is fully transparent and `1` fully visible."],
sol:`h1 { animation: appear 1s ease-out; }
@keyframes appear {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}`,
q:[
[["ما الذي يحدد مشاهد الحركة؟","What defines the animation scenes?"],["@keyframes","transition","display"],0,["keyframes = المشاهد المفتاحية.","keyframes = key scenes."]],
[["ماذا تعني `infinite`؟","What does `infinite` mean?"],[["تتكرر بلا نهاية","Repeats forever"],["مرة واحدة","Once"],["تتوقف فورًا","Stops right away"]],0,["infinite = لا نهائي.","infinite = endless."]],
[["`opacity: 0` يعني العنصر:","`opacity: 0` means the element is:"],[["شفاف تمامًا","Fully transparent"],["أحمر","Red"],["كبير","Big"]],0,["لكنه ما زال في مكانه.","But it still takes up its space."]]],
comm:["الصبر مثل الحركة الجيدة: يحتاج وقتًا. إذا تأخر أحد في فهمك اليوم، أعد الشرح بهدوء وبكلمات أخرى.","Patience is like good animation: it takes time. If someone is slow to understand you today, explain again calmly with other words."],
yt:"css animation keyframes"});

D({d:25,
t:["متغيرات CSS والوضع الليلي","CSS variables and dark mode"],
s:["علب ألوان لها أسماء","Named color jars"],
story:["متغيرات CSS مثل علب الألوان المسماة في ورشة الرسام: تكتب `--main: #2a7de1` مرة واحدة، ثم تستعمل `var(--main)` في كل مكان. إذا أردت تغيير اللون، تغيّره في مكان واحد فيتغير الموقع كله.",
"CSS variables are like labeled paint jars in a painter's workshop: you write `--main: #2a7de1` once, then use `var(--main)` everywhere. To change the color, you change it in one place and the whole site follows."],
pts:[
["التعريف في `:root { --main: #2a7de1; }`.","Define them in `:root { --main: #2a7de1; }`."],
["الاستعمال: `color: var(--main);`.","Use them: `color: var(--main);`."],
["class مثل `.dark` يمكن أن يغيّر قيم المتغيرات، فيتغير كل شيء معًا.","A class like `.dark` can change the variables, and everything changes together."],
["هذه هي طريقة المحترفين في صنع الوضع الليلي.","This is how professionals build dark mode."]],
code:`<style>
  :root {
    --bg: #ffffff;
    --text: #1b1b1f;
    --main: #2a7de1;
  }
  .dark {
    --bg: #1b1b1f;
    --text: #f2f0ea;
    --main: #ffd23f;
  }
  .theme {
    background: var(--bg);
    color: var(--text);
    padding: 16px;
    border-radius: 12px;
    margin: 8px 0;
    border: 1px solid #ccc;
  }
  .theme button {
    background: var(--main);
    border: none;
    padding: 8px 16px;
    border-radius: 8px;
  }
</style>
<div class="theme"><h3>الوضع النهاري</h3><button>زر</button></div>
<div class="theme dark"><h3>الوضع الليلي</h3><button>زر</button></div>`,
note:["ارسم 3 علب ألوان واكتب عليها `--bg` و`--text` و`--main`، ولوّنها مرتين: نهارًا وليلًا.","Draw 3 paint jars labeled `--bg`, `--text` and `--main`, and color them twice: day and night."],
task:["حوّل ألوان صفحتك كلها إلى متغيرات في `:root`، ثم جرّب تغيير `--main` ولاحظ كيف يتغير كل شيء.","Turn all your page colors into variables in `:root`, then change `--main` and watch everything change."],
hint:["ابحث في CSS عن كل لون مكتوب مباشرة وضعه في متغير.","Find every color written directly in your CSS and put it in a variable."],
sol:`:root {
  --bg: #fff8ef;
  --text: #2b1b22;
  --main: #6d1f3c;
  --soft: #ffd6e0;
}
body { background: var(--bg); color: var(--text); }
nav { background: var(--main); }
.hero { background: var(--soft); }`,
q:[
[["كيف نستعمل متغيرًا اسمه `--main`؟","How do we use a variable called `--main`?"],["var(--main)","$main","main()"],0,["var = variable.","var = variable."]],
[["أين نعرّف المتغيرات العامة غالبًا؟","Where do we usually define global variables?"],[":root","footer","img"],0,[":root هو جذر الصفحة.",":root is the page's root."]],
[["ما فائدة المتغيرات؟","What's the point of variables?"],[["تغيير اللون في مكان واحد فيتغير في كل الموقع","Change a color in one place and it changes everywhere"],["تسريع الإنترنت","Faster internet"],["إخفاء العناصر","Hiding elements"]],0,["أقل تعب وأقل أخطاء.","Less work and fewer mistakes."]]],
comm:["مثل المتغير الذي يتغير في مكان واحد فيتغير كل شيء: غيّر عادة واحدة صغيرة اليوم (مثل قول «من فضلك») ولاحظ كيف يتغير تعامل الناس معك.","Like one variable changing everything: change one small habit today (like saying “please”) and notice how people treat you differently."],
yt:"css variables dark mode"});

D({d:26,
t:["أساسيات التصميم الجميل","Basics of beautiful design"],
s:["المسافات والتسلسل والألوان","Spacing, hierarchy and colors"],
story:["التصميم الجميل ليس سحرًا، بل قواعد بسيطة: مسافات كافية حول العناصر لكي «تتنفس»، عنوان كبير واضح ثم نص أصغر، لونان أو ثلاثة فقط، وخطّان على الأكثر. مثل غرفة مرتبة: ليس فيها أشياء كثيرة، وكل شيء في مكانه.",
"Beautiful design isn't magic, it's simple rules: enough space around things so they “breathe”, a big clear title then smaller text, only two or three colors, and two fonts at most. Like a tidy room: not too many things, and everything in its place."],
pts:[
["المسافة البيضاء (whitespace) تجعل الصفحة مريحة وفاخرة.","Whitespace makes a page comfortable and classy."],
["التسلسل: العنوان أكبر بوضوح من النص، والمهم أولًا.","Hierarchy: the title is clearly bigger than the text, important things first."],
["قاعدة 60-30-10: 60٪ لون أساسي، 30٪ ثانوي، 10٪ لون مميز للأزرار.","The 60-30-10 rule: 60% main color, 30% secondary, 10% accent for buttons."],
["المحاذاة: اجعل العناصر تبدأ من نفس الخط.","Alignment: make things start on the same line."],
["خذ الإلهام من مواقع جميلة مثل Dribbble، لكن صمّم بطريقتك.","Get inspired by beautiful sites like Dribbble, but design your own way."]],
code:`<style>
  .before {
    border: 1px solid red;
    font-size: 14px;
  }
  .before h3 { color: green; font-size: 15px; margin: 0; }
  .before p { color: purple; margin: 0; }
  .before button { background: yellow; color: orange; }

  .after {
    padding: 24px;
    border-radius: 16px;
    background: #f6f6f8;
    max-width: 320px;
    margin-top: 20px;
  }
  .after h3 { font-size: 22px; margin: 0 0 8px; color: #1b1b1f; }
  .after p { color: #55555f; line-height: 1.7; margin: 0 0 16px; }
  .after button {
    background: #2a7de1;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 10px;
  }
</style>
<div class="before">
  <h3>قبل</h3>
  <p>ألوان كثيرة، بلا مسافات، العنوان مثل النص.</p>
  <button>اشترِ</button>
</div>
<div class="after">
  <h3>بعد</h3>
  <p>مسافات مريحة، عنوان واضح، لون واحد مميز للزر.</p>
  <button>اشترِ</button>
</div>`,
note:["انسخ بطاقة «قبل» و«بعد» من المثال في دفترك، واكتب 4 فروق بينهما.","Sketch the “before” and “after” cards in your notebook and write 4 differences between them."],
task:["راجع صفحة المحل بعين المصمم: زِد المسافات، كبّر العناوين، قلّل الألوان إلى 3، واجعل زرًا واحدًا فقط بلون مميز.","Review your shop page with a designer's eye: add space, enlarge titles, reduce to 3 colors, and give only one button the accent color."],
hint:["التقط صورة للصفحة قبل وبعد لترى الفرق.","Take a screenshot before and after to see the difference."],
sol:`section { padding: 48px 20px; }
h1 { font-size: 40px; }
h2 { font-size: 28px; margin-bottom: 8px; }
p { line-height: 1.8; color: #444; }
.btn-main { background: var(--main); color: white; }`,
q:[
[["ماذا تعني «المسافة البيضاء»؟","What is “whitespace”?"],[["المساحة الفارغة التي تريح العين","Empty space that rests the eyes"],["اللون الأبيض فقط","Only the color white"],["خطأ في الصفحة","A page error"]],0,["ليست مضيعة للمكان، بل جزء من التصميم.","It's not wasted space, it's part of the design."]],
[["في قاعدة 60-30-10، الـ 10٪ هي:","In the 60-30-10 rule, the 10% is:"],[["اللون المميز للأشياء المهمة","The accent color for important things"],["لون الخلفية","The background color"],["لون النص","The text color"]],0,["مثل الزر الرئيسي.","Like the main button."]],
[["كم خطًا ننصح به في الموقع؟","How many fonts do we recommend?"],[["خطّان على الأكثر","Two at most"],["خمسة","Five"],["خط لكل فقرة","One per paragraph"]],0,["خط للعناوين وخط للنص.","One for titles, one for text."]]],
comm:["الانطباع الأول «تصميم» أيضًا: ملابس نظيفة، ابتسامة، وتحية واضحة. اهتم بها اليوم.","First impressions are “design” too: clean clothes, a smile and a clear greeting. Take care of them today."],
yt:"web design basics for beginners"});

D({d:27,
t:["موقع للجميع: الإتاحة","A site for everyone: accessibility"],
s:["احترام كل زائر","Respecting every visitor"],
story:["الموقع الجيد يرحّب بالجميع: من لا يرى جيدًا ويستعمل قارئ الشاشة، ومن لا يستطيع استعمال الفأرة، وكبار السن. هذا اسمه «الإتاحة» (Accessibility)، وهو احترام للناس قبل أن يكون كودًا.",
"A good website welcomes everyone: people who don't see well and use a screen reader, people who can't use a mouse, older people. This is called accessibility, and it's respect for people before it's code."],
pts:[
["`alt` لكل صورة، و`label` لكل خانة.","An `alt` for every image and a `label` for every input."],
["تباين قوي بين النص والخلفية، وخط 16px على الأقل.","Strong contrast between text and background, and at least 16px text."],
["كل شيء يعمل بلوحة المفاتيح: جرّب زر `Tab`.","Everything works with the keyboard: try the `Tab` key."],
["لا تحذف إطار التركيز: نسّقه بـ `:focus-visible`.","Don't remove the focus outline: style it with `:focus-visible`."],
["الزر يكون `<button>` وليس `<div>`، والصفحة لها `lang`.","A button is a `<button>`, not a `<div>`, and the page has a `lang`."]],
code:`<style>
  body { font-size: 18px; }
  input, button { font-size: 18px; padding: 8px 12px; }
  button {
    background: #1b1b1f;
    color: white;
    border: none;
    border-radius: 8px;
  }
  :focus-visible {
    outline: 3px solid #e8562a;
    outline-offset: 3px;
  }
</style>
<form>
  <label for="city">مدينتك:</label>
  <input id="city" type="text">
  <button type="button">تأكيد</button>
</form>
<p>اضغط زر Tab عدة مرات: سترى الإطار البرتقالي يتنقل بين العناصر.</p>`,
note:["اكتب قائمة «5 أسئلة قبل نشر أي صفحة»: هل لكل صورة alt؟ هل لكل خانة label؟ هل التباين جيد؟ هل يعمل Tab؟ هل الخط كبير بما يكفي؟","Write a “5 questions before publishing any page” checklist: does every image have alt? every input a label? good contrast? does Tab work? is the text big enough?"],
task:["تصفّح صفحتك بزر `Tab` فقط بدون فأرة. أصلح كل ما لا تستطيع الوصول إليه، وأضف تنسيق `:focus-visible`.","Browse your page with only the `Tab` key, no mouse. Fix anything you can't reach, and add a `:focus-visible` style."],
hint:["في Chrome يوجد تبويب Lighthouse في F12 يفحص الإتاحة ويعطيك نقطة.","Chrome has a Lighthouse tab in F12 that checks accessibility and gives a score."],
sol:`:focus-visible {
  outline: 3px solid #e8562a;
  outline-offset: 3px;
}
body { font-size: 17px; }
img { max-width: 100%; }`,
q:[
[["لمن نكتب `alt`؟","Who is `alt` for?"],[["للمكفوفين ولمحركات البحث","Blind people and search engines"],["للمصممين فقط","Designers only"],["للهواتف فقط","Phones only"]],0,["قارئ الشاشة يقرأ alt بصوت عالٍ.","The screen reader reads alt aloud."]],
[["كيف تختبر صفحتك بدون فأرة؟","How do you test your page without a mouse?"],[["بزر Tab","With the Tab key"],["بإغلاق الشاشة","By turning off the screen"],["لا يمكن","You can't"]],0,["Tab ينقلك بين الروابط والأزرار والخانات.","Tab moves between links, buttons and inputs."]],
[["أفضل عنصر لزر قابل للضغط:","The best element for a clickable button:"],["`<button>`","`<div>`","`<span>`"],0,["button يعمل بلوحة المفاتيح تلقائيًا.","button works with the keyboard automatically."]]],
comm:["احترم الاختلاف: كن صبورًا اليوم مع شخص كبير في السن أو شخص يحتاج مساعدة.","Respect differences: be patient today with an older person or someone who needs help."],
yt:"web accessibility basics"});

D({d:28,proj:4,
t:["مشروع 4: موقعي الشخصي (النسخة 1)","Project 4: my portfolio (version 1)"],
s:["موقع يقدّمك، بكل ما تعلمته من CSS","A site that presents you, with all your CSS"],
story:["أنهيت 4 أسابيع! اليوم تبني النسخة الأولى من موقعك الشخصي (Portfolio): صفحة واحدة جميلة تقدّمك وتعرض مشاريعك. في آخر الرحلة سنضيف لها JavaScript وننشرها على الإنترنت.",
"4 weeks done! Today you build version 1 of your personal site (portfolio): one beautiful page that presents you and shows your projects. At the end of the journey we'll add JavaScript and publish it online."],
steps:[
["خطط في دفترك: الأقسام (من أنا، مهاراتي، مشاريعي، تواصل)، الألوان كمتغيرات، والخط.","Plan in your notebook: sections (about, skills, projects, contact), colors as variables, and the font."],
["`portfolio.html` بهيكل دلالي، و`nav` ملتصق يربط الأقسام بـ `href=\"#about\"` و`id=\"about\"`.","`portfolio.html` with a semantic structure and a sticky `nav` linking sections with `href=\"#about\"` and `id=\"about\"`."],
["قسم «من أنا» مع صورة دائرية (`border-radius: 50%`).","An “About me” section with a round photo (`border-radius: 50%`)."],
["قسم «مهاراتي» بشارات inline-block.","A “Skills” section with inline-block tags."],
["قسم «مشاريعي» بـ Grid: بطاقة لكل مشروع (من أنا، الوصفة، المحل).","A “Projects” section with Grid: one card per project (about, recipe, shop)."],
["hover وtransition على البطاقات، وظهور تدريجي للعنوان.","Hover and transition on the cards, and a fade-in title."],
["اختبر الهاتف و`Tab` والتباين.","Test phone mode, `Tab` and contrast."],
["أرِه لشخصين واكتب ملاحظاتهما.","Show it to two people and write down their notes."]],
code:`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>سعيد | موقعي</title>
  <style>
    :root { --bg: #ffffff; --text: #1b1b1f; --main: #2a7de1; --soft: #eef5ff; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Tahoma, sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; }
    nav { position: sticky; top: 0; display: flex; gap: 18px; padding: 14px 20px; background: var(--main); }
    nav a { color: white; text-decoration: none; }
    section { padding: 48px 20px; max-width: 900px; margin: auto; }
    .projects { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
    .card { background: var(--soft); padding: 20px; border-radius: 14px; transition: transform 0.3s; }
    .card:hover { transform: translateY(-5px); }
  </style>
</head>
<body>
  <nav>
    <a href="#about">من أنا</a>
    <a href="#projects">مشاريعي</a>
    <a href="#contact">تواصل</a>
  </nav>
  <section id="about">
    <h1>مرحبًا، أنا سعيد</h1>
    <p>أتعلم صنع المواقع خطوة بخطوة.</p>
  </section>
  <section id="projects">
    <h2>مشاريعي</h2>
    <div class="projects">
      <div class="card"><h3>من أنا</h3><p>أول صفحة HTML لي.</p></div>
      <div class="card"><h3>وصفة الطاجين</h3><p>صفحة بألوان وخط جميل.</p></div>
      <div class="card"><h3>محل الحلويات</h3><p>صفحة تعمل على الهاتف.</p></div>
    </div>
  </section>
  <section id="contact">
    <h2>تواصل معي</h2>
  </section>
</body>
</html>`,
note:["اكتب فقرة «من أنا» بخط يدك أولًا: صادقة وبسيطة، 3 أسطر.","Write your “About me” paragraph by hand first: honest and simple, 3 lines."],
comm:["اكتب «من أنا» بصدق: لا تبالغ ولا تقلل من نفسك. اطلب من شخصين قراءتها وإعطاءك ملاحظة واحدة.","Write “About me” honestly: don't exaggerate and don't put yourself down. Ask two people to read it and give one note."],
yt:"portfolio website html css"});

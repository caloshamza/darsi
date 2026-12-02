/* الأسبوع 6 — JavaScript أقوى / Week 6 — Stronger JavaScript */
D({d:36,
t:["الأحداث: الصفحة تستمع","Events: the page listens"],
s:["click وinput وkeydown وmouseover","click, input, keydown and mouseover"],
story:["الصفحة مثل حارس منتبه: ينتظر أن يحدث شيء. نقرة؟ حرف يُكتب؟ زر في لوحة المفاتيح؟ الفأرة فوق صورة؟ كل واحد من هذه «حدث» (event)، ويمكنك أن تقول للحارس ماذا يفعل عند كل حدث.",
"The page is like an alert guard waiting for something to happen. A click? A letter typed? A key pressed? The mouse over a picture? Each one is an event, and you can tell the guard what to do for each."],
pts:[
["`click` نقرة، و`input` كل حرف يُكتب في خانة.","`click` is a click, `input` fires for every letter typed in a box."],
["`keydown` ضغط زر في لوحة المفاتيح، و`event.key` يخبرك أي زر.","`keydown` is a key press; `event.key` tells you which key."],
["`mouseover` و`mouseout` دخول الفأرة وخروجها.","`mouseover` and `mouseout` are the mouse entering and leaving."],
["الدالة تستقبل كائن الحدث: `function (event) { ... }`.","The function receives an event object: `function (event) { ... }`."]],
code:`<style>
  #box {
    width: 160px;
    padding: 30px;
    text-align: center;
    background: #e3f2fd;
    border-radius: 12px;
    transition: background 0.3s;
  }
</style>
<input id="typing" placeholder="اكتب شيئًا...">
<p>تكتب: <strong id="mirror"></strong></p>
<div id="box">مرّر الفأرة هنا</div>
<p>آخر زر ضغطته في لوحة المفاتيح: <strong id="key">-</strong></p>

<script>
  const typing = document.querySelector("#typing");
  const mirror = document.querySelector("#mirror");
  const box = document.querySelector("#box");
  const keyText = document.querySelector("#key");

  typing.addEventListener("input", function () {
    mirror.textContent = typing.value;
  });

  box.addEventListener("mouseover", function () {
    box.style.background = "#ffd23f";
  });
  box.addEventListener("mouseout", function () {
    box.style.background = "#e3f2fd";
  });

  document.addEventListener("keydown", function (event) {
    keyText.textContent = event.key;
  });
</script>`,
note:["ارسم حارسًا بأذنين كبيرتين، وحوله 4 فقاعات: click وinput وkeydown وmouseover، وبجانب كل فقاعة مثال من الحياة.","Draw a guard with big ears and 4 bubbles around him: click, input, keydown, mouseover, each with a real-life example."],
task:["اصنع «لوحة الأحرف»: عندما تكتب في خانة، يظهر عدد الحروف، ويصبح لون العدد أحمر إذا تجاوز 20 حرفًا.","Make a “letter board”: as you type in a box, show the number of letters, and turn it red if it goes over 20."],
hint:["استعمل حدث `input` و`typing.value.length` و`if`.","Use the `input` event, `typing.value.length` and `if`."],
sol:`<input id="t" placeholder="اكتب...">
<p>عدد الحروف: <strong id="n">0</strong></p>
<script>
  const t = document.querySelector("#t");
  const n = document.querySelector("#n");
  t.addEventListener("input", function () {
    const count = t.value.length;
    n.textContent = count;
    if (count > 20) {
      n.style.color = "red";
    } else {
      n.style.color = "black";
    }
  });
</script>`,
q:[
[["أي حدث يعمل مع كل حرف يُكتب؟","Which event fires for every letter typed?"],["click","input","mouseout"],1,["input = إدخال.","input = typing in."]],
[["كيف نعرف أي زر ضُغط في لوحة المفاتيح؟","How do we know which key was pressed?"],["event.key","event.click","key()"],0,["كائن الحدث يحمل معلومات عنه.","The event object carries info about it."]],
[["متى يعمل `mouseover`؟","When does `mouseover` fire?"],[["عندما تدخل الفأرة فوق العنصر","When the mouse enters the element"],["عند الكتابة","When typing"],["عند تحميل الصفحة","When the page loads"]],0,["وعكسه mouseout.","Its opposite is mouseout."]]],
comm:["كن منتبهًا لـ«أحداث» من حولك: إذا رأيت شخصًا حزينًا أو متعبًا اليوم، اسأله بلطف: «هل أنت بخير؟».","Notice the “events” around you: if you see someone sad or tired today, kindly ask: “Are you okay?”."],
yt:"javascript events"});

D({d:37,
t:["المصفوفات: القطار","Arrays: the train"],
s:["قائمة من القيم في متغير واحد","A list of values in one variable"],
story:["المصفوفة (array) مثل قطار بعربات مرقّمة، في كل عربة شيء. انتبه: أول عربة رقمها 0 وليس 1! هكذا يعدّ المبرمجون.",
"An array is like a train with numbered wagons, each holding something. Careful: the first wagon is number 0, not 1! That's how programmers count."],
pts:[
["`const fruits = [\"تفاح\", \"موز\", \"برتقال\"];`.","`const fruits = [\"apple\", \"banana\", \"orange\"];`."],
["`fruits[0]` أول عنصر، و`fruits.length` عدد العناصر.","`fruits[0]` is the first item, `fruits.length` is the count."],
["`push` يضيف في الآخر، و`pop` يحذف الأخير.","`push` adds at the end, `pop` removes the last one."],
["`includes` هل يوجد؟ و`indexOf` في أي عربة؟","`includes` checks if it exists; `indexOf` finds which wagon."],
["آخر عنصر: `fruits[fruits.length - 1]`.","The last item: `fruits[fruits.length - 1]`."]],
code:`<script>
  const fruits = ["تفاح", "موز", "برتقال"];
  console.log(fruits[0]);
  console.log("العدد: " + fruits.length);

  fruits.push("عنب");
  console.log(fruits);

  const last = fruits.pop();
  console.log("حذفت: " + last);

  console.log(fruits.includes("موز"));
  console.log(fruits.indexOf("برتقال"));
  console.log("الأخير: " + fruits[fruits.length - 1]);
</script>`,
note:["ارسم قطارًا بـ 4 عربات، اكتب فوق كل عربة رقمها (0، 1، 2، 3) وداخلها اسم صديق. ثم أجب: `friends[2] = ؟`","Draw a train with 4 wagons, number them 0 to 3 and put a friend's name in each. Then answer: `friends[2] = ?`"],
task:["اصنع مصفوفة بأسماء 5 من عائلتك. اطبع الأول والأخير والعدد، ثم أضف اسمًا واحذف آخر.","Make an array of 5 family names. Print the first, the last and the count, then add one name and remove another."],
hint:["الأخير دائمًا في الرقم `length - 1`.","The last one is always at `length - 1`."],
sol:`const family = ["أمي", "أبي", "سارة", "علي", "جدتي"];
console.log("الأول: " + family[0]);
console.log("الأخير: " + family[family.length - 1]);
console.log("العدد: " + family.length);
family.push("خالي");
family.pop();
console.log(family);`,
q:[
[["في `[\"أ\", \"ب\", \"ج\"]`، ما هو العنصر `[1]`؟","In `[\"a\", \"b\", \"c\"]`, what is item `[1]`?"],[["الأول","The first"],["الثاني","The second"],["الثالث","The third"]],1,["العدّ يبدأ من 0.","Counting starts at 0."]],
[["ماذا يعطي `length`؟","What does `length` give?"],[["آخر عنصر","The last item"],["عدد العناصر","The number of items"],["أول عنصر","The first item"]],1,["مثل عدد عربات القطار.","Like the number of wagons."]],
[["لإضافة عنصر في آخر المصفوفة:","To add an item at the end:"],["push","pop","length"],0,["push = ادفع إلى الداخل.","push = push it in."]]],
comm:["اكتب اليوم «قائمة امتنان» بـ 3 أشخاص ساعدوك، وأرسل رسالة شكر قصيرة لواحد منهم.","Write a “gratitude list” today of 3 people who helped you, and send a short thank-you to one of them."],
yt:"javascript arrays"});

D({d:38,
t:["الحلقات: كرّر بدون تعب","Loops: repeat without effort"],
s:["for وforEach وصنع العناصر","for, forEach and creating elements"],
story:["الحلقة مثل مفتش القطار: يمر على كل عربة واحدة تلو الأخرى ويفعل نفس الشيء. بدل أن تكتب 100 سطر، تكتب حلقة واحدة. ومع `createElement` يمكنك أن تبني عناصر الصفحة من مصفوفة!",
"A loop is like the train inspector: he passes through every wagon one by one and does the same thing. Instead of writing 100 lines, you write one loop. With `createElement` you can build page elements from an array!"],
pts:[
["`for (let i = 0; i < 5; i++) { ... }` تكرر 5 مرات.","`for (let i = 0; i < 5; i++) { ... }` repeats 5 times."],
["`array.forEach(function (item) { ... })` يمر على كل عنصر.","`array.forEach(function (item) { ... })` goes through every item."],
["`document.createElement(\"li\")` يصنع عنصرًا جديدًا.","`document.createElement(\"li\")` makes a new element."],
["`parent.appendChild(child)` يلصقه في الصفحة.","`parent.appendChild(child)` attaches it to the page."]],
code:`<ul id="list"></ul>
<script>
  for (let i = 1; i <= 5; i++) {
    console.log("التكرار رقم " + i);
  }

  const fruits = ["تفاح", "موز", "برتقال", "عنب"];
  const list = document.querySelector("#list");

  fruits.forEach(function (fruit) {
    const li = document.createElement("li");
    li.textContent = fruit;
    list.appendChild(li);
  });
</script>`,
note:["اكتب جدول الضرب لرقم 7 بخط يدك، ثم اكتب الحلقة `for` التي تطبعه.","Write the 7 times table by hand, then write the `for` loop that prints it."],
task:["اطبع جدول ضرب الرقم 7 في الصفحة (وليس الكونسول) كقائمة `ul`، ثم اعرض أسماء عائلتك من مصفوفة كبطاقات.","Show the 7 times table on the page (not the console) as a `ul`, then display your family's names from an array as cards."],
hint:["داخل الحلقة: `li.textContent = \"7 × \" + i + \" = \" + (7 * i);`.","Inside the loop: `li.textContent = \"7 × \" + i + \" = \" + (7 * i);`."],
sol:`<ul id="table"></ul>
<script>
  const table = document.querySelector("#table");
  for (let i = 1; i <= 10; i++) {
    const li = document.createElement("li");
    li.textContent = "7 × " + i + " = " + (7 * i);
    table.appendChild(li);
  }
</script>`,
q:[
[["كم مرة تعمل `for (let i = 0; i < 3; i++)`؟","How many times does `for (let i = 0; i < 3; i++)` run?"],["2","3","4"],1,["i = 0 ثم 1 ثم 2.","i = 0, then 1, then 2."]],
[["أي دالة تصنع عنصر HTML جديدًا؟","Which function creates a new HTML element?"],["document.createElement","document.newTag","makeElement"],0,["ثم نلصقه بـ appendChild.","Then we attach it with appendChild."]],
[["ماذا يفعل `forEach`؟","What does `forEach` do?"],[["يمر على كل عنصر في المصفوفة","Goes through each item of the array"],["يحذف المصفوفة","Deletes the array"],["يرتبها","Sorts it"]],0,["for each = لكل واحد.","for each = for every one."]]],
comm:["العادات الطيبة «حلقة» تكرر نفسها: اختر عادة لطيفة واحدة (مثل السلام على الجيران) وكررها كل يوم هذا الأسبوع.","Good habits are a “loop”: pick one kind habit (like greeting neighbors) and repeat it every day this week."],
yt:"javascript loops for foreach"});

D({d:39,
t:["الكائنات: بطاقات الهوية","Objects: ID cards"],
s:["معلومات كثيرة عن شيء واحد","Lots of info about one thing"],
story:["الكائن (object) مثل بطاقة الهوية: فيها عدة معلومات عن شخص واحد، ولكل معلومة اسم: الاسم، العمر، المدينة. وعندما نجمع كائنات في مصفوفة نحصل على قائمة منتجات أو طلاب، وهذا ما تستعمله كل المواقع الحقيقية.",
"An object is like an ID card: several pieces of info about one person, each with a name: name, age, city. When we put objects in an array we get a list of products or students, which every real website uses."],
pts:[
["`const student = { name: \"مريم\", age: 14 };`.","`const student = { name: \"Mariam\", age: 14 };`."],
["القراءة: `student.name`، والتعديل: `student.age = 15`.","Read: `student.name`; change: `student.age = 15`."],
["الكائن يمكن أن يحتوي مصفوفة: `hobbies: [\"رسم\", \"قراءة\"]`.","An object can hold an array: `hobbies: [\"drawing\", \"reading\"]`."],
["مصفوفة كائنات: `[{...}, {...}]` شائعة جدًا.","An array of objects `[{...}, {...}]` is very common."]],
code:`<div id="shop"></div>
<script>
  const student = {
    name: "مريم",
    age: 14,
    city: "فاس",
    hobbies: ["الرسم", "القراءة"]
  };
  console.log(student.name + " من " + student.city);
  student.age = 15;
  console.log("أول هواية: " + student.hobbies[0]);

  const products = [
    { name: "قلم", price: 5 },
    { name: "دفتر", price: 12 },
    { name: "حقيبة", price: 150 }
  ];

  const shop = document.querySelector("#shop");
  products.forEach(function (p) {
    const div = document.createElement("div");
    div.textContent = p.name + ": " + p.price + " درهم";
    shop.appendChild(div);
  });
</script>`,
note:["اصنع «بطاقة هوية» لنفسك على شكل كائن: `{ name: ..., age: ..., hobbies: [...] }`.","Make your own “ID card” as an object: `{ name: ..., age: ..., hobbies: [...] }`."],
task:["اصنع مصفوفة من 4 أفلام أو كتب تحبها، كل واحد كائن فيه `title` و`year` و`rating`. اعرضها في الصفحة كبطاقات، واحسب متوسط التقييم.","Make an array of 4 movies or books you love, each an object with `title`, `year` and `rating`. Show them as cards and compute the average rating."],
hint:["للمتوسط: اجمع التقييمات في متغير `sum` داخل forEach ثم اقسم على `length`.","For the average: add ratings into a `sum` variable in forEach, then divide by `length`."],
sol:`<div id="list"></div>
<p id="avg"></p>
<script>
  const books = [
    { title: "الخيميائي", year: 1988, rating: 9 },
    { title: "الأمير الصغير", year: 1943, rating: 10 },
    { title: "كليلة ودمنة", year: 750, rating: 8 },
    { title: "رجال في الشمس", year: 1963, rating: 9 }
  ];
  let sum = 0;
  const list = document.querySelector("#list");
  books.forEach(function (b) {
    const p = document.createElement("p");
    p.textContent = b.title + " (" + b.year + ") ★ " + b.rating;
    list.appendChild(p);
    sum = sum + b.rating;
  });
  document.querySelector("#avg").textContent = "المتوسط: " + (sum / books.length);
</script>`,
q:[
[["كيف نقرأ `city` من الكائن `student`؟","How do we read `city` from `student`?"],["student.city","student[city]","city.student"],0,["الكائن ثم نقطة ثم اسم المعلومة.","Object, dot, then the property name."]],
[["ما شكل الكائن؟","What does an object look like?"],["{ name: \"Ali\" }","[ \"Ali\" ]","( name = Ali )"],0,["الأقواس المعقوفة {} للكائن، و[] للمصفوفة.","Curly braces {} for objects, [] for arrays."]],
[["ماذا تسمى `name` في `{ name: \"Ali\" }`؟","What is `name` called in `{ name: \"Ali\" }`?"],[["خاصية (property)","A property"],["دالة","A function"],["حلقة","A loop"]],0,["والقيمة هي \"Ali\".","And the value is \"Ali\"."]]],
comm:["كل إنسان «كائن» فيه معلومات كثيرة لا تراها. لا تحكم على أحد من معلومة واحدة.","Every person is an “object” with lots of info you can't see. Don't judge anyone from one property."],
yt:"javascript objects"});

D({d:40,
t:["النماذج والتحقق","Forms and validation"],
s:["قراءة ما يكتبه الزائر والرد عليه","Reading what visitors type and answering"],
story:["النموذج بدون JavaScript مثل صندوق بريد بلا ساعي. اليوم ستصبح أنت الساعي: تقرأ ما كتبه الزائر، تتأكد أنه صحيح، وترد عليه فورًا برسالة لطيفة.",
"A form without JavaScript is like a mailbox without a mail carrier. Today you become the carrier: you read what the visitor wrote, check it's correct, and answer right away with a kind message."],
pts:[
["`input.value` ما كتبه الزائر (نص دائمًا)، و`Number(input.value)` يحوّله إلى رقم.","`input.value` is what the visitor typed (always text); `Number(input.value)` turns it into a number."],
["حدث `submit` عند إرسال النموذج، و`event.preventDefault()` يمنع إعادة تحميل الصفحة.","The `submit` event fires on sending; `event.preventDefault()` stops the page reload."],
["`trim()` يحذف المسافات الزائدة.","`trim()` removes extra spaces."],
["التحقق: `if (name === \"\") { رسالة خطأ }`.","Validation: `if (name === \"\") { error message }`."]],
code:`<style>
  .error { color: #c62828; }
  .ok { color: #2e7d32; }
</style>
<form id="form">
  <label for="name">اسمك:</label>
  <input id="name" type="text">
  <button type="submit">أرسل</button>
</form>
<p id="msg"></p>

<script>
  const form = document.querySelector("#form");
  const nameInput = document.querySelector("#name");
  const msg = document.querySelector("#msg");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (name === "") {
      msg.textContent = "من فضلك اكتب اسمك أولًا.";
      msg.className = "error";
    } else {
      msg.textContent = "شكرًا يا " + name + "، وصلت رسالتك!";
      msg.className = "ok";
    }
  });
</script>`,
note:["اكتب قائمة بالأخطاء التي قد يرتكبها زائر (خانة فارغة، بريد بلا @، عمر سالب) وكيف سترد عليه بلطف.","List the mistakes a visitor might make (empty box, email without @, negative age) and how you'll answer kindly."],
task:["اصنع «حاسبة المصروف»: خانتان (المصروف اليومي، عدد الأيام) وزر «احسب» يعرض المجموع. وإذا كانت خانة فارغة أو الرقم سالبًا، أظهر رسالة خطأ لطيفة.","Make a “pocket money calculator”: two boxes (daily amount, number of days) and a “Calculate” button showing the total. If a box is empty or negative, show a kind error."],
hint:["`Number(\"\")` يعطي 0، فتحقق من الفراغ قبل التحويل.","`Number(\"\")` gives 0, so check for empty before converting."],
sol:`<form id="f">
  <input id="daily" type="number" placeholder="المصروف اليومي">
  <input id="days" type="number" placeholder="عدد الأيام">
  <button>احسب</button>
</form>
<p id="out"></p>
<script>
  document.querySelector("#f").addEventListener("submit", function (e) {
    e.preventDefault();
    const a = document.querySelector("#daily").value;
    const b = document.querySelector("#days").value;
    const out = document.querySelector("#out");
    if (a === "" || b === "" || Number(a) < 0 || Number(b) < 0) {
      out.textContent = "من فضلك اكتب رقمين موجبين.";
    } else {
      out.textContent = "المجموع: " + Number(a) * Number(b) + " درهم";
    }
  });
</script>`,
q:[
[["ماذا يعطي `input.value`؟","What does `input.value` give?"],[["ما كتبه الزائر كنص","What the visitor typed, as text"],["لون الخانة","The box color"],["رقمًا دائمًا","Always a number"]],0,["لهذا نستعمل Number().","That's why we use Number()."]],
[["لماذا `event.preventDefault()` في submit؟","Why `event.preventDefault()` in submit?"],[["لمنع إعادة تحميل الصفحة","To stop the page reload"],["لحذف النموذج","To delete the form"],["لتلوين الزر","To color the button"]],0,["وإلا تضيع الرسالة.","Otherwise the message is lost."]],
[["ماذا يفعل `\"  سعيد  \".trim()`؟","What does `\"  Said  \".trim()` do?"],[["يحذف المسافات من الطرفين","Removes spaces at both ends"],["يحذف الاسم","Deletes the name"],["يكبّر الحروف","Capitalizes"]],0,["مفيد جدًا في التحقق.","Very useful for validation."]]],
comm:["كن مثل رسالة الخطأ اللطيفة: عندما تنبه أحدًا لخطأ، قل له كيف يصلحه بدل أن تقول «هذا خطأ» فقط.","Be like a kind error message: when you point out a mistake, say how to fix it instead of just “that's wrong”."],
yt:"javascript form validation"});

D({d:41,
t:["ذاكرة المتصفح: localStorage","Browser memory: localStorage"],
s:["الحفظ حتى بعد إغلاق الصفحة","Saving even after closing the page"],
story:["`localStorage` مثل خزانة صغيرة داخل المتصفح: تضع فيها شيئًا فيبقى حتى بعد إغلاق الصفحة والحاسوب. لكنها تقبل النصوص فقط، لذلك نحوّل الكائنات إلى نص بـ JSON، مثل طيّ ملابس لتدخل في الحقيبة.",
"`localStorage` is like a small cupboard inside the browser: what you put there stays even after closing the page and the computer. It only takes text, so we turn objects into text with JSON, like folding clothes to fit in a bag."],
pts:[
["`localStorage.setItem(\"key\", \"value\")` للحفظ.","`localStorage.setItem(\"key\", \"value\")` saves."],
["`localStorage.getItem(\"key\")` للقراءة (يعطي `null` إذا لم يوجد).","`localStorage.getItem(\"key\")` reads (gives `null` if missing)."],
["`JSON.stringify(obj)` كائن ← نص، و`JSON.parse(text)` نص ← كائن.","`JSON.stringify(obj)` object → text; `JSON.parse(text)` text → object."],
["`try { ... } catch (e) { ... }` يجرّب الكود ويلتقط الخطأ إذا حدث.","`try { ... } catch (e) { ... }` tries code and catches the error if one happens."],
["في الملعب هنا الحفظ ممنوع لأسباب أمان، فجرّبه في ملفك على حاسوبك.","In this playground saving is blocked for safety, so try it in your own file on your laptop."]],
code:`<script>
  const settings = { theme: "dark", fontSize: 18 };

  const text = JSON.stringify(settings);
  console.log("كنص: " + text);

  const back = JSON.parse(text);
  console.log("الخط: " + back.fontSize);

  try {
    localStorage.setItem("settings", text);
    console.log("تم الحفظ!");
  } catch (e) {
    console.log("الحفظ لا يعمل داخل الملعب، جرّبه في ملفك على حاسوبك.");
  }
</script>`,
note:["ارسم خزانة المتصفح، وكائنًا «مطويًا» بـ `JSON.stringify` يدخل فيها، ثم «يُفتح» بـ `JSON.parse` عند الخروج.","Draw the browser cupboard, an object “folded” with `JSON.stringify` going in, and “unfolded” with `JSON.parse` coming out."],
task:["على حاسوبك: صفحة فيها خانة «اسمك» وزر «احفظ». عند الحفظ ضع الاسم في localStorage، وعند فتح الصفحة من جديد اعرض «مرحبًا من جديد يا ...».","On your laptop: a page with a “Your name” box and a “Save” button. Save the name in localStorage, and when the page reopens show “Welcome back, ...”."],
hint:["عند التحميل: `const saved = localStorage.getItem(\"name\"); if (saved) { ... }`.","On load: `const saved = localStorage.getItem(\"name\"); if (saved) { ... }`."],
sol:`<h1 id="hi">مرحبًا!</h1>
<input id="name" placeholder="اسمك">
<button id="save">احفظ</button>
<script>
  const hi = document.querySelector("#hi");
  const saved = localStorage.getItem("name");
  if (saved) {
    hi.textContent = "مرحبًا من جديد يا " + saved + "!";
  }
  document.querySelector("#save").addEventListener("click", function () {
    const name = document.querySelector("#name").value.trim();
    localStorage.setItem("name", name);
    hi.textContent = "تم الحفظ يا " + name + "!";
  });
</script>`,
q:[
[["localStorage يحفظ البيانات:","localStorage keeps data:"],[["حتى إغلاق الصفحة فقط","Only until the page closes"],["حتى بعد إغلاق المتصفح","Even after closing the browser"],["على الإنترنت للجميع","Online for everyone"]],1,["لكن على هذا الجهاز وهذا المتصفح فقط.","But only on this device and browser."]],
[["لتحويل كائن إلى نص قبل الحفظ:","To turn an object into text before saving:"],["JSON.parse","JSON.stringify","toText"],1,["stringify = اجعله نصًا.","stringify = make it a string."]],
[["ما فائدة `try/catch`؟","What is `try/catch` for?"],[["يلتقط الخطأ بدل أن يتوقف البرنامج","Catches errors instead of crashing"],["يسرّع الكود","Speeds up code"],["يرسم","Draws"]],0,["مثل شبكة تحت لاعب السيرك.","Like a net under a circus acrobat."]]],
comm:["احفظ أسرار الناس كما يحفظ localStorage بياناته: لا تنقل سر أحد ولا تتكلم عن غائب بسوء.","Keep people's secrets like localStorage keeps data: never pass on a secret or speak badly of someone absent."],
yt:"javascript localstorage json"});

D({d:42,proj:6,
t:["مشروع 6: لعبة «خمّن الرقم»","Project 6: “Guess the number” game"],
s:["أول لعبة تصنعها بيدك","The first game you build yourself"],
story:["الحاسوب يختار رقمًا سريًا من 1 إلى 100، وأنت تحاول تخمينه. بعد كل محاولة يقول لك «أكبر» أو «أصغر». ستستعمل كل شيء: المتغيرات والشروط والدوال والأحداث وDOM وlocalStorage لحفظ أفضل نتيجة.",
"The computer picks a secret number from 1 to 100 and you try to guess it. After each try it says “higher” or “lower”. You'll use everything: variables, conditions, functions, events, the DOM and localStorage to save the best score."],
steps:[
["ارسم واجهة اللعبة: عنوان، خانة، زر «خمّن»، رسالة، عدد المحاولات.","Sketch the game: title, input, “Guess” button, message, number of tries."],
["HTML: `input type=\"number\"` و`button` و`p` للرسالة.","HTML: `input type=\"number\"`, `button` and a `p` for the message."],
["الرقم السري: `Math.floor(Math.random() * 100) + 1`.","The secret: `Math.floor(Math.random() * 100) + 1`."],
["عند الضغط: اقرأ `Number(input.value)` وتحقق أنه بين 1 و100.","On click: read `Number(input.value)` and check it's between 1 and 100."],
["قارن بـ `if/else`: أكبر؟ أصغر؟ صحيح؟","Compare with `if/else`: higher? lower? correct?"],
["عدّ المحاولات واعرضها، وزر «لعبة جديدة».","Count and show the tries, plus a “New game” button."],
["احفظ أفضل نتيجة (أقل محاولات) في localStorage.","Save the best score (fewest tries) in localStorage."],
["اطلب من أحد أفراد عائلتك أن يلعبها وراقبه.","Ask a family member to play and watch them."]],
code:`<style>
  body { font-family: Tahoma, sans-serif; text-align: center; }
  input, button { font-size: 20px; padding: 8px 14px; margin: 4px; }
  #msg { font-size: 22px; font-weight: bold; }
</style>
<h1>خمّن الرقم السري</h1>
<p>اخترت رقمًا من 1 إلى 100</p>
<input id="guess" type="number" min="1" max="100">
<button id="btn">خمّن</button>
<p id="msg"></p>
<p>المحاولات: <span id="tries">0</span></p>
<button id="again">لعبة جديدة</button>
<script>
  let secret = Math.floor(Math.random() * 100) + 1;
  let tries = 0;
  // اكتب كود الزر هنا
</script>`,
sol:`<script>
  let secret = Math.floor(Math.random() * 100) + 1;
  let tries = 0;
  const input = document.querySelector("#guess");
  const msg = document.querySelector("#msg");
  const triesEl = document.querySelector("#tries");

  document.querySelector("#btn").addEventListener("click", function () {
    const g = Number(input.value);
    if (!g || g < 1 || g > 100) {
      msg.textContent = "اكتب رقمًا من 1 إلى 100";
      return;
    }
    tries = tries + 1;
    triesEl.textContent = tries;
    if (g === secret) {
      msg.textContent = "أحسنت! الرقم هو " + secret;
    } else if (g < secret) {
      msg.textContent = "أكبر من " + g;
    } else {
      msg.textContent = "أصغر من " + g;
    }
  });

  document.querySelector("#again").addEventListener("click", function () {
    secret = Math.floor(Math.random() * 100) + 1;
    tries = 0;
    triesEl.textContent = 0;
    msg.textContent = "";
    input.value = "";
  });
</script>`,
note:["اكتب الخوارزمية بالعربية خطوة بخطوة قبل الكود: 1) اختر رقمًا سريًا 2) اقرأ التخمين 3) ...","Write the algorithm in words step by step before coding: 1) pick a secret number 2) read the guess 3) ..."],
comm:["عندما يلعب أحد لعبتك، لا تشرح له كل شيء. راقبه بصمت وتعلّم من حيث يتوقف. الاستماع بالعين مهارة أيضًا.","When someone plays your game, don't explain everything. Watch silently and learn from where they get stuck. Listening with your eyes is a skill too."],
yt:"javascript guess the number game"});

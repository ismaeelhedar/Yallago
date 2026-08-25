# YallaGo Pro — Booth Experience 🚀

تجربة تفاعلية لشاشة لمس (Touchscreen Kiosk) لبوث **يلاغو برو** في **معرض دمشق الدولي 2026**.

An interactive touchscreen booth experience for **YallaGo Pro** at **Damascus International Fair 2026**.

---

## ✨ المميزات / Features

- **صفحة واحدة مستقلة** — كل الـ HTML + CSS + JS بملف واحد (`index.html`)، بدون أي مكتبات خارجية.
  Single self-contained file — no build step, no dependencies. The only external request is the Google Fonts *Tajawal* stylesheet (falls back to Tahoma offline).
- **واجهة عربية RTL** بمقاس 1280×800، تتحجّم تلقائياً لأي شاشة.
- **شاشة ترحيب وتسجيل** — كل لاعب يدخل اسمه ورقم موبايله قبل ما يختار التحدي، مع **كيبورد على الشاشة** (عربي / ABC / لوحة أرقام) لأنه أجهزة الكيوسك بدون كيبورد فيزيائي.
  Registration screen with a built-in on-screen keyboard (Arabic / Latin / numeric pad) — kiosks have no physical keyboard.
- **7 ألعاب كاملة** / 7 fully playable games:

| اللعبة | Game | التفاصيل |
|---|---|---|
| 🎡 عجلة الحظ | Wheel of Fortune | 8 خانات مرسومة على canvas، تباطؤ `easeOutQuart`، و"حظ أوفر" تعطي دورة مجانية |
| 🍕 سفير الالتقاط | Safeer Catch | 30 ثانية، سرعة السقوط وتكرار الظهور يتزايدان مع الوقت |
| ❓ كويز يلاغو | Quiz | 10 أسئلة مخلوطة، 15 ثانية للسؤال، شريط تقدّم |
| 🃏 ميموري ماتش | Memory Match | شبكة 4×4، قلب ثلاثي الأبعاد، عدّاد حركات ووقت |
| 👆 تاب تاب | Tap Tap | 15 ثانية، أهداف عشوائية، أفضل سلسلة |
| 🏁 المتاهة | Maze | متاهة إجرائية 11×11 (recursive backtracker)، أسهم + لمس + سحب |
| 💰 خمّن السعر | Price Guess | 5 جولات، خيارات مخلوطة |

- **شاشة الجائزة**: كود خصم `YALLAGO-XXXX`، رمز QR مرسوم على canvas، قصاصات ملوّنة بألوان الهوية، وحقل إرسال SMS.
- **محرّك مؤثرات** على canvas واحد: جزيئات محيطة، أثر الماوس، حلقات صدمة وشرارات على كل لمسة، مؤشّر متوهّج.
- **نظام "النعامة"** — رسائل عربية متحرّكة (`مبروووك!`, `صح!`, `ولّع!`, `طابقت!` …) بثلاث حركات مختلفة.
- **موسيقى محيطة مُولَّدة** بـ Web Audio API: `Cmaj7 → Am7 → Fmaj7 → G7` مع باص ساب، نغمات عشوائية، وصدى بالـ delay. تبدأ بعد أول لمسة (سياسة autoplay) وفيها زر كتم.
- **جاهزة للبوث**: رجوع تلقائي للرئيسية بعد **30 ثانية** خمول، و**5 ثواني** فاصل بين كل لعبة، وتعطيل قائمة الزر الأيمن والسحب.

---

## 🔄 مسار الزائر / Visitor flow

```
شاشة الجذب (الرئيسية)
        │  🎮 العب واربح كود خصم!
        ▼
شاشة الترحيب والتسجيل  ──  الاسم + رقم الموبايل (كيبورد على الشاشة)
        │  يلا نبلّش!
        ▼
اختيار اللعبة  ──  «أهلاً {الاسم} — اختار لعبتك 🎯»  +  🔄 لاعب جديد
        │
        ▼
اللعبة (واحدة من 7)
        │
        ▼
شاشة الجائزة  ──  «مبروووك {الاسم}!» + الكود + QR + الرقم جاهز بحقل الـ SMS
        │
        ├── 🔁 العب مرة تانية  →  نفس اللاعب يرجع لاختيار اللعبة
        ├── 👤 لاعب جديد       →  شاشة التسجيل من جديد
        └── 🏠 الرئيسية / خمول 30 ثانية  →  تنتهي جلسة اللاعب
```

**التحقق من المدخلات / Validation**

- الاسم: حرفين على الأقل، حتى 24 حرف.
- الرقم: يُطبَّع تلقائياً (`+963` / `00963` / `9XXXXXXXX` → `09XXXXXXXX`) ولازم يكون 10 أرقام تبدأ بـ `09`.

**بيانات اللاعبين / Collected data**

تُخزَّن محلياً بالمتصفح فقط (`localStorage`) — ما في أي إرسال لسيرفر:

Stored locally in the browser only — nothing is sent to any server:

| المفتاح / Key | المحتوى |
|---|---|
| `yg_players` | آخر 400 لاعب: `{ name, tel, at, plays:[{ g, code, prize, at }] }` |
| `yg_players_total` | العدد الكلي للاعبين |
| `yg_codes_left` | الأكواد المتبقية |

لتصدير القائمة من الـ console:

```js
copy(JSON.parse(localStorage.getItem('yg_players')))
```

> ⚠️ لأن التخزين محلي، احرص تسحب البيانات من **نفس الجهاز ونفس المتصفح** بنهاية كل يوم معرض.
> Because storage is local, export from the same machine/browser at the end of each fair day.

---

## 🎨 هوية العلامة / Brand Tokens

| | |
|---|---|
| Primary Blue | `#005baa` |
| Dark Navy | `#0c2340` |
| Yellow Accent | `#ffcf5c` |
| Font | Tajawal |

---

## ▶️ التشغيل / Running

افتح `index.html` بأي متصفح حديث — ما في خطوة بناء.

Just open `index.html` in any modern browser.

### وضع البوث (شاشة كاملة) / Kiosk mode

**Microsoft Edge**

```powershell
Start-Process msedge.exe -ArgumentList '--kiosk','--edge-kiosk-type=fullscreen','--kiosk-idle-timeout-minutes=0','file:///C:/Users/Ihaidar/yallago-pro-booth/index.html'
```

**Google Chrome**

```powershell
Start-Process chrome.exe -ArgumentList '--kiosk','--disable-pinch','--overscroll-history-navigation=0','file:///C:/Users/Ihaidar/yallago-pro-booth/index.html'
```

---

## 🛠️ ملاحظات تقنية / Technical notes

- بدون arrow functions وبدون `??` / `?.` — متوافقة مع محرّكات JS الأقدم على أجهزة الكيوسك.
  Written without arrow functions and without `??` / `?.` for older kiosk browser engines.
- كل مستمعي الكليك بصيغة `addEventListener('click', handler)` مع `ev.stopPropagation()`؛ مؤثرات الكليك مربوطة على `window` بمرحلة **capture** حتى لا يوقفها `stopPropagation`.
- عدّاد الأكواد المتبقية محفوظ بـ `localStorage` داخل `try/catch`.
- رمز QR **تزييني** ومولّد من نص الكود — مش قابل للمسح فعلياً.
  The QR code is decorative and derived from the code string — it is not actually scannable.

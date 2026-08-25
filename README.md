# YallaGo Pro — Booth Experience 🚀

تجربة تفاعلية لشاشة لمس (Touchscreen Kiosk) لبوث **يلاغو برو** في **معرض دمشق الدولي 2026**.

An interactive touchscreen booth experience for **YallaGo Pro** at **Damascus International Fair 2026**.

---

## ✨ المميزات / Features

- **صفحة واحدة مستقلة** — كل الـ HTML + CSS + JS بملف واحد (`index.html`)، بدون أي مكتبات خارجية.
  Single self-contained file — no build step, no dependencies. The only external request is the Google Fonts *Tajawal* stylesheet (falls back to Tahoma offline).
- **واجهة عربية RTL** بمقاس 1280×800، تتحجّم تلقائياً لأي شاشة.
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

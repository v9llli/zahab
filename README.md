<div align="center">

<img src="zahab-identity/logo.svg" width="120" alt="Zahab logo: a suitcase with the Arabic letter ز cut into it">

# Zahab · زهاب

### Pack your Zahab, and leave Aseer to us

**A bilingual, year-round trip planner for the Aseer region of Saudi Arabia**

🏆 **Team Zahab’s project for the “Tahaddi La Aseer” hackathon**

**[English](#english)** · **[العربية](#arabic)**

![React](https://img.shields.io/badge/React-19-3F6259?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8-3F6259?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-3F6259?style=flat-square)
![Languages](https://img.shields.io/badge/ع_·_EN-B4A7D9?style=flat-square)

<br>

<img src="docs/screenshots/home-en.png" alt="Home page: places in Aseer floating around a suitcase" width="100%">

</div>

---

<a id="english"></a>

## The story

***Zahab*** (الزِّهاب) is what a traveller takes along: the provisions and belongings packed before the road.

Aseer is more than a summer destination. It has the fog of Al Soudah, stone fortresses, villages hanging on the slopes, weekly markets and coffee at the edge of the valley. Yet anyone planning a visit has to gather that information from scattered places.

Our idea came out of the **“Tahaddi La Aseer”** hackathon: tourism in the region is concentrated in summer, while the other seasons draw fewer visitors despite all they offer.

**Zahab** packs it all into one bag: answer four questions and get a plan for every day — morning, noon and evening.

## The experience

### 🎒 Pack your Zahab
The suitcase opens as you scroll and places from Aseer fly into it. Or tap a place and pack it yourself. Once it is full it closes, and the Arabic letter ز is drawn on it.

### 🟣 The seasons
The dot from the logo grows from the bottom of the screen and reveals the next season: summer, autumn, winter, spring.

### 🧵 Your day, one line
A route draws itself as you scroll, and a little suitcase travels along it between the stops of your day.

### 🗺️ Discover Aseer
74 places as illustrated travel posters, each with its own. Flip through them one by one, or see them all in a mosaic.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/places-en.png" alt="Travel poster of Al Muftaha Village"></td>
<td width="50%"><img src="docs/screenshots/mosaic-en.png" alt="Mosaic of places"></td>
</tr>
<tr>
<td align="center">Travel posters</td>
<td align="center">Mosaic</td>
</tr>
</table>

### 🧭 Your plan
Season, taste, 1 to 5 days, and budget. Swap any place you don’t like; your plan stays saved in your browser.

<div align="center"><img src="docs/screenshots/plan-en.png" alt="First question of the planning page" width="75%"></div>

## How the plan is built

Clear rules, no black box:

1. Ended events and places that need checking are left out.
2. What remains must match the **season** and the **taste** (heritage, modern, mixed).
3. Mornings go to heritage and nature, noons to food, markets and experiences, evenings to coffee.
4. **No place repeats** within a trip, and places in the same area on the same day are preferred.

## Identity

| | Colour | Code |
|---|---|---|
| ![](https://img.shields.io/badge/_-3F6259?style=flat-square) | Juniper | `#3F6259` |
| ![](https://img.shields.io/badge/_-B4A7D9?style=flat-square) | Lilac | `#B4A7D9` |
| ![](https://img.shields.io/badge/_-E3EBE6?style=flat-square) | Juniper mist | `#E3EBE6` |
| ![](https://img.shields.io/badge/_-F7F8F6?style=flat-square) | Gypsum | `#F7F8F6` |
| ![](https://img.shields.io/badge/_-20332E?style=flat-square) | Ink | `#20332E` |

Type: **Alexandria** for headings and **IBM Plex Sans Arabic** for text. Logo files are in [`zahab-identity/`](zahab-identity/).

## Getting started

Requires Node.js 20.19, 22.12 or newer.

```bash
npm install
```

```bash
npm run dev
```

For a production build:

```bash
npm run build
```

## Structure

```
src/
├── pages/              Home, Plan, My plan, Discover, Place
├── components/home/    The three scroll scenes
├── lib/planner.js      Plan-building rules
├── lib/i18n.jsx        Arabic and English
└── data/               English place names and demo data
zahab-places.json       Places and their sources
```

No server, no database, no animation libraries.

## The team

<div align="center">

| Member | Role |
|:---:|:---:|
| **Khalid Al-Dahwan** | Software developer |
| **Fahad Al-Qahtani** | UI/UX designer |
| **Al-Muthanna Amer** | Data analyst · Public relations |
| **Saeed Al-Awad** | AI engineer |
| **Faisal Al-Orayir** | Computer engineer · AI engineer |

</div>

## Data

The places in [`zahab-places.json`](zahab-places.json) were collected in December 2026 from
[Visit Saudi](https://www.visitsaudi.com/ar/destinations/aseer), the Aseer summer 2023 guide, Google Maps searches and the team’s own additions.

> [!IMPORTANT]
> **This is a demo version.** Many seasons are assumed; prices, descriptions and tips are illustrative, not real; and places that still need checking are shown as confirmed. Verify a place before you visit.
>
> To turn the demo data off, set `DEMO = false` in `src/lib/places.js`.

## Coming next

What you see here is **the front-end interface only**. The rest of the project will follow in the future.

<div align="center">

**Made with love for Aseer by team Zahab** 💜

</div>

---

<a id="arabic"></a>

<div dir="rtl">

<div align="center">

# زهاب · Zahab

### جهّز زهابك، ودع عسير علينا

**مخطّط رحلات لمنطقة عسير على مدار السنة، بالعربية والإنجليزية**

🏆 **مشروع فريق زهاب في هاكاثون «تحدّي لا عسير»**

<img src="docs/screenshots/home.png" alt="الصفحة الرئيسية: أماكن عسير تتطاير حول شنطة سفر" width="100%">

</div>

## الحكاية

**الزِّهاب** هو ما يأخذه المسافر معه: زاده ومتاعه قبل الطريق.

وعسير ليست وجهة صيف فقط. فيها ضباب السودة، وحصون الحجر، وقرى معلّقة على السفوح، وأسواق أسبوعية، وقهوة على أطراف الوادي. لكن من يخطط لزيارتها يجمع معلوماته من أماكن متفرقة.

من هنا جاءت فكرتنا في هاكاثون **«تحدّي لا عسير»**: السياحة في المنطقة تتركّز في الصيف، وتبقى بقية الفصول أقل حظًا من الزوار رغم ما فيها.

**زهاب** يجمعها في شنطة واحدة: تجاوب على أربعة أسئلة، وتطلع لك خطة لكل يوم، صباحًا وظهرًا ومساءً.

## التجربة

### 🎒 عبّي زهابك
تنفتح الشنطة وأنت تمرّر، وتطير أماكن عسير إلى داخلها. أو المس المكان واحزمه بنفسك. ولما تكتمل تتقفل، وينرسم عليها حرف الزاي.

### 🟣 المواسم
نقطة الشعار تكبر من أسفل الشاشة وتكشف الموسم التالي: صيف، خريف، شتاء، ربيع.

### 🧵 يومك، خط واحد
خط رحلة ينرسم مع التمرير، وتمشي عليه شنطة صغيرة بين محطات يومك.

### 🗺️ اكتشف عسير
٧٤ مكانًا في ملصقات سفر مرسومة، لكل مكان ملصقه. تتقلّب بينها واحدًا واحدًا، أو تشوفها كلها في فسيفساء.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/places.png" alt="ملصق سفر لقرية المفتاحة"></td>
<td width="50%"><img src="docs/screenshots/mosaic.png" alt="فسيفساء الأماكن"></td>
</tr>
<tr>
<td align="center">ملصقات السفر</td>
<td align="center">الفسيفساء</td>
</tr>
</table>

### 🧭 خطّتك
الموسم، والذوق، وعدد الأيام من ١ إلى ٥، والميزانية. بدّل أي مكان ما يعجبك، وخطتك تبقى محفوظة في متصفحك.

<div align="center"><img src="docs/screenshots/plan.png" alt="أول سؤال في صفحة التخطيط" width="75%"></div>

## كيف تُبنى الخطة

بقواعد واضحة، بدون صندوق أسود:

1. تُستبعد الفعاليات المنتهية والأماكن التي تحتاج تأكيدًا.
2. يبقى ما يناسب **الموسم** و**الذوق** (تراثي، عصري، مختلط).
3. الصباح للتراث والطبيعة، والظهر للأكل والأسواق والتجارب، والمساء للقهوة.
4. **لا يتكرر مكان** في الرحلة، ويُفضَّل القريب من منطقة نفس اليوم.

## الهوية

| | اللون | الرمز |
|---|---|---|
| ![](https://img.shields.io/badge/_-3F6259?style=flat-square) | عرعر | `#3F6259` |
| ![](https://img.shields.io/badge/_-B4A7D9?style=flat-square) | ليلكي | `#B4A7D9` |
| ![](https://img.shields.io/badge/_-E3EBE6?style=flat-square) | ضباب العرعر | `#E3EBE6` |
| ![](https://img.shields.io/badge/_-F7F8F6?style=flat-square) | جصّي | `#F7F8F6` |
| ![](https://img.shields.io/badge/_-20332E?style=flat-square) | حبر | `#20332E` |

الخطوط: **Alexandria** للعناوين، و**IBM Plex Sans Arabic** للنصوص. ملفات الشعار في [`zahab-identity/`](zahab-identity/).

## التشغيل

يحتاج Node.js بإصدار 20.19 أو 22.12 أو أحدث.

```bash
npm install
```

```bash
npm run dev
```

وللنسخة الجاهزة للنشر:

```bash
npm run build
```

## البنية

```
src/
├── pages/              الرئيسية، التخطيط، خطتي، الاكتشاف، المكان
├── components/home/    مشاهد التمرير الثلاثة
├── lib/planner.js      قواعد بناء الخطة
├── lib/i18n.jsx        العربية والإنجليزية
└── data/               أسماء الأماكن بالإنجليزية والبيانات التجريبية
zahab-places.json       الأماكن ومصادرها
```

بدون خادم، وبدون قاعدة بيانات، وبدون مكتبات حركة.

## الفريق

<div align="center">

| العضو | الدور |
|:---:|:---:|
| **خالد آل دحوان** | مطوّر برمجيات |
| **فهد القحطاني** | مصمم UI/UX |
| **المثنى عامر** | محلل بيانات · علاقات عامة |
| **سعيد آل عواد** | مهندس ذكاء اصطناعي |
| **فيصل آل عريعر** | مهندس حاسب · مهندس ذكاء اصطناعي |

</div>

## البيانات

الأماكن في [`zahab-places.json`](zahab-places.json) جُمعت في ديسمبر ٢٠٢٦ من:
[روح السعودية](https://www.visitsaudi.com/ar/destinations/aseer)، ودليل عسير لصيف ٢٠٢٣، وبحث خرائط Google، وإضافات الفريق.

> [!IMPORTANT]
> **هذه نسخة تجريبية للعرض.** كثير من المواسم مفترضة، والأسعار والأوصاف والنصائح توضيحية وليست حقيقية، وأماكن تحتاج تأكيدًا عُرضت كأنها مؤكدة. تحقّق من المكان قبل زيارته.
>
> لإيقاف البيانات التجريبية: اجعل `DEMO = false` في `src/lib/places.js`.

## القادم

ما تشوفه هنا هو **واجهات المشروع فقط**، وبقية المشروع قادمة مستقبلًا.

<div align="center">

**صنعه فريق زهاب بحب لعسير** 💜

</div>

</div>

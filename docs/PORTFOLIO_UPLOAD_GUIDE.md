# Portfolyo Yükleme Rehberi — Contra & Upwork

Her platform için 4 projeyi (Pulse Analytics, Maison Olive, Streaks, Atelier Shop) alan alan, kopyala-yapıştır metinlerle ekleme adımları. Metinler, paylaştığın formların ekran görüntülerine göre yazıldı (alan adları ve sınırlar o formlardan alındı).

## 0. Başlamadan önce (ortak)

1. **Cover ve görselleri indir.** Dosyalar repoda:
   - Cover'lar: `docs/covers/` → `pulse-analytics-cover.png`, `maison-olive-cover.png`, `streaks-cover.png`, `atelier-shop-cover.png` (1920×1080)
   - Ekran görüntüleri: `web/saas-dashboard/screenshots/`, `web/bistro-landing/screenshots/`, `mobile/habit-tracker/screenshots/`, `mobile/shop-app/screenshots/`
   - GitHub'da dosyaya tıkla → sağ üstte **Download raw file** (veya klasörü Code → Download ZIP ile indir). Cover dosyaları, cover PR'ı `main`'e merge edildikten sonra `main`'de olur.
2. **Canlı linkler** (hepsi yayında):

| Proje | Canlı demo | Kod |
|---|---|---|
| Pulse Analytics | https://arifaks55.github.io/DemoPortfolyo/web/saas-dashboard/ | https://github.com/arifaks55/DemoPortfolyo/tree/main/web/saas-dashboard |
| Maison Olive | https://arifaks55.github.io/DemoPortfolyo/web/bistro-landing/ | https://github.com/arifaks55/DemoPortfolyo/tree/main/web/bistro-landing |
| Streaks | https://arifaks55.github.io/DemoPortfolyo/mobile/habit-tracker/ | https://github.com/arifaks55/DemoPortfolyo/tree/main/mobile/habit-tracker |
| Atelier Shop | https://arifaks55.github.io/DemoPortfolyo/mobile/shop-app/ | https://github.com/arifaks55/DemoPortfolyo/tree/main/mobile/shop-app |

3. **Önerilen sıra (iki platformda da):** 1) Pulse Analytics, 2) Atelier Shop, 3) Maison Olive, 4) Streaks. En güçlü ve en çok iş getiren türler başta olsun.
4. **Dürüstlük:** Bunlar demo/konsept projeler. Metinlerde "Demo project" ifadesi bilinçli olarak var, kaldırma. Gerçek müşteri işi gibi sunma.
5. **Özgünlük onayı:** Contra'daki "I confirm this is my original work" kutusunu işaretlemeden önce platformun şartlarını (özellikle yapay zekâ destekli işler için olan kuralları) kendin gözden geçir. Onay senin sorumluluğunda.

---

# A) CONTRA

Form: **Profile → Add work** (ekran görüntündeki "Add work" sayfası). Solda editör (Title + içerik), sağda **Work details** paneli. Sağ üstte **Import work / Save draft / Publish work**.

## Her proje için adımlar (ortak akış)

1. **Title** alanına başlığı yaz (aşağıdaki tablodan).
2. Sağ panelde **Cover → Choose a cover** → ilgili `…-cover.png` dosyasını yükle.
3. **Verify this work** bölümünü atla. (Contra'da ödeme bağlayarak "verified project" yapmak içindir; bu projeler demo, ödemesi yok.)
4. **Start date / End date:** isteğe bağlı. İstersen projeyi yaptığın ayı yaz (örn. Dec 2026), boş da bırakabilirsin.
5. **Summary:** aşağıdaki özet metni yapıştır.
6. **Skills (en fazla 3), Tools (en fazla 3, opsiyonel), Industry (1, opsiyonel):** tabloya göre aramaya yaz, listeden seç. Tam isim çıkmazsa en yakın seçeneği al.
7. **Completed work link:** canlı demo linkini yapıştır.
8. **Collaborators:** boş bırak.
9. **Also post to community:** Varsayılan işaretli. İstemiyorsan işareti kaldır. İstersen kısa bir not yaz, örn: *"New demo: a SaaS analytics dashboard built with React + TypeScript. Feedback welcome!"*
10. **I confirm this is my original work** kutusunu (0. bölüm madde 5'e göre) işaretle.
11. Editör alanına (Title'ın altı, "Write something, or type / to add content") aşağıdaki **içerik metnini** yapıştır, sonra `/` yazıp **görsel** ve **link/embed** ekle (aşağıda).
12. Önce **Save draft**, önizlemeyi kontrol et, sonra **Publish work**.

> **Editörde görsel ekleme:** boş satırda `/` yaz → Image seç → dosyayı yükle. Cover'dan sonra 2–3 ekran görüntüsü ekle. **Link için** `/` → Link/Embed seç, canlı demo URL'sini yapıştır (embed desteklenirse demo sayfada görünür).

## Alan tablosu (kopyala-yapıştır)

| Alan | Pulse Analytics | Atelier Shop | Maison Olive | Streaks |
|---|---|---|---|---|
| **Title** | Pulse Analytics — SaaS Revenue & Customer Dashboard | Atelier — E-commerce Shopping App | Maison Olive — Restaurant Website with Table Booking | Streaks — Habit Tracking Mobile App |
| **Cover** | `pulse-analytics-cover.png` | `atelier-shop-cover.png` | `maison-olive-cover.png` | `streaks-cover.png` |
| **Skills (3)** | React · Data Visualization · Dashboard Design | React Native · E-commerce · Mobile App Development | Web Design · Landing Page · React | React Native · Mobile App Development · UI Design |
| **Tools (3)** | React · TypeScript · Vite | React Native · Expo · TypeScript | React · TypeScript · Vite | React Native · Expo · TypeScript |
| **Industry (1)** | Software / SaaS | Retail / E-commerce | Food & Beverage / Hospitality | Health & Wellness |
| **Completed work link** | pulse live link | atelier live link | olive live link | streaks live link |

(Liste adları Contra'da biraz farklı olabilir. En yakın seçeneği seç, birebir aynı çıkması gerekmez.)

## Summary (Contra, kısa)

**Pulse Analytics:**
```
Demo project: a responsive SaaS analytics dashboard with KPI cards, interactive revenue charts, plan breakdown and a searchable customer table. Built with React, TypeScript and Recharts.
```

**Atelier Shop:**
```
Demo project: a mobile e-commerce app covering browse, search, product detail, cart and checkout. Built with React Native (Expo) and TypeScript.
```

**Maison Olive:**
```
Demo project: a conversion-focused restaurant website with menu, gallery and a validated table-booking form. Built with React and TypeScript.
```

**Streaks:**
```
Demo project: a cross-platform habit-tracking app with daily progress, streaks and on-device storage. Built with React Native (Expo) and TypeScript.
```

## İçerik metni (editöre yapıştır)

**Pulse Analytics**
```
Pulse Analytics is a demo SaaS dashboard that turns subscription data into decisions at a glance.

What I built
• KPI cards for monthly revenue, active users, ARR and churned accounts
• An interactive revenue trend chart and a plan-mix breakdown
• A searchable, filterable and sortable customer table
• Dark and light themes, fully responsive down to mobile

Why it matters
The key numbers are visible in the first second, and every view is built to answer a real business question: how are we growing, and who needs attention?

Note: this demo uses sample data. In a real project I would connect it to your API (REST, Supabase, Firebase or Stripe).

Live demo: https://arifaks55.github.io/DemoPortfolyo/web/saas-dashboard/
Source code: https://github.com/arifaks55/DemoPortfolyo/tree/main/web/saas-dashboard
```

**Atelier Shop**
```
Atelier is a demo mobile shopping app showing the full purchase funnel from browsing to checkout.

What I built
• Product grid with photography, search and category filters
• Product detail screen
• Cart with quantity controls, live totals and a free-shipping rule (free over $100)
• Checkout flow with a confirmation screen

Why it matters
Clear navigation and a short path from product to purchase are what make mobile stores convert.

Note: the checkout is simulated and no payment is taken. For a real store I would integrate Shopify, Stripe or your existing backend.

Live demo (runs in the browser): https://arifaks55.github.io/DemoPortfolyo/mobile/shop-app/
Source code: https://github.com/arifaks55/DemoPortfolyo/tree/main/mobile/shop-app
```

**Maison Olive**
```
Maison Olive is a demo restaurant website designed around one goal: turning visitors into bookings.

What I built
• Full-screen photo hero with a clear "Book a table" call to action
• Photo gallery, menu with prices and guest reviews
• Reservation form with validation, one-tap time slots and a confirmation screen
• Responsive layout with sticky navigation

Note: the booking form is a front-end demo and no email is sent. In a real project I would connect it to your booking system, email service or calendar.

Live demo: https://arifaks55.github.io/DemoPortfolyo/web/bistro-landing/
Source code: https://github.com/arifaks55/DemoPortfolyo/tree/main/web/bistro-landing
```

**Streaks**
```
Streaks is a demo habit-tracking app for iOS and Android.

What I built
• Daily completion progress and one-tap check-ins
• 7-day history and running streak counter for each habit
• Add habits with emoji icons, long-press to delete
• Data stored on the device (AsyncStorage), dark mobile-first UI

Note: data is local only. Accounts, cloud sync and push reminders can be added.

Live demo (runs in the browser): https://arifaks55.github.io/DemoPortfolyo/mobile/habit-tracker/
Source code: https://github.com/arifaks55/DemoPortfolyo/tree/main/mobile/habit-tracker
```

## Contra kontrol listesi (her proje için)
- [ ] Title, cover, summary dolu
- [ ] Skills 3 / Tools 3 seçili, Industry seçili
- [ ] Completed work link = canlı demo
- [ ] İçerik metni + en az 2 görsel
- [ ] "Demo project" ifadesi görünüyor
- [ ] Save draft → önizleme → Publish work

---

# B) UPWORK

Form: **Profile → Portfolio → Add a new portfolio project** (ekran görüntündeki "Add a new portfolio project" sayfası). Sol sütunda metin alanları, sağda yeşil kesikli **Add content** kutusu (ikonlar: görsel, video, metin, link, dosya, ses). Altta **Save as draft** ve **Next: Preview**.

## Her proje için adımlar (ortak akış)

1. **Project title \*:** aşağıdaki tablodan başlık.
2. **Your role (optional):** tablodan rol.
3. **Project description \*:** açıklama metni (**600 karakter sınırı**, aşağıdaki metinler 457–488 karakterdir).
4. **Skills and deliverables \*:** en fazla **5** skill. Aramaya yaz, listeden seç.
5. **Add content** kutusu: önce **görsel ikonuna** tıklayıp **cover'ı yükle** (ilk görsel kapak olur). Sonra 1–2 ekran görüntüsü ekle. Sonra **link ikonuna** tıklayıp canlı demo linkini ekle. İstersen ikinci link olarak kod (GitHub) linkini de ekle.
6. **Save as draft** ile kaydet, sonra **Next: Preview** ile önizlemeyi kontrol et ve yayınla.

> Upwork görsellerde boyut/oran konusunda katı olabilir. Cover 16:9 olduğu için kırpılırsa önizlemede kontrol et.

## Alan tablosu

| Alan | Pulse Analytics | Atelier Shop | Maison Olive | Streaks |
|---|---|---|---|---|
| **Project title** | Pulse Analytics: SaaS Analytics Dashboard (Demo) | Atelier: E-commerce Mobile Shopping App (Demo) | Maison Olive: Restaurant Website with Booking Form (Demo) | Streaks: Habit Tracking Mobile App (Demo) |
| **Your role** | Front-end Developer (Demo / Concept Project) | Mobile App Developer (Demo / Concept Project) | Front-end Developer (Demo / Concept Project) | Mobile App Developer (Demo / Concept Project) |
| **Skills (5)** | React · TypeScript · Data Visualization · Dashboard · Responsive Design | React Native · TypeScript · E-commerce · Mobile App Development · UI/UX Design | React · TypeScript · Web Design · Landing Page · Responsive Design | React Native · TypeScript · Mobile App Development · iOS · Android |
| **Cover (ilk görsel)** | `pulse-analytics-cover.png` | `atelier-shop-cover.png` | `maison-olive-cover.png` | `streaks-cover.png` |
| **Ek görseller** | `web/saas-dashboard/screenshots/dashboard.png` | `mobile/shop-app/screenshots/home.png`, `detail.png` | `web/bistro-landing/screenshots/landing.png` | `mobile/habit-tracker/screenshots/home.png` |
| **Link** | pulse live link | atelier live link | olive live link | streaks live link |

(Upwork'in skill listesinde "Expo" gibi araçlar olmayabilir. Çıkmazsa listedeki en yakın seçeneği al. "Responsive Design" yerine "Web Design" ya da "Front-End Development" gibi varyantlar da çıkabilir.)

## Project description (≤ 600 karakter, doğrudan yapıştır)

**Pulse Analytics** (486 karakter)
```
Demo project: a responsive SaaS analytics dashboard that turns subscription data into decisions at a glance. Features KPI cards (revenue, users, ARR, churn), an interactive revenue trend chart, a plan-mix breakdown and a searchable, filterable, sortable customer table, with dark/light themes and a mobile-friendly layout. Built with React, TypeScript and Recharts using sample data; can be connected to a real API such as REST, Supabase or Stripe. Live demo and source code are linked.
```

**Atelier Shop** (457 karakter)
```
Demo project: a mobile e-commerce shopping app built with React Native (Expo) and TypeScript. Covers the full purchase funnel: product grid with photography, search, category filters, product detail, cart with quantity controls, live totals and a free-shipping rule, and a checkout confirmation. The checkout is simulated; for a real store I would integrate Shopify, Stripe or your backend. Runs in the browser via the live demo link; source code is linked.
```

**Maison Olive** (488 karakter)
```
Demo project: a conversion-focused restaurant website designed to turn visitors into table bookings. Includes a photo hero, gallery, menu with prices, guest reviews and a reservation form with validation, one-tap time slots and a confirmation screen. Fully responsive with sticky navigation. Built with React and TypeScript. The booking form is a front-end demo; in a real project I would connect it to your booking system, email service or calendar. Live demo and source code are linked.
```

**Streaks** (487 karakter)
```
Demo project: a cross-platform iOS/Android habit-tracking app built with React Native (Expo) and TypeScript. Users see daily completion progress, check habits off with one tap, view a 7-day history and keep running streaks. New habits can be added with emoji icons and removed with a long press. Data is stored on the device with AsyncStorage. Dark, mobile-first UI. Accounts, cloud sync and push reminders can be added. Runs in the browser via the live demo link; source code is linked.
```

## Upwork kontrol listesi (her proje için)
- [ ] Title, role ve description dolu (description ≤ 600 karakter)
- [ ] 5 skill seçili
- [ ] Add content: cover görseli en başta, ardından ek görsel ve canlı demo linki
- [ ] "Demo" ifadesi başlıkta ve açıklamada görünüyor
- [ ] Save as draft → Next: Preview → yayınla

---

## İpuçları

- **Önce taslak:** Her iki platformda da önce taslak kaydedip önizlemeye bak. Metin taşması veya kırpılmış cover varsa düzelt, sonra yayınla.
- **Profil ayarı:** Upwork'te portfolyo öğelerinin sırasını profil sayfasından değiştirebilirsin. En güçlüleri (Pulse Analytics ve Atelier Shop) başa al.
- **Teklif yazarken:** İlgili demoyu link olarak ekle: "I built a similar dashboard, here's a live demo: …"
- **Mobil demolar:** Canlı linkler tarayıcıda çalışır. İlerde telefon çerçevesinde kısa bir ekran kaydı eklersen etkisi artar.

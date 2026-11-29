# Navro'z — Restoranda Joy Band Qilish Tizimi

**Navro'z** restorani uchun mijozlarga qulay vaqt va stolni onlayn band qilish, depozit to'lovini amalga oshirish hamda administratorlarga bronlarni boshqarish imkonini beruvchi veb-ilova.

## Jamoa a'zolari va bajarilgan vazifalar

| F.I.Sh. | GitHub akkaunt | Rol | Asosiy mas'uliyat | Branch |
| :--- | :--- | :--- | :--- | :--- |
| **Team Lead** | `@250116-tech` | Team Lead & Integratsiya | Loyiha arxitekturasi, PR'larni birlashtirish, asosiy sahifa integratsiyasi | `feature/integration-docs` |
| **Jomurodova Shabbona** | `@shabbonajomurodova1-cmyk` | Backend dasturchi | REST API endpointlar (`/api/auth`, `/api/bookings`, `/api/availability`, `/api/payment`), biznes-logika | `feature/backend-api` |
| **Samatova Lobar** | `@samatovalobar1-dot` | Ma'lumotlar bazasi | Prisma DB sxemasi, menyu va bron ma'lumotlari modellari, seeding | `feature/database-prisma` |
| **Qarshiyeva Ruxshona** | `@ruxshonaqarshiyeva32-arch` | Frontend dasturchi | Foydalanuvchi interfeysi (UI), sahifalar (`/login`, `/admin`, `/my-bookings`), formalar va API integratsiyasi | `feature/frontend-ui` |

---

## Texnologiyalar
- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, Shadcn UI, Lucide Icons
- **Backend:** Next.js Route Handlers (REST API)
- **Ma'lumotlar bazasi:** SQLite, Prisma ORM
- **Validatsiya va Sana:** `date-fns`, `react-day-picker`

## Loyiha tuzilmasi
- `prisma/` — Ma'lumotlar bazasi sxemasi (`schema.prisma`) va boshlang'ich ma'lumotlar (`seed.ts`)
- `app/api/` — Autentifikatsiya (`/api/auth`), bo'sh joylarni tekshirish (`/api/availability`), bronlar (`/api/bookings`) va to'lov (`/api/payment`) endpointlari
- `app/page.tsx` — Asosiy sahifa, stol tanlash va menyu bo'limlari
- `app/login/page.tsx` — Foydalanuvchi kirish va ro'yxatdan o'tish sahifasi
- `app/my-bookings/page.tsx` — Mijozning shaxsiy bronlari va bekor qilish sahifasi
- `app/admin/page.tsx` — Barcha bronlarni nazorat qilish admin paneli

## Ishga tushirish

```bash
npm install
cp .env.example .env      # ADMIN_EMAIL va ADMIN_PASSWORD (kamida 8 belgi) ni o'zgartiring
npm run build
npm start                 # http://localhost:3000
```

Ma'lumotlar `data/db.json` faylida saqlanadi (bronlar, foydalanuvchilar). Admin hisobi `.env` dagi
`ADMIN_EMAIL` / `ADMIN_PASSWORD` bilan ishga tushganda yaratiladi. Saytni sub-yo'lda ochish uchun
(masalan `/restoran`) build va start oldidan `NEXT_PUBLIC_BASE_PATH=/restoran` qo'ying.

## Tuzatilgan xatolar

- **Bronlar saqlanmas edi:** bron jarayoni faqat brauzer xotirasida edi, sahifa yangilansa yo'qolardi;
  admin panel esa boshqa (bo'sh) ro'yxatni ko'rardi. Endi bronlar serverda saqlanadi, admin hammasini ko'radi.
- **Joy bandligi tekshirilmas edi:** `/api/availability` tasodifiy javob berardi. Endi stol, sana va vaqt
  kesishuvi tekshiriladi, joy 10 daqiqa ushlab turiladi, bitta stolni ikki kishi band qila olmaydi.
- **Parol tekshirilmas edi:** istalgan parol bilan kirish mumkin edi, `admin@navroz.uz` deb yozgan har kim
  admin bo'lardi. Endi parollar scrypt bilan xeshlanadi, sessiya imzolangan httpOnly cookie'da,
  ko'p noto'g'ri urinish bloklanadi.
- **Shaxsiy ma'lumotlar ochiq edi:** `/api/bookings` hammaning ism va telefonini qaytarardi, istalgan kishi
  istalgan bronni bekor qila olardi. Endi har kim faqat o'z bronini ko'radi va bekor qiladi; hammasini faqat admin ko'radi.
- **Dizayn aralash edi:** bosh sahifa, kirish, admin va "Mening bronlarim" qora fonda, qolgan qismlar och
  mavzuda edi. Hammasi bitta (och) mavzuga keltirildi.
- "Barchasi" va "Menyuni ko'rish" tugmalari hech narsa qilmas edi — endi tegishli bo'limga olib boradi.
- TypeScript xatosi (`ChoiceChip` `label`) tuzatildi; `ignoreBuildErrors` o'chirildi.
- `package.json` dagi mavjud bo'lmagan `pnpm@12.3.4` olib tashlandi; ishlatilmagan Prisma tekshiruvdan chiqarildi
  (`prisma/` papkasi qoldi, lekin ilova uni ishlatmaydi). Vercel Analytics o'z serverda 404 bergani uchun olib tashlandi.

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

## Ishga tushirish bo'yicha ko'rsatma

1. **Kutubxonalarni o'rnatish, muhitni sozlash va loyihani ishga tushirish:**
   ```bash
   npm install
   cp .env.example .env
   npx prisma db push
   npx prisma db seed
   npm run dev
   ```
   Brauzerda `http://localhost:3000` manzilini oching.

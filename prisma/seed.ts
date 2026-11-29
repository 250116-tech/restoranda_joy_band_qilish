import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 1. Admin va test foydalanuvchi yaratish
  await prisma.user.upsert({
    where: { email: 'admin@navroz.uz' },
    update: {},
    create: {
      fullName: "Navro'z Admin",
      email: 'admin@navroz.uz',
      phone: '+998901234567',
      password: 'hashed_admin_password_123',
      role: 'ADMIN',
    },
  });

  // 2. Restoran stollari (Asosiy zal, VIP xona, Terrasa)
  const tables = [
    { number: 1, capacity: 2, location: 'Asosiy zal' },
    { number: 2, capacity: 4, location: 'Asosiy zal' },
    { number: 3, capacity: 4, location: 'Asosiy zal' },
    { number: 4, capacity: 6, location: 'Terrasa' },
    { number: 5, capacity: 6, location: 'Terrasa' },
    { number: 6, capacity: 8, location: 'VIP xona' },
    { number: 7, capacity: 12, location: 'VIP xona' },
  ];

  for (const table of tables) {
    await prisma.table.upsert({
      where: { number: table.number },
      update: {},
      create: table,
    });
  }

  // 3. Milliy taomlar menyusi
  const menuItems = [
    {
      name: "To'y oshi (Samarqandcha)",
      description: "Zirvakli, no'xat, mayiz va bedana tuxumi bilan tortiladigan an'anaviy osh",
      price: 45000,
      category: 'Milliy taomlar',
      image: '/menu/osh.jpg',
    },
    {
      name: 'Qozon kabob',
      description: "Yumshoq qo'y go'shti va qizartirib pishirilgan kartoshka",
      price: 68000,
      category: 'Milliy taomlar',
      image: '/menu/qozon-kabob.jpg',
    },
    {
      name: "G'ijduvon shashlik",
      description: "Maxsus ziravorlar bilan marinadlangan qiymali shashlik",
      price: 22000,
      category: 'Kaboblar',
      image: '/menu/shashlik.jpg',
    },
    {
      name: 'Achichuk salati',
      description: "Yangi uzilgan pomidor, bodring, piyoz va achchiq qalampir",
      price: 15000,
      category: 'Salatlar',
      image: '/menu/achichuk.jpg',
    },
    {
      name: "Ko'k choy (limonli)",
      description: "Yangi damlangan xushbo'y ko'k choy",
      price: 10000,
      category: 'Ichimliklar',
      image: '/menu/choy.jpg',
    },
  ];

  for (const item of menuItems) {
    await prisma.menuItem.create({ data: item });
  }

  console.log("Boshlang'ich ma'lumotlar muvaffaqiyatli yuklandi!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

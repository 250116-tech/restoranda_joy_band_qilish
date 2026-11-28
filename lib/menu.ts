export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  image: string
}

export type MenuCategory = {
  id: string
  label: string
  items: MenuItem[]
}

export const MENU: MenuCategory[] = [
  {
    id: 'salatlar',
    label: 'Salatlar',
    items: [
      {
        id: 'achchiq-chuchuk',
        name: "Achchiq-chuchuk",
        description: "Pomidor, piyoz va rayhon, yupqa to'g'ralgan. Osh bilan eng yaxshi juftlik.",
        price: 28_000,
        image: '/menu/achchiq-chuchuk.png',
      },
      {
        id: 'toshkent-salati',
        name: 'Toshkent salati',
        description: "Ko'k turp, qaynatilgan mol go'shti, qovurilgan piyoz va tuxum.",
        price: 42_000,
        image: '/menu/toshkent-salati.png',
      },
    ],
  },
  {
    id: 'birinchi',
    label: 'Birinchi taomlar',
    items: [
      {
        id: 'shurva',
        name: "Sho'rva",
        description: "Qo'y go'shtidan tiniq sho'rva, kartoshka, sabzi va ko'katlar bilan.",
        price: 45_000,
        image: '/menu/shurva.png',
      },
      {
        id: 'mastava',
        name: 'Mastava',
        description: "Guruchli quyuq sho'rva, pomidor va go'sht, ustiga qatiq.",
        price: 38_000,
        image: '/menu/mastava.png',
      },
    ],
  },
  {
    id: 'ikkinchi',
    label: 'Ikkinchi taomlar',
    items: [
      {
        id: 'osh',
        name: 'Toshkent oshi',
        description: "Devzira guruch, sariq sabzi, qo'y go'shti, no'xat va bedana tuxumi.",
        price: 65_000,
        image: '/menu/osh.png',
      },
      {
        id: 'lagmon',
        name: "Lag'mon",
        description: "Qo'lda cho'zilgan xamir, mol go'shti va sabzavotli vaju bilan.",
        price: 48_000,
        image: '/menu/lagmon.png',
      },
      {
        id: 'manti',
        name: 'Manti',
        description: "Bug'da pishirilgan, qo'y go'shti va piyozli. 5 dona, qaymoq bilan.",
        price: 52_000,
        image: '/menu/manti.png',
      },
      {
        id: 'somsa',
        name: 'Tandir somsa',
        description: "Tandirda yopilgan qatlama somsa, go'sht va dumba bilan. 1 dona.",
        price: 18_000,
        image: '/menu/somsa.png',
      },
    ],
  },
  {
    id: 'kabob',
    label: 'Kabob',
    items: [
      {
        id: 'shashlik',
        name: "Qo'y go'shti shashlik",
        description: "Ko'mirda pishirilgan, piyoz va ko'katlar bilan. 1 six.",
        price: 32_000,
        image: '/menu/shashlik.png',
      },
      {
        id: 'lula',
        name: "Lula kabob",
        description: "Qiyma go'shtdan, non va pomidor salati bilan. 1 six.",
        price: 30_000,
        image: '/menu/lula.png',
      },
    ],
  },
  {
    id: 'ichimliklar',
    label: 'Ichimliklar',
    items: [
      {
        id: 'kok-choy',
        name: "Ko'k choy",
        description: "Choynakda damlangan ko'k choy, 0,7 litr.",
        price: 12_000,
        image: '/menu/kok-choy.png',
      },
      {
        id: 'kompot',
        name: 'Uy kompoti',
        description: "O'rik va olchadan tayyorlangan kompot, 1 litr.",
        price: 25_000,
        image: '/menu/kompot.png',
      },
    ],
  },
  {
    id: 'shirinliklar',
    label: 'Shirinliklar',
    items: [
      {
        id: 'chak-chak',
        name: 'Chak-chak',
        description: "Asal va yong'oqli an'anaviy shirinlik.",
        price: 35_000,
        image: '/menu/chak-chak.png',
      },
      {
        id: 'navat-holva',
        name: "Navat va holva",
        description: "Navat, kunjutli holva va quritilgan mevalar to'plami.",
        price: 30_000,
        image: '/menu/pishmaq.png',
      },
    ],
  },
]

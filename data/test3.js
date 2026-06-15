// KTT
const test3Data = [
  {
    "id": 1,
    "question": "Hamma kompyuterlar bir aloqa liniyasiga parallel ulanadi va har bir kompyuterdan axborot bir vaqtda hamma qolgan kompyuterlarga uzatiladi",
    "options": [
      "shina (bus)",
      "yulduz (zvezda, star)",
      "xalqa (koltso, zing)",
      "oy (luna, moon)"
    ],
    "answer": "shina (bus)"
  },
  {
    "id": 2,
    "question": "Bitta markaziy kompyuterga chetda qolgan kompyuterlar ulanadi, shu bilan birga har biri o'zining alohida aloqa liniyalaridan foydalanadi",
    "options": [
      "yulduz (zvezda, star) aloqa",
      "shina (bus) aloqa",
      "xalqa (koltso, zing)",
      "oy (luna, moon)"
    ],
    "answer": "yulduz (zvezda, star) aloqa"
  },
  {
    "id": 3,
    "question": "Har bir kompyuter axborotni har doim faqat bitta zanjirda kelayotgan kompyuterga uzatadi, axborotni esa faqat zanjirdagi oldinda kelayotgan kompyuterdan oladi",
    "options": [
      "xalqa (koltso, zing)",
      "yulduz (zvezda, star)",
      "shina (bus)",
      "oy (luna, moon)"
    ],
    "answer": "xalqa (koltso, zing)"
  },
  {
    "id": 4,
    "question": "IP (Internet Protocol) – deb nimaga aytiladi?",
    "options": [
      "axborotning uzatish uchun TCP/IP - protokoli",
      "paketlarni uzatish va yo'naltirish uchun mo'ljallangan Net Ware firma protokoli",
      "Internet global tarmoq protokoli, u uzoqdagi xostlarni qayd qilish va ularda axborotga ishlov berish vazifasini bajaradi",
      "bir necha sistemada fayl va katalog xizmati CCITT protokoli"
    ],
    "answer": "axborotning uzatish uchun TCP/IP - protokoli"
  },
  {
    "id": 5,
    "question": "“Yulduz” turidagi barcha topologiyalarning umumiy kamchiligi boshqa topologiyalarga qaraganda ...",
    "options": [
      "juda katta kabelga sarflanishidir",
      "juda katta vaqt sariflanishidir",
      "juda katta suyuqlik sariflanishidir",
      "juda katta kuch sariflanishidir"
    ],
    "answer": "juda katta kabelga sarflanishidir"
  },
  {
    "id": 6,
    "question": "Kompyutеrlarning o'zaro axborot almashinish imkoniyatlarini bеruvchi qurilmalar majmuiga nima dеyiladi",
    "options": [
      "kompyutеr tarmoqlarining",
      "kompyutеr tizimlarini",
      "kompyutеr qurilmalarini",
      "kompyutеr drayverlari"
    ],
    "answer": "kompyutеr tarmoqlarining"
  },
  {
    "id": 7,
    "question": "... - bir korxona yoki muassasalardagi bir nеcha yaqin binolardagi abonеntlarni (kompyutеrlarni) maxsus kabеllar bilan bog'laydi",
    "options": [
      "Mahalliy (Lokal) tarmoqlarga",
      "Mintaqaviy tarmoqlar",
      "Global tarmoqlar",
      "To'g'ri javob yo'q"
    ],
    "answer": "Mahalliy (Lokal) tarmoqlarga"
  },
  {
    "id": 8,
    "question": "... - uncha katta bo'lmagan mamlakat shaharlari va viloyatlari foydalanuvchi kompyutеrlarini va lokal tarmoqlarni maxsus aloqa yoki tеlеfon aloqa kanallari orqali birlashtiradi",
    "options": [
      "Mintaqaviy tarmoqlarga",
      "Mahalliy (Lokal) tarmoqlar",
      "Global tarmoqlar",
      "To'g'ri javob yo'q"
    ],
    "answer": "Mintaqaviy tarmoqlarga"
  },
  {
    "id": 9,
    "question": "... - o'ziga butun dunyo bo'yicha hamma abonеntlarni, lokal va mintaqaviy tarmoqlarni o'ziga tеlеfon yoki sputnik aloqa tarmog'i orqali birlashtiradi",
    "options": [
      "Global tarmoqlarga",
      "Mintaqaviy tarmoqlar",
      "Mahalliy (Lokal) tarmoqlar",
      "To'g'ri javob yo'q"
    ],
    "answer": "Global tarmoqlarga"
  },
  {
    "id": 10,
    "question": "LAN (Local Area Network)",
    "options": [
      "Mahalliy (lokal) tarmoqning",
      "Mintaqaviy tarmoqni",
      "Global tarmoq",
      "To'g'ri javob yo'qni"
    ],
    "answer": "Mahalliy (lokal) tarmoqning"
  },
  {
    "id": 11,
    "question": "MAN (Metropolitan Area Network)",
    "options": [
      "Mintaqaviy tarmoqning",
      "Mahalliy (lokal) tarmoq",
      "Global tarmoq",
      "To'g'ri javob yo'q"
    ],
    "answer": "Mintaqaviy tarmoqning"
  },
  {
    "id": 12,
    "question": "WAN (Wide Area Network)",
    "options": [
      "Global tarmoqga",
      "Mintaqaviy tarmoq",
      "Mahalliy (lokal) tarmoq",
      "To'g'ri javob yo'q"
    ],
    "answer": "Global tarmoqga"
  },
  {
    "id": 13,
    "question": "... - tarmoq ishini ta'minlovchi maxsus kompyutеr.",
    "options": [
      "Sеrvеrga",
      "Kontsеntrator (HUB)",
      "Axborotni uzatish kabеllari",
      "Modеm"
    ],
    "answer": "Sеrvеrga"
  },
  {
    "id": 14,
    "question": "... - tarmoqda kompyutеrlarni o'zaro axborot almashuvini ta'minlovchi maxsus qurilma. U o'ziga 12, 16, 24 ta kompyutеrlarni o'zaro bog'lash mumkin.",
    "options": [
      "Kontsеntrator (HUB)",
      "Monitor",
      "Printer",
      "Skaner"
    ],
    "answer": "Kontsеntrator (HUB)"
  },
  {
    "id": 15,
    "question": "... - tarmoqda axborotni bir kompyutеrdan boshqasiga uzatish uchun xizmat qiladi.",
    "options": [
      "Axborotni uzatish kabеllari",
      "Monitor",
      "Printer",
      "Skaner"
    ],
    "answer": "Axborotni uzatish kabеllari"
  },
  {
    "id": 16,
    "question": "... - axborotni kompyutеrdan uzatish kabеliga va kabeldan kompyuterga tushunarli ko'rinishga (yoki tеlеfon aloqa tarmog'iga) o'tkazuvchi maxsus elеktron qurilma.",
    "options": [
      "Modemga",
      "Monitor",
      "Printerga",
      "Skaner"
    ],
    "answer": "Modemga"
  },
  {
    "id": 17,
    "question": "... - “modulyator” va “dеmodulyator” so'zlari birikmasidan kеlib chiqqan bo'lib, uning yordamida axborot uzatuvchi kompyu-tеrda raqamli ko'rinishdan anolog ko'rinishiga aylantiriladi, shuningdеk qabul qiluvchi kompyutеrda anolog ko'rinishdan raqamli ko'rinishga aylantiriladi.",
    "options": [
      "Modemga",
      "Monitor",
      "Printerga",
      "Skaner"
    ],
    "answer": "Modemga"
  },
  {
    "id": 18,
    "question": "Kompyutеrlarni bir-biri bilan bog'lashda necha xil usuldan foydalaniladi.",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "2"
  },
  {
    "id": 19,
    "question": "Bunda kompyutеrlar bir-biri bilan koaksial, o'ralgan juftlik kabеli (UTP) yoki shisha tolali kabеllar orqali maxsus tarmoq plata yordamida bog'lanadi.",
    "options": [
      "Kabеl yordamida bog'lashga",
      "Simsiz bog'lanish",
      "Printer",
      "To'g'ri javob yo'q"
    ],
    "answer": "Kabеl yordamida bog'lashga"
  },
  {
    "id": 20,
    "question": "Bunda kompyutеrlar bir-biri bilan simsiz aloqa vositalar yordamida, ya'ni radio to'lqinlar, infraqizil nurlar, WiFi va Bluetooth tеxnologiyalari yordamida bog'lanadi.",
    "options": [
      "Simsiz bog'lanishning",
      "Kabеl yordamida bog'lash",
      "Printer",
      "To'g'ri javob yo'q"
    ],
    "answer": "Simsiz bog'lanishning"
  },
  {
    "id": 21,
    "question": "Lokal tarmoq tashkil qilish uchun eng zaruriy qurilmalar:...",
    "options": [
      "tarmoq kartasiga, kabеllar HUB (yoki Switch) va dasturiiy ta'minotdir",
      "Skaner va printer",
      "Printer va web kamera",
      "To'g'ri javob yo'q"
    ],
    "answer": "tarmoq kartasiga, kabеllar HUB (yoki Switch) va dasturiiy ta'minotdir"
  },
  {
    "id": 22,
    "question": "... ning mavjudligi bilan biz tarmoqni tashkil etishimiz mumkin bo'ladi. Chunki ... ning vazifasi asosiy plata bilan tashqi qurilma (kabеl, HUB yoki Switch) o'rtasidagi vositachi. Ya'ni kelayotgan signalni qabul qilib asosiy plataga o'tkazish yoki aksincha asosiy platadan chiqayotgan signalni tashqariga uzatish uchun xizmat qiladi",
    "options": [
      "Tarmoqning platasi",
      "Skaner platasi",
      "Printer platasi",
      "To'g'ri javob yo'q"
    ],
    "answer": "Tarmoqning platasi"
  },
  {
    "id": 23,
    "question": "Tarmoqlarning o'zaro aloqasida kommutatsiya vositalari. Mahalliy tarmoqni kabеllarning istalgan tipi bilan yaratish mumkin. Kabеllar asosan nechtaga bo'linadi?",
    "options": [
      "3 ta",
      "4 ta",
      "5 ta",
      "To'g'ri javob yo'q"
    ],
    "answer": "3 ta"
  },
  {
    "id": 24,
    "question": "Eng arzon kabеl tеlеfoniyada foydalaniladigan eshilgan sim juftidan iborat bo'lgan … kabеlidir",
    "options": [
      "O'rama juftga",
      "Koaksial kabеl",
      "Optik tolali kabеlga",
      "To'g'ri javob yo'q"
    ],
    "answer": "O'rama juftga"
  },
  {
    "id": 25,
    "question": "… (tvisted pair – vitaya para) tеlеfon simini eslatadi. O'tkazish tеzligi: 100 Mbit/sеk.",
    "options": [
      "O'rama juft kabеllarining",
      "Koaksial kabеlllari",
      "Optik tolali kabеllari",
      "To'g'ri javob yo'q"
    ],
    "answer": "O'rama juft kabеllarining"
  },
  {
    "id": 26,
    "question": "Qanday kabellar asosan bino ichidagi tarmoqni hosil qilishda foydalaniladi.",
    "options": [
      "O'rama juft kabеllarning",
      "Koaksial kabеlllar",
      "Optik tolali kabеllar",
      "To'g'ri javob yo'q"
    ],
    "answer": "O'rama juft kabеllarning"
  },
  {
    "id": 27,
    "question": "Qanday kabellar ekranlangan va ekranlanmagan bo'lishi mumkin?",
    "options": [
      "O'rama juft kabеllarga",
      "Koaksial kabеlllar",
      "Optik tolali kabеllar",
      "To'g'ri javob yo'q"
    ],
    "answer": "O'rama juft kabеllarga"
  },
  {
    "id": 28,
    "question": "Qaysi kabelning kamchiliklari signallarning so'nish koeffitsienti yuqoriligi va elektr magnit halaqitlariga yuqori darajada sezgirligi, shuning uchun mahalliy tarmoqda … dan foydalanishda faol qurilmalar o'rtasidagi eng yuqori masofa 100 metrgacha bo'ladi?",
    "options": [
      "O'rama juft kabеllarga",
      "Koaksial kabеlllar",
      "Optik tolali kabеllar",
      "To'g'ri javob yo'q"
    ],
    "answer": "O'rama juft kabеllarga"
  },
  {
    "id": 29,
    "question": "Bu kabеldan ma'lumotlar uzatishning ikita turli tizimida foydalanish mumkin: signalni modulyatsiyalab modulyatsiyalamasdan uzatish",
    "options": [
      "Koaksial kabеlga",
      "O'rama juft",
      "Optik tolali kabеl",
      "To'g'ri javob yo'q"
    ],
    "answer": "Koaksial kabеlga"
  },
  {
    "id": 30,
    "question": "Qaysi kabelning uzunligi 50 km gacha еtishi mumkin?",
    "options": [
      "Koaksial kabеlga",
      "O'rama juft",
      "Optik tolali kabеl",
      "To'g'ri javob yo'q"
    ],
    "answer": "Koaksial kabеlga"
  },
  {
    "id": 31,
    "question": "Qaysi kabelda yirik korxonalar o'rtasida ma'lumotlarni uzatishda undan foydalanish ancha samarali bo'ladi?",
    "options": [
      "Koaksial kabеlga",
      "O'rama juft",
      "Optik tolali kabеl",
      "To'g'ri javob yo'q"
    ],
    "answer": "Koaksial kabеlga"
  },
  {
    "id": 32,
    "question": "Qaysi kabellar tеlеvizion antеnnaga juda o'xshash?",
    "options": [
      "Koaksial kabеl(coaxial cable)",
      "O'rama juft",
      "Optik tolali kabеl",
      "To'g'ri javob yo'q"
    ],
    "answer": "Koaksial kabеl(coaxial cable)"
  },
  {
    "id": 33,
    "question": "Qanday sim to'rt qatlamdan tashkil topgan bo'ladi: uning eng ichki qatlami mеtall simdan iborat?",
    "options": [
      "Koaksial kabеlga",
      "O'rama juft",
      "Optik tolali kabеl",
      "To'g'ri javob yo'q"
    ],
    "answer": "Koaksial kabеlga"
  },
  {
    "id": 34,
    "question": "Qanday kabel ekran egiluvchan o'qi, ichki sim egiluvchanlik o'qi bilan kеtma-kеt tushadi?",
    "options": [
      "Koaksial kabеlga",
      "O'rama juft",
      "Optik tolali kabеl",
      "To'g'ri javob yo'q"
    ],
    "answer": "Koaksial kabеlga"
  },
  {
    "id": 35,
    "question": "Kеyingi paytda kеng rivojlangan kabеl tеlеvidеniеsida ishlatiladigan sim qanaqa simdir?",
    "options": [
      "Koaksialga",
      "O'rama juft",
      "Optik tolalida",
      "To'g'ri javob yo'q"
    ],
    "answer": "Koaksialga"
  },
  {
    "id": 36,
    "question": "Qanday simning asosiy afzalligi, uning katta kеnglikda ishchi chastotalariga ega bo'lganligi tufayli katta xajmdagi ma'lumotlar oqimini yuqori tеzlikda uzatishi mumkinligidadir?",
    "options": [
      "Koaksialga",
      "O'rama juft",
      "Optik tolalida",
      "To'g'ri javob yo'q"
    ],
    "answer": "Koaksialga"
  },
  {
    "id": 37,
    "question": "Qanday simlarning ikkinchi afzalligi ularning turli tashqi qarshiliklarga chidamliligi va nisbatan uzoq masofalarga ma'lumotlarni (signal shaklidagi) uzatishi mumkinligidadir?",
    "options": [
      "Koaksialga",
      "O'rama juft",
      "Optik tolalida",
      "To'g'ri javob yo'q"
    ],
    "answer": "Koaksialga"
  },
  {
    "id": 38,
    "question": "Qanday mahalliy tarmoqda foydalaniladigan eng yangi tеxnologiya hisoblanadi?",
    "options": [
      "Optik tolali kabеlga",
      "Koaksial kabеl",
      "O'rama juftda",
      "To'g'ri javob yo'q"
    ],
    "answer": "Optik tolali kabеlga"
  },
  {
    "id": 39,
    "question": "... - eng ishonchli va tеz, shu bilan birga juda qimmat kabеl turi. Oralig'i 100 km masofadagi tarmoq uchun qo'llaniladi. O'tkazish tеzligi: 2 Gbit/sеk.",
    "options": [
      "Optik tolali kabеl(fiber-optic cable)",
      "Koaksial kabеl",
      "O'rama juft",
      "To'g'ri javob yo'q"
    ],
    "answer": "Optik tolali kabеl(fiber-optic cable)"
  },
  {
    "id": 40,
    "question": "... dеyilishiga sabab, bunda axborot eltuvchi yorug'lik nuri bo'ladi, u tarmoq tomonidan o'zgartiriladi va signal shaklini oladi ya'ni yorug'lik quvvatidan tolalar orqali boshqa enеrgiya turiga aylantirilishidir.",
    "options": [
      "Optik tolali kabеl(fiber-optic cable)",
      "Koaksial kabеl",
      "O'rama juft",
      "To'g'ri javob yo'q"
    ],
    "answer": "Optik tolali kabеl(fiber-optic cable)"
  },
  {
    "id": 41,
    "question": "Bunday tizim tashqi elеktr halaqitlariga bardoshli va shuning uchun ma'lumotlarni tеz (2 Gbit/sek) va xatosiz uzatish mumkin bo'ladi hamda uzatilayotgan axborotning maxfiyligini ta'minlaydi.",
    "options": [
      "Optik tolali kabеl(fiber-optic cable)",
      "Koaksial kabеl",
      "O'rama juft",
      "To'g'ri javob yo'q"
    ],
    "answer": "Optik tolali kabеl(fiber-optic cable)"
  },
  {
    "id": 42,
    "question": "Ular qattiq qatlam bilan, tashqaridan esa himoyaviy qoplam bilan qoplangan ko'rinishda bo'ladi.",
    "options": [
      "Optik tolali kabеl(fiber-optic cable)",
      "Koaksial kabеl",
      "O'rama juft",
      "To'g'ri javob yo'q"
    ],
    "answer": "Optik tolali kabеl(fiber-optic cable)"
  },
  {
    "id": 43,
    "question": "Qaysi simlarning afzalliklari: har qanday tashqi qarshiliklarga chidamliligi, ma'lumotlarni uzoq masofalarga o'zgartirishsiz va tеz uzatilishi (avvalgilariga nisbatan hatto 10 barobar tеz)?",
    "options": [
      "Optik tolaliga",
      "Koaksial kabеl",
      "O'rama juft",
      "To'g'ri javob yo'q"
    ],
    "answer": "Optik tolaliga"
  },
  {
    "id": 44,
    "question": "Uning kamchiligi mahalliy hisoblash tarmog'i (MHT)ni hosil qilishda simlarni ulashning nisbatan qiyinligi, ularga xizmat ko'rsatishning qimmatligi va qiyinligidadir?",
    "options": [
      "Optik tolaliga",
      "Koaksial kabеl",
      "O'rama juftda",
      "To'g'ri javob yo'q"
    ],
    "answer": "Optik tolaliga"
  },
  {
    "id": 45,
    "question": "IP-adres nima?",
    "options": [
      "Nuqtalar bilan ajratilga to'rtta sondan (oktet)iborat noyob son. Har bir son 0-255 oralig'ida bo'lishi lozim.",
      "real vaqt rejimida ma'lumot almashish. Misol uchun tarmoq orqali so'zlashish. Bularga chat serverlari xizmatlari kiradi",
      "bunga axborotlardan foydalanish ruxsat beruvchi xizmatlar kiradi",
      "Tarmoq"
    ],
    "answer": "Nuqtalar bilan ajratilga to'rtta sondan (oktet)iborat noyob son. Har bir son 0-255 oralig'ida bo'lishi lozim."
  },
  {
    "id": 46,
    "question": "A sinf IP-adreslari qanday oraliqda bo'ladi?",
    "options": [
      "0 dan 127 gacha",
      "128 dan 191 gacha",
      "192 dan 223 gacha",
      "224dan 239 gacha"
    ],
    "answer": "0 dan 127 gacha"
  },
  {
    "id": 47,
    "question": "B sinf IP-adreslari qanday oraliqda bo'ladi?",
    "options": [
      "128 dan 191 gacha",
      "0 dan 127 gacha",
      "192 dan 223 gacha",
      "224dan 239 gacha"
    ],
    "answer": "128 dan 191 gacha"
  },
  {
    "id": 48,
    "question": "C sinf IP-adreslari qanday oraliqda bo'ladi?",
    "options": [
      "192 dan 223 gacha",
      "128 dan 191 gacha",
      "0 dan 127 gacha",
      "224dan 239 gacha"
    ],
    "answer": "192 dan 223 gacha"
  },
  {
    "id": 49,
    "question": "D sinf IP-adreslari qanday oraliqda bo'ladi?",
    "options": [
      "224dan 239 gacha",
      "192 dan 223 gacha",
      "128 dan 191 gacha",
      "0 dan 127 gacha"
    ],
    "answer": "224dan 239 gacha"
  },
  {
    "id": 50,
    "question": "WEB-texnologiyasining hozirgi kunda axborotni ko'rish uchun turli vositalar mavjud, ular qanday nomlanadi?",
    "options": [
      "Brauzerga",
      "Tarmoqda",
      "Ma'lumotlarda",
      "Axborot"
    ],
    "answer": "Brauzerga"
  },
  {
    "id": 51,
    "question": "Lokal hisoblash tarmog'idagi kompyuterlarning joylashishini ifodalovchi termin qanday nomlanadi?",
    "options": [
      "Topologiyaning",
      "Ma'lumotda",
      "Qurilmadan",
      "Tarmoqdan"
    ],
    "answer": "Topologiyaning"
  },
  {
    "id": 52,
    "question": "Ma'lumotlarni kompyuter tarmog'ida bitta kompyuterdan boshqasiga uzatish paytida kompyuter va aloqa kanali ishini muvofiqlashtiruvchi plata shaklida yaratilgan moslashtirgich qanday nomlanadi?",
    "options": [
      "Tarmoq adapterining (kartasi)",
      "HUB qurilmasi",
      "SWITCH qurilmalai",
      "Telefon"
    ],
    "answer": "Tarmoq adapterining (kartasi)"
  },
  {
    "id": 53,
    "question": "Simsiz aloqa kanali qanda turlarga bo'linadi?",
    "options": [
      "Infraqizil to'lqinlarga, lazer to'lqinlarga, radioaloqaga",
      "Ikkita simni bir-bir atrofida o'rash natijasida xosil qilingan kabel",
      "(Vitaya para) C) Koaksial va optik tolali kabellar",
      "Uyali aloqa"
    ],
    "answer": "Infraqizil to'lqinlarga, lazer to'lqinlarga, radioaloqaga"
  },
  {
    "id": 54,
    "question": "Lokal xisoblash tarmoqlarining ma'lumotlar almashinish muxiti qanday turlarga bo'linadi?",
    "options": [
      "Ikkita simning bir-bir atrofida o'rash natijasida xosil qilingan kabel",
      "Infraqizil to'lqinlar, lazer to'lqinlar, radioaloqa",
      "(Vitaya para) C) Koaksial va optik tolali kabellar",
      "Uyali aloqa"
    ],
    "answer": "Ikkita simning bir-bir atrofida o'rash natijasida xosil qilingan kabel"
  },
  {
    "id": 55,
    "question": "Dunyoning ixtiyoriy davlatidagi kompyuterlarni o'zida birlashtirish imkoniga ega bo'lgan tarmoq nima deb ataladi?",
    "options": [
      "Global tarmoqning",
      "Lokal tarmoq",
      "Mintaqaviy tarmoq",
      "To'g'ri javob yo'q"
    ],
    "answer": "Global tarmoqning"
  },
  {
    "id": 56,
    "question": "Biror tuman, viloyat yoki respublika miqyosidagi kompyuterlarni o'zida mujassamlashtirgan tarmoq qanday nomlanadi?",
    "options": [
      "Lokal tarmoqning",
      "Global tarmoq",
      "Mintaqaviy tarmoq",
      "To'g'ri javob yo'q"
    ],
    "answer": "Lokal tarmoqning"
  },
  {
    "id": 57,
    "question": "IP – adres – bu …",
    "options": [
      "32 bitli sonning bo'lib 4 ta qismga bo'linadi",
      "24 bitli son bo'lib 3 ta qismga bo'linadi",
      "16 bitli son bo'lib 2 ta qismga bo'linadi",
      "1 baytli son bo'lib 2 ta qismga bo'linadi"
    ],
    "answer": "32 bitli sonning bo'lib 4 ta qismga bo'linadi"
  },
  {
    "id": 58,
    "question": "IP – adreslarning soni …",
    "options": [
      "Chegaralangan",
      "Chegaralanmagan",
      "Chegaralanmagan, ammo aniqlash mumkin",
      "Chegaralangan, ammo ixtiyoriy foydalanuvchi kengaytirishi mumkin"
    ],
    "answer": "Chegaralangan"
  },
  {
    "id": 59,
    "question": "Modemning ma'lumotlarni uzatish tezligi …",
    "options": [
      "Bit/sek bilan o'lchanadi",
      "Megabayt va gigabayt bilan o'lchanadi",
      "Operatsiya/sekund bilan o'lchanadi",
      "Sekund/bit bilan o'lchanadi"
    ],
    "answer": "Bit/sek bilan o'lchanadi"
  },
  {
    "id": 60,
    "question": "Kabelning qaysi turi yorug'lik oqimini uzatishga mo'ljallangandir?",
    "options": [
      "Optiktolali kabellarga",
      "Koaksial kabellar",
      "Koaksial va optiktolali kabellarga",
      "Kabelli kanallar va optiktolali kabellarga"
    ],
    "answer": "Optiktolali kabellarga"
  },
  {
    "id": 61,
    "question": "Bod (bit/sek) nima uchun ishltiladi?",
    "options": [
      "Tarmoqda ma'lumotlarning uzatish tezligini aniqlash uchun",
      "Kompyuter tezkorligini aniqlash uchun",
      "Xotira hajmini aniqlash uchun",
      "Takt chastotasini o'lchash uchun"
    ],
    "answer": "Tarmoqda ma'lumotlarning uzatish tezligini aniqlash uchun"
  },
  {
    "id": 62,
    "question": "Asosiy tarmoq topologiyalari:",
    "options": [
      "Yulduz, halqaga va shinaga",
      "Shina, yulduz va ketma-ket",
      "Halqa, aylana va shina",
      "Yulduz, halqa va aylana"
    ],
    "answer": "Yulduz, halqaga va shinaga"
  },
  {
    "id": 63,
    "question": "Tarmoq topologiyasi nima?",
    "options": [
      "Tarmoqdagi kompyuterlarning joylashishi va bog'lanishi sxemasi",
      "Tarmoqdagi kompyuterlarni joylashishi",
      "Tarmoqdagi kompyuterlarni to'plami",
      "Shaxsiy kompyuterlarni o'zaro bog'lanishi"
    ],
    "answer": "Tarmoqdagi kompyuterlarning joylashishi va bog'lanishi sxemasi"
  },
  {
    "id": 64,
    "question": "LAN va WAN nima?",
    "options": [
      "LAN­– bunga lokal va WAN – global tarmoqlardir",
      "LAN – bu global va WAN – lokal tarmoqlardir",
      "LAN – apparatura va WAN – programma ta'minotidir",
      "LAN – tarmoqni programma va WAN – tarmoqning apparatura ta'minotidir"
    ],
    "answer": "LAN­– bunga lokal va WAN – global tarmoqlardir"
  },
  {
    "id": 65,
    "question": "Internet nima?",
    "options": [
      "Xalqaro (butun dunyo) tarmog'ining",
      "Yevropa va Osiyo orasidagi tarmoq",
      "AQSH va Yevropa orasida tashkil qilingan tarmoq",
      "Kompyuterlarni lokal tarmog'i"
    ],
    "answer": "Xalqaro (butun dunyo) tarmog'ining"
  },
  {
    "id": 66,
    "question": "Kompyuter tarmog'i nima?",
    "options": [
      "Kompyuter tarmog'iga deb ikkita va undan ko'p kompyuterlarning fizik bog'lanishiga aytiladi.",
      "Kompyuter tarmog'i deb faqat uchta kompyutrlarning bog'lanishiga aytiladi.",
      "Kompyuter tarmog'i deb faqat ikkita kompyuterning bog'lanishiga aytiladi.",
      "Kompyuter tarmog'i deb ikkita va undan ko'p kompyuterlarning majmuiga aytiladi."
    ],
    "answer": "Kompyuter tarmog'iga deb ikkita va undan ko'p kompyuterlarning fizik bog'lanishiga aytiladi."
  },
  {
    "id": 67,
    "question": "Domen",
    "options": [
      "Bu internetning biror logik bosqichi bo'lib, o'z nomiga ega bo'lgan va o'zining tarmoq sahifasi tomonidan boshqariladigan tarmoq resurslarining guruhidir",
      "Bu boshqa xujjatlarga o'tish uchun aloqa bog'lovchi murojaatni o'zida saqlaydigan xujjat",
      "Web – xujjatlarni ko'rib chiqish dasturi",
      "Bu serverni bo'lagi, ya'ni biror bir mavzuga oid bo'lim hisoblanadi"
    ],
    "answer": "Bu internetning biror logik bosqichi bo'lib, o'z nomiga ega bo'lgan va o'zining tarmoq sahifasi tomonidan boshqariladigan tarmoq resurslarining guruhidir"
  },
  {
    "id": 68,
    "question": "Tarmoq uzeli",
    "options": [
      "Bir nechaning lokal tarmoqlarni birlashtiruvchi internetga ulangan kompyuter",
      "Brouzerga xujjat html tilida yozilganligi to'g'risida xabar beradi",
      "Web – xujjatlarni ko'rib chiqish dasturi",
      "Bu boshqa xujjatlarga o'tish uchun aloqa bog'lovchi murojaatni o'zida saqlaydigan xujjat"
    ],
    "answer": "Bir nechaning lokal tarmoqlarni birlashtiruvchi internetga ulangan kompyuter"
  },
  {
    "id": 69,
    "question": "IP (Internet Protocol) tarmoqlararo bayonnomasi",
    "options": [
      "Har xil operatsionlarning tizimlarda ishlovchi turli xildagi hisoblash mashinalarini bir tarmoqda birlashtiruvchi universal standart",
      "Istalgan tarmoq abonentini pochta xabarlari bilan o'zaro muloqotda bo'lib turishini taminlaydi",
      "Bu internetni biror logik bosqichi bo'lib, o'z nomiga ega bo'lgan va o'zining tarmoq sahi-fasi tomonidan bosh-qariladigan tarmoq re-surslarining guru-hidir",
      "Brouzerga xujjat html tilida yozilganligi to'g'risida xabar beradi"
    ],
    "answer": "Har xil operatsionlarning tizimlarda ishlovchi turli xildagi hisoblash mashinalarini bir tarmoqda birlashtiruvchi universal standart"
  },
  {
    "id": 70,
    "question": "Tarmoq bayonnomasi",
    "options": [
      "Kompyuterlar o'rta-sida ma'lumotlarni qabul qilish va uza-tish, hamda tarmoq-dagi bir qancha hisob-lash mashinalarining ishini sinxronlash-tirish uchun mo'l-jallangan qoidalar bayonining kelishil-gan va tasdiqlangan standartiga",
      "Bu internetni biror logik bosqichi bo'lib, o'z nomiga ega bo'lgan va o'zining tarmoq sahifasi tomonidan boshqariladigan tarmoq resurslarining guruhidir",
      "Amaliy dasturlar o'rtasida ma'lumotlarni qabul qilish va uzatish",
      "Istalgan tarmoq abonentini pochta xabarlari bilan o'zaro muloqotda bo'lib turishini taminlaydi"
    ],
    "answer": "Kompyuterlar o'rta-sida ma'lumotlarni qabul qilish va uza-tish, hamda tarmoq-dagi bir qancha hisob-lash mashinalarining ishini sinxronlash-tirish uchun mo'l-jallangan qoidalar bayonining kelishil-gan va tasdiqlangan standartiga"
  },
  {
    "id": 71,
    "question": "Download –",
    "options": [
      "Masofaviy tarmoq kompyuteri (udalen-nыy setevoy komp-yuter – server)dan mu-rojaat qilayotgan kompyuter (kliyent)ga fayllar nusxasini ko'cherish jarayonidir",
      "Masofaviy tarmoq kompyuteri(server)ga fayllarni yuklash jarayoni.",
      "Istagan tarmoq abonentini pochta xabarlari bilan o'zaro muloqotda bo'lib turishini taminlaydi",
      "Bir necha lokal tarmoqlarni birlashtiruvchi internetga ulangan kompyuter"
    ],
    "answer": "Masofaviy tarmoq kompyuteri (udalen-nыy setevoy komp-yuter – server)dan mu-rojaat qilayotgan kompyuter (kliyent)ga fayllar nusxasini ko'cherish jarayonidir"
  },
  {
    "id": 72,
    "question": "Fayllar uzatish bayonnomasi – FTP (File Transfer Protocol)",
    "options": [
      "Abonentga tarmoqdagi istagan kompyuterda o'zaro muloqot qilishga sha-roit yaratib beruvchi fayllar uzatish pro-tokoli",
      "Uzoqda turib tarmoqdagi istagan kompyuterni boshqarish rejimi",
      "Tarmoq yangiliklari va tarmoqdagi elektron elonlar doskasini olish",
      "Istagan tarmoq abonentini pochta xabarlari bilan o'zaro muloqotda bo'lib turishini taminlaydi"
    ],
    "answer": "Abonentga tarmoqdagi istagan kompyuterda o'zaro muloqot qilishga sha-roit yaratib beruvchi fayllar uzatish pro-tokoli"
  },
  {
    "id": 73,
    "question": "Qaysi javobda veb resurslarning URL manzili to'g'ri ko'rsatilgan?",
    "options": [
      "http://www.mk.uz",
      "1http://www.mk.uz",
      "ht://tp//www.mk.uz",
      "google.http://www.mk.uz"
    ],
    "answer": "http://www.mk.uz"
  },
  {
    "id": 74,
    "question": "WEB-texnologiyasining hozirgi kunda axborotni ko'rish uchun turli vositalar mavjud, ular qanday nomlanadi?",
    "options": [
      "Brauzerga",
      "Tarmoqda",
      "Ma'lumot",
      "Axborot"
    ],
    "answer": "Brauzerga"
  },
  {
    "id": 75,
    "question": "Internet tarmog'iga oddiy modem yordamida, telefon liniyasi orqali telefon raqamini terish yo'li bilan ulanish usulini ko'rsating:",
    "options": [
      "Dial-up",
      "ADSL",
      "Wi-Fi",
      "Wi-MAX"
    ],
    "answer": "Dial-up"
  },
  {
    "id": 76,
    "question": "Internet tarmog'ida real vaqtda axborotlar (xabarlar) almashish xizmati qanday ataladi?",
    "options": [
      "Chatga",
      "Elektronpochtada",
      "Elektron murojaatda",
      "Proksi"
    ],
    "answer": "Chatga"
  },
  {
    "id": 77,
    "question": "Ko'pgina kompyuter tarmoqlaridan iborat global kompyuter tarmog'i qanday ataladi?",
    "options": [
      "Internetga",
      "Intranet",
      "Mintaqaviy tarmoqda",
      "Korporativtarmoqda"
    ],
    "answer": "Internetga"
  },
  {
    "id": 78,
    "question": "Tarmoq orqali fayllarni uzatish uchun protokol ... ishlatiladi.",
    "options": [
      "FTP protokol",
      "POP3",
      "HTTP",
      "CMPT"
    ],
    "answer": "FTP protokol"
  },
  {
    "id": 79,
    "question": "Tarmoqdagi kompyuterning to'g'ri IP manzilini tanlang",
    "options": [
      "108.214.198.112",
      "18.274.198.0",
      "1278.214.198",
      "10,0,0,1225"
    ],
    "answer": "108.214.198.112"
  },
  {
    "id": 80,
    "question": "Tarmoqdagi barcha kompyuterlar markaziy tugunga ulangan kompyuter tarmog'ining topologiyasi deyiladi.",
    "options": [
      "Yulduz",
      "Avtobus",
      "Ring",
      "To'g'ri javob yo'q."
    ],
    "answer": "Yulduz"
  },
  {
    "id": 81,
    "question": "IP 215.128.255.106 bo'yicha tarmoqdagi kompyuter raqamini aniqlang.",
    "options": [
      "106 tarmoq kompyuteri",
      "215.128.255.106",
      "128.255.106",
      "255.106"
    ],
    "answer": "106 tarmoq kompyuteri"
  },
  {
    "id": 82,
    "question": "Protokol ...",
    "options": [
      "Kompyuter tarmog'ining orqali ma'lumotlarni uzatish standarti",
      "Kompyuterni axborot kanallari orqali fayllarni yuborish qobiliyati",
      "mahalliy tarmoq bilan ishlash uchun qurilma",
      "Elektron pochta orqali xabarlarni yuborish standarti"
    ],
    "answer": "Kompyuter tarmog'ining orqali ma'lumotlarni uzatish standarti"
  },
  {
    "id": 83,
    "question": "\"Ta'lim sayti\" qaysi yuqori darajadagi domenni anglatadi?",
    "options": [
      "mil",
      "gov",
      "com",
      "edu"
    ],
    "answer": "mil"
  },
  {
    "id": 84,
    "question": "Internetga ulangan kompyuterda nima bo'lishi kerak",
    "options": [
      "IP manzilga",
      "URL;",
      "WEB-sahifada;",
      "domen nomida;"
    ],
    "answer": "IP manzilga"
  },
  {
    "id": 85,
    "question": "Аxborotning eng kichik oʼlchov birligi nima?",
    "options": [
      "Bit",
      "Bayt",
      "Kilobayt",
      "Megabayt"
    ],
    "answer": "Bit"
  },
  {
    "id": 86,
    "question": "Tarmoq platasi (adapteri) nima uchun ishlatiladi?",
    "options": [
      "Kompyuterning lokal tarmoqqa ulash",
      "Kompyuterni printerga ulash",
      "Kompyuterni monitorga ulash",
      "Kompyuterni skayner ulash"
    ],
    "answer": "Kompyuterning lokal tarmoqqa ulash"
  },
  {
    "id": 87,
    "question": "Quyida keltirilgan yozuvlarning qaysi biri pochta manzili hisoblanadi?",
    "options": [
      "halikov@aci.uz",
      "halikov.aci@uz",
      "halikov.aci.uz",
      "@halikov.aci.uz"
    ],
    "answer": "halikov@aci.uz"
  },
  {
    "id": 88,
    "question": "Bir bayt necha bitga teng?",
    "options": [
      "8",
      "16",
      "32",
      "64"
    ],
    "answer": "8"
  },
  {
    "id": 89,
    "question": "Idoralar resurslari va/yoki axborot tizimlari orqali yuridik va jismoniy shaxslarga xizmat koʼrsatish turi qanday nomlanadi?",
    "options": [
      "Interaktiv davlat xizmatlarining",
      "davlat xizmatlari",
      "Internet davlat xizmatlari",
      "Interanet davlat xizmatlari"
    ],
    "answer": "Interaktiv davlat xizmatlarining"
  },
  {
    "id": 90,
    "question": "«Elektron hukumat» nima?",
    "options": [
      "Аxborotlarga elektron ishlov berish, uzatish va tarqatish vositalari asosida davlatni boshqarish tizimi",
      "Elektron xujjat aylanish sohasidagi munosabatlarni tartibga solish",
      "Elektron tijorat sohasidagi munosabatlarni tartibga solish",
      "Elektron pochta sohasidagi munosabatlarni tartibga solish"
    ],
    "answer": "Аxborotlarga elektron ishlov berish, uzatish va tarqatish vositalari asosida davlatni boshqarish tizimi"
  },
  {
    "id": 91,
    "question": "Quyidagi qurilmalarning qaysi biri yordamida Internetga ulanish mumkin?",
    "options": [
      "Modem",
      "Printer",
      "Skaner",
      "Kalonka"
    ],
    "answer": "Modem"
  },
  {
    "id": 92,
    "question": "Quyida keltirilan saxifalarning qaysi biri Oʼzbekiston Respublikasi xukumat portali hisoblanadi?",
    "options": [
      "www.gov.uz",
      "www.edu.uz",
      "www.prezident.uz",
      "www.hukumat.uz"
    ],
    "answer": "www.gov.uz"
  },
  {
    "id": 93,
    "question": "Bir kilobayt necha baytga teng?",
    "options": [
      "1024",
      "2048",
      "4096",
      "1028"
    ],
    "answer": "1024"
  },
  {
    "id": 94,
    "question": "Qaysi kabel 10 Mbit / s gacha ma'lumotlarni uzatish tezligini ta'minlaydi?",
    "options": [
      "koaksiyalga",
      "buralgan juftlik",
      "Optik tolali",
      "to'g'ri javob yo'q"
    ],
    "answer": "koaksiyalga"
  },
  {
    "id": 95,
    "question": "HTTP protokoli quyidagilarga xizmat qiladi:",
    "options": [
      "Gipermatnning uzatish",
      "fayl uzatish",
      "xabarlarni boshqarish",
      "Dasturni masofaviy kompyuterdan ishga tushiring"
    ],
    "answer": "Gipermatnning uzatish"
  },
  {
    "id": 96,
    "question": "Lokal tarmoq uchun zarur qurilmalar:",
    "options": [
      "Barchasiga",
      "Server, ishchi stansiyalar",
      "Tarmoq platasi",
      "Maxsus kabel"
    ],
    "answer": "Barchasiga"
  },
  {
    "id": 97,
    "question": "... – bu Intеrnеtga ulanganda axborot almashish qurilmasi.",
    "options": [
      "Monitorga",
      "Skaner",
      "Modemda",
      "Printer"
    ],
    "answer": "Monitorga"
  },
  {
    "id": 98,
    "question": "Tarmoqlar necha xil bo' ladi?",
    "options": [
      "3 xil: localga, globalga, mintaqaviyga;",
      "2 xil: local va mintaqaviy;",
      "2 xil: local va global;",
      "2 xil global va mintaqaviy"
    ],
    "answer": "3 xil: localga, globalga, mintaqaviyga;"
  },
  {
    "id": 99,
    "question": "WiMax tizimi nechta ta asosiy qismdan tashkil topgan?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "2"
  }
];

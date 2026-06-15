// Operatsion tizimlar
const test4Data = [
  {
    "id": 1,
    "question": "Inson bilan hisoblash mashinasi orasidagi muloqotini ta'minlash qanday dastur deyiladi?",
    "options": [
      "Operatsion tizimlarning",
      "Qobiq dasturlarda",
      "Dasturlash tizimlarda",
      "Texnik tizimlarda"
    ],
    "answer": "Operatsion tizimlarning"
  },
  {
    "id": 2,
    "question": "BIOS dasturini qaysi firma ishlab chiqargan?",
    "options": [
      "Americon Megetrands (AMI)",
      "Germaiya Megetrands (GMI)",
      "Singapur Megetrinds (SMI)",
      "Yaponiya Megatrends (YMI)"
    ],
    "answer": "Americon Megetrands (AMI)"
  },
  {
    "id": 3,
    "question": "Kompyuterning turli texnik qismlari orasidagi o'zaro bog'lanishi nima deb ataladi?",
    "options": [
      "Apparatning interfeysi",
      "Apparat-dasturiy interfeys",
      "Foydalanuvchi interfeysi",
      "Dasturiy interfeys"
    ],
    "answer": "Apparatning interfeysi"
  },
  {
    "id": 4,
    "question": "RAM(Random Access Memory) qanday xotira?",
    "options": [
      "Tezkor xotiraga",
      "Tashki xotira",
      "Kesh xotirada",
      "Vinchester xotira"
    ],
    "answer": "Tezkor xotiraga"
  },
  {
    "id": 5,
    "question": "Flesh(ingl. flash)ka qanday xotira?",
    "options": [
      "Tashki xotiraga",
      "Vinchester",
      "Kesh xotira",
      "Operatv xotira"
    ],
    "answer": "Tashki xotiraga"
  },
  {
    "id": 6,
    "question": "MsDOS da *.txt kengaytmali fayl ichidagi ma'lumotni ko'rish buyrig’i?",
    "options": [
      "Type faylning",
      "Md fayldan",
      "Rd faylni",
      "Edit fayl"
    ],
    "answer": "Type faylning"
  },
  {
    "id": 7,
    "question": "MsDOS da Papka(katalog) va fayllar ro'yhatini ekranga chikarish buyrugi?",
    "options": [
      "Dir",
      "Md",
      "Rd",
      "Type"
    ],
    "answer": "Dir"
  },
  {
    "id": 8,
    "question": "MS DOS dastlab necha Kbayt xotiraga ega bo'lgan kompyuterlarga mo'ljallangan?",
    "options": [
      "64 Kbayt",
      "256 Kbayt",
      "128 Kbayt",
      "512 Kbayt"
    ],
    "answer": "64 Kbayt"
  },
  {
    "id": 9,
    "question": "MS-DOS operatsion tizimida fayl yaratish buyrugi?",
    "options": [
      "Copy con",
      "Md",
      "Copy com",
      "Rd"
    ],
    "answer": "Copy con"
  },
  {
    "id": 10,
    "question": "Operatsion sistema nechta resursga ega?",
    "options": [
      "2 ta",
      "3 ta",
      "4 ta",
      "5 ta"
    ],
    "answer": "2 ta"
  },
  {
    "id": 11,
    "question": "Total commander dasturida katalog(Папка) yaratish tugmachasi?",
    "options": [
      "F7",
      "F9",
      "F12",
      "F10"
    ],
    "answer": "F7"
  },
  {
    "id": 12,
    "question": "Total commander dasturida katalog yoki faylni nusxasini ko'chirib(Copy) olish tugmachasi?",
    "options": [
      "F5",
      "F6",
      "F7",
      "F10"
    ],
    "answer": "F5"
  },
  {
    "id": 13,
    "question": "Total commander dasturida katalog yoki faylni nusxasini o'chirish(Удаление) tugmachasi?",
    "options": [
      "F8",
      "F9",
      "F11",
      "F10"
    ],
    "answer": "F8"
  },
  {
    "id": 14,
    "question": "Windows commander dasturida faylni nusxasini arhivlab ko'chirib(Copy) olish tugmachasi?",
    "options": [
      "Alt+F5",
      "Alt+F6",
      "Alt+F7",
      "Alt+F8"
    ],
    "answer": "Alt+F5"
  },
  {
    "id": 15,
    "question": "Qobiq dasturlarda matnli faylni tahrirlash(Edit) tugmachasi?",
    "options": [
      "F4",
      "F9",
      "F7",
      "F5"
    ],
    "answer": "F4"
  },
  {
    "id": 16,
    "question": "Qobiq dasturlarda matnli faylni ichidagi(type) ma'lumotni ko'rish tugmachasi?",
    "options": [
      "F3",
      "F7",
      "F5",
      "F4"
    ],
    "answer": "F3"
  },
  {
    "id": 17,
    "question": "Apparat qismlari va dasturlar orasidagi o'zaro bog'lanishi nima deb ataladi?",
    "options": [
      "Apparat-dasturiyning interfeys",
      "Dasturiy interfeysdan",
      "Foydalanuvchi interfeysida",
      "Apparat interfeysi"
    ],
    "answer": "Apparat-dasturiyning interfeys"
  },
  {
    "id": 18,
    "question": "ROM(Read Only Memory qanday xotira?",
    "options": [
      "Doimiy xotiraga",
      "Tashki xotira",
      "Vinchester xotirasida",
      "Kesh xotira"
    ],
    "answer": "Doimiy xotiraga"
  },
  {
    "id": 19,
    "question": "MsDOS da D-diskdagi faylni C-disk kochirib o'tish amali qaysi javobda to'g'ri yozilgan?",
    "options": [
      "Copy con d:\\fff.txt c:\\",
      "Copy d:/fff.txt c:/",
      "Copy d:\\fff.txt c:\\",
      "Copy con d:/fff.txt c:/"
    ],
    "answer": "Copy con d:\\fff.txt c:\\"
  },
  {
    "id": 20,
    "question": "MsDOS da *.txt kengaytmali fayl ichidagi ma'lumotni tahrirlash buyrigi?",
    "options": [
      "Edit",
      "Md",
      "Rd",
      "Type"
    ],
    "answer": "Edit"
  },
  {
    "id": 21,
    "question": "MS-DOS3.3 versiyasi nechanchi yilda paydo bo'lgan?",
    "options": [
      "1987",
      "1989",
      "1991",
      "1995"
    ],
    "answer": "1987"
  },
  {
    "id": 22,
    "question": "\"Microsoft Disk Operation System\" nechanchi yilda paydo bo'lgan?",
    "options": [
      "1981",
      "1987",
      "1989",
      "1985"
    ],
    "answer": "1981"
  },
  {
    "id": 23,
    "question": "Papka bilan Fayl qanday farqlanadi?",
    "options": [
      "Papkaning kengaytma yo'q, Faylda kengaytma bor",
      "Papkada *.txt kengatma bor, Faylda kengaytma yo'q",
      "Papkada kengaytma bor, Faylda kengaytma yo'q",
      "Papkani formati bor, Faylni formati yo'q"
    ],
    "answer": "Papkaning kengaytma yo'q, Faylda kengaytma bor"
  },
  {
    "id": 24,
    "question": "Kompyuterning asosiy texnik qismlari va qo'shimcha (atrof) qurilmalari qanday ta'minot?",
    "options": [
      "Apparat ta'minotining",
      "Foydalanuvchi ta'minoti",
      "Dasturiy ta'minoti",
      "Tizimli ta'minoti"
    ],
    "answer": "Apparat ta'minotining"
  },
  {
    "id": 25,
    "question": "Insonning dastur bilan va dasturni inson bilan o'zaro muloqoti qanday interfeys deyiladi?",
    "options": [
      "Foydalanuvchi interfeysining",
      "Dasturiy interfeysi",
      "Apparat interfeysi",
      "Tizimli interfeysi"
    ],
    "answer": "Foydalanuvchi interfeysining"
  },
  {
    "id": 26,
    "question": "Kompyuter dasturlarlari orasidagi o'zaro bog'lanishi nima deb ataladi?",
    "options": [
      "Dasturiy interfeysga",
      "Apparat-dasturiy interfeys",
      "Foydalanuvchi interfeysi",
      "Apparat interfeysi"
    ],
    "answer": "Dasturiy interfeysga"
  },
  {
    "id": 27,
    "question": "Hozirgi zamon tezkor xotirasi nomi?",
    "options": [
      "DDR3",
      "DDP3",
      "DDL3",
      "DDH3"
    ],
    "answer": "DDR3"
  },
  {
    "id": 28,
    "question": "MsDOS da katologni o'chirish buyrigi?",
    "options": [
      "Rd",
      "Md",
      "Type",
      "Edit"
    ],
    "answer": "Rd"
  },
  {
    "id": 29,
    "question": "MsDOSda fakat fayllar ro'yhatini chikarish buyrugi?",
    "options": [
      "Dir *.*",
      "Dir\\w",
      "Dir/w",
      "Dir-w"
    ],
    "answer": "Dir *.*"
  },
  {
    "id": 30,
    "question": "MsDOSda papka va fayllar ro'yhatini ustun ko'rinishida ekranda chikarish buyrugi?",
    "options": [
      "Dir\\w",
      "Dir *.*",
      "Dir/w",
      "Dir-w"
    ],
    "answer": "Dir\\w"
  },
  {
    "id": 31,
    "question": "Axbobrot o'lchov birligida Klbaytdan keyin qaysi o'lchov birligi keladi?",
    "options": [
      "Mgbayt birlining",
      "Klbayt birligini",
      "Bayt birligini",
      "Bit birligi"
    ],
    "answer": "Mgbayt birlining"
  },
  {
    "id": 32,
    "question": "Kompyuter dasturlarlari orasidagi o'zaro bog'lanishi nima deb ataladi?",
    "options": [
      "Dasturiy interfeysga",
      "Apparat-dasturiy interfeys",
      "Foydalanuvchi interfeysi",
      "Apparat interfeysi"
    ],
    "answer": "Dasturiy interfeysga"
  },
  {
    "id": 33,
    "question": "MsDOS da Faylni o'chirish buyrigi?",
    "options": [
      "Del",
      "Md",
      "Rd",
      "Edit"
    ],
    "answer": "Del"
  },
  {
    "id": 34,
    "question": "Fayl yaratish buyrugi?",
    "options": [
      "Copy con",
      "Copi con",
      "Copy com",
      "Copy can"
    ],
    "answer": "Copy con"
  },
  {
    "id": 35,
    "question": "\"DOS-Microsoft Disk Operation System\" necha hajmdagi kompyuterlarga mo'ljallangan?",
    "options": [
      "64 Kbayt",
      "256 Kbayt",
      "128 Kbayt",
      "512 Kbayt"
    ],
    "answer": "64 Kbayt"
  },
  {
    "id": 36,
    "question": "\"Microsoft Disk Operation System\" daslab necha hajmda bo'lgan?",
    "options": [
      "8 Kbayt",
      "128 Kbayt",
      "32 Kbayt",
      "512 Kbayt"
    ],
    "answer": "8 Kbayt"
  },
  {
    "id": 37,
    "question": "Fayl nomi kengaytmalari asosida assotsiatsiyalarni ko'rsatish yoki o'zgartish biyrugi?",
    "options": [
      "ASSOC",
      "ATTRIB",
      "BREAK",
      "BCDEDIT"
    ],
    "answer": "ASSOC"
  },
  {
    "id": 38,
    "question": "Fayl atributlarini ko'rsatish va o'zgartirish buyrugi?",
    "options": [
      "ATTRIB",
      "ASSOC",
      "BREAK",
      "BCDEDIT"
    ],
    "answer": "ATTRIB"
  },
  {
    "id": 39,
    "question": "Qobiq dasturlarda katalog(Папка) yoki fayldan nusxa olish?",
    "options": [
      "F5",
      "F6",
      "F7",
      "F10"
    ],
    "answer": "F5"
  },
  {
    "id": 40,
    "question": "Ekranni tozalash buyrugi?",
    "options": [
      "Cls",
      "Del",
      "Edit",
      "Type"
    ],
    "answer": "Cls"
  },
  {
    "id": 41,
    "question": "MsDOS da fayllarni solishtirish buyrugi?",
    "options": [
      "FC",
      "RD",
      "EDIT",
      "TYPE"
    ],
    "answer": "FC"
  },
  {
    "id": 42,
    "question": "MsDOS da *.rtf kengaytmali fayl ichidagi ma'lumotni tahrirlash buyrigi?",
    "options": [
      "Edit faylning ichida",
      "Md faylni",
      "Rd",
      "Type"
    ],
    "answer": "Edit faylning ichida"
  },
  {
    "id": 43,
    "question": "1987 yilda MS-DOSning nechanchi versiyasi paydo bo'lgan?",
    "options": [
      "MS-DOS3.3",
      "MS-DOS3.1",
      "MS-DOS3.2",
      "MS-DOS3.0"
    ],
    "answer": "MS-DOS3.3"
  },
  {
    "id": 44,
    "question": "MS-DOS3.3 versiyasi necha dyumli disk bilan ishlagan?",
    "options": [
      "3,5 dyum",
      "4,4 dyum",
      "5,5 dyum",
      "4,5 dyum"
    ],
    "answer": "3,5 dyum"
  },
  {
    "id": 45,
    "question": "MS-DOS3.3 versiyasi necha MgBaytli disk bilan ishlagan?",
    "options": [
      "1,44 Mgbayt",
      "3,5 Mgbayt",
      "2,35 Mgbayt",
      "1,56 Mgbayt"
    ],
    "answer": "1,44 Mgbayt"
  },
  {
    "id": 46,
    "question": "MSDOSda ekranni tozalash buyrugi?",
    "options": [
      "CLS",
      "CMD",
      "COLOR",
      "COMP"
    ],
    "answer": "CLS"
  },
  {
    "id": 47,
    "question": "\"MD\"-nima?",
    "options": [
      "Papka yaratishga",
      "Fayl yaratish",
      "Fayl tahrirlash",
      "Fayl o'chirish"
    ],
    "answer": "Papka yaratishga"
  },
  {
    "id": 48,
    "question": "\"Copy con\"-nima?",
    "options": [
      "Fayl yaratishga",
      "Papka yaratish",
      "Fayl tahrirlashda",
      "Fayl o'chirish"
    ],
    "answer": "Fayl yaratishga"
  },
  {
    "id": 49,
    "question": "\"Edit\"-nima?",
    "options": [
      "Fayl tahrirlashga",
      "Papka yaratish",
      "Fayl yaratish",
      "Fayl o'chirish"
    ],
    "answer": "Fayl tahrirlashga"
  },
  {
    "id": 50,
    "question": "\"DEL\"-nima?",
    "options": [
      "Fayl o'chirish",
      "Papka yaratish",
      "Fayl yaratishda",
      "Fayl tahrirlash"
    ],
    "answer": "Fayl o'chirish"
  },
  {
    "id": 51,
    "question": "\"Type\"-nima?",
    "options": [
      "Faylning ichidagi matni ko'rish",
      "Fayldan nusxa olish",
      "Fayl nomini o'zgartirish",
      "Papkani o'chirish"
    ],
    "answer": "Faylning ichidagi matni ko'rish"
  },
  {
    "id": 52,
    "question": "\"COPY\"-nima?",
    "options": [
      "Faylga nusxa olish",
      "Fayl ichidagi matni ko'rish",
      "Fayl nomini o'zgartirish",
      "Papkani o'chirish"
    ],
    "answer": "Faylga nusxa olish"
  },
  {
    "id": 53,
    "question": "\"REN\"-nima?",
    "options": [
      "Fayl nomining o'zgartirish",
      "Fayl ichidagi matni ko'rish",
      "Fayldan nusxa olish",
      "Papkani o'chirish"
    ],
    "answer": "Fayl nomining o'zgartirish"
  },
  {
    "id": 54,
    "question": "\"RD\"-nima?",
    "options": [
      "Papkaning o'chirish",
      "Fayl ichidagi matni ko'rish",
      "Fayldan nusxa olish",
      "Fayl nomini o'zgartirish"
    ],
    "answer": "Papkaning o'chirish"
  },
  {
    "id": 55,
    "question": "DOS yuklanib bo'lgandan so'ng birinchi qaysi fayl ishga tushadi.",
    "options": [
      "COMMAND.COM",
      "CONFIG.SYS",
      "AUTOXEC.BAT",
      "MSDOS.SYS"
    ],
    "answer": "COMMAND.COM"
  },
  {
    "id": 56,
    "question": "Standart old va fon ranglarini o'rnatadigan buyruq.",
    "options": [
      "Color",
      "Red",
      "Rem",
      "Bleak"
    ],
    "answer": "Color"
  },
  {
    "id": 57,
    "question": "Bir yoki bir nechta faylni boshqa joyga nusxalash?",
    "options": [
      "Copy",
      "Copy con",
      "Md",
      "Rd"
    ],
    "answer": "Copy"
  },
  {
    "id": 58,
    "question": "\"FORMAT\"-nima?",
    "options": [
      "Diskni formatlash",
      "Fayldan formatlash",
      "Diskni tahrirlash",
      "Papkani formatlash"
    ],
    "answer": "Diskni formatlash"
  },
  {
    "id": 59,
    "question": "DOS buyruqlari haqidagi yordam ma'lumotlarini ko'rsatadigan buyruq?",
    "options": [
      "Cls",
      "Help",
      "Edit",
      "Type"
    ],
    "answer": "Cls"
  },
  {
    "id": 60,
    "question": "\"CLS\"-nima?",
    "options": [
      "Ekranning tozalash",
      "Fayldan nusxa olish",
      "Fayl nomini o'zgartirish",
      "Papkani o'chirish"
    ],
    "answer": "Ekranning tozalash"
  },
  {
    "id": 61,
    "question": "Ommaviy ish faylining bajarilishini to'xtatib turadi va xabarni ko'rsatadigan buyruq.",
    "options": [
      "Pause",
      "Help",
      "Edit",
      "Type"
    ],
    "answer": "Pause"
  },
  {
    "id": 62,
    "question": "Matn fayli chop etish buyrugi?",
    "options": [
      "Print",
      "Edit",
      "Ren",
      "Type"
    ],
    "answer": "Print"
  },
  {
    "id": 63,
    "question": "Kompyuterning barcha qurilmalarini o'zaro ishlashini va ularni ishlatishga foydalanuvchilarga ruxsat beruvchi dasturlar to'plami?",
    "options": [
      "Operatsion tizimining",
      "Fayl siquvchi dastur",
      "Floppi – CD, DVD, HDD;",
      "Drayver"
    ],
    "answer": "Operatsion tizimining"
  },
  {
    "id": 64,
    "question": "Kompyuter qurilmalariga xizmat ko'rsatuvchi darsturlar qanday nomlanadi?",
    "options": [
      "Drayverga",
      "Operatsion tizim",
      "Fayl siquvchi dastur",
      "Floppi – CD, DVD, HDD;"
    ],
    "answer": "Drayverga"
  },
  {
    "id": 65,
    "question": "Arxivlovchi-dastur bu?",
    "options": [
      "Faylning siquvchi dastur",
      "Operatsion tizim",
      "Floppi – CD, DVD, HDD;",
      "Faylni saqlovchi dastur"
    ],
    "answer": "Faylning siquvchi dastur"
  },
  {
    "id": 66,
    "question": "Quyidagi axborot tashuvchi disklarni hajmi bo'yicha o'sib borish tartibida ko'rsatilgan variantni tanlang?",
    "options": [
      "Floppiga – CD, DVD, HDD",
      "Floppi – HDD, DVD, CD",
      "Fayl siquvchi dastur",
      "Drayver"
    ],
    "answer": "Floppiga – CD, DVD, HDD"
  },
  {
    "id": 67,
    "question": "Axborotlarni quyida keltirilgan usullardan qaysi biri yordamida bir kompyuterdan ikkinchisiga uzutib bo'lmaydi?",
    "options": [
      "Elektr manbaaga simlar orqali",
      "Kompyuterni lokal tarmoqqa ulash",
      "Administrator",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Elektr manbaaga simlar orqali"
  },
  {
    "id": 68,
    "question": "Operatsion tizim va kompyuter funktsiyalaridan foydalanish xamda ularni boshqarish bo'yicha to'liq huquqga ega bo'lgan foydalanuvchini turini ko'rsating?",
    "options": [
      "Administratorga",
      "Elektr manbaa simlari orqali",
      "Kompyuterni lokal tarmoqqa ulash",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Administratorga"
  },
  {
    "id": 69,
    "question": "Tarmoq platasi (adapteri) nima uchun ishlatiladi?",
    "options": [
      "Kompyuterning lokal tarmoqqa ulash",
      "Elektr manbaa simlari orqali",
      "Administrator",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Kompyuterning lokal tarmoqqa ulash"
  },
  {
    "id": 70,
    "question": "Faqatgina o'zining qayd mahlumoti sozlashlarini o'zgartirish huquqiga ega bo'lgan, ammo dasturlarni o'rnatish va operatsion tizim funktsiyalarini sozlash bo'yicha cheklovlari mavjud bo'lgan foydalanuvchi turini ko'rsating?",
    "options": [
      "Oddiy foydalanuvchining",
      "Elektr manbaa simlari orqali",
      "Mehmon foydalanuvchi",
      "Administrator"
    ],
    "answer": "Oddiy foydalanuvchining"
  },
  {
    "id": 71,
    "question": "Tizimga parolsiz kirish huquqi mavjud, ammo kompyuter va operatsion tizimni boshqarish bo'yicha hech qanday imkoniyatga ega bo'lmagan foydalanuvchi turini ko'rsating?",
    "options": [
      "Mehmon foydalanuvchining",
      "Login va parol",
      "Administrator",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Mehmon foydalanuvchining"
  },
  {
    "id": 72,
    "question": "Tizimga kirish uchun har bir foydalanuvchidan qanday mahlumotlar kiritish talab qilinadi?",
    "options": [
      "Login va parolga",
      "Mehmon foydalanuvchi",
      "Administrator",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Login va parolga"
  },
  {
    "id": 73,
    "question": "Tizimga kirishda foydalanuvchining logini va paroli noto'g'ri kiritilsa qanday jarayon sodir bo'ladi?",
    "options": [
      "Login va parolning qaytadan kiritish so'raladi",
      "Login va parolni qaytadan kiritish so'ralmaydi",
      "Loginni qaytadan kiritish so'raladi",
      "Parolni qaytadan kiritish so'raladi"
    ],
    "answer": "Login va parolning qaytadan kiritish so'raladi"
  },
  {
    "id": 74,
    "question": "Tizimga kirishda foydalanuvchining logini va paroli to'g'ri kiritilsa qanday jarayon sodir bo'ladi?",
    "options": [
      "Tizimga yuklanadi va ekranda ish stoli tasviri paydo bo'ladi",
      "Kompyuterni xotirasiga dasturlarning joriy holati yozib olinadi",
      "Loginni qaytadan kiritish so'raladi",
      "Tizim yuklanadi va ekranda ish stoli tasviri paydo bo'lmaydi"
    ],
    "answer": "Tizimga yuklanadi va ekranda ish stoli tasviri paydo bo'ladi"
  },
  {
    "id": 75,
    "question": "Kompyuter kutish rejimiga o'tganda qanday jarayon sodir bo'ladi?",
    "options": [
      "Kompyuterning xotirasiga dasturlarning joriy holati yozib olinadi, ventilyatorlar o'chiriladi va kompyuter elektr manbani tejash rejimiga o'tadi",
      "Tizim yuklanadi va ekranda ish stoli tasviri paydo bo'ladi",
      "Loginni qaytadan kiritish so'raladi",
      "Tizim yuklanadi va ekranda ish stoli tasviri paydo bo'lmaydi"
    ],
    "answer": "Kompyuterning xotirasiga dasturlarning joriy holati yozib olinadi, ventilyatorlar o'chiriladi va kompyuter elektr manbani tejash rejimiga o'tadi"
  },
  {
    "id": 76,
    "question": "Nomi, kengaytmasi va hajmiga ega bo'lgan u yoki bu turdagi axborotlarni o'zida jamlagan obhekt qanday nomlanadi?",
    "options": [
      "Faylga",
      "Dasturda",
      "Papkada",
      "Yorliq"
    ],
    "answer": "Faylga"
  },
  {
    "id": 77,
    "question": "O'zining mos belgisiga va nomiga ega, biror dastur yoki papkaga bo'lgan murojatni amalga oshiruvchi obhekt qanday nomlanadi?",
    "options": [
      "Yorliqga",
      "Faylda",
      "Dastur",
      "Papkada"
    ],
    "answer": "Yorliqga"
  },
  {
    "id": 78,
    "question": "Diskda o'z nomiga ega bo'lgan va o'zida turli fayl obhektlarini va yorliqlarni jamlagan obhekt qanday nomlanadi?",
    "options": [
      "Papkaga",
      "Faylda",
      "Dasturda",
      "Yorliqda"
    ],
    "answer": "Papkaga"
  },
  {
    "id": 79,
    "question": "Bir gurux fayllar va papkalarni ketma-ket belgilash uchun klaviaturaning qaysi tugmasidan foydalaniladi?",
    "options": [
      "Shiftga",
      "Ctrl",
      "Ctrl+c",
      "Ctrl+v"
    ],
    "answer": "Shiftga"
  },
  {
    "id": 80,
    "question": "Fayllar va papkalarni ixtiyoriy tartibda belgilash uchun klaviaturaning qaysi tugmasidan foydalaniladi?",
    "options": [
      "Ctrl",
      "Shift",
      "Ctrl+c",
      "Ctrl+v"
    ],
    "answer": "Ctrl"
  },
  {
    "id": 81,
    "question": "Qaysi tugmalar birikmasi yordamida almashish buferiga obhektlarning nusxasi olinadi?",
    "options": [
      "Ctrl+c",
      "Shift",
      "Ctrl",
      "Ctrl+v"
    ],
    "answer": "Ctrl+c"
  },
  {
    "id": 82,
    "question": "Qaysi tugmalar birikmasi yordamida obhektlarning nusxasi almashish buferidan tanlangan papkaga qo'yiladi?",
    "options": [
      "Ctrl+v",
      "Shift",
      "Ctrl",
      "Ctrl+c"
    ],
    "answer": "Ctrl+v"
  },
  {
    "id": 83,
    "question": "Qanday amal yordamida biror fayl yoki papkani savatga (korzinaga) jo'natmasdan butunlay o'chirish mumkin?",
    "options": [
      "CLS",
      "Shift+delete",
      "Delete",
      "Удалить"
    ],
    "answer": "CLS"
  },
  {
    "id": 84,
    "question": "Qobiq dasturlarda faylni izlash?",
    "options": [
      "Alt+F7",
      "Alt+F8",
      "Alt+F9",
      "Ctrl+F10"
    ],
    "answer": "Alt+F7"
  },
  {
    "id": 85,
    "question": "*.doc kengaytmali fayl qaysi dastur tizimiga tegishli?",
    "options": [
      "Word",
      "Excel",
      "PowerPoint",
      "Access"
    ],
    "answer": "Word"
  },
  {
    "id": 86,
    "question": "*.xls kengaytmali fayl qaysi dastur tizimiga tegishli?",
    "options": [
      "Excel",
      "Word",
      "PowerPoint",
      "Access"
    ],
    "answer": "Excel"
  },
  {
    "id": 87,
    "question": "*.ppt kengaytmali fayl qaysi dastur tizimiga tegishli?",
    "options": [
      "PowerPoint",
      "Word",
      "Excel",
      "Access"
    ],
    "answer": "PowerPoint"
  }
];

// Milliy qonunchilik testlari
const test3Data = [
  {
    "id": 1,
    "question": "Inson bilan hisoblash mashinasi orasidagi muloqotini ta'minlash qanday dastur deyiladi?",
    "options": [
      "Operatsion tizimlar",
      "Qobiq dasturlar",
      "Dasturlash tizimlar",
      "Texnik tizimlar"
    ],
    "answer": "Operatsion tizimlar"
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
      "Apparat interfeysi",
      "Apparat-dasturiy interfeys",
      "Foydalanuvchi interfeysi",
      "Dasturiy interfeys"
    ],
    "answer": "Apparat interfeysi"
  },
  {
    "id": 4,
    "question": "RAM(Random Access Memory) qanday xotira?",
    "options": [
      "Tezkor xotira",
      "Tashki xotira",
      "Kesh xotira",
      "Vinchester xotira"
    ],
    "answer": "Tezkor xotira"
  },
  {
    "id": 5,
    "question": "Flesh(ingl. flash)ka qanday xotira?",
    "options": [
      "Tashki xotira",
      "Vinchester",
      "Kesh xotira",
      "Operatv xotira"
    ],
    "answer": "Tashki xotira"
  },
  {
    "id": 6,
    "question": "MsDOS da *.txt kengaytmali fayl ichidagi ma'lumotni ko'rish buyrigi?",
    "options": [
      "Type",
      "Md",
      "Rd",
      "Edit"
    ],
    "answer": "Type"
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
      "32 Kbayt",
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
      "1 ta",
      "5 ta"
    ],
    "answer": "2 ta"
  },
  {
    "id": 11,
    "question": "Total commander dasturida katalog(Папка) yaratish tugmachasi?",
    "options": [
      "F7",
      "F6",
      "F5",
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
      "F7",
      "F5",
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
      "Alt+F4"
    ],
    "answer": "Alt+F5"
  },
  {
    "id": 15,
    "question": "Qobiq dasturlarda matnli faylni tahrirlash(Edit) tugmachasi?",
    "options": [
      "F4",
      "F3",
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
      "Apparat-dasturiy interfeys",
      "Dasturiy interfeys",
      "Foydalanuvchi interfeysi",
      "Apparat interfeysi"
    ],
    "answer": "Apparat-dasturiy interfeys"
  },
  {
    "id": 18,
    "question": "ROM(Read Only Memory qanday xotira?",
    "options": [
      "Doimiy xotira",
      "Tashki xotira",
      "Vinchester xotirasi",
      "Kesh xotira"
    ],
    "answer": "Doimiy xotira"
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
      "1979",
      "1981",
      "1985"
    ],
    "answer": "1987"
  },
  {
    "id": 22,
    "question": "\"Microsoft Disk Operation System\" nechanchi yilda paydo bo'lgan?",
    "options": [
      "1981",
      "1987",
      "1979",
      "1985"
    ],
    "answer": "1981"
  },
  {
    "id": 23,
    "question": "Papka bilan Fayl qanday farqlanadi?",
    "options": [
      "Papkada kengaytma yo'q, Faylda kengaytma bor",
      "Papkada *.txt kengatma bor, Faylda kengaytma yo'q",
      "Papkada kengaytma bor, Faylda kengaytma yo'q",
      "Papkani formati bor, Faylni formati yo'q"
    ],
    "answer": "Papkada kengaytma yo'q, Faylda kengaytma bor"
  },
  {
    "id": 24,
    "question": "Kompyuterning asosiy texnik qismlari va qo'shimcha (atrof) qurilmalari qanday ta'minot?",
    "options": [
      "Apparat ta'minoti",
      "Foydalanuvchi ta'minoti",
      "Dasturiy ta'minoti",
      "Tizimli ta'minoti"
    ],
    "answer": "Apparat ta'minoti"
  },
  {
    "id": 25,
    "question": "Insonning dastur bilan va dasturni inson bilan o'zaro muloqoti qanday interfeys deyiladi?",
    "options": [
      "Foydalanuvchi interfeysi",
      "Dasturiy interfeysi",
      "Apparat interfeysi",
      "Tizimli interfeysi"
    ],
    "answer": "Foydalanuvchi interfeysi"
  },
  {
    "id": 26,
    "question": "Kompyuter dasturlarlari orasidagi o'zaro bog'lanishi nima deb ataladi?",
    "options": [
      "Dasturiy interfeys",
      "Apparat-dasturiy interfeys",
      "Foydalanuvchi interfeysi",
      "Apparat interfeysi"
    ],
    "answer": "Dasturiy interfeys"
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
      "Mgbayt",
      "Klbayt",
      "Bayt",
      "Bit"
    ],
    "answer": "Mgbayt"
  },
  {
    "id": 32,
    "question": "Kompyuter dasturlarlari orasidagi o'zaro bog'lanishi nima deb ataladi?",
    "options": [
      "Dasturiy interfeys",
      "Apparat-dasturiy interfeys",
      "Foydalanuvchi interfeysi",
      "Apparat interfeysi"
    ],
    "answer": "Dasturiy interfeys"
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
      "32 Kbayt",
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
    "question": "C-diskdagi faylni E-disk ko'chirib o'tish amali qaysi javobda to'g'ri berilgan?",
    "options": [
      "copy c:\\fff.txt e:\\",
      "copy c:/fff.txt e:/",
      "copy con c:\\fff.txt e:\\",
      "copy con c:/fff.txt e:/"
    ],
    "answer": "copy c:\\fff.txt e:\\"
  },
  {
    "id": 43,
    "question": "MsDOS da *.rtf kengaytmali fayl ichidagi ma'lumotni tahrirlash buyrigi?",
    "options": [
      "Edit",
      "Md",
      "Rd",
      "Type"
    ],
    "answer": "Edit"
  },
  {
    "id": 44,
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
    "id": 45,
    "question": "MS-DOS3.3 versiyasi necha dyumli disk bilan ishlagan?",
    "options": [
      "3,5 dyum",
      "1,4 dyum",
      "2,5 dyum",
      "4,5 dyum"
    ],
    "answer": "3,5 dyum"
  },
  {
    "id": 46,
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
    "id": 47,
    "question": "Boshlang'ichni boshqarish uchun yuklash ma'lumotlar bazasida xususiyatlarni o'rnatish va yuklash buyrugi?",
    "options": [
      "BCDEDIT",
      "ASSOC",
      "ATTRIB",
      "BREAK"
    ],
    "answer": "BCDEDIT"
  },
  {
    "id": 48,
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
    "id": 49,
    "question": "Ikki fayl yoki ikkita fayl to'plamining mazmunini solishtirish buyrugi?",
    "options": [
      "COMP",
      "CMD",
      "CLS",
      "COLOR"
    ],
    "answer": "COMP"
  },
  {
    "id": 50,
    "question": "\"MD\"-nima?",
    "options": [
      "Papka yaratish",
      "Fayl yaratish",
      "Fayl tahrirlash",
      "Fayl o'chirish"
    ],
    "answer": "Papka yaratish"
  },
  {
    "id": 51,
    "question": "\"Copy con\"-nima?",
    "options": [
      "Fayl yaratish",
      "Papka yaratish",
      "Fayl tahrirlash",
      "Fayl o'chirish"
    ],
    "answer": "Fayl yaratish"
  },
  {
    "id": 52,
    "question": "\"Edit\"-nima?",
    "options": [
      "Fayl tahrirlash",
      "Papka yaratish",
      "Fayl yaratish",
      "Fayl o'chirish"
    ],
    "answer": "Fayl tahrirlash"
  },
  {
    "id": 53,
    "question": "\"DEL\"-nima?",
    "options": [
      "Fayl o'chirish",
      "Papka yaratish",
      "Fayl yaratish",
      "Fayl tahrirlash"
    ],
    "answer": "Fayl o'chirish"
  },
  {
    "id": 54,
    "question": "\"Type\"-nima?",
    "options": [
      "Fayl ichidagi matni ko'rish",
      "Fayldan nusxa olish",
      "Fayl nomini o'zgartirish",
      "Papkani o'chirish"
    ],
    "answer": "Fayl ichidagi matni ko'rish"
  },
  {
    "id": 55,
    "question": "\"COPY\"-nima?",
    "options": [
      "Fayldan nusxa olish",
      "Fayl ichidagi matni ko'rish",
      "Fayl nomini o'zgartirish",
      "Papkani o'chirish"
    ],
    "answer": "Fayldan nusxa olish"
  },
  {
    "id": 56,
    "question": "\"REN\"-nima?",
    "options": [
      "Fayl nomini o'zgartirish",
      "Fayl ichidagi matni ko'rish",
      "Fayldan nusxa olish",
      "Papkani o'chirish"
    ],
    "answer": "Fayl nomini o'zgartirish"
  },
  {
    "id": 57,
    "question": "\"RD\"-nima?",
    "options": [
      "Papkani o'chirish",
      "Fayl ichidagi matni ko'rish",
      "Fayldan nusxa olish",
      "Fayl nomini o'zgartirish"
    ],
    "answer": "Papkani o'chirish"
  },
  {
    "id": 58,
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
    "id": 59,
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
    "id": 60,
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
    "id": 61,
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
    "id": 62,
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
    "id": 63,
    "question": "\"CLS\"-nima?",
    "options": [
      "Ekranni tozalash",
      "Fayldan nusxa olish",
      "Fayl nomini o'zgartirish",
      "Papkani o'chirish"
    ],
    "answer": "Ekranni tozalash"
  },
  {
    "id": 64,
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
    "id": 65,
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
    "id": 66,
    "question": "DOS da diskdan nusxa olsih buyrugi?",
    "options": [
      "DISKCOPY",
      "DISKCOMP",
      "EDLIN",
      "Typeln"
    ],
    "answer": "DISKCOPY"
  },
  {
    "id": 67,
    "question": "Kompyuterning barcha qurilmalarini o'zaro ishlashini va ularni ishlatishga foydalanuvchilarga ruxsat beruvchi dasturlar to'plami?",
    "options": [
      "Operatsion tizim",
      "Fayl siquvchi dastur",
      "Floppi – CD, DVD, HDD;",
      "Drayver"
    ],
    "answer": "Operatsion tizim"
  },
  {
    "id": 68,
    "question": "Kompyuter qurilmalariga xizmat ko'rsatuvchi darsturlar qanday nomlanadi?",
    "options": [
      "Drayver",
      "Operatsion tizim",
      "Fayl siquvchi dastur",
      "Floppi – CD, DVD, HDD;"
    ],
    "answer": "Drayver"
  },
  {
    "id": 69,
    "question": "Arxivlovchi-dastur bu?",
    "options": [
      "Fayl siquvchi dastur",
      "Operatsion tizim",
      "Floppi – CD, DVD, HDD;",
      "Faylni saqlovchi dastur"
    ],
    "answer": "Fayl siquvchi dastur"
  },
  {
    "id": 70,
    "question": "Quyidagi axborot tashuvchi disklarni hajmi bo'yicha o'sib borish tartibida ko'rsatilgan variantni tanlang?",
    "options": [
      "Floppi – CD, DVD, HDD",
      "Floppi – HDD, DVD, CD",
      "Fayl siquvchi dastur",
      "Drayver"
    ],
    "answer": "Floppi – CD, DVD, HDD"
  },
  {
    "id": 71,
    "question": "Axborotlarni quyida keltirilgan usullardan qaysi biri yordamida bir kompyuterdan ikkinchisiga uzutib bo'lmaydi?",
    "options": [
      "Elektr manbaa simlari orqali",
      "Kompyuterni lokal tarmoqqa ulash",
      "Administrator",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Elektr manbaa simlari orqali"
  },
  {
    "id": 72,
    "question": "Operatsion tizim va kompyuter funktsiyalaridan foydalanish xamda ularni boshqarish bo'yicha to'liq huquqga ega bo'lgan foydalanuvchini turini ko'rsating?",
    "options": [
      "Administrator",
      "Elektr manbaa simlari orqali",
      "Kompyuterni lokal tarmoqqa ulash",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Administrator"
  },
  {
    "id": 73,
    "question": "Tarmoq platasi (adapteri) nima uchun ishlatiladi?",
    "options": [
      "Kompyuterni lokal tarmoqqa ulash",
      "Elektr manbaa simlari orqali",
      "Administrator",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Kompyuterni lokal tarmoqqa ulash"
  },
  {
    "id": 74,
    "question": "Faqatgina o'zining qayd mahlumoti sozlashlarini o'zgartirish huquqiga ega bo'lgan, ammo dasturlarni o'rnatish va operatsion tizim funktsiyalarini sozlash bo'yicha cheklovlari mavjud bo'lgan foydalanuvchi turini ko'rsating?",
    "options": [
      "Oddiy foydalanuvchi",
      "Elektr manbaa simlari orqali",
      "Mehmon foydalanuvchi",
      "Administrator"
    ],
    "answer": "Oddiy foydalanuvchi"
  },
  {
    "id": 75,
    "question": "Tizimga parolsiz kirish huquqi mavjud, ammo kompyuter va operatsion tizimni boshqarish bo'yicha hech qanday imkoniyatga ega bo'lmagan foydalanuvchi turini ko'rsating?",
    "options": [
      "Mehmon foydalanuvchi",
      "Login va parol",
      "Administrator",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Mehmon foydalanuvchi"
  },
  {
    "id": 76,
    "question": "Tizimga kirish uchun har bir foydalanuvchidan qanday mahlumotlar kiritish talab qilinadi?",
    "options": [
      "Login va parol",
      "Mehmon foydalanuvchi",
      "Administrator",
      "Oddiy foydalanuvchi"
    ],
    "answer": "Login va parol"
  },
  {
    "id": 77,
    "question": "Tizimga kirishda foydalanuvchining logini va paroli noto'g'ri kiritilsa qanday jarayon sodir bo'ladi?",
    "options": [
      "Login va parolni qaytadan kiritish so'raladi",
      "Login va parolni qaytadan kiritish so'ralmaydi",
      "Loginni qaytadan kiritish so'raladi",
      "Parolni qaytadan kiritish so'raladi"
    ],
    "answer": "Login va parolni qaytadan kiritish so'raladi"
  },
  {
    "id": 78,
    "question": "Tizimga kirishda foydalanuvchining logini va paroli to'g'ri kiritilsa qanday jarayon sodir bo'ladi?",
    "options": [
      "Tizim yuklanadi va ekranda ish stoli tasviri paydo bo'ladi",
      "Kompyuterning xotirasiga dasturlarning joriy holati yozib olinadi",
      "Loginni qaytadan kiritish so'raladi",
      "Tizim yuklanadi va ekranda ish stoli tasviri paydo bo'lmaydi"
    ],
    "answer": "Tizim yuklanadi va ekranda ish stoli tasviri paydo bo'ladi"
  },
  {
    "id": 79,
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
    "id": 80,
    "question": "Nomi, kengaytmasi va hajmiga ega bo'lgan u yoki bu turdagi axborotlarni o'zida jamlagan obhekt qanday nomlanadi?",
    "options": [
      "Fayl",
      "Dastur",
      "Papka",
      "Yorliq"
    ],
    "answer": "Fayl"
  },
  {
    "id": 81,
    "question": "O'zining mos belgisiga va nomiga ega, biror dastur yoki papkaga bo'lgan murojatni amalga oshiruvchi obhekt qanday nomlanadi?",
    "options": [
      "Yorliq",
      "Fayl",
      "Dastur",
      "Papka"
    ],
    "answer": "Yorliq"
  },
  {
    "id": 82,
    "question": "Diskda o'z nomiga ega bo'lgan va o'zida turli fayl obhektlarini va yorliqlarni jamlagan obhekt qanday nomlanadi?",
    "options": [
      "Papka",
      "Fayl",
      "Dastur",
      "Yorliq"
    ],
    "answer": "Papka"
  },
  {
    "id": 83,
    "question": "Bir gurux fayllar va papkalarni ketma-ket belgilash uchun klaviaturaning qaysi tugmasidan foydalaniladi?",
    "options": [
      "Shift",
      "Ctrl",
      "Ctrl+c",
      "Ctrl+v"
    ],
    "answer": "Shift"
  },
  {
    "id": 84,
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
    "id": 85,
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
    "id": 86,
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
    "id": 87,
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
    "id": 88,
    "question": "Qobiq dasturlarda faylni izlash?",
    "options": [
      "Alt+F7",
      "Alt+F6",
      "Alt+F5",
      "Ctrl+F5"
    ],
    "answer": "Alt+F7"
  },
  {
    "id": 89,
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
    "id": 90,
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
    "id": 91,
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

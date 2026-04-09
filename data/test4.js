// Milliy qonunchilik testlari
const test4Data = [
  {
    "id": 1,
    "question": "Quyidagilar ichidan eng  katta   axborot  o’lchov  birligini  ko’rsating.",
    "options": [
      "Gigabayt",
      "Bit",
      "Bayt",
      "Megabayt"
    ],
    "answer": "Gigabayt"
  },
  {
    "id": 2,
    "question": "Printer  bu",
    "options": [
      "Chiqarish   qurilmasi",
      "Ma’lumotni  yozish  qurilmasi",
      "Ma’lumotni kiritish    qurilmasi",
      "Ma’lumotni o’qish   qurilmasi"
    ],
    "answer": "Chiqarish   qurilmasi"
  },
  {
    "id": 3,
    "question": "Vinchester   bu---",
    "options": [
      "Qattiq  magnitli  disklarda  axborot saqlovchi qurilma",
      "Egiluvchan  disklarda  ma’lumotlarni   saqlovchi  qurilma",
      "Disketa axborot saqlovchi qurilmalar",
      "Fleshka  axborot saqlovchi qurilmalar"
    ],
    "answer": "Qattiq  magnitli  disklarda  axborot saqlovchi qurilma"
  },
  {
    "id": 4,
    "question": "Atrof  qurilmalariga qaysi  qurilmalar  kiradi.",
    "options": [
      "skaner, printer",
      "monitor, klaviatura",
      "monitor, disk  yurituvchi",
      "klaviatura, monitor"
    ],
    "answer": "skaner, printer"
  },
  {
    "id": 5,
    "question": "Skaner   yordamida  qanday axborotlarni  kiritish  mumkin?",
    "options": [
      "matn, rasm, slayd, grafik, chizma ko’rinishida  ifodalangan  tasvirlarni",
      "Faqat matnli  ma’lumotlar ifodalangan  tasvirlarni qabul qilish uchun ishlatiladi",
      "Audio  ma’lumotlarni o’z ichiga olgan axborotlarni kiritiladi",
      "Video  ma’lumotlar ifodalangan axborotlarni kiritiladi"
    ],
    "answer": "matn, rasm, slayd, grafik, chizma ko’rinishida  ifodalangan  tasvirlarni"
  },
  {
    "id": 6,
    "question": "Fayl    nima?",
    "options": [
      "Dasturlar, hujjatlar, ma’lumotlar  ketma-ketligining  xotirada  biror  nom  bilan  saqlanishi",
      "Ma’lumotlar, xujjatlar , operatsion tizimlar  turlari xotirada  biror  nom  bilan  saqlanishiga",
      "Disk  nomi xotirada  biror  nom  bilan  saqlanishi",
      "Kompyuter  qurilmasi xotirada  biror  nom  bilan  saqlanishi"
    ],
    "answer": "Dasturlar, hujjatlar, ma’lumotlar  ketma-ketligining  xotirada  biror  nom  bilan  saqlanishi"
  },
  {
    "id": 7,
    "question": "WINDOWS so’zining ma’nosini ayting",
    "options": [
      "Oynalar , lavxalar",
      "Dasturlar,  jildlar",
      "Asboblar, fayllar",
      "Diskli  operatsion  sistema"
    ],
    "answer": "Oynalar , lavxalar"
  },
  {
    "id": 8,
    "question": "Microsoft Excel – bu:",
    "options": [
      "elektron jadvallar bilan ishlash dasturi",
      "matn muxarriri bilan ishlash dasturi",
      "ma’lumotlar bazasi bilan ishlash dasturi",
      "elektron pochta bilan ishlash dasturi"
    ],
    "answer": "elektron jadvallar bilan ishlash dasturi"
  },
  {
    "id": 9,
    "question": "Microsoft Excel dasturi yordamida yaratiladigan hujjatlar qanday ataladi?",
    "options": [
      "Ish kitobi",
      "Hisobot",
      "Sayt",
      "Taqdimot"
    ],
    "answer": "Ish kitobi"
  },
  {
    "id": 10,
    "question": "EXCEL  dasturidagi asоsiy menyu nimaga xizmat qiladi?",
    "options": [
      "EXCEL dasturining ko’pgina bu’yruqlarini bajarish uchun",
      "WORD dasturida ishlash uchun qulayliklarni berish  uchun",
      "Jadvalni tuzish va tahrirlash uchun.",
      "Menyu bilan ishlash uchun"
    ],
    "answer": "EXCEL dasturining ko’pgina bu’yruqlarini bajarish uchun"
  },
  {
    "id": 11,
    "question": "EXCEL dasturining ish maydоnida ustunlar qanday belgilangan?",
    "options": [
      "Harflar bilan",
      "Raqamlar bilan",
      "Rasmlar bilan",
      "Belgilar bilan"
    ],
    "answer": "Harflar bilan"
  },
  {
    "id": 12,
    "question": "Elektrоn jadvalga yangi varaq Excel 2010 da qanday qo’shiladi?",
    "options": [
      "«Glavnaya»  menyusida",
      "«Vstavka» menyusi yordamida",
      "«Dizayn» menyusi yordamida",
      "«Vid»menyusida"
    ],
    "answer": "«Glavnaya»  menyusida"
  },
  {
    "id": 13,
    "question": "Kompyuter – bu ...",
    "options": [
      "axborotlar bilan ishlovchi ko’p funksional elektron qurilma",
      "hisob ishlarini bajaruvchi qurilma",
      "barcha turdagi axborotlarni saqlash va qayta ishlash qurilmasi",
      "matnlar bilan ishlovchi qurilma"
    ],
    "answer": "axborotlar bilan ishlovchi ko’p funksional elektron qurilma"
  },
  {
    "id": 14,
    "question": "Kompyuterning asosiy qurilmalarining  to’liq  ro’yxatini ko’rsating",
    "options": [
      "monitor, klaviatura, sistema blok",
      "monitor, qattiq disk, chop etish qurilmasi",
      "skaner, sichqoncha, monitor, chop etish qurilmasi",
      "sichqoncha, tezkor xotira, flesh"
    ],
    "answer": "monitor, klaviatura, sistema blok"
  },
  {
    "id": 15,
    "question": "EXM ning I-avlodga kiritilgan asosiy element…",
    "options": [
      "Elektron lampa",
      "Tranzistor",
      "Integral sxema",
      "Katta integral sxema"
    ],
    "answer": "Elektron lampa"
  },
  {
    "id": 16,
    "question": "Kompyuterning ishlash tezligi birinchi navbatda nimaga bog’liq?",
    "options": [
      "protsessor chastotasiga",
      "elektr toki kuchlanishiga",
      "monitorning o’chamiga",
      "vinchester hajmiga"
    ],
    "answer": "protsessor chastotasiga"
  },
  {
    "id": 17,
    "question": "Microsoft Excel dasturida yangi hujjat yaratilganda, odatda avtomatik ravishda dastur tomonidan unga qanday nom beriladi",
    "options": [
      "Kniga1, Kniga2, ...",
      "Dokument1, Dokument2, …",
      "Excel1, Excel2 …",
      "Prezentatsiya1, Prezentatsiya2, …"
    ],
    "answer": "Kniga1, Kniga2, ..."
  },
  {
    "id": 18,
    "question": "Elektron jadval yacheykalariga qanday turdagi ma’lumotlarni kiritish mumkin?",
    "options": [
      "Matnli, Sonli va Formulali",
      "Faqat Matnli ma’lumotlarni",
      "Aniq formulalar",
      "Sonli ma’lumotlar"
    ],
    "answer": "Matnli, Sonli va Formulali"
  },
  {
    "id": 19,
    "question": "Formulali yacheykalar qanday belgi bilan boshlanadi?",
    "options": [
      "«=» belgisidan va «+» belgisidan",
      "«*» belgisidan va «-» belgisidan",
      "«!» belgisidan va «/» belgisidan",
      "«-» belgisidan va «*» belgisidan"
    ],
    "answer": "«=» belgisidan va «+» belgisidan"
  },
  {
    "id": 20,
    "question": "EXCEL 2010 dasturi fayllarining kengaytmasi?",
    "options": [
      ".xlsx",
      ".docx",
      ".ebx",
      ".xls"
    ],
    "answer": ".xlsx"
  },
  {
    "id": 21,
    "question": "Yacheyka bu ... .",
    "options": [
      "Jadvaldagi manzili ko’rsatiladigan qator va ustun kesishgan joy",
      "Jadvaldagi  birinchi va ikinchi qatorlar oralig’ida joylashgan elemenlardir",
      "Jadvaldagi  ustunlar oralig’ida joylashgan elemenlardir",
      "Jadvaldagi  qator  kesishmasi oralig’ida joylashgan elementdir"
    ],
    "answer": "Jadvaldagi manzili ko’rsatiladigan qator va ustun kesishgan joy"
  },
  {
    "id": 22,
    "question": "L7 deb nomlangan yacheyka manzilini izoh qiling.",
    "options": [
      "L- ustun va 7-qator kesishmasida joylashgan yacheyka",
      "7 ustun va  L -qator kesishmasida joylashgan yacheyka",
      "L ustun va 6-qator kesishmasida joylashgan yacheyka",
      "L qator va 7-ustun kesishmasida joylashgan yacheyka"
    ],
    "answer": "L- ustun va 7-qator kesishmasida joylashgan yacheyka"
  },
  {
    "id": 23,
    "question": "Excelda SRZNACH(A5:A50) funksiyasi nimani hisoblaydi?",
    "options": [
      "A5 dan A50 gacha bo’lgan yacheykalardagi sonli qiymatlarning o’rtacha  qiymatini hisoblaydi",
      "A5 dan A50 gacha bo’lgan yacheykalardagi sonli qiymatlarning  ko’paytmasini hisoblaydi.",
      "A5 dan A50 gacha bo’lgan yacheykalardagi sonli qiymatlardan eng kattasini tanlaydi.",
      "A5 dan A50 gacha bo’lgan yacheykalardagi sonli qiymatlarning  yig’indisini hisoblaydi"
    ],
    "answer": "A5 dan A50 gacha bo’lgan yacheykalardagi sonli qiymatlarning o’rtacha  qiymatini hisoblaydi"
  },
  {
    "id": 24,
    "question": "Excel 2010 da qaysi bo'limda shrift tanlanadi?",
    "options": [
      "\"Glavnaya\"-\"Shrift\"",
      "\"Dannie\"-\"Chislo\"",
      "\"Glavnaya\"-\"Stil\"",
      "\"Fayl\"-\"Shrift\""
    ],
    "answer": "\"Glavnaya\"-\"Shrift\""
  },
  {
    "id": 25,
    "question": "Excel dasturida darajaga ko’tarish amal belgisini ko’rsating?",
    "options": [
      "^",
      "#",
      "*",
      "+"
    ],
    "answer": "^"
  },
  {
    "id": 26,
    "question": "Microsoft Excel dasturida xujjatni saqlash qaysi menyu amallari orqali bajariladi",
    "options": [
      "Fayl menyusidan  Soxranit buyrug’i tanlanadi.",
      "Fayl menyusidan  Sozdat  buyrug’ini tanlanadi",
      "Fayl menyusidan  Pechat  buyrug’i tanlanadi",
      "Vid menyusidan   Sozdat  buyrug’i tanlanadi"
    ],
    "answer": "Fayl menyusidan  Soxranit buyrug’i tanlanadi."
  },
  {
    "id": 27,
    "question": "Excelda formulalar satrida nima ifodalanadi?",
    "options": [
      "Joriy yacheykadagi ma'lumotlar yoki formula",
      "Yacheyka nomi yoki manzili (adresi) ni ifodalanishi",
      "Formula",
      "Fayl nomi"
    ],
    "answer": "Joriy yacheykadagi ma'lumotlar yoki formula"
  },
  {
    "id": 28,
    "question": "Excelda yacheyka manzili(adresi)dagi $ belgi nimani bildiradi?",
    "options": [
      "absolyut manzilni ifodalaydi",
      "nisbiy manzilni ifodalaydi",
      "pul birligini ifodalaydi",
      "Statistik ma’lumotlarni ifodalaydi"
    ],
    "answer": "absolyut manzilni ifodalaydi"
  },
  {
    "id": 29,
    "question": "Yacheyka ichida yozilgan  =AD2015+BB140  ifoda nimani bildiradi?",
    "options": [
      "AD2015 va BB140 manzilli yacheykalarda joylashgan qiymatlar yigindisini formulasi",
      "AD2015 va BB140 manzillardagi yacheykalar ko’paytmani ifodalovchi formulani",
      "AD2015 va BB140 manzillardagi yacheykalarda joylashgan qiymatlarni ifodalovchi formulani",
      "AD2015 va BB140 manzillardagi yacheykalarga murojaatni ifodalovchi formulani"
    ],
    "answer": "AD2015 va BB140 manzilli yacheykalarda joylashgan qiymatlar yigindisini formulasi"
  },
  {
    "id": 30,
    "question": "Noto'g'ri manzilli javobni toping.",
    "options": [
      "2K",
      "$L2",
      "M$10",
      "S"
    ],
    "answer": "2K"
  },
  {
    "id": 31,
    "question": "Ustun kengligini qanday qilib, tez o’zgartirish mumkin?",
    "options": [
      "Ustun o’ng chegarasini  cho’zish оrqali",
      "Ctrl + X klavishini bоsish оrqali",
      "Yacheykani ajratib оlib, Ctrl + V klavishlarni bоsish оrqali",
      "Ustun chegarasida sichqoncha chap tugmasi ikki marta bosish оrqali"
    ],
    "answer": "Ustun o’ng chegarasini  cho’zish оrqali"
  },
  {
    "id": 32,
    "question": "Qatоrni balandligini qanday qilib, tez o’zgartirish mumkin?",
    "options": [
      "Qatоr nоmeri tagidagi quyi chegarani  cho’zish  оrqali",
      "Qatоrni ajratib оlib, F10 va F5 klavishlarini bоsish bilan amalga oshiriladi.",
      "Qatоrni ajratib оlibF4 klavishlarini tanlash orqali  amalga oshiriladi.",
      "Qatоr va ustun chegarani cho’zish оrqali"
    ],
    "answer": "Qatоr nоmeri tagidagi quyi chegarani  cho’zish  оrqali"
  },
  {
    "id": 33,
    "question": "Yacheykani absоlyt manzili qanday belgilanadi?",
    "options": [
      "Yacheyka manzilidagi harf va son оldiga $ belgisi qo’yiladi",
      "Manzilni оldiga hech qanday simvоl qo’yilmaydi",
      "Yacheykani manzilini ko’rsatishdan оldin # belgisi qo’yiladi",
      "Yacheykani manzilini ko’rsatishdan оldin ! belgisi qo’yiladi"
    ],
    "answer": "Yacheyka manzilidagi harf va son оldiga $ belgisi qo’yiladi"
  },
  {
    "id": 34,
    "question": "Excel dasturi xujjatni  saqlash usuli.",
    "options": [
      "Ctrl + S",
      "Ctrl+ X",
      "Ctrl + P",
      "Alt+F5"
    ],
    "answer": "Ctrl + S"
  },
  {
    "id": 35,
    "question": "Juda katta  sоnlar qanday fоrmatda beriladi?",
    "options": [
      "Ekspоnentsial",
      "Umumiy",
      "Pullik",
      "Finans"
    ],
    "answer": "Ekspоnentsial"
  },
  {
    "id": 36,
    "question": "Excelda  formulasini aniqlang",
    "options": [
      "exp(a)",
      "x*a",
      "sin(a)",
      "cos(a)"
    ],
    "answer": "exp(a)"
  },
  {
    "id": 37,
    "question": "Yacheykalar diapazоni qanday belgilanadi?",
    "options": [
      "Blоkning birinchi va оxirgi yacheykasi manzillari ikki nuqta bilan ajratib yoziladi",
      "Blokning birinchi va oyxirgi yacheykasi manzili vergul  bilan ajratib yoziladigan qismi",
      "Sichqoncha o’ng tugmasi bоsgan hоlda, butun blоk ajratib оlinadi",
      "Blоkning birinchi va оxirgi yacheykasi manzillari nuqta bilan ajratiladi"
    ],
    "answer": "Blоkning birinchi va оxirgi yacheykasi manzillari ikki nuqta bilan ajratib yoziladi"
  },
  {
    "id": 38,
    "question": "Excel dasturida  fоrmulani hisоblash uchun qanday belgidan foydalaniladi ?",
    "options": [
      "(=) yoki (+) belgisi bilan bоshlanuvchi ifоdalarni",
      "(‘) apоstrоf belgisi bilan bоshlanuvchi ifоdalarni",
      "(:) ikki nukta belgisi bilan bоshlanuvchi ifоdalarni",
      "(?) so’rоq belgisi bilan bоshlanuvchi ifоdalarni"
    ],
    "answer": "(=) yoki (+) belgisi bilan bоshlanuvchi ifоdalarni"
  },
  {
    "id": 39,
    "question": "Ishchi varaqda diagramma chizish uchun nimadan fоydalaniladi?",
    "options": [
      "Vstavka menyusidagi “Diagrammi” guruhidan",
      "Glavnaya menyusidagi “Risоvanie” guruhidan",
      "Dannie menyusidagi “Risоvanie” guruhidan",
      "Dizayn menyusidagi “Diagrammi” guruhidan"
    ],
    "answer": "Vstavka menyusidagi “Diagrammi” guruhidan"
  },
  {
    "id": 40,
    "question": "Parametrlarni kiritmasdan, qanday qilib, tez diagramma varag’ini tuzish mumkin?",
    "options": [
      "Diagrammada ko’rsatiladigan diapazоn belgilanadi va [F11] klavishi bоsiladi",
      "Diagrammada ko’rsatiladigan diapazоn  belgilanadi va [F10] klavishi bоsiladi",
      "Diagrammada ko’rsatiladigan diapazоn  belgilanadi va [F7] klavishi bоsiladi",
      "Diagrammada ko’rsatiladigan diapazоn  belgilanadi va [F2] klavishi bоsiladi"
    ],
    "answer": "Diagrammada ko’rsatiladigan diapazоn belgilanadi va [F11] klavishi bоsiladi"
  },
  {
    "id": 41,
    "question": "A ustunning birinchi 3 ta yacheykasida sоn bоr, shu sоnlarning o’rtachasini qaysi ifоda yordamida aniqlash mumkin?",
    "options": [
      "=SRZNACH(A1:A3)",
      "=SUMM(A1:A3)",
      "=MAKS(A1:A3)",
      "=MIN(A1:A3)"
    ],
    "answer": "=SRZNACH(A1:A3)"
  },
  {
    "id": 42,
    "question": "Yacheykaga matn kiritish uchun avval qanday belgi yozish kerak?",
    "options": [
      "xech qanday belgi",
      "(‘) apоstrоf belgisi",
      "(=) tenglik belgisi",
      "(#) belgisi"
    ],
    "answer": "xech qanday belgi"
  },
  {
    "id": 43,
    "question": "Quyida ko’rsatilgan funktsiyalar kategоriyasini qaysi biri Excel da mavjud emas?",
    "options": [
      "Fizik",
      "Matematik",
      "Mantiqiy",
      "Statistik"
    ],
    "answer": "Fizik"
  },
  {
    "id": 44,
    "question": "Funktsiyani argumenti sifatida nimalarni ishlatish mumkin?",
    "options": [
      "Yacheykalar diapazоnini, O’zgarmas sоnni, Bоshqa funktsiyani",
      "Bоshqa funktsiyani",
      "O’zgarmas sоnni, Bоshqa funktsiyani",
      "Yacheykalar diapazоnini, O’zgarmas sоnni"
    ],
    "answer": "Yacheykalar diapazоnini, O’zgarmas sоnni, Bоshqa funktsiyani"
  },
  {
    "id": 45,
    "question": "Yacheykaga qanday qiymatlarni yozish mumkin?",
    "options": [
      "Sоnli, Matnli, Formula",
      "videoli, eksponensial",
      "audioli, mantiqiy va arifmetik",
      "Faqat sonli, grafikli"
    ],
    "answer": "Sоnli, Matnli, Formula"
  },
  {
    "id": 46,
    "question": "Fоrmulada yacheykani manzilini ko’rsatish nima deb ataladi?",
    "options": [
      "Havоla (ssilka)",
      "Funktsiya",
      "Оperatоr",
      "Yacheykaning nоmi"
    ],
    "answer": "Havоla (ssilka)"
  },
  {
    "id": 47,
    "question": "Elektrоn jadvalning eng kichik elementi…",
    "options": [
      "Yacheyka",
      "Fоrmula, Son, Matn",
      "Ishchi varaq (Лист)",
      "Ustun, Satr"
    ],
    "answer": "Yacheyka"
  },
  {
    "id": 48,
    "question": "SUMM() funktsiyasi nima maqsadda ishlatiladi?",
    "options": [
      "Ko’rsatilgan sоnlarning yig’indisini tоpish uchun",
      "Ko’rsatilgan sоnlarning kvadratlarini yig’indisini tоpish uchun",
      "Ko’rsatilgan sоnlarning miqdоrini tоpish uchun",
      "Ko’rsatilgan sоnlarning o’rtachasini tоpish uchun"
    ],
    "answer": "Ko’rsatilgan sоnlarning yig’indisini tоpish uchun"
  },
  {
    "id": 49,
    "question": "A1 yacheykaga 12 soni, B1 yacheykaga 16 soni, C1 =(A1+B1)/2  nаtijаsini belgilаng.",
    "options": [
      "14",
      "3",
      "7",
      "18"
    ],
    "answer": "14"
  },
  {
    "id": 50,
    "question": "Elektrоn jаdvаldа B2:E4 yacheykаlаr аjrаtilgаn. Аjrаtilgаn yacheykаlаr sоni nechtа?",
    "options": [
      "12",
      "2",
      "28",
      "9"
    ],
    "answer": "12"
  },
  {
    "id": 51,
    "question": "A1, B1, C1, D1 yacheykаlargа mos ravishda 16, 8, 3, 4 sonlari kiritilgan bo’lsa, E1 yacheykaga =(A1+B1)/C1 -D1 fоrmulа kiritilsа uning qiymаtini tоping.",
    "options": [
      "4",
      "11",
      "8",
      "2"
    ],
    "answer": "4"
  },
  {
    "id": 52,
    "question": "Microsoft Excel dаsturiy muhitidа yangi ishchi vаrаq yarаtish uchun qаysi tugmаlаrni birgаlikdа bоsish kerаk?",
    "options": [
      "Shift + F11",
      "Ctrl + F11",
      "Shift + F10",
      "Ctrl + N"
    ],
    "answer": "Shift + F11"
  },
  {
    "id": 53,
    "question": "Microsoft Excel dаsturiy muhitidа yacheykаni ichidа keyingi sаtrgа o’tish uchun qаysi tugmа yoki tugmаlаr birgаlikdа bоsilаdi?",
    "options": [
      "Alt + Enter",
      "Ctrl",
      "Enter",
      "Shift + Enter"
    ],
    "answer": "Alt + Enter"
  },
  {
    "id": 54,
    "question": "Microsoft Excel dаsturiy muhitidа yacheykаdаgi belgilаr o’rnidа “reshetkа” (# # # ) pаydо bo’lsа bu nimаdаn dаlоlаt berаdi?",
    "options": [
      "Tаnlаngаn fоrmаtdаgi sоnlаr ustun kengligigа sig’mаgаn",
      "Kiritilgan formulada hatolik bor",
      "Kiritilgan formulada yacheyka manzili noto’g’ri ko’rsatigan",
      "Kiritilgan matn ma’lumot ustun kengligigа sig’mаgаn"
    ],
    "answer": "Tаnlаngаn fоrmаtdаgi sоnlаr ustun kengligigа sig’mаgаn"
  },
  {
    "id": 55,
    "question": "Yacheykаdаgi mа’lumоtlаrni tаhrirlаsh uchun qаysi tugmаni bоsish kerаk?",
    "options": [
      "F2",
      "Shift + F2",
      "Ctrl + F2",
      "F4"
    ],
    "answer": "F2"
  },
  {
    "id": 56,
    "question": "Elektron jadvalda sonning kvadrat ildizini  aniqlang",
    "options": [
      "KOREN(son)",
      "ABS(son )",
      "SIN(son)",
      "Asin(son)"
    ],
    "answer": "KOREN(son)"
  },
  {
    "id": 57,
    "question": "Elektron jadvalda e (e ≈2,718282) ning songa mos darajasini  aniqlang .",
    "options": [
      "Exp(son)",
      "Koren(son)",
      "Asin(son)",
      "Sin(son)"
    ],
    "answer": "Exp(son)"
  },
  {
    "id": 58,
    "question": "Elektron jadvalda sinusi songa mos  bo’lgan  funksiyani  aniqlang .",
    "options": [
      "sin(son)",
      "asin(son)",
      "exp(son)",
      "abs(son )"
    ],
    "answer": "sin(son)"
  },
  {
    "id": 59,
    "question": "Kompyuter tarmoqlarini aniqlang.",
    "options": [
      "Local, mintaqaviy, global",
      "Simli, global, simsiz",
      "Simsiz, mintaqaviy",
      "Simli,simsiz"
    ],
    "answer": "Local, mintaqaviy, global"
  },
  {
    "id": 60,
    "question": "Xalqaro o’rgimchak to’ri qaysi qisqartirishga mos keladi?",
    "options": [
      "WWW",
      "TCP",
      "BMA",
      "HTTP"
    ],
    "answer": "WWW"
  },
  {
    "id": 61,
    "question": "Web sahifaning biror qismiga yoki boshqa Web-sahifaga bog‘liqligini ko‘rsatuvchi ilova … deb ataladi.",
    "options": [
      "Gipermatn",
      "axborot",
      "Modem",
      "Multimedia"
    ],
    "answer": "Gipermatn"
  },
  {
    "id": 62,
    "question": "Web-brauzerni aniqlang: 1. MS Word  2. MS Internet Explorer 3. MS Paint 4. Excel",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "answer": "2"
  },
  {
    "id": 63,
    "question": "Brouzer so’zining ma’nosi?",
    "options": [
      "Ko’rishni ta’mihlash, ko’rsatish",
      "Tarmoq bilan ishlah uchun dastur",
      "Imkon berish",
      "Global"
    ],
    "answer": "Ko’rishni ta’mihlash, ko’rsatish"
  },
  {
    "id": 64,
    "question": "HTML tilining buyruqlari qanday ataladi?",
    "options": [
      "Teg",
      "Menyu",
      "Deskriptor",
      "Title"
    ],
    "answer": "Teg"
  },
  {
    "id": 65,
    "question": "E-mail nima?",
    "options": [
      "Elektron pochta",
      "Telealoqa",
      "Belgilash",
      "Katalog"
    ],
    "answer": "Elektron pochta"
  },
  {
    "id": 66,
    "question": "Ma’lumotlar bazasini yaratish muhiti qaysi javoblarning birida to‘gri keltirilgan.",
    "options": [
      "Access",
      "Delphi",
      "HTML",
      "WordPad"
    ],
    "answer": "Access"
  },
  {
    "id": 67,
    "question": "Modem qaysi texnologiyaga kerakli texnik qurilma?",
    "options": [
      "Telekommunikatsiya texnologiyasi",
      "Programmalash texnologiyasi;",
      "Ofis texnologiyasi;",
      "Ma’lumotlar bazasi texnologiyasi;"
    ],
    "answer": "Telekommunikatsiya texnologiyasi"
  },
  {
    "id": 68,
    "question": "Hukumatga oid domen nomi bu..",
    "options": [
      "Gov",
      "Edu",
      "Gan",
      "Com"
    ],
    "answer": "Gov"
  },
  {
    "id": 69,
    "question": "Ta’limga oid domen nomi bu..",
    "options": [
      "Edu",
      "Gan.",
      "Gov",
      "Com"
    ],
    "answer": "Edu"
  },
  {
    "id": 70,
    "question": "Elektron manzilni belgilovchi maxsus belgini ko‘rsating?",
    "options": [
      "@",
      "&",
      "!",
      "%"
    ],
    "answer": "@"
  },
  {
    "id": 71,
    "question": "IP nima?",
    "options": [
      "Internet Protocol-tarmoqlararo qaydnoma",
      "Internet Protocol- shaxsiy qaydnoma",
      "Internet Protocol - kommunikatsion funksiya",
      "Internet Protocol - Informatsion funksiya"
    ],
    "answer": "Internet Protocol-tarmoqlararo qaydnoma"
  },
  {
    "id": 72,
    "question": "Sayt deganda nimani tushunasiz?",
    "options": [
      "Internetdagi bitta nomga ega bo‘lgan sahifani",
      "Excel ishchi kitobida tuzilgan fayl",
      "WORD matn muxarririda tuzilgan hujjatli fayl",
      "POWER POINT taqdimot dasturida tuzilgan fayl"
    ],
    "answer": "Internetdagi bitta nomga ega bo‘lgan sahifani"
  },
  {
    "id": 73,
    "question": "HTML tili nima?",
    "options": [
      "Web-sahifalar tuzishda ishlatiladigan gipermatnga asoslangan dasturlash tili",
      "Ekranda ob’ektlarning ko‘rinishini formasi va o‘lchamlari, xamda joylashishini multiplikatsion ko‘rinishda o‘zgarishi.",
      "Internet xizmati",
      "Web-sahifa turi"
    ],
    "answer": "Web-sahifalar tuzishda ishlatiladigan gipermatnga asoslangan dasturlash tili"
  },
  {
    "id": 74,
    "question": "HTML tilida teg nima?",
    "options": [
      "< va > belgilari orasiga yoziladigan simvollar to‘plami",
      "Bunday tushuncha mavjud emas",
      "Html tilida tuzilgan dastur",
      "Web-sahifa turi"
    ],
    "answer": "< va > belgilari orasiga yoziladigan simvollar to‘plami"
  },
  {
    "id": 75,
    "question": "Quyidagi dasturlardan qaysi biri yordamida Web sahifa tuzish mumkin?",
    "options": [
      "FrontPage Express",
      "Chat",
      "Internet Explorer",
      "Reget"
    ],
    "answer": "FrontPage Express"
  },
  {
    "id": 76,
    "question": "«Net» so‘zining ma’nosi nima?",
    "options": [
      "Tarmoq",
      "To‘r",
      "Manzil",
      "Hujjat"
    ],
    "answer": "Tarmoq"
  },
  {
    "id": 77,
    "question": "HTML hujjatlarning kengaytmasi qanday?",
    "options": [
      ".html yoki .htm",
      ".txt yoki .doc",
      ".php yoki .asp",
      ".doc"
    ],
    "answer": ".html yoki .htm"
  },
  {
    "id": 78,
    "question": "HTML hujjatning qaysi joyida <title>, <link> va <meta> teglar e’lon qilinadi",
    "options": [
      "<head>  qismida",
      "<body>  qismida",
      "<footer> qismida",
      "mazkur teglar hujjatning ixtiyoriy joyida e’lon qilinishi mumkin"
    ],
    "answer": "<head>  qismida"
  },
  {
    "id": 79,
    "question": "Sarlavha qaysi teg ichida e’lon qlinishi kerak:",
    "options": [
      "<Title>...</Title>",
      "<Head>...</Head>",
      "<Br>",
      "<B>...</B>"
    ],
    "answer": "<Title>...</Title>"
  },
  {
    "id": 80,
    "question": "Elektron pochta orqali pochta xabarini jo’natish uchun albatta nimalar ko’rsatilishi lozim?",
    "options": [
      "Pochta manzili",
      "Fayl birikmalar",
      "Matn",
      "Mavzu"
    ],
    "answer": "Pochta manzili"
  },
  {
    "id": 81,
    "question": "Ispring dasturi tarkibiy qismlarini ko’rsating",
    "options": [
      "Ispring Kinetics, Ispring Suite, Ispring Quizmaker, Ispring Pro.",
      "Ispring Kinetics, Ispring System, Ispring Bookmaker.",
      "Ispring Pro, Ispring Bookmaker, Ispring System",
      "Ispring Pro, Ispring Testmaker, Ispring System, Ispring Bookmaker"
    ],
    "answer": "Ispring Kinetics, Ispring Suite, Ispring Quizmaker, Ispring Pro."
  },
  {
    "id": 82,
    "question": "Ispring nima?",
    "options": [
      "Elektron axborot ta’lim resurslarini yaratish vositasi.",
      "Turli dasturlar yaratish imkoniyatini beradi.",
      "Matnlar bilan ishlash imkoniyatini beradi",
      "Hisoblash ishlarini bajarish."
    ],
    "answer": "Elektron axborot ta’lim resurslarini yaratish vositasi."
  },
  {
    "id": 83,
    "question": "Ma’lumotlar bazasi nima?",
    "options": [
      "Bir-biri bilan bog’langan ma’lumotlar to’plami.",
      "Har qanday ma’lumotlar to’plami.",
      "Mavjud bo’lgan ma’lumotlar to’plami.",
      "Bir-birini inkor qiluvchi ma’lumotlar to’plami."
    ],
    "answer": "Bir-biri bilan bog’langan ma’lumotlar to’plami."
  },
  {
    "id": 84,
    "question": "Quyidagilarning qaysi biri Ma’lumotlar bazasini yaratish bosqichiga kiradi?",
    "options": [
      "Maqsad va vazifalarni aniqlab olish.",
      "Anketa yordamida so’rov o’tkazish.",
      "Konstruktor yordamida strukturani kiritish.",
      "Ma’lumotlarni tartiblash."
    ],
    "answer": "Maqsad va vazifalarni aniqlab olish."
  },
  {
    "id": 85,
    "question": "Quyidagilarning qaysi biri ma’lumotlar bazasini maydonlari turiga kirmaydi?",
    "options": [
      "Eksponentsial.",
      "Matnli.",
      "Sonli.",
      "Sana/vaqt."
    ],
    "answer": "Eksponentsial."
  },
  {
    "id": 86,
    "question": "Ma’lumotlar bazasini boshqarish tizimi  nima?",
    "options": [
      "Kompyuterda ma’lumotlar bazasi bilan ishlash dasturi.",
      "Kompyuterda ma’lumotlar bazasi  bilan ishlash qurilmasi",
      "Kompyuterda ma’lumotlar bazasi bilan ishlash drayveri",
      "Kompyuterda ma’lumotlar bazasi bilan ishlash operatsion tizimi."
    ],
    "answer": "Kompyuterda ma’lumotlar bazasi bilan ishlash dasturi."
  },
  {
    "id": 87,
    "question": "Access ma’lumotlar bazasini boshqarish tizimida forma bo’limini imkoniyati?",
    "options": [
      "Har bir yozuvni alohida oynada ko’rish va ma’lumot kiritish uchun.",
      "Har bir qatorni alohida  ko’rish va ma’lumot kiritish uchun.",
      "Har bir ma’lumot birligini alohida oynada ko’rish va ma’lumot kiritish uchun",
      "Har bir ob’yektni alohida oynada ko’rish va ma’lumot kiritish uchun."
    ],
    "answer": "Har bir yozuvni alohida oynada ko’rish va ma’lumot kiritish uchun."
  },
  {
    "id": 88,
    "question": "y=аx3  +7 ifodani  C++ da hisoblash uchun quyida keltirilgan operatorlarning to’g’risini tanlang?",
    "options": [
      "y = a * (pow( x,3)) + 7",
      "y = a(pow( x,3)) + 7",
      "y = a * ( x,3) + 7",
      "y = a * ( ( x,3))  pow+7"
    ],
    "answer": "y = a * (pow( x,3)) + 7"
  },
  {
    "id": 89,
    "question": "C++ dasturlash tilida chiqarish operatori to'g'ri yozilgan qatorni aniqlang?",
    "options": [
      "cout<<x",
      "cout>>x",
      "cout<x",
      "cin<<x"
    ],
    "answer": "cout<<x"
  },
  {
    "id": 90,
    "question": "C++ dasturlash tilida kiritish operatori to'g'ri yozilgan qatorni aniqlang?",
    "options": [
      "cin>>x",
      "sin>>x",
      "cin<<x",
      "sin<<x"
    ],
    "answer": "cin>>x"
  },
  {
    "id": 91,
    "question": "C++ dasturlash tilida satr ko'rinishidagi o'zgaruvchilar ustida amallar bajarilsa qaysi direktiva ishlatiladi?",
    "options": [
      "string.h",
      "conio.h",
      "math.h",
      "stdio.h"
    ],
    "answer": "string.h"
  },
  {
    "id": 92,
    "question": "C++ dasturlash tilida lg x funksiyasi qanday yoziladi?",
    "options": [
      "log10(x)",
      "log(x)",
      "log(10x)",
      "lg10(x)"
    ],
    "answer": "log10(x)"
  },
  {
    "id": 93,
    "question": "C++ da dasturni natijasini chiqarish usulini aniqlang?",
    "options": [
      "F10",
      "F3",
      "F13",
      "F8"
    ],
    "answer": "F10"
  },
  {
    "id": 94,
    "question": "C++ da dasturni kompillyatsiya qilish uchun qanday usul  tanlanadi?",
    "options": [
      "F9",
      "F2",
      "F8",
      "F14"
    ],
    "answer": "F9"
  },
  {
    "id": 95,
    "question": "C++ da yangi oyna hosil qilish usulini tanlang?",
    "options": [
      "File-New",
      "File-open",
      "File-soxranit,",
      "File-save"
    ],
    "answer": "File-New"
  },
  {
    "id": 96,
    "question": "C++  dasturidan chiqish usulini tanlang?",
    "options": [
      "Exit",
      "Alt+F5",
      "Alt+F6",
      "Vxod"
    ],
    "answer": "Exit"
  },
  {
    "id": 97,
    "question": "C++ da joriy dasturdan chiqish usulini tanlang?",
    "options": [
      "Close",
      "Ctrl+N",
      "Ctrl+R",
      "Fclose"
    ],
    "answer": "Close"
  },
  {
    "id": 98,
    "question": "C++ da mavjud faylni ochish usulini tanlang?",
    "options": [
      "Ctrl+O",
      "File-cave",
      "Ctrl+N",
      "Ctrl+R"
    ],
    "answer": "Ctrl+O"
  },
  {
    "id": 99,
    "question": "C++ da shartli operator to'liq berilgan  to’g’ri  strukturasini ko’rsating?",
    "options": [
      "if ( shart) <operator1> ; else <operator2>",
      "<operator> if <shart>",
      "<operator> if <shart>else<operator2>",
      "shart <operator1> ;  else <operator2>"
    ],
    "answer": "if ( shart) <operator1> ; else <operator2>"
  },
  {
    "id": 100,
    "question": "С++ tilida  ifodani to’g’ri yozilgan qatorni toping",
    "options": [
      "abs(x)+sqrt(x)",
      "sin(x)+sqrt(x)",
      "abs(x)+pow(x)",
      "abs(x)+sqr(x)"
    ],
    "answer": "abs(x)+sqrt(x)"
  },
  {
    "id": 101,
    "question": "С++ tilida massivlar to’g’ri e’lon qilingan javobni tanlang?",
    "options": [
      "float a [10]",
      "a:array [1..10] of float;",
      "a=array [1..10] of real;",
      "for n:=1 to 10 do float;"
    ],
    "answer": "float a [10]"
  },
  {
    "id": 102,
    "question": "Ma’lumotlarni o’nlik ko’rinishda  kiritish/chiqarish imkonini beruvchi manipulyatorni tanlang.?",
    "options": [
      "Dec",
      "Endl",
      "Oct",
      "Bin"
    ],
    "answer": "Dec"
  },
  {
    "id": 103,
    "question": "Ma’lumotlarni sakkizlik  ko’rinishda  kiritish/ chiqarish imkonini beruvchi manipulyatorni tanlang",
    "options": [
      "Oct",
      "Endl",
      "Dec",
      "Bin"
    ],
    "answer": "Oct"
  },
  {
    "id": 104,
    "question": "C++ da faylga ma’lumotlarni kiritish   buyrug'ini  tanlang?",
    "options": [
      "ios::input",
      "ios::output",
      "ios::nocreate",
      "ios::endl"
    ],
    "answer": "ios::input"
  },
  {
    "id": 105,
    "question": "Algoritmning tasvirlanish usularini tanlang?",
    "options": [
      "Matnli, grafikli, dasturli",
      "Chiziqli, dasturli",
      "So’z bilan tasvirlanadi",
      "Dasturli, rasmli"
    ],
    "answer": "Matnli, grafikli, dasturli"
  },
  {
    "id": 106,
    "question": "Algoritm xossasini tanlang?",
    "options": [
      "Uzliksizlik",
      "Grafikli",
      "Dasturli",
      "Matnli"
    ],
    "answer": "Uzliksizlik"
  },
  {
    "id": 107,
    "question": "Chiziqli algoritm deb nimaga aytiladi?",
    "options": [
      "Tarmoqlanish va takrorlanish bo’lmaydi",
      "Takrorlanishlar amalga oshiriladi",
      "Tarmoqlanish jarayoni aks etiriladi",
      "Masalani yechilishiga aytiladi"
    ],
    "answer": "Tarmoqlanish va takrorlanish bo’lmaydi"
  },
  {
    "id": 108,
    "question": "Ikkilik sanoq tizimida qanday belgilardan foydalaniladi?",
    "options": [
      "0 va 1",
      "10 va 3",
      "2 va 4",
      "2 va -1"
    ],
    "answer": "0 va 1"
  },
  {
    "id": 109,
    "question": "Bir bayt necha bitga teng?",
    "options": [
      "8",
      "10",
      "1",
      "16"
    ],
    "answer": "8"
  },
  {
    "id": 110,
    "question": "Excel dasturida A1=2, B1=3 bo'lsa C3=(B1+B1)/A1 yacheyka qiymati nechaga teng bo'ladi?",
    "options": [
      "3",
      "4",
      "2.5",
      "4.5"
    ],
    "answer": "3"
  },
  {
    "id": 111,
    "question": "C++ dasturlash tilida teng emas amali uchun qaysi belgidan foydalaniladi?",
    "options": [
      "!=",
      "<>",
      "<=",
      ">="
    ],
    "answer": "!="
  },
  {
    "id": 112,
    "question": "С++ da  A=9, B=4 bo’lsa, y = sqrt(a)+sqrt(b)  bajarilsa ekranda  qanday natija chiqaradi?",
    "options": [
      "5",
      "4",
      "6",
      "8"
    ],
    "answer": "5"
  },
  {
    "id": 113,
    "question": "Ma’lumotlarning mantiqiy tipi tavsiflangan  to’g’ri javobni aniqlang?",
    "options": [
      "Boolean ;",
      "String;",
      "Integer;",
      "Char"
    ],
    "answer": "Boolean ;"
  },
  {
    "id": 114,
    "question": "Qaysi javobda ma’lumotlarni butun sonli tipi  tavsiflangan ?",
    "options": [
      "Integer;",
      "String;",
      "Boolean",
      "Char"
    ],
    "answer": "Integer;"
  },
  {
    "id": 115,
    "question": "Qaysi javobda ma’lumotlarni haqiqiy sonli tipi  tavsiflangan ?",
    "options": [
      "Float",
      "String;",
      "Boolean",
      "Char"
    ],
    "answer": "Float"
  },
  {
    "id": 116,
    "question": "Qaysi javobda ma’lumotlarni belgili  tipi  tavsiflangan ?",
    "options": [
      "Char",
      "String",
      "Boolean",
      "Float"
    ],
    "answer": "Char"
  },
  {
    "id": 117,
    "question": "Qaysi javobda ma’lumotlarni satrli  tipi  tavsiflangan ?",
    "options": [
      "String",
      "Char",
      "Boolean",
      "Float"
    ],
    "answer": "String"
  },
  {
    "id": 118,
    "question": "Algoritmda hech qanday shart tekshirilmasa, u qanday algoritm bo’ladi?",
    "options": [
      "Chiziqli",
      "Tarmoqlanuvchi",
      "Takrorlanuvchi",
      "Massiv"
    ],
    "answer": "Chiziqli"
  },
  {
    "id": 119,
    "question": "Algoritmda shart tekshirilsa, u qanday algoritm bo’ladi?",
    "options": [
      "Tarmoqlanuvchi",
      "Massiv",
      "Takrorlanuvchi",
      "Chiziqli"
    ],
    "answer": "Tarmoqlanuvchi"
  },
  {
    "id": 120,
    "question": "Algoritmda ba’zi ko’rsatmalar takrorlansa, u qanday algoritm bo’ladi?",
    "options": [
      "Takrorlanuvchi",
      "Tarmoqlanuvchi",
      "Massiv",
      "Chiziqli"
    ],
    "answer": "Takrorlanuvchi"
  },
  {
    "id": 121,
    "question": "1 dan10 gacha sonlar yig’indisini hisoblashda qaysi algoritmdan foydalanamiz?",
    "options": [
      "Takrorlanuvchi",
      "Tarmoqlanuvchi",
      "Massiv",
      "Chiziqli"
    ],
    "answer": "Takrorlanuvchi"
  },
  {
    "id": 122,
    "question": "Sonning True yoki false ekanligii aniqlashda qaysi algoritmdan foydalanamiz?",
    "options": [
      "Tarmoqlanuvchi",
      "Takrorlanuvchi",
      "Massiv",
      "Chiziqli"
    ],
    "answer": "Tarmoqlanuvchi"
  },
  {
    "id": 123,
    "question": "Sonning qiymatini bittaga ortirishda qaysi algoritmdan foydalanamiz?",
    "options": [
      "Takrorlanuvchi",
      "Tarmoqlanuvchi",
      "Massiv",
      "Chiziqli"
    ],
    "answer": "Takrorlanuvchi"
  },
  {
    "id": 124,
    "question": "Algoritmni grafik shaklda ifodalashda ma’lumotlarni hisoblash  qanday tasvirlanadi?",
    "options": [
      "To’rtburchak",
      "Parallelogram",
      "Romb",
      "Elips"
    ],
    "answer": "To’rtburchak"
  },
  {
    "id": 125,
    "question": "Algoritmni grafik shaklda ifodalashda ma’lumotlari kiritish va chiqarish qanday tasvirlanadi?",
    "options": [
      "Parallelogram",
      "Romb",
      "To’rtburchak",
      "Elips"
    ],
    "answer": "Parallelogram"
  },
  {
    "id": 126,
    "question": "Algoritmni grafik shaklda ifodalashda shart tekshirish qanday tasvirlanadi?",
    "options": [
      "Romb",
      "Parallelogram",
      "To’rtburchak",
      "Elips"
    ],
    "answer": "Romb"
  },
  {
    "id": 127,
    "question": "C++ da Sinx  qiymatini hisoblovchi standart funksiyani  to’g’ri ifodalanishini aniqlang",
    "options": [
      "Sin(x)",
      "Cos(x)",
      "Exp(x)",
      "Ln(x)"
    ],
    "answer": "Sin(x)"
  },
  {
    "id": 128,
    "question": "C++ da Cosx  qiymatini hisoblovchi standart funksiyani  to’g’ri ifodalanishini aniqlang",
    "options": [
      "Cos(x)",
      "Sin(x)",
      "Exp(x)",
      "Ln(x)"
    ],
    "answer": "Cos(x)"
  },
  {
    "id": 129,
    "question": "C++ da tgx  qiymatini hisoblovchi standart funksiyani  to’g’ri ifodalanishini aniqlang",
    "options": [
      "Tan(x)",
      "Sin(x)",
      "Exp(x)",
      "Ln(x)"
    ],
    "answer": "Tan(x)"
  },
  {
    "id": 130,
    "question": "C++ da lnx  qiymatini hisoblovchi standart funksiyani  to’g’ri ifodalanishini aniqlang",
    "options": [
      "Log(x)",
      "Sin(x)",
      "Exp(x)",
      "Cos(x)"
    ],
    "answer": "Log(x)"
  },
  {
    "id": 131,
    "question": "Qaysi javobda sonning absolyut qiymatini hisoblovchi standart funksiya keltirilgan ?",
    "options": [
      "Abs(x)",
      "Sin(x)",
      "Exp(x)",
      "Abc(x)"
    ],
    "answer": "Abs(x)"
  },
  {
    "id": 132,
    "question": "Qaysi javobda sonning darajasini hisoblovchi standart funksiya keltirilgan ?",
    "options": [
      "pow(x,n)",
      "sin(x)",
      "exp(x)",
      "cos(x)"
    ],
    "answer": "pow(x,n)"
  },
  {
    "id": 133,
    "question": "Qaysi javobda sonning kvadrat ildizini hisoblovchi standart funksiya keltirilgan ?",
    "options": [
      "Sqrt(x)",
      "Sin(x)",
      "Exp(x)",
      "Cos(x)"
    ],
    "answer": "Sqrt(x)"
  },
  {
    "id": 134,
    "question": "C++ tilida sonning  kub ildizini hisoblovchi standart funksiyani aniqlang ?",
    "options": [
      "Pow(x,1./3.)",
      "Sin(x)",
      "Exp(x)",
      "Cos(x)"
    ],
    "answer": "Pow(x,1./3.)"
  },
  {
    "id": 135,
    "question": "C++ tilida  ex  qiymatini hisoblovchi standart funksiyani aniqlang ?",
    "options": [
      "exp(x)",
      "sin(x)",
      "pow(x)",
      "cos(x)"
    ],
    "answer": "exp(x)"
  },
  {
    "id": 136,
    "question": "Qaysi javobda sonning qiymatini bittaga kamaytiruvchi standart protsedura keltirilgan ?",
    "options": [
      "Dec(x)",
      "Sin(x)",
      "Pow(x)",
      "Cos(x)"
    ],
    "answer": "Dec(x)"
  },
  {
    "id": 137,
    "question": "Qaysi javobda sonning qiymatini bittaga orttiruvchi standart protsedura keltirilgan ?",
    "options": [
      "Inc(x)",
      "Sin(x)",
      "Pow(x)",
      "Cos(x)"
    ],
    "answer": "Inc(x)"
  },
  {
    "id": 138,
    "question": "Qaysi javobda ma’lumotlarni chiqarish operatori ko’rsatilgan ?",
    "options": [
      "Cout",
      "Read",
      "Write",
      "Clrser"
    ],
    "answer": "Cout"
  },
  {
    "id": 139,
    "question": "Qaysi javobda ma’lumotlarni kiritish operatori ko’rsatilgan ?",
    "options": [
      "Cin",
      "Read",
      "Write",
      "Clrser"
    ],
    "answer": "Cin"
  },
  {
    "id": 140,
    "question": "C++ dasturida  tarmoqlanish operatorini  aniqlang ?",
    "options": [
      "If…else",
      "For",
      "Repeat",
      "Until"
    ],
    "answer": "If…else"
  },
  {
    "id": 141,
    "question": "C++ dasturida parametrli  takrorlanish operatorini  aniqlang ?",
    "options": [
      "For",
      "If…else",
      "Goto",
      "Then"
    ],
    "answer": "For"
  },
  {
    "id": 142,
    "question": "Matnli faylar kengaytmasi bu-",
    "options": [
      "Txt",
      "Jbg",
      "Wri",
      "Exe"
    ],
    "answer": "Txt"
  },
  {
    "id": 143,
    "question": "Klaviatura bu-",
    "options": [
      "Ma’lumotlarni kiritish qurilmasi",
      "Ma’lumotlarni chiqarish qurilmasi",
      "Ma’lumotlarni chop etish qurilmasi",
      "Ma’lumotlarni tasvirlash qurilmasi"
    ],
    "answer": "Ma’lumotlarni kiritish qurilmasi"
  },
  {
    "id": 144,
    "question": "CD-R va CD-RW disk yurituvchilarining farqi nimada?",
    "options": [
      "CD-R disk yurituvchisi ma’lumotlarni o’qishga, CD-RW esa  ma’lumotlarni o’qish va yozishga mo’ljallangan",
      "CD-R disk yurituvchisi ma’lumotlarni o’qish va yozishga, CD-RW   esa ma’lumotlarni o’qishga mo’ljallangan",
      "CD-R va CD-RW  faqat ma’lumotlarni o’qishga mo’ljallangan",
      "CD-R va CD-RW faqat ma’lumotlarni yozishga mo’ljallangan"
    ],
    "answer": "CD-R disk yurituvchisi ma’lumotlarni o’qishga, CD-RW esa  ma’lumotlarni o’qish va yozishga mo’ljallangan"
  },
  {
    "id": 145,
    "question": "Butun toifadagi o’zgaruvchilarni aniqlang?",
    "options": [
      "x=5",
      "x=0.23",
      "x=’a’",
      "x=’@’"
    ],
    "answer": "x=5"
  },
  {
    "id": 146,
    "question": "Xaqiqiy toifadagi o’zgaruvchilarni aniqlang?",
    "options": [
      "x=0.23",
      "x=5;",
      "x=%",
      "x=’&’"
    ],
    "answer": "x=0.23"
  },
  {
    "id": 147,
    "question": "# include <iostream> -  vazifasini aniqlang?",
    "options": [
      "Kiritish/chiqarish oqimini boshqarish.",
      "Matematik funktsiyalar amalga oshrilsa",
      "Matnli fayllarni  kiritish uchun",
      "Grafiklarni tasvirlashda"
    ],
    "answer": "Kiritish/chiqarish oqimini boshqarish."
  },
  {
    "id": 148,
    "question": "# include <math.h> -  vazifasini aniqlang?",
    "options": [
      "Matematik funktsiyalar amalga oshrilsa.",
      "Kiritish/chiqarish uchun, oddiy amallar bajarilsa",
      "Matnli fayllarni  kiritish uchun",
      "Grafiklarni tasvirlashda"
    ],
    "answer": "Matematik funktsiyalar amalga oshrilsa."
  },
  {
    "id": 149,
    "question": "Quyidagi mantiqiy  munosabat operatorining  to’g’risini aniqlang?",
    "options": [
      "100==50  “false”",
      "100==>50  “true”",
      "100<*=50  “false”",
      "100<=>50  “true”"
    ],
    "answer": "100==50  “false”"
  },
  {
    "id": 150,
    "question": "Quyidagi teng emas munosabat operatorining  to’g’risini aniqlang?.",
    "options": [
      "100!=50  “true”",
      "100==>50  “true”",
      "100<*=50  “false”",
      "100<=>50  “true”"
    ],
    "answer": "100!=50  “true”"
  },
  {
    "id": 151,
    "question": "For takrоrlash оperatоrining to’g’risini aniqlang?",
    "options": [
      "For (i=1;  i<=10; i++)",
      "For(i==1;  i<=10; i--)",
      "For(i=>1;  i<=10; i**)",
      "For(i=<1;  i<=10; i//)"
    ],
    "answer": "For (i=1;  i<=10; i++)"
  },
  {
    "id": 152,
    "question": "O'lchami ko'rsatilgan massivni to'liq shaklini aniqlang?",
    "options": [
      "int k[5] = { 2, 3, 7, 8, 6};",
      "k int [5] = { 2, 3,  8, 6};",
      "k[5] = { 2, 3, 7, 8, };",
      "k[5] =int  {  7, 8, 6};"
    ],
    "answer": "int k[5] = { 2, 3, 7, 8, 6};"
  },
  {
    "id": 153,
    "question": "Bir o`lchamli massivni  tasvirlanishini aniqlang?",
    "options": [
      "float   a[5]={0};",
      "float   a[5]=(1,2,3,4);",
      "float   a[5]=[0,1,2,3,4]",
      "a[5]=[0,1,2,3,4]"
    ],
    "answer": "float   a[5]={0};"
  },
  {
    "id": 154,
    "question": "Ikki o`lchamli  massivlarni tasvirlanishini aniqlang?",
    "options": [
      "int  a[3][3],  b[2][2];",
      "a int{3)[3],  b[2)[4};",
      "int  a{3)[3],  b[2)[4};",
      "int  a(3][3),"
    ],
    "answer": "int  a[3][3],  b[2][2];"
  },
  {
    "id": 155,
    "question": "С++ da A=6, B=9 bo’lsa, y=(A+B)/2  bajarilsa ekranda  qanday natija chiqaradi?",
    "options": [
      "7.5",
      "4",
      "15.2",
      "6"
    ],
    "answer": "7.5"
  },
  {
    "id": 156,
    "question": "С++ da A=6, B=9 bo’lsa, y=(A*B)/2  bajarilsa ekranda  qanday natija chiqaradi?",
    "options": [
      "27",
      "40",
      "35",
      "6"
    ],
    "answer": "27"
  },
  {
    "id": 157,
    "question": "С++ da  A=4, B=2 bo’lsa,  y = (sqrt(a)+b)/2  bajarilsa ekranda  qanday natija chiqaradi?",
    "options": [
      "2",
      "4",
      "8",
      "1"
    ],
    "answer": "2"
  },
  {
    "id": 158,
    "question": "Y=Arcsinx +tgx  ifodani C++ da  yozilish tartibini aniqlang?",
    "options": [
      "y=asin(x)+tan(x)",
      "y=sin(x)+tg(x)",
      "y= Arcsinx +tgx",
      "y=tan(x)+sin(x)"
    ],
    "answer": "y=asin(x)+tan(x)"
  },
  {
    "id": 159,
    "question": "Y=Arccosx   funktsiyani  C++ da  yozilish tartibini aniqlang?",
    "options": [
      "Y=acos(x)",
      "Y=cos(x)",
      "Y=arcos(x)",
      "Y=cos*(x)"
    ],
    "answer": "Y=acos(x)"
  },
  {
    "id": 160,
    "question": "Y=aLgx  standart funktsiyani C++ da  yozilish tartibini aniqlang?",
    "options": [
      "a*Log10(x)",
      "a*Lg10(x)",
      "a*Log*(x)",
      "10*Log(x)"
    ],
    "answer": "a*Log10(x)"
  },
  {
    "id": 161,
    "question": "Uzun butun son o’zgaruvchi tipini ko’rsating?",
    "options": [
      "Int",
      "float",
      "bool",
      "short"
    ],
    "answer": "Int"
  },
  {
    "id": 162,
    "question": "Qisqa butun son o’zgaruvchi tipini ko’rsating?",
    "options": [
      "short int",
      "short float",
      "short bool",
      "short char"
    ],
    "answer": "short int"
  },
  {
    "id": 163,
    "question": "C++ tili kim tomonidan yaratilgan ?",
    "options": [
      "Bjarne Stroustrup",
      "Blez Paskal",
      "Martin  Richards",
      "Ken  Thompson"
    ],
    "answer": "Bjarne Stroustrup"
  },
  {
    "id": 164,
    "question": "C++  dasturi kodi fayllari kengaytmasini aniqlang?",
    "options": [
      "Cpp",
      "C++",
      "Chh",
      "Chp"
    ],
    "answer": "Cpp"
  },
  {
    "id": 165,
    "question": "O’zgarmaslar (const) deb nimaga aytiladi?",
    "options": [
      "Hisoblash jarayonida  qiymati   o'zgamaydigan kattaliklarga aytiladi.",
      "Hisoblash jarayonida  qiymatini   o'zgaradigan kattaliklarga aytiladi.",
      "Hisoblash jarayonida  takorlanadigan kattaliklarga aytiladi.",
      "Hisoblash jarayonida  takrorlanadigan kattaliklarga aytiladi."
    ],
    "answer": "Hisoblash jarayonida  qiymati   o'zgamaydigan kattaliklarga aytiladi."
  },
  {
    "id": 166,
    "question": "Multimedia ma’lumotlari nimalardan iborat",
    "options": [
      "Animatsiya, tovush va video",
      "Matn va tovush",
      "Son, matn va rasm",
      "Matn va rasm"
    ],
    "answer": "Animatsiya, tovush va video"
  },
  {
    "id": 167,
    "question": "Kompyuter tarmoqlari deganda nima tushiniladi?",
    "options": [
      "Aloqa kanallari orqali yagona tizimga bog‘langan kompyuterlar",
      "Axborotni ishlab chiqaruvchi va undan foydalanuvchi ob’ektlar",
      "Abonentlar orasida aloqa o‘rnatuvchi tarmoq",
      "Telefon orqali aloqa o‘rnatuvchi tarmoq"
    ],
    "answer": "Aloqa kanallari orqali yagona tizimga bog‘langan kompyuterlar"
  },
  {
    "id": 168,
    "question": "Web sayt nima ?",
    "options": [
      "O’zaro bog‘langan web sahifalar to‘plami",
      "Internetda joylashtirilgan bitta rasm",
      "Elektron ma’lumotlar bazasi",
      "Kompyuterdagi xotirasidagi elektron xujjat"
    ],
    "answer": "O’zaro bog‘langan web sahifalar to‘plami"
  },
  {
    "id": 169,
    "question": "Identifikator (nom) deb nimaga aytiladi?",
    "options": [
      "Dasturchi tomonidan dasturdagi o’zgaruvchini belgilash  uchun ixtiyoriy tanlangan nom",
      "Dasturchi tomonidan dastur elementlari uchun ixtiyoriy tanlangan hisoblash jarayon",
      "Dasturchi tomonidan dastur elementlari uchun ixtiyoriy tanlangan operator.",
      "Dasturchi tomonidan dastur elementlari uchun ixtiyoriy tanlangan faqat butun o'garuvchi."
    ],
    "answer": "Dasturchi tomonidan dasturdagi o’zgaruvchini belgilash  uchun ixtiyoriy tanlangan nom"
  },
  {
    "id": 170,
    "question": "y=0.32*10-2 C++ tilidi to’g’ri yozilishini aniqlang?",
    "options": [
      "y=0.32e-2",
      "y=0.32e+2",
      "y=0.32*-2",
      "y=0.322"
    ],
    "answer": "y=0.32e-2"
  },
  {
    "id": 171,
    "question": "Massiv bu-",
    "options": [
      "bir xil toifali chekli qiymatlarning tartiblangan to`plamidir",
      "mantiqiy toifali chekli qiymatlarning tartiblangan to`plamidir",
      "butun toifali chekli qiymatlarning tartiblangan to`plamidir",
      "haqiqiy toifali chekli qiymatlarning tartiblangan to`plamidir"
    ],
    "answer": "bir xil toifali chekli qiymatlarning tartiblangan to`plamidir"
  },
  {
    "id": 172,
    "question": "C++ dasturida faylni o’qish uchun ochish usulini aniqlang?",
    "options": [
      "f = fopen(“bir.txt\", “r\")",
      "f = fopen(“bir.txt\", “w\")",
      "f = fopen(“bir.txt\", “a\")",
      "f = fopen(“bir.txt\", “b\")"
    ],
    "answer": "f = fopen(“bir.txt\", “r\")"
  },
  {
    "id": 173,
    "question": "C++ dasturida faylni yozish uchun ochish usulini aniqlang?",
    "options": [
      "f = fopen(“bir.txt\", “w\")",
      "f = fopen(“bir.txt\", “r\")",
      "f = fopen(“bir.txt\", “a\")",
      "f = fopen(“bir.txt\", “b\")"
    ],
    "answer": "f = fopen(“bir.txt\", “w\")"
  },
  {
    "id": 174,
    "question": "C++ dasturida Faylni yopish usulini aniqlang?",
    "options": [
      "close ( f );",
      "food ( f );",
      "write( f );",
      "read ( f );"
    ],
    "answer": "close ( f );"
  },
  {
    "id": 175,
    "question": "Ikkilik sanoq tizimida 1102+1012  qo’shilsa   nechaga teng bo'ladi?",
    "options": [
      "1011",
      "101",
      "0100",
      "0010"
    ],
    "answer": "1011"
  },
  {
    "id": 176,
    "question": "C++ dasturida takrorlash usulini aniqlang?",
    "options": [
      "do... whil",
      "food ( f );",
      "write( f );",
      "read ( f );"
    ],
    "answer": "do... whil"
  },
  {
    "id": 177,
    "question": "Ushbu matematik   ifodani C++ dasturida  yozilishini aniqlang?",
    "options": [
      "sqrt(x)",
      "sqr(x)",
      "",
      "(x*x)"
    ],
    "answer": "sqrt(x)"
  },
  {
    "id": 178,
    "question": "C++ tilida qiymat berish buyrug’ini aniqlang?",
    "options": [
      "a=sqrt(x)",
      "a==sqr(x)",
      "a=",
      "(x*x)"
    ],
    "answer": "a=sqrt(x)"
  },
  {
    "id": 179,
    "question": "Ushbu matematik   ifodani C++ dasturida  yozilishini aniqlang?",
    "options": [
      "pow(x,1./m)",
      "sqr(x)",
      "pow(1/m,1)",
      "sqrt(x)"
    ],
    "answer": "pow(x,1./m)"
  },
  {
    "id": 180,
    "question": "Ushbu matematik    ifodani C++ dasturida  yozilishini aniqlang?",
    "options": [
      "abs(x)",
      "sqr(x)",
      "pow(1/m,1)",
      "sqrt(x)"
    ],
    "answer": "abs(x)"
  },
  {
    "id": 181,
    "question": "Arccos2x     ifodani C++ dasturida  yozilishini aniqlang?",
    "options": [
      "acos(2*x)",
      "acos(2x)",
      "acos2(x)",
      "acos(x)"
    ],
    "answer": "acos(2*x)"
  },
  {
    "id": 182,
    "question": "Arctg2x     ifodani  C++ dasturida  yozilishini aniqlang?",
    "options": [
      "Pow(atan(x),2)",
      "Atan2(x)",
      "Atan(2x)",
      "Atan(2*x)"
    ],
    "answer": "Pow(atan(x),2)"
  },
  {
    "id": 183,
    "question": "Arctgx+3    ifodani  C++ dasturida  yozilishini aniqlang?",
    "options": [
      "Atan(x+3)",
      "xatan(x)",
      "atan(x*x)",
      "atan(xx)"
    ],
    "answer": "Atan(x+3)"
  },
  {
    "id": 184,
    "question": "Hisoblash tarmoqlarning qanday turlarini bilasiz?",
    "options": [
      "lan, man, wan",
      "mintaqaviy, aloxida, quyi",
      "lokal, taqsimlangan, yuqori",
      "lokal, dialogli, matnli"
    ],
    "answer": "lan, man, wan"
  },
  {
    "id": 185,
    "question": "Dasturiy ta’minot tarkibiga nimalar kiradi?",
    "options": [
      "Tizimli va amaliy dasturiy ta’minot",
      "Amaliy, grafik dasturlar",
      "Maxsus dasturlar",
      "Axborot taminoti"
    ],
    "answer": "Tizimli va amaliy dasturiy ta’minot"
  },
  {
    "id": 186,
    "question": "Skaner nima ?",
    "options": [
      "Tasvirlarni elektron shaklga o‘tkazuvchi qurilma",
      "Tarmoqda ishlash vositasi",
      "Bosmaga chiqaruvchi qurilma",
      "Malumotlarni kiritish"
    ],
    "answer": "Tasvirlarni elektron shaklga o‘tkazuvchi qurilma"
  },
  {
    "id": 187,
    "question": "Ikkilik sanoq tizimida 110012 soni o'nlik tizimida nechaga teng bo'ladi?",
    "options": [
      "25",
      "16",
      "24",
      "28"
    ],
    "answer": "25"
  },
  {
    "id": 188,
    "question": "Sakkizlik sanoq tizimida 1+7 nechaga teng bo'ladi?",
    "options": [
      "10",
      "8",
      "7",
      "11"
    ],
    "answer": "10"
  },
  {
    "id": 189,
    "question": "Funksional tugmalar to’g’ri keltirilgan qatorni toping?",
    "options": [
      "F1,…,F12",
      "Ctrl1,…,ctrl12",
      "Alt",
      "Shift"
    ],
    "answer": "F1,…,F12"
  },
  {
    "id": 190,
    "question": "Microsoft Excel dasturida sonning kvadrat ildizini hisoblovchi funksiya qanday nomlanadi?",
    "options": [
      "Koren",
      "Znak",
      "Kvadrat",
      "Abs"
    ],
    "answer": "Koren"
  },
  {
    "id": 191,
    "question": "Microsoft Excel dasturida sonni faktorialini hisoblovchi funksiya qanday nomlanadi?",
    "options": [
      "FAKTR",
      "STEPEN",
      "OSTAT",
      "KOREN"
    ],
    "answer": "FAKTR"
  },
  {
    "id": 192,
    "question": "Excel dasturida A1=5, B1=3 bo'lsa C3=A1^B1 yacheyka qiymati nechaga teng bo'ladi?",
    "options": [
      "125",
      "18",
      "225",
      "15"
    ],
    "answer": "125"
  },
  {
    "id": 193,
    "question": "Axborot ta’lim tarmog’i internetdagi sayt nomini ko’rsating",
    "options": [
      "ziyonet.uz",
      "mtrk.uz",
      "google.uz",
      "www"
    ],
    "answer": "ziyonet.uz"
  },
  {
    "id": 194,
    "question": "Milliy axborot qidiruv tizimi internetdagi sayt nomini ko’rsating",
    "options": [
      "www.uz",
      "edu.uz",
      "ziyonet.uz",
      "mtrk.uz"
    ],
    "answer": "www.uz"
  },
  {
    "id": 195,
    "question": "Global tarmoqqa ulanish uchun qanday qurilma bo‘lishi kerak ?",
    "options": [
      "Modem",
      "Videokarta",
      "Tarmoq platasi",
      "Tovush platasi"
    ],
    "answer": "Modem"
  },
  {
    "id": 196,
    "question": "Internet tarmog‘i nima ?",
    "options": [
      "Kompyuterlarning o‘zaro bog‘langan global tarmog‘i",
      "Shaharlararo kompyuter tarmog‘i",
      "Markaziy kompyuter bilan bog‘langan tarmoq",
      "Kompyuterlarning o‘zaro bog‘langan lokal tarmog‘i"
    ],
    "answer": "Kompyuterlarning o‘zaro bog‘langan global tarmog‘i"
  }
];

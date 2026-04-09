// Informatika testlari
const test1Data = [
  {
    "id": 1,
    "question": "LabVIEW da yuzadagi panel nima?",
    "options": [
      "virtual uskunaning interfaol foydalanadigan interfeysi deb aytiladi",
      "grafik dasturlash tilida yaratilgan dastur kodi deb aytiladi",
      "foydalanuvchi kiritadigan ma'lumotlar",
      "foydalanuvchiga chiqariladigadigan ma'lumotlar"
    ],
    "answer": "virtual uskunaning interfaol foydalanadigan interfeysi deb aytiladi"
  },
  {
    "id": 2,
    "question": "LabVIEW da diagrammalar-bloki nima?",
    "options": [
      "LabVIEW grafik dasturlash tilida yaratilgan dastur kodi deb aytiladi",
      "virtual uskunaning interfaol foydalanadigan interfeysi",
      "foydalanuvchi kiritadigan ma'lumotlar",
      "foydalanuvchiga chiqariladigadigan ma'lumotlar"
    ],
    "answer": "LabVIEW grafik dasturlash tilida yaratilgan dastur kodi deb aytiladi"
  },
  {
    "id": 3,
    "question": "LabVIEW da \"boshqarish elementi\" nima?",
    "options": [
      "foydalanuvchi tomonidan kiritadigan ma'lumotlar to'plami",
      "grafik dasturlash tilida yaratilgan dastur kodi deb aytiladi",
      "virtual uskunaning interfaol foydalanadigan interfeysi",
      "foydalanuvchiga chiqariladigadigan ma'lumotlar"
    ],
    "answer": "foydalanuvchi tomonidan kiritadigan ma'lumotlar to'plami"
  },
  {
    "id": 4,
    "question": "LabVIEW da \"indikator\" nima?",
    "options": [
      "foydalanuvchiga yoki ekranga chiqariladigadigan ma'lumotlar",
      "foydalanuvchi kiritadigan ma'lumotlar",
      "grafik dasturlash tilida yaratilgan dastur kodi deb aytiladi",
      "virtual uskunaning interfaol foydalanadigan interfeysi"
    ],
    "answer": "foydalanuvchiga yoki ekranga chiqariladigadigan ma'lumotlar"
  },
  {
    "id": 5,
    "question": "Odatda diagrammalar-bloki nimalardan iborta bo'ladi?",
    "options": [
      "terminallar, bog'lamlar, o'tkazgichlar",
      "yuzadagi panel, indikatorlar",
      "bosqarish elementlari, indikatorlar",
      "indikatorlar, terminallar"
    ],
    "answer": "terminallar, bog'lamlar, o'tkazgichlar"
  },
  {
    "id": 6,
    "question": "LabVIEW da diagrammalar-blokida bir xil tipdagi boshqarish elementlari va indikatorlar nimasi bilan farqlanadi?",
    "options": [
      "Terminallar ramkasi yog'on yoki maylinligi bilan",
      "Terminallar ramkasi rangi bilan",
      "Terminallar shakli bilan",
      "Terminallardagi yozuv bilan"
    ],
    "answer": "Terminallar ramkasi yog'on yoki maylinligi bilan"
  },
  {
    "id": 7,
    "question": "LabVIEW da ma'lumotlar bog'lami nima?",
    "options": [
      "bu dasturning ixtiyoriy bajariluvchi elementining umumiy nomi",
      "virtual uskunaning interfaol foydalanadigan interfeysi",
      "foydalanuvchi kiritadigan ma'lumotlar",
      "foydalanuvchiga chiqariladigadigan ma'lumotlar"
    ],
    "answer": "bu dasturning ixtiyoriy bajariluvchi elementining umumiy nomi"
  },
  {
    "id": 8,
    "question": "LabVIEW da virtual uskunadagi diagrammalar blokida \"Qo'shish\" funktsiyasi joylashgan. Bu diagramma blokida qanday tipdagi ob'yekt turiga kiradi?",
    "options": [
      "Bog'lam;",
      "Terminallar;",
      "O'tkazgichlar;",
      "O'zgaruvchilar;"
    ],
    "answer": "Bog'lam;"
  },
  {
    "id": 9,
    "question": "LabVIEW dasturini bajarilishini boshqarish tamoyili nima?",
    "options": [
      "Ma'lumotlar oqimi",
      "Funktsiya",
      "O'tkazgichlar",
      "Bog'lamlar"
    ],
    "answer": "Ma'lumotlar oqimi"
  },
  {
    "id": 10,
    "question": "LabVIEW da VIU(virtual ichki uskuna) nima?",
    "options": [
      "bu VU(virtual uskuna) bo'lib, uni siz boshqa VU dan chaqirasiz",
      "virtual uskunaning interfaol foydalanadigan interfeysi",
      "grafik dasturlash tilida yaratilgan dastur kodi deb aytiladi",
      "foydalanuvchi kiritadigan ma'lumotlar"
    ],
    "answer": "bu VU(virtual uskuna) bo'lib, uni siz boshqa VU dan chaqirasiz"
  },
  {
    "id": 11,
    "question": "LabVIEW da \"Belgi (Label)\" nima?",
    "options": [
      "yuzadagi panel va diagrammalar blokidagi komponentlarni nomlovchi matn bloke",
      "bu VU(virtual uskuna) bo'lib, uni siz boshqa VU dan chaqirasiz",
      "virtual uskunaning interfaol foydalanadigan interfeysi",
      "LabVIEW grafik dasturlash tilida yaratilgan dastur kodi deb aytiladi"
    ],
    "answer": "yuzadagi panel va diagrammalar blokidagi komponentlarni nomlovchi matn bloke"
  },
  {
    "id": 12,
    "question": "LabVIEW da necha xil belgi turi mavjud?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": "3"
  },
  {
    "id": 13,
    "question": "LabVIEW da belgilarning birinchi turi qanday nomlanadi?",
    "options": [
      "Shaxsiy;",
      "O'tkazgichlar;",
      "Erkin joylashgan;",
      "VIU(virtual ichki uskuna) belgilari;"
    ],
    "answer": "Shaxsiy;"
  },
  {
    "id": 14,
    "question": "LabVIEW da belgilarning ikkinchi turi qanday nomlanadi?",
    "options": [
      "O'tkazgichlar;",
      "Shaxsiy belgilar;",
      "Erkin hoylashgan belgilar;",
      "VIU(virtual ichki uskuna) belgilari;"
    ],
    "answer": "O'tkazgichlar;"
  },
  {
    "id": 15,
    "question": "LabVIEW da belgilarning uchinchi turi qanday nomlanadi?",
    "options": [
      "Erkin;",
      "Shaxsiy;",
      "O'tkazgichlar;",
      "VIU(virtual ichki uskuna) belgilari;"
    ],
    "answer": "Erkin;"
  },
  {
    "id": 16,
    "question": "LabVIEW da \"Sarlavha\" nima?",
    "options": [
      "matn hisoblanib, u boshqaruvchi element yoki indikatorni izohlaydi",
      "komponentlarni nomlovchi matn bloki",
      "virtual uskunaning interfaol foydalanadigan interfeysi",
      "grafik dasturlash tilida yaratilgan dastur kodi deb aytiladi"
    ],
    "answer": "matn hisoblanib, u boshqaruvchi element yoki indikatorni izohlaydi"
  },
  {
    "id": 17,
    "question": "LabVIEW da \"O'tkazuvchilar belgisi\" nima?",
    "options": [
      "diagrammalar blokini izohlash uchun juda qulay vositadir",
      "indikatorni izohlaydi",
      "komponentlarni nomlovchi matn bloki",
      "uskunaning interfaol foydalanadigan interfeysi"
    ],
    "answer": "diagrammalar blokini izohlash uchun juda qulay vositadir"
  },
  {
    "id": 18,
    "question": "LabVIEW tuzilishlarda faqatgina o'tkazgich va tuzilish chegarasi kesishgan nuqtada .. yaratiladi. U nima?",
    "options": [
      "\"tunnel\";",
      "\"bog'lam\";",
      "\"hodisalar\";",
      "\"avtoindekslash\";"
    ],
    "answer": "\"tunnel\";"
  },
  {
    "id": 19,
    "question": "LabVIEW da yaratilgan virtual uskunani qaysi manzilda(kompyuter xotirasi papkasida) saqlash maslahat berilmaydi?",
    "options": [
      "vi.lib;",
      "library.vi;",
      "Project.lib;",
      "Lib.project;"
    ],
    "answer": "vi.lib;"
  },
  {
    "id": 20,
    "question": "LabVIEW da \"Qadamba-qadam\" bajarilish nima uchun kerak?",
    "options": [
      "Xatolarni topish uchun;",
      "Natijalarni ko'rish uchun;",
      "Virtual uskunani bajartirish uchun;",
      "VIU(virtual ichki uskunani) chaqirish uchun;"
    ],
    "answer": "Xatolarni topish uchun;"
  },
  {
    "id": 21,
    "question": "LabVIEW da \"To'xtatish nuqtasi\" nima uchun kerak?",
    "options": [
      "Xatolarni topish uchun;",
      "Natijalarni ko'rish uchun;",
      "Virtual uskunani bajartirish uchun;",
      "VIU(virtual ichki uskunani) chaqirish uchun;"
    ],
    "answer": "Xatolarni topish uchun;"
  },
  {
    "id": 22,
    "question": "LabVIEW da asosiy necha xildagi tsikllar mavjud?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "2"
  },
  {
    "id": 23,
    "question": "LabVIEW da tuzilishlar nima?",
    "options": [
      "Oddiy dasturlash tillari operatorlariga o'xshab virtual uskuna bajarilishini boshqaradi",
      "diagrammalar blokini izohlash uchun juda qulay vositadir",
      "matn hisoblanib, u boshqaruvchi element yoki indikatorni izohlaydi",
      "komponentlarni nomlovchi matn bloki"
    ],
    "answer": "Oddiy dasturlash tillari operatorlariga o'xshab virtual uskuna bajarilishini boshqaradi"
  },
  {
    "id": 24,
    "question": "LabVIEW da tsiklarning birinchi turi(iteratsiyalar sonini qayd etish) tuzilishi nomini to'g'ri belgilang?",
    "options": [
      "For Loop;",
      "While Loop;",
      "Case Structures;",
      "Event Structures;"
    ],
    "answer": "For Loop;"
  },
  {
    "id": 25,
    "question": "LabVIEW da tsiklarning ikkinchi turi(shart bo'yicha tsikl) tuzilishi nomini to'g'ri belgilang?",
    "options": [
      "While Loop;",
      "Events For Loop;",
      "Case Structures;",
      "Event Structures;"
    ],
    "answer": "While Loop;"
  },
  {
    "id": 26,
    "question": "LabVIEW da For Loop tsiklini takroran bajarilishi tsikl tarkibiga kirgan massivga bog'liqmi?",
    "options": [
      "Avtoindekslashga bog'liq;",
      "For Loop tsikliga ishlatishga bog'liq;",
      "While Loop tsikliga ishlatishga bog'liq;",
      "Terminalga berilgan iteratsiyalar soni qiymatiga bog'liq;"
    ],
    "answer": "Avtoindekslashga bog'liq;"
  },
  {
    "id": 27,
    "question": "LabVIEW da For Loop tsiklini muddatdan oldin to'xtatish mumkin?",
    "options": [
      "Maxsus terminal yordamida;",
      "While Loop tsiklini qo'llashga bo'gliq;",
      "Terminalga berilgan iteratsiyalar soni qiymatiga bog'liq;",
      "Avtoindekslashni qo'llashga bog'liq;"
    ],
    "answer": "Maxsus terminal yordamida;"
  },
  {
    "id": 28,
    "question": "LabVIEW da While Loop tsikli standart holatda qaysi mantiqiy qiymatda takrorlash to'xtatiladi?",
    "options": [
      "True",
      "False",
      "And",
      "Or"
    ],
    "answer": "True"
  },
  {
    "id": 29,
    "question": "LabVIEW da While Loop tsiklini \"yo'q\" mantiqiy qiymatda takrorlash to'xtatilishini ta'minlash maqsadida yordamchi menyuning qaysi optsiyasidan foydalanish zarur?",
    "options": [
      "Continue if True",
      "if False",
      "Stop if True",
      "Stop if False"
    ],
    "answer": "Continue if True"
  },
  {
    "id": 30,
    "question": "LabVIEW da iteratsiyalar sonini qayd etish tsiklini muddatdan oldin shart bo'yicha to'xtatish imkoniyatini ta'minlash uchun yordamchi menyuning qaysi optsiyasidan foydalanish zarur?",
    "options": [
      "conditional terminal",
      "Continue if True",
      "Continue if False",
      "Stop if True"
    ],
    "answer": "conditional terminal"
  },
  {
    "id": 31,
    "question": "\"Shart bo'yicha tsikl doimo bir marotaba bo'lsa hamki bajariladi, iteratsiyalar sonini qayd etish tsikli esa bir marotaba ham bajarilmasligi mumkin\" degan fikr to'grimi?",
    "options": [
      "While Loop va For Loop tsiklida",
      "Faqat while loop tsiklida",
      "Faqat 1-qism tog'ri",
      "Faqat 2-qism to'g'ri"
    ],
    "answer": "While Loop va For Loop tsiklida"
  },
  {
    "id": 32,
    "question": "LabVIEW da siljuvchan registrlarni tsikl tuzilishlarining yordamchi menyuning qaysi optsiyasi yordamida paydo qilish mumkin?",
    "options": [
      "Add shift register terminali",
      "conditional terminal",
      "Continue if True",
      "Stop if True"
    ],
    "answer": "Add shift register terminali"
  },
  {
    "id": 33,
    "question": "Variant tuzilmasini ishlatganda standart qanday variantlar avtomatik mavjud bo'ladi?",
    "options": [
      "True va False",
      "Sonli",
      "0,1",
      "0-9"
    ],
    "answer": "True va False"
  },
  {
    "id": 34,
    "question": "Formula bog'lamiga qiymat kiritish uchun yordamchi menyuning qaysi optsiyasidan foydalanish kerak?",
    "options": [
      "Add Input;",
      "Add Output;",
      "Add Input Value;",
      "Add Output Value;"
    ],
    "answer": "Add Input;"
  },
  {
    "id": 35,
    "question": "Formula bog'lamida har bir formula ifodasi oxirida qaysi belgi bilan yakunlanishi zarur?",
    "options": [
      ";",
      ":",
      ",",
      "."
    ],
    "answer": ";"
  },
  {
    "id": 36,
    "question": "Formula bog'lami tarkibida shart bo'yicha hisoblashlarni amalga oshirish imkoniyati mavjudmi?",
    "options": [
      "Maxsus ifoda yordamida;",
      "Maxsus terminal yordamida;",
      "Variant tuzilmasini ishlatish orqali;",
      "Tsikllarni qo'llagan holatda ishlatilganda;"
    ],
    "answer": "Maxsus ifoda yordamida;"
  },
  {
    "id": 37,
    "question": "LabVIEW da massiv elementlari tartibi doim nechadan boshlanadi?",
    "options": [
      "0;",
      "1;",
      "Siz ko'rsatgan qiymatdan;",
      "LabVIEW tomonidan o'zi belgilanadi"
    ],
    "answer": "0;"
  },
  {
    "id": 38,
    "question": "LabVIEW da massivlarni yuzadagi panelda yaratish uchun qaysi paneldan foydalanish kerak?",
    "options": [
      "Modern >> Array Matrix&Cluster",
      "Modern >> Numberic",
      "Modern >> Boolean",
      "Modern >> String & Path"
    ],
    "answer": "Modern >> Array Matrix&Cluster"
  },
  {
    "id": 39,
    "question": "massiv tipini aniqlang?",
    "options": [
      "Aniqlanmagan",
      "Sonli",
      "Matnli",
      "Boolean"
    ],
    "answer": "Aniqlanmagan"
  },
  {
    "id": 40,
    "question": "LabVIEW da massiv shablonini yuzadagi panelda joylashtirilganda va uning tipi aniq bo'lmaganda diagramma blokida uning terminali qaysi rangda bo'ladi?",
    "options": [
      "Qora",
      "Oq",
      "Qizil",
      "Ko'k"
    ],
    "answer": "Qora"
  },
  {
    "id": 41,
    "question": "LabVIEW da massiv terminalini oddiy terminallardan nimasi bilan farqlash mumkin ?",
    "options": [
      "Kvadrat qavslar mavjudligi",
      "Qora rangda bo'lishi",
      "O'tkazgich qalinligi",
      "O'tkazgich mayinligi"
    ],
    "answer": "Kvadrat qavslar mavjudligi"
  },
  {
    "id": 42,
    "question": "LabVIEW da diagramma blokida massiv o'tkazgichlari oddiy o'tkazgichlaridan nimasi bilan farqlanadi?",
    "options": [
      "Qalinligi;",
      "Mayinroqligi;",
      "Rangi bo'lgani;",
      "O'tkagcihdagi uchlarida tunelalrning mavjudligi;"
    ],
    "answer": "Qalinligi;"
  },
  {
    "id": 43,
    "question": "LabVIEW da avtoindekslash nima uchun zarur?",
    "options": [
      "Massiv elementlariga tsikl ichida avtomatik tartib raqami bo'yicha murojaatlash uchun",
      "Massiv elementlarini qayta raqamlash uchun",
      "Massiv lementlarini o'chirish uchun",
      "Massiv elementlarini birlashtirish uchun"
    ],
    "answer": "Massiv elementlariga tsikl ichida avtomatik tartib raqami bo'yicha murojaatlash uchun"
  },
  {
    "id": 44,
    "question": "LabVIEW da tsiklda 100 marotaba takrorlashlar soni ko'rsatilgan va unda 37 elementdan iborat bir o'lchamli massiv avtoindekslash yoqilgan holatda ulangan. Tsikl necha marotaba takrorlanadi?",
    "options": [
      "37",
      "100",
      "63",
      "137"
    ],
    "answer": "37"
  },
  {
    "id": 45,
    "question": "LabVIEW da tsiklda 100 marotaba takrorlashlar soni ko'rsatilgan va unda 137 elementdan iborat bir o'lchamli massiv avtoindekslash yoqilgan holatda ulangan. Tsikl necha marotaba takrorlanadi?",
    "options": [
      "100",
      "237",
      "200",
      "137"
    ],
    "answer": "100"
  },
  {
    "id": 46,
    "question": "LabVIEW da tsiklda 100 marotaba takrorlashlar soni ko'rsatilgan va unda 37 va 45 elementlardan iborat bir o'lchamli massivlar avtoindekslash yoqilgan holatda ulangan. Tsikl necha marotaba takrorlanadi?",
    "options": [
      "37",
      "100",
      "200",
      "137"
    ],
    "answer": "37"
  },
  {
    "id": 47,
    "question": "LabVIEW da klasterning massivdan farqi nimada?",
    "options": [
      "Elementlar har xilligi;",
      "Elementlar sonining ko'pligi;",
      "Elementlar turining bir xilligi;",
      "Elementlarni tartiblash 1 dan boshlanadi;"
    ],
    "answer": "Elementlar har xilligi;"
  },
  {
    "id": 48,
    "question": "Otsillogrammada nurlarni aks etish ob'yekti necha yangilash rejimiga ega?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": "3"
  },
  {
    "id": 49,
    "question": "Otsillogrammada nurlarni aks etish ob'yekti birinchi yangilash rejimi qanday nomalanadi?",
    "options": [
      "Panoramali;",
      "vaqtli (scope chart mode);",
      "markerli vaqt (sweep chart mode);",
      "Xomaki rejim turi;"
    ],
    "answer": "Panoramali;"
  },
  {
    "id": 50,
    "question": "Otsillogrammada nurlarni aks etish ob'yekti ikkinchi yangilash rejimi qanday nomalanadi?",
    "options": [
      "vaqtli (scope chart mode);",
      "Panoramali(stript chart mode);",
      "markerli vaqt (sweep chart mode);",
      "Elementlarni tartiblash 1 dan boshlanadi;"
    ],
    "answer": "vaqtli (scope chart mode);"
  },
  {
    "id": 51,
    "question": "Otsillogrammada nurlarni aks etish ob'yekti uchinchi yangilash rejimi qanday nomalanadi?",
    "options": [
      "markerli vaqt (sweep chart mode)",
      "Panoramali(stript chart mode)",
      "vaqtli (scope chart mode)",
      "Xomaki"
    ],
    "answer": "markerli vaqt (sweep chart mode)"
  },
  {
    "id": 52,
    "question": "LabVIEW da matnli qatorlarni yuzadagi panelda aks etishning necha xil rejimi mavjud?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": "4"
  },
  {
    "id": 53,
    "question": "LabVIEW da matnli qatorlarni yuzadagi panelda aks etishning birinchi rejimi qasi rejim?",
    "options": [
      "Norm Display;",
      "Codes Display;",
      "Password Display;",
      "HEX Code Display;"
    ],
    "answer": "Norm Display;"
  },
  {
    "id": 54,
    "question": "LabVIEW da matnli qatorlarni yuzadagi panelda aks etishning ikkinchi rejimi qasi rejim?",
    "options": [
      "Codes Display;",
      "Normal Display;",
      "Password Display;",
      "HEX Code Display;"
    ],
    "answer": "Codes Display;"
  },
  {
    "id": 55,
    "question": "LabVIEW da matnli qatorlarni yuzadagi panelda aks etishning uchinchi rejimi qasi rejim?",
    "options": [
      "Password Display",
      "Normal Display",
      "Codes Display",
      "HEX Display"
    ],
    "answer": "Password Display"
  },
  {
    "id": 56,
    "question": "LabVIEW da matnli qatorlarni yuzadagi panelda aks etishning to'rtinchi rejimi qasi rejim?",
    "options": [
      "HEX Display;",
      "Normal Display;",
      "Codes Mode Display;",
      "Password Display;"
    ],
    "answer": "HEX Display;"
  },
  {
    "id": 57,
    "question": "Yuzadagi panelda matnli boshqarish elementi joylashtirilgan va unda \"Dasturlash tillari bazasida texnik ilovalar\" yozuvi kiritilgan. Bundan tashqari yuzadagi panelda sonli indikator ham joylashtirilgan. Diagrammalar blokida terminallar orasida String Length funktsiyasini qo'llash natijasida sonli indikatorda nima akslanadi?",
    "options": [
      "43;",
      "Dasturlash tillari bazasida texnik ilovalar;",
      "Dasturlash tillari;",
      "100;"
    ],
    "answer": "43;"
  },
  {
    "id": 58,
    "question": "LabVIEW fayllardan ma'lumotlarni tezkor o'qish yoki yozish uchun qaysi funktsiyalardan foydalanishni maslahat beradi?",
    "options": [
      "Write to Measurement File va Read From Measurement File",
      "Write to Spreadsheet File va Read From Spreadsheet File",
      "Write to Text File va Read from Text File",
      "Read from Binary File va Write to Binary"
    ],
    "answer": "Write to Measurement File va Read From Measurement File"
  },
  {
    "id": 59,
    "question": "File LabVIEW fayllardan jadval ko'rinishidagi(formati) ma'lumotlarni o'qish yoki yozish uchun qaysi funktsiyalardan foydalanishni maslahat beradi?",
    "options": [
      "Write to Spreadsheet File va Read From Spreadsheet File",
      "File va Read From Measurement File",
      "Write to Text File va Read from Text File",
      "Read from Binary File va Write to Binary File"
    ],
    "answer": "Write to Spreadsheet File va Read From Spreadsheet File"
  },
  {
    "id": 60,
    "question": "LabVIEW fayllardan matnli ma'lumotlarni o'qish yoki yozish uchun qaysi funktsiyalardan foydalanishni maslahat beradi?",
    "options": [
      "Write to Text File va Read from Text File",
      "Read From Measurement File",
      "Read From Spreadsheet File",
      "Write to Binary File"
    ],
    "answer": "Write to Text File va Read from Text File"
  },
  {
    "id": 61,
    "question": "LabVIEW fayllardan ikkilik sanoq tizimidagi ma'lumotlarni o'qish yoki yozish uchun qaysi funktsiyalardan foydalanishni maslahat beradi?",
    "options": [
      "Read from Binary File va Write to Binary File",
      "Read From Measurement File",
      "Read From Spreadsheet File",
      "Read from Text File"
    ],
    "answer": "Read from Binary File va Write to Binary File"
  },
  {
    "id": 62,
    "question": "LabVIEW da necha xil o'zgaruvchilar va turlari mavjud?",
    "options": [
      "3 xil: mahalluy, global va tarmoqli",
      "2 xil: mahalliy va global",
      "3 xil: mahalliy, global va shartli",
      "1 xil: mahalliy"
    ],
    "answer": "3 xil: mahalluy, global va tarmoqli"
  },
  {
    "id": 63,
    "question": "Mahalliy o'zgaruvchilariga to'g'ri ta'rif berilgan variantni tanlang",
    "options": [
      "diagrammalar blokining turli nuqtalaridan o'tkazuvchi ma'lumotlarini ob'yekt terminaliga ulash imkoniyatingiz bo'lmagan holatda yuzadagi panel ob'yektiga murojaat etish imkonini beradi",
      "ixtiyoriy tipdagi qiymatlarga bir necha VU orasida bir vaqtning o'zida bir nechta VU baravar ishlaganda yoki VIU lar orasida signlallarni uzatish imkoniyatingiz bo'lmaganda ularga murojaat etish imkonini beradi",
      "xuddi global o'zgaruvchilarga o'xshaydi, lekin ular turli mahalliy va tarmoq dasturlarida ishlaydi",
      "Mahalliy tarmoqda ishlaydi"
    ],
    "answer": "diagrammalar blokining turli nuqtalaridan o'tkazuvchi ma'lumotlarini ob'yekt terminaliga ulash imkoniyatingiz bo'lmagan holatda yuzadagi panel ob'yektiga murojaat etish imkonini beradi"
  },
  {
    "id": 64,
    "question": "Global o'zgaruvchilariga to'g'ri ta'rif berilgan variantni tanlang",
    "options": [
      "ixtiyoriy tipdagi qiymatlarga bir necha VU orasida bir vaqtnign o'zida bir nechta VU baravar ishlaganda yoki VIU lar orasida signlallarni uzatish imkoniyatingiz bo'lmaganda ularga murojaat etish imkonini beradi",
      "diagrammalar blokining turli nuqtalaridan o'tkazuvchi ma'lumotlarini ob'yekt terminaliga ulash imkoniyatingiz bo'lmagan holatda yuzadagi panel ob'yektiga murojaat etish imkonini beradi",
      "xuddi global o'zgaruvchilarga o'xshaydi, lekin ular turli mahalliy va tarmoq dasturlarida ishlaydi",
      "Internet tarmog'ida ishlaydi"
    ],
    "answer": "ixtiyoriy tipdagi qiymatlarga bir necha VU orasida bir vaqtnign o'zida bir nechta VU baravar ishlaganda yoki VIU lar orasida signlallarni uzatish imkoniyatingiz bo'lmaganda ularga murojaat etish imkonini beradi"
  },
  {
    "id": 65,
    "question": "Tarmoq o'zgaruvchilariga to'g'ri ta'rif berilgan variantni tanlang",
    "options": [
      "xuddi global o'zgaruvchilarga o'xshaydi, lekin ular turli mahalliy va tarmoq dasturlarida ishlaydi",
      "Internet tarmog'ida ishlaydi",
      "Mahalliy tarmoqda ishlaydi",
      "Korporativ tarmoqda ishlaydi"
    ],
    "answer": "xuddi global o'zgaruvchilarga o'xshaydi, lekin ular turli mahalliy va tarmoq dasturlarida ishlaydi"
  },
  {
    "id": 66,
    "question": "Bir o'zgaruvchi yordamida parallel tsikllarni nazorat etish uchun qanday o'zgaruvchilardan foydalanish mumkin?",
    "options": [
      "Mahalliy;",
      "Global (World);",
      "Tarmoq(umumiy);",
      "Tsikl o'zgaruvchisi;"
    ],
    "answer": "Mahalliy;"
  },
  {
    "id": 67,
    "question": "Ixtiyoriy boshqarish elementi indikator va aksincha boshqarish elementi sifatida ishaltilishi uchun qanday o'zgaruvchilardan foydalanish mumkin?",
    "options": [
      "Mahalliy;",
      "Global (World);",
      "Tarmoq(umumiy);",
      "Tsikl o'zgaruvchisi;"
    ],
    "answer": "Mahalliy;"
  },
  {
    "id": 68,
    "question": "O'QISH rejimidagi mahalliy o'zgaruvchi bu - .",
    "options": [
      "Boshqarish elementi",
      "Indikator",
      "Variant tuzilmasin",
      "Tsikl"
    ],
    "answer": "Boshqarish elementi"
  },
  {
    "id": 69,
    "question": "YOZISH rejimidagi mahalliy o'zgaruvchi bu - .",
    "options": [
      "Indikator;",
      "Boshqarish elementi;",
      "Variant tuzilmasin;",
      "Formul bog'lami;"
    ],
    "answer": "Indikator;"
  },
  {
    "id": 70,
    "question": "Xususiyatlar paneli nima uchun ishlatiladi?",
    "options": [
      "Yuzadagi panel ob'yektlarini(boshqarish elementi va indikatorlar) xususiyatlari (masalan rangi, yozuvi, jolashuvi, ko'rinish/ko'rinmasligi va hokazo) dasturiy-dinamik(dastur ishlayotganda) o'zgartirish uchun",
      "Yuzadagi panel ob'yektlarini(boshqarish elementi va indikatorlar) xususiyatlari(masalan rangi, yozuvi, jolashuvi, ko'rinish/ko'rinmasligi va hokazo) o'zgartirish uchun",
      "Diagramma blokidagi terminallarni xususiyatlari(masalan rangi, yozuvi, jolashuvi, ko'rinish/ko'rinmasligi va hokazo) o'zgartirish uchun",
      "Diagramma blokidagi terminallarni xususiyatlari (masalan rangi, yozuvi, jolashuvi, ko'rinish/ko'rinmasligi va hokazo) dasturiy (dastur ishlayotganda) o'zgartirish uchun"
    ],
    "answer": "Yuzadagi panel ob'yektlarini(boshqarish elementi va indikatorlar) xususiyatlari (masalan rangi, yozuvi, jolashuvi, ko'rinish/ko'rinmasligi va hokazo) dasturiy-dinamik(dastur ishlayotganda) o'zgartirish uchun"
  },
  {
    "id": 71,
    "question": "Xususiyatlar bog'lamini qanday chiqarish kerak?",
    "options": [
      "Yordamchi menyudan Create >> Property Node",
      "Yordamchi menyudan Property Node",
      "Yordamchi menyudan Invoke node",
      "Yordamchi menyudan Create >> Node"
    ],
    "answer": "Yordamchi menyudan Create >> Property Node"
  },
  {
    "id": 72,
    "question": "Hodisa tuzilmasini diagramma blokida qayerdan toppish mumkin?",
    "options": [
      "Programming >> Structures bo'limidan Event Structure",
      "Modern >> Structures bo'limidan Event Structure",
      "Programming bo'limidan Event Structure",
      "Modern bo'limidan Event Structure"
    ],
    "answer": "Programming >> Structures bo'limidan Event Structure"
  },
  {
    "id": 73,
    "question": "\"Sonli o'zgaruvchi qiymatini o'zgartirdingiz\" bu qanday hodisa bo'ladimi?",
    "options": [
      "Faol hodisa;",
      "Passiv hodisa;",
      "Yo'q bu harakat;",
      "Yo'q bu vaziyat;"
    ],
    "answer": "Faol hodisa;"
  },
  {
    "id": 74,
    "question": "Hodisa tuzilmasini diagramma blokida joylashtirganizda avtomatik qanday hodisaga moslangan bo'ladi?",
    "options": [
      "Vaqt o'tishi hodisasiga;",
      "Tugma bosilishi hodisasiga;",
      "Dasturni ishga tushurish hodisasiga;",
      "Hech qanday hodisaga moslanmagan;"
    ],
    "answer": "Vaqt o'tishi hodisasiga;"
  },
  {
    "id": 75,
    "question": "Vaqt o'tishi hodisasiga moslangan hodisa tuzilmasida vaqtga qanday qiymat avtomatik berilgan bo'ladi?",
    "options": [
      "-1",
      "1",
      "0",
      "1000"
    ],
    "answer": "-1"
  },
  {
    "id": 76,
    "question": "Vaqt o'tishi hodisasiga moslangan hodisa tuzilmasida \"-1\" qiymati belgilangan bo'lsa hodisa tuzilmasi qanhca vaqt kutadi yoki qachon bajariladi?",
    "options": [
      "Cheksiz kutadi;",
      "0 millisekund kutadi;",
      "Umuman kutmaydi;",
      "1000 millsekund kutadi;"
    ],
    "answer": "Cheksiz kutadi;"
  },
  {
    "id": 77,
    "question": "Hodisa tuzilmasiga yangi hodisani qayd etish uchun nima qilish kerak?",
    "options": [
      "Yordamchi menyudan Add Event Case. ni tanlash zarur;",
      "Yordamchi menyudan Edit Events Handled by this Case ni tanlash zarur;",
      "Yordamchi menyudan Duplicate Event Case ni tanlash zarur;",
      "Yordamchi menyudan Delete Event Case ni tanlash zarur bo'ladi;"
    ],
    "answer": "Yordamchi menyudan Add Event Case. ni tanlash zarur;"
  },
  {
    "id": 78,
    "question": "Hodisa tuzilmasiga joriy hodisani o'zgartirish uchun nima qilish kerak?",
    "options": [
      "Yordamchi menyudan Edit Events Handled by this Case ni tanlash zarur",
      "Yordamchi menyudan Add Event Case. ni tanlash zarur",
      "Yordamchi menyudan Duplicate Event Case ni tanlash zarur",
      "Yordamchi menyudan Delete Event Case ni tanlash zarur"
    ],
    "answer": "Yordamchi menyudan Edit Events Handled by this Case ni tanlash zarur"
  },
  {
    "id": 79,
    "question": "Hodisa tuzilmasiga joriy hodisadan nusxa olish uchun nima qilish kerak?",
    "options": [
      "Yordamchi menyudan Duplicate Event Case ni tanlash zarur",
      "Yordamchi menyudan Add Event Case. ni tanlash zarur",
      "Yordamchi menyudan Edit by this Case ni tanlash zarur",
      "Yordamchi menyudan Delete Event Case ni tanlash zarur"
    ],
    "answer": "Yordamchi menyudan Duplicate Event Case ni tanlash zarur"
  },
  {
    "id": 80,
    "question": "Hodisa tuzilmasiga joriy hodisani o'chirish uchun nima qilish kerak?",
    "options": [
      "Yordamchi menyudan Delete Event Case ni tanlash zarur",
      "Yordamchi menyudan Add Event Case ni tanlash zarur",
      "Yordamchi menyudan Edit this Case ni tanlash zarur",
      "Yordamchi menyudan Duplicate Case ni tanlash zarur"
    ],
    "answer": "Yordamchi menyudan Delete Event Case ni tanlash zarur"
  },
  {
    "id": 81,
    "question": "Hodisa tuzilmasida qanday qo'shimcha terminallar mavjud va qaysilar?",
    "options": [
      "2 ta: ma'lumotlari bog'lami(Event Data Node) va hodisa filtrlari bog'lami(Event Filter Node)",
      "1 ta: hodisa qidiruvi bog'lami(Event Find Node)",
      "1 ta: ma'lumotlari bog'lami(Event Data Node)",
      "1 ta: hodisa filtrlari bog'lami(Event Filter Node)"
    ],
    "answer": "2 ta: ma'lumotlari bog'lami(Event Data Node) va hodisa filtrlari bog'lami(Event Filter Node)"
  },
  {
    "id": 82,
    "question": "LabVIEW da necha turdagi hodisalar mavjud va qaysilar?",
    "options": [
      "2 turdagi: Xabar-hodisalar va filtr hodisalar",
      "1 turdagi: Qidiruv hodisalar",
      "1 turdagi: Xabar-hodisalar",
      "1 turdagi: Filtr hodisalar"
    ],
    "answer": "2 turdagi: Xabar-hodisalar va filtr hodisalar"
  },
  {
    "id": 83,
    "question": "LabVIEW da kodlarni olib olib tashlash tuzilmalari an'anaviy dasturashdagi qaysi konstruktsiya bilan mos keladi?",
    "options": [
      "Izoh;",
      "Shart operatori;",
      "Tsikl operatori;",
      "O'chirish operatori;"
    ],
    "answer": "Izoh;"
  },
  {
    "id": 84,
    "question": "LabVIEW da kodlarni olib olib tashlash tuzilmalari turi nechta va qaysilar?",
    "options": [
      "2 ta: Diagram Disable va Conditional Disable",
      "2 ta: Diagram Disable va Case Disable",
      "1 ta: Diagram Disable",
      "1 ta: Conditional Disable"
    ],
    "answer": "2 ta: Diagram Disable va Conditional Disable"
  },
  {
    "id": 85,
    "question": "LabVIEW da kodlarni olib olib tashlash tuzilmalari qayerda joylashgan?",
    "options": [
      "Programming >> Structures",
      "Tools >> Modern",
      "Programming",
      "Modern"
    ],
    "answer": "Programming >> Structures"
  },
  {
    "id": 86,
    "question": "LabVIEW da kodlarni olib tashlash tuzilmalarida 2 ta variantni faollashtirish mumkinmi?",
    "options": [
      "Faqat birta tuzilmani faollashtirish mumkin",
      "Birorta variantni faollashtirmaslik mumkin",
      "3 tani faollashtirish mumkin",
      "2 tadan ko'p bo'lmaydi"
    ],
    "answer": "Faqat birta tuzilmani faollashtirish mumkin"
  },
  {
    "id": 87,
    "question": "LabVIEW da kodlarni olib tashlash tuzilmalarida faol variantni qanday bilish mumkin?",
    "options": [
      "* belgisini mavjudligi",
      "? belgisi mavjudligi",
      "+ belgisi mavjudligi",
      "- belgisi mavjudligi"
    ],
    "answer": "* belgisini mavjudligi"
  },
  {
    "id": 88,
    "question": "Siz boshqa an'anaviy dasturlash tillarida yozilgan dasturlar yoki kodlarni LabVIEW da foydalanishingiz mukinmi va necha usul orqali mumkin?",
    "options": [
      "3 usul orqali",
      "4 usul orqali",
      "5 usul orqali",
      "6 usul orqali"
    ],
    "answer": "3 usul orqali"
  },
  {
    "id": 89,
    "question": "LabvIEW da tezkor VIU larni yaratish uchun qaysi buyruqdan foydalanish kerak?",
    "options": [
      "Edit - Create Sub VI",
      "Create Sub VI",
      "Edit Sub VI",
      "Make Sub VI"
    ],
    "answer": "Edit - Create Sub VI"
  },
  {
    "id": 90,
    "question": "LabvIEW da tezkor VIU larni yaratish uchun birinchi navbatda qanday ishni bajarish zarur?",
    "options": [
      "Diagramma blokidan kerakli sxema qismini tanlash kerak",
      "elementlari va indikatorlarni tanlash kerak",
      "Diagramma blokidan tsiklni tanlash kerak",
      "Diagramma blokidan variant tuzilmasini tanlash kerak"
    ],
    "answer": "Diagramma blokidan kerakli sxema qismini tanlash kerak"
  },
  {
    "id": 91,
    "question": "LabVIEW da tezkor VIU larni yaratish uchun birinchi shart qanday?",
    "options": [
      "28 ta dan kirish va chiqishga ega bo'lmasligi kerak",
      "36 ta dan kirish va chiqishga ega bo'lmasligi kerak",
      "34 ta dan kirish va chiqishga ega bo'lmasligi kerak",
      "44 ta dan kirish va chiqishga ega bo'lmasligi kerak"
    ],
    "answer": "28 ta dan kirish va chiqishga ega bo'lmasligi kerak"
  },
  {
    "id": 92,
    "question": "LabVIEW da tezkor VIU larni yaratish uchun ikkinchi shart qanday?",
    "options": [
      "Tuzilma ichida va tashqarisida elementlarni tanlamaslik kerak;",
      "Foor Loop tsikli ichida va tashqarisida elementlarni tanlamaslik kerak;",
      "Variant tuzilmasi ichida va tashqarisida elementlarni tanlamaslik kerak;",
      "While Loop tsikli ichida va tashqarisida elementlarni tanlamaslik kerak;"
    ],
    "answer": "Tuzilma ichida va tashqarisida elementlarni tanlamaslik kerak;"
  },
  {
    "id": 93,
    "question": "Yuzadagi panel an'naviy dasturiy ta'minotda qanday tushuncha bilan mos keladi?",
    "options": [
      "Interfeys;",
      "dastur kodi;",
      "Terminallar;",
      "Indikatorlar;"
    ],
    "answer": "Interfeys;"
  },
  {
    "id": 94,
    "question": "Yuzadagi panel asosan qanday elementlardan iborat bo'ladi?",
    "options": [
      "boshqarish elementlari va indikatorlar",
      "faqat boshqarish elementlari",
      "faqat indikatorlar",
      "dastur kodi"
    ],
    "answer": "boshqarish elementlari va indikatorlar"
  },
  {
    "id": 95,
    "question": "Virtual uskunalarda boshqarish elementi nima?",
    "options": [
      "ma'lumotlar manbaasi;",
      "ma'lumotlarni qabul qiluvchilar;",
      "dastur kodi (source code);",
      "plastik deformtsiyalash sinfi;"
    ],
    "answer": "ma'lumotlar manbaasi;"
  },
  {
    "id": 96,
    "question": "Virtual uskunalarda indikator elementi nima?",
    "options": [
      "ma'lumotlarni qabul qiluvchilar",
      "ma'lumotlar manbaasi",
      "dastur kodi",
      "deformtsiyalash sinfi"
    ],
    "answer": "ma'lumotlarni qabul qiluvchilar"
  },
  {
    "id": 97,
    "question": "Diagrammalar bloki oynasi (an'anaviy dasturiy ta'minotdagi kod bilan taqqoslaganda) o'zida nimani saqlaydi?",
    "options": [
      "grafik kodi;",
      "boshqarish elementlarini;",
      "Indikatorlarni;",
      "Terminallarni;"
    ],
    "answer": "grafik kodi;"
  },
  {
    "id": 98,
    "question": "LabVIEW da dasturni bajarilishini boshqarish tamoyili nima hisoblanadi?",
    "options": [
      "ma'lumotlar oqimi (dataflow)",
      "G kod",
      "boshqarish elementlari",
      "Indikatorlar"
    ],
    "answer": "ma'lumotlar oqimi (dataflow)"
  },
  {
    "id": 99,
    "question": "Virtual uskuna nima?",
    "options": [
      "LabVIEW dasturi bo'lib, fizik o'lchash asbobi yoki instrumentini tashqi kshrinishi va funktsiяsini modellashtiradi",
      "Ishlab chiquvchi xayolidagi mavjud uskuna",
      "Tekis aylanuvchan uskuna",
      "Sonlarni qayta ishlovchi uskuna"
    ],
    "answer": "LabVIEW dasturi bo'lib, fizik o'lchash asbobi yoki instrumentini tashqi kshrinishi va funktsiяsini modellashtiradi"
  },
  {
    "id": 100,
    "question": "Virtual uskunaning asosiy to'rt komponentini toping?",
    "options": [
      "Yuzadagi panel, diagramma-bloki, ikonka, bog'lash paneli;",
      "Yuzadagi panel, diagramma-bloki, elementlar palitrasi, funktsiyalar palitrasi;",
      "Instrumentlar palitrasi, elementlar palitrasi, funktsiyalar palitrasi, ikonka;",
      "Yuzadagi panel, diagramma-bloki, ikonka, Virtual ichki uskunalar;"
    ],
    "answer": "Yuzadagi panel, diagramma-bloki, ikonka, bog'lash paneli;"
  },
  {
    "id": 101,
    "question": "Virtual uskunada yuzadagi panel nimani bildiradi?",
    "options": [
      "fizik uskuna paneli asosida modellashtirilgan virtual uskuna interfaol interfeysi",
      "Virtual uskuna yuza qismida joylashgan panel",
      "Hozirgi paytda boshqa oynalardan yuqorida bo'lgan oyna",
      "Yuzadagi panel, diagramma-bloki, ikonka, VIU"
    ],
    "answer": "fizik uskuna paneli asosida modellashtirilgan virtual uskuna interfaol interfeysi"
  }
];

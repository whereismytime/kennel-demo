/* =====================================================================
   КОНТЕНТ САЙТУ — усе, що змінюється, лежить тут.
   Тексти мають дві мови: { uk: "...", en: "..." }.
   Тексти кнопок і заголовків — у js/i18n.js.

   ДЕМО: фото взяті з Unsplash (безкоштовна ліцензія) — це чужі собаки.
   Цуценята, ціни, батьки та випускники — ПРИКЛАДИ. Перед запуском замініть
   їх на справжніх і поставте demo: false.

   Свої фото кладіть у site/img/... і пишіть шлях: "img/puppies/iriska-1.jpg"
   Дати: "2026-10-08" (рік-місяць-день). Ціни — числом, у шекелях.
   pos — яку частину фото показувати, якщо воно обрізається ("50% 30%" = трохи вище центру).
   ===================================================================== */

// Тимчасові фото з Unsplash
const U = (id, size = "w=900&q=75") => `https://images.unsplash.com/photo-${id}?${size}&auto=format&fit=crop`;

window.SITE = {
  kennel: {
    name: { uk: "Кучерики", en: "Kucheryky" }, // ← назва розплідника (приклад)
    tagline: { uk: "розплідник декоративних собак", en: "toy dog kennel" },
    place: { uk: "в Ізраїлі", en: "in Israel" },
    demo: true, // ← смужка «демо» зверху і форми без надсилання. Поставте false перед запуском
    heroPhoto: U("1625760492002-15adf1fe003e", "w=1100&q=80"),
    heroPuppy: "iriska", // яке цуценя в картці «Вільна зараз»
  },

  contacts: {
    whatsapp: "972000000000", // номер без + і пробілів
    telegram: "your_telegram", // нік без @
    telegramChannel: "your_channel", // канал з відео цуценят
    instagram: "your_instagram",
    phone: "+972 00 000 0000",
  },

  /* ---------- Породи ----------
     traits — шкали на сторінці породи, від 0 до 100 */
  breeds: [
    {
      id: "poodle", color: "#E8955A", tint: "#F5CFAE", priceFrom: 9000,
      name: { uk: "Той-пудель", en: "Toy Poodle" }, short: { uk: "Той-пудель", en: "Toy Poodle" },
      photo: U("1779127291721-732206746340"), pos: "50% 35%",
      lead: { uk: "Розумний, майже не линяє", en: "Clever, barely sheds" },
      about: { uk: "Найменший із пуделів: розумний, веселий, швидко вчиться і майже не залишає шерсті в домі. Людям з алергією підходить частіше за інші породи, хоча зовсім гіпоалергенних собак не буває.",
               en: "The smallest of the poodles: clever, cheerful, quick to learn and leaves almost no hair around the house. It suits people with allergies more often than other breeds, although no dog is completely hypoallergenic." },
      facts: { uk: [["Зріст у холці", "до 28 см"], ["Вага", "2–3 кг"], ["Линька", "майже немає"], ["Догляд", "стрижка раз на 1–1,5 місяця"], ["Характер", "розумний, веселий, ласкавий"]],
               en: [["Height", "up to 28 cm"], ["Weight", "2–3 kg"], ["Shedding", "almost none"], ["Care", "a trim every 4–6 weeks"], ["Temperament", "clever, cheerful, affectionate"]] },
      traits: { uk: [["Розмір", 20, "зовсім маленький"], ["Линька", 10, "майже немає"], ["Активність", 70, "висока"], ["Догляд за шерстю", 70, "регулярна стрижка"]],
                en: [["Size", 20, "tiny"], ["Shedding", 10, "almost none"], ["Energy", 70, "high"], ["Coat care", 70, "regular trims"]] },
    },
    {
      id: "maltese", color: "#86C0DB", tint: "#C9E3EF", priceFrom: 8500,
      name: { uk: "Мальтезе", en: "Maltese" }, short: { uk: "Мальтезе", en: "Maltese" },
      photo: U("1614293380205-338ce4a10597"), pos: "50% 40%",
      lead: { uk: "Ніжний, шовкова шерсть", en: "Gentle, silky coat" },
      about: { uk: "Компаньйон з білою шовковою шерстю майже без підшерстя. Дуже прив’язаний до господаря, любить бути на руках і спокійно живе у квартирі.",
               en: "A companion with a silky white coat and almost no undercoat. Deeply attached to its owner, loves being held and lives happily in a flat." },
      facts: { uk: [["Зріст у холці", "20–25 см"], ["Вага", "3–4 кг"], ["Линька", "слабка"], ["Догляд", "розчісувати щодня"], ["Характер", "ніжний, прив’язливий"]],
               en: [["Height", "20–25 cm"], ["Weight", "3–4 kg"], ["Shedding", "light"], ["Care", "brush daily"], ["Temperament", "gentle, devoted"]] },
      traits: { uk: [["Розмір", 15, "зовсім маленький"], ["Линька", 20, "слабка"], ["Активність", 50, "середня"], ["Догляд за шерстю", 90, "щодня"]],
                en: [["Size", 15, "tiny"], ["Shedding", 20, "light"], ["Energy", 50, "medium"], ["Coat care", 90, "daily"]] },
    },
    {
      id: "bichon", color: "#B5A3E3", tint: "#DDD3F4", priceFrom: 7500,
      name: { uk: "Бішон фрізе", en: "Bichon Frise" }, short: { uk: "Бішон", en: "Bichon" },
      photo: U("1750858126323-06ce4715928d"), pos: "50% 40%",
      lead: { uk: "Веселий і товариський", en: "Cheerful and sociable" },
      about: { uk: "Пухнаста біла хмаринка з життєрадісним характером. Привітний до людей та інших тварин, легко вчиться і мало линяє, але шерсть треба регулярно розчісувати й стригти.",
               en: "A fluffy white cloud with a joyful personality. Friendly to people and other pets, easy to train and sheds little, but the coat needs regular brushing and trimming." },
      facts: { uk: [["Зріст у холці", "до 30 см"], ["Вага", "5–8 кг"], ["Линька", "слабка"], ["Догляд", "розчісування і грумінг"], ["Характер", "веселий, товариський"]],
               en: [["Height", "up to 30 cm"], ["Weight", "5–8 kg"], ["Shedding", "light"], ["Care", "brushing and grooming"], ["Temperament", "cheerful, sociable"]] },
      traits: { uk: [["Розмір", 35, "маленький"], ["Линька", 20, "слабка"], ["Активність", 70, "висока"], ["Догляд за шерстю", 80, "часто"]],
                en: [["Size", 35, "small"], ["Shedding", 20, "light"], ["Energy", 70, "high"], ["Coat care", 80, "often"]] },
    },
    {
      id: "cavalier", color: "#E8668A", tint: "#F4B6C6", priceFrom: 9500,
      name: { uk: "Кавалер кінг чарльз спанієль", en: "Cavalier King Charles Spaniel" }, short: { uk: "Кавалер", en: "Cavalier" },
      photo: U("1613928521908-24ccf17a1707"), pos: "50% 30%",
      lead: { uk: "Ласкавий, ладнає з дітьми", en: "Affectionate, great with kids" },
      about: { uk: "Спокійний і ласкавий компаньйон з довгими вухами та виразними очима. Чудово ладнає з дітьми та іншими тваринами, любить прогулянки, але великих навантажень не потребує.",
               en: "A calm, affectionate companion with long ears and soulful eyes. Gets on well with children and other pets, enjoys walks but doesn't need heavy exercise." },
      facts: { uk: [["Зріст у холці", "30–33 см"], ["Вага", "5,4–8 кг"], ["Линька", "помірна"], ["Догляд", "розчісувати 2–3 рази на тиждень"], ["Характер", "ласкавий, спокійний"]],
               en: [["Height", "30–33 cm"], ["Weight", "5.4–8 kg"], ["Shedding", "moderate"], ["Care", "brush 2–3 times a week"], ["Temperament", "affectionate, calm"]] },
      traits: { uk: [["Розмір", 45, "невеликий"], ["Линька", 50, "помірна"], ["Активність", 55, "середня"], ["Догляд за шерстю", 50, "2–3 рази на тиждень"]],
                en: [["Size", 45, "small"], ["Shedding", 50, "moderate"], ["Energy", 55, "medium"], ["Coat care", 50, "2–3 times a week"]] },
    },
    {
      id: "spitz", color: "#EDBE45", tint: "#F6DE96", priceFrom: 8000,
      name: { uk: "Померанський шпіц", en: "Pomeranian" }, short: { uk: "Шпіц", en: "Pomeranian" },
      photo: U("1759823794218-14f7a24c2c6c"), pos: "50% 40%",
      lead: { uk: "Жвавий, дзвінкий, пухнастий", en: "Lively, vocal, fluffy" },
      about: { uk: "Маленьке пухнасте «лисеня» з густим підшерстям. Сміливий, активний і дзвінкий, добре відчуває господаря і любить увагу.",
               en: "A tiny fluffy “fox cub” with a thick undercoat. Bold, active and vocal, very in tune with its owner and loves attention." },
      facts: { uk: [["Зріст у холці", "18–22 см"], ["Вага", "1,5–3 кг"], ["Линька", "сезонна, рясна"], ["Догляд", "розчісувати 2–3 рази на тиждень"], ["Характер", "жвавий, сміливий, дзвінкий"]],
               en: [["Height", "18–22 cm"], ["Weight", "1.5–3 kg"], ["Shedding", "seasonal, heavy"], ["Care", "brush 2–3 times a week"], ["Temperament", "lively, bold, vocal"]] },
      traits: { uk: [["Розмір", 15, "зовсім маленький"], ["Линька", 80, "сезонна, рясна"], ["Активність", 80, "висока"], ["Догляд за шерстю", 60, "2–3 рази на тиждень"]],
                en: [["Size", 15, "tiny"], ["Shedding", 80, "seasonal, heavy"], ["Energy", 80, "high"], ["Coat care", 60, "2–3 times a week"]] },
    },
  ],

  /* ---------- Цуценята ----------
     sex: "male" | "female";  status: "available" | "reserved" */
  puppies: [
    { id: "iriska", name: { uk: "Іриска", en: "Toffee" }, breed: "poodle", sex: "female", birthDate: "2026-10-08", color: { uk: "червоний", en: "red" }, price: 9500, status: "available", readyFrom: "2026-12-31",
      photos: [U("1625760492002-15adf1fe003e")] },
    { id: "persik", name: { uk: "Персик", en: "Peach" }, breed: "poodle", sex: "male", birthDate: "2026-10-02", color: { uk: "абрикос", en: "apricot" }, price: 9000, status: "available", readyFrom: "2026-12-26",
      photos: [U("1780405450562-d4343c995a25"), U("1780404955509-83c0b7f68ec6")] },
    { id: "bella", name: { uk: "Белла", en: "Bella" }, breed: "maltese", sex: "female", birthDate: "2026-10-12", color: { uk: "біла", en: "white" }, price: 8500, status: "available", readyFrom: "2027-01-04",
      photos: [U("1621878136032-dfc715c9d364"), U("1621878135994-8b56a55d4af5")] },
    { id: "zefirka", name: { uk: "Зефірка", en: "Marshmallow" }, breed: "bichon", sex: "female", birthDate: "2026-10-20", color: { uk: "біла", en: "white" }, price: 7500, status: "available", readyFrom: "2027-01-12",
      photos: [U("1731315099269-38d767b7e50a")] },
    { id: "archie", name: { uk: "Арчі", en: "Archie" }, breed: "cavalier", sex: "male", birthDate: "2026-09-28", color: { uk: "бленхейм", en: "Blenheim" }, price: 9500, status: "available", readyFrom: "2026-12-21",
      photos: [U("1613210581288-ae09b0bdf17f"), U("1613210553044-cf2e60055a0c")] },
    { id: "teddy", name: { uk: "Тедді", en: "Teddy" }, breed: "spitz", sex: "male", birthDate: "2026-10-05", color: { uk: "помаранчевий", en: "orange" }, price: 8000, status: "available", readyFrom: "2026-12-28",
      photos: [U("1761203429153-dffbdd641a22")] },
    { id: "snezhinka", name: { uk: "Сніжинка", en: "Snowflake" }, breed: "spitz", sex: "female", birthDate: "2026-10-05", color: { uk: "біла", en: "white" }, price: 8500, status: "reserved", readyFrom: "2026-12-28",
      photos: [U("1626211596179-d1fe8beaf75c"), U("1626211596525-12059e966cef")] },
  ],

  /* ---------- Повзунок «яким виросте» ---------- */
  growth: {
    puppy: U("1750796360570-4b88996084c0", "w=1000&q=75"),
    adult: U("1621184455857-88241c5ff647", "w=1000&q=75"),
    note: { uk: "Той-пудель: цуценя і доросла собака (приклад)", en: "Toy Poodle: puppy and adult (example)" },
  },

  liveVideoPhoto: U("1761203430362-7fa48ebbe54d", "w=1000&q=75"),

  /* ---------- Батьки ---------- */
  parents: [
    { name: { uk: "Річі", en: "Richie" }, breed: "poodle", sex: "male", color: { uk: "червоний", en: "red" }, photo: U("1621184455857-88241c5ff647", "w=500&h=500&q=75"), pedigree: "" },
    { name: { uk: "Майя", en: "Maya" }, breed: "maltese", sex: "female", color: { uk: "біла", en: "white" }, photo: U("1697305125958-9cc023ffdc8e", "w=500&h=500&q=75"), pedigree: "" },
    { name: { uk: "Оскар", en: "Oscar" }, breed: "cavalier", sex: "male", color: { uk: "бленхейм", en: "Blenheim" }, photo: U("1787506485344-df21db269162", "w=500&h=500&q=75"), pedigree: "" },
    { name: { uk: "Ніка", en: "Nika" }, breed: "spitz", sex: "female", color: { uk: "кремова", en: "cream" }, photo: U("1582456891925-a53965520520", "w=500&h=500&q=75"), pedigree: "" },
  ],

  /* ---------- Випускники ---------- */
  graduates: [
    { name: { uk: "Лакі", en: "Lucky" }, breed: "bichon", country: { uk: "Німеччина", en: "Germany" }, photo: U("1786506657293-0945f8bcba81", "w=700&h=700&q=75") },
    { name: { uk: "Луна", en: "Luna" }, breed: "cavalier", country: { uk: "Кіпр", en: "Cyprus" }, photo: U("1759122738958-d08d6ab838ef", "w=700&h=700&q=75") },
    { name: { uk: "Сем", en: "Sam" }, breed: "maltese", country: { uk: "Ізраїль", en: "Israel" }, photo: U("1718101688401-c6bc867105b3", "w=700&h=700&q=75") },
    { name: { uk: "Бублик", en: "Bagel" }, breed: "spitz", country: { uk: "Польща", en: "Poland" }, photo: U("1587402092301-725e37c70fd8", "w=700&h=700&q=75") },
    { name: { uk: "Мія", en: "Mia" }, breed: "poodle", country: { uk: "Ізраїль", en: "Israel" }, photo: U("1588218955664-d18f4e3056e5", "w=700&h=700&q=75") },
    { name: { uk: "Чарлі", en: "Charlie" }, breed: "cavalier", country: { uk: "Чехія", en: "Czechia" }, photo: U("1626571565169-9c853e9a7361", "w=700&h=700&q=75") },
  ],

  /* ---------- Часті питання ---------- */
  faq: {
    uk: [
      ["Чому дівчатка коштують дорожче?", "На дівчаток вищий попит: їх беруть і як компаньйонів, і для розведення. Тому їхня ціна зазвичай трохи вища."],
      ["Той чи міні: як зрозуміти, яким буде розмір?", "Точно передбачити зріст не можна, але добре допомагають зріст батьків і вага цуценяти по тижнях. Покажемо батьків і розповімо, яким очікуємо дорослого пса."],
      ["З якого віку можна забрати цуценя?", "Цуценята переїжджають у 10–12 тижнів, після щеплень і карантину. Точна дата вказана в картці кожного цуценяти."],
      ["Що входить у ціну?", "Родовід FCI, ветпаспорт зі щепленнями за віком, чип, договір і наші консультації після переїзду."],
      ["Як відбувається бронь?", "Передоплата закріплює цуценя за вами і входить у його ціну. Поки малюк росте у нас, надсилаємо відео щотижня."],
      ["Чи відправляєте цуценят в інші країни?", "Так, допомагаємо з перельотом і документами для виїзду. Умови та вартість рахуємо індивідуально."],
    ],
    en: [
      ["Why do girls cost more?", "Girls are in higher demand: people take them both as companions and for breeding, so their price is usually a little higher."],
      ["Toy or mini: how do I know how big it will be?", "Adult size can't be predicted exactly, but the parents' height and the puppy's weekly weight are good guides. We'll show you the parents and tell you what size we expect."],
      ["At what age can I take my puppy home?", "Puppies move at 10–12 weeks, after vaccinations and quarantine. The exact date is on each puppy's card."],
      ["What's included in the price?", "FCI pedigree, a vet passport with age-appropriate vaccinations, a microchip, a contract and our advice after the move."],
      ["How does booking work?", "A deposit reserves the puppy for you and counts toward its price. While your puppy grows with us, we send videos every week."],
      ["Do you send puppies to other countries?", "Yes, we help with the flight and export paperwork. Terms and costs are worked out individually."],
    ],
  },

  delivery: {
    uk: "Привозимо цуценят по Ізраїлю та допомагаємо з перельотом в інші країни. Малюк їде з ветпаспортом і повним пакетом документів, а ми на зв’язку в дорозі й після переїзду.",
    en: "We deliver puppies across Israel and help with flights to other countries. Your puppy travels with a vet passport and full paperwork, and we stay in touch during the trip and after.",
  },

  /* ---------- Квіз «Яка порода підійде» ----------
     кожна відповідь додає бали породам */
  quiz: [
    { q: { uk: "Чи є в родині діти?", en: "Are there children in the family?" }, a: [
      [{ uk: "Маленькі діти", en: "Young children" }, { cavalier: 3, bichon: 2, poodle: 1, maltese: -1, spitz: -2 }],
      [{ uk: "Школярі", en: "School-age kids" }, { cavalier: 2, bichon: 2, poodle: 2, spitz: 1, maltese: 1 }],
      [{ uk: "Дітей немає", en: "No children" }, { maltese: 2, spitz: 2, poodle: 1 }] ] },
    { q: { uk: "Важливо, щоб собака майже не линяла?", en: "Is it important that the dog barely sheds?" }, a: [
      [{ uk: "Так, дуже важливо", en: "Yes, very" }, { poodle: 3, maltese: 2, bichon: 2, cavalier: -1, spitz: -3 }],
      [{ uk: "Не важливо", en: "Not really" }, { spitz: 1, cavalier: 1 }] ] },
    { q: { uk: "Скільки часу готові приділяти шерсті?", en: "How much time can you spend on coat care?" }, a: [
      [{ uk: "Небагато, раз на тиждень", en: "A little, once a week" }, { cavalier: 2, poodle: 1 }],
      [{ uk: "Кілька разів на тиждень", en: "A few times a week" }, { spitz: 2, cavalier: 1, bichon: 1 }],
      [{ uk: "Хоч щодня", en: "Every day is fine" }, { maltese: 3, bichon: 2, spitz: 1 }] ] },
    { q: { uk: "Який характер вам ближчий?", en: "Which personality suits you best?" }, a: [
      [{ uk: "Спокійний компаньйон", en: "Calm companion" }, { cavalier: 3, maltese: 2 }],
      [{ uk: "Веселий і грайливий", en: "Cheerful and playful" }, { bichon: 3, poodle: 2 }],
      [{ uk: "Сміливий і дзвінкий", en: "Bold and vocal" }, { spitz: 3, poodle: 1 }] ] },
  ],
};

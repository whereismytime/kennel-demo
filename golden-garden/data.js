/* Golden Garden — content of the English website, copied from britishgoldencat.com/eng word for word.
   Only the design and layout are new. To make another language: copy this file and translate the text, keep the keys. */

// Tilda CDN photo, resized: P("tild…/IMG.jpeg", 900)
const P = (path, w = 900) => `https://thb.tildacdn.net/${path.split('/')[0]}/-/resize/${w}x/-/format/webp/${path.split('/').slice(1).join('/')}`;

window.GG = {
  brand: "Golden Garden",
  logo: P("tild3764-6539-4237-b337-653065316665/9E65070D-C90A-41B0-8.jpeg", 200),
  logoBig: "https://static.tildacdn.net/tild3932-3431-4232-a165-656463613436/8C98C8B7-308A-494E-B.png",

  header: {
    menu: [["Available Kittens", "kittens"], ["Parents", "parents"], ["Information", "information"], ["Graduate", "graduates"], ["Exhibitions&Health", "shows"]],
    phone: "+380 95 418 54 38",
    city: "Kyiv, Ukraine",
    button: "Book a call",
    socials: { instagram: "https://www.instagram.com/kittens.golden.garden?igsh=dzBhcWNsNGFsOHBy", telegram: "https://t.me/kittensgoldengarden" },
    languages: [["EN", "English", "https://britishgoldencat.com/eng"], ["Ru", "Russian", "https://britishgoldencat.com/ru"], ["Pl", "Poland", "https://britishgoldencat.com/pl"], ["Al", "Albanian", "https://britishgoldencat.com/al"], ["It", "Italian", "https://britishgoldencat.com/it"], ["UA", "Ukrainian", "https://britishgoldencat.com/"]],
  },
  // floating contact button (bottom right on the live site)
  widget: [["Telegram", "https://t.me/GoldenGardenCattery"], ["Phone", "tel:+380954185438"], ["Instagram", "https://www.instagram.com/kittens.golden.garden?igsh=MTFxcmFnanB0cTB3cA=="]],

  /* ================= HOME ================= */
  home: {
    hero: {
      title: "British Golden Chinchilla",
      text: "We are engaged in professional breeding of British Golden Chinchilla kittens. In our kennel you will be able to find your tail, as this breed has many variations of color and coat type.",
      button: ["Available Kittens", "kittens"],
      photo: P("tild3361-6364-4336-b634-343766386566/IMG_8112.jpeg", 1200),
    },
    kittens: {
      title: "Golden Chinchilla kittens from the Golden Garden cattery",
      text: "Our kittens are our pride!",
      photos: [P("tild3938-3363-4161-a463-613332346566/IMG_1713.jpeg", 1200), P("tild3235-3631-4536-b732-363634333462/IMG_1717.jpeg"), P("tild6535-3932-4430-b832-323735633866/IMG_1719.jpeg"), P("tild3632-3631-4064-a336-393161336334/IMG_1691.jpeg")],
      button: ["Read about kittens", "about-kittens"],
    },
    welcome: {
      title: "Welcome to our professional cattery of British golden cats Golden Garden.",
      text: [
        "We breed British golden chinchilla cats, paying special attention to the breed type, health and character of our animals.",
        "All our cats are officially registered with the international felinological organization Fédération Internationale Féline (FIFe) - one of the most authoritative organizations in the world that controls breed standards, breeding work and holding international exhibitions.",
        "We strive to raise healthy, beautiful and pedigree kittens that will become a real decoration and favorites of their families. 🐾✨",
      ],
      photo: P("tild3234-3733-4637-b034-313639393164/IMG_6639.jpeg", 1000),
    },
    ourBritish: {
      title: "Our British",
      text: ["Our cats are full members of our family. We are very responsible and considerate when choosing our breeding animals.", "One of the most important criteria is good health and the absence of genetic diseases, because this is the key to the birth of healthy and beautiful kittens."],
      button: ["Cat-Parents", "parents"],
      photo: P("tild6237-3034-4139-a462-633263623161/IMG_6634.jpeg", 1400),
    },
    topics: [
      { title: "What is the difference between a boy and a girl?", text: ["How to choose the sex of a kitten?", "If you want to learn more about the differences between girls and boys in this breed, click below 👇🏻"], button: ["👧🏻VS👦🏻", "boy-or-girl"], photo: P("tild3034-3765-4236-b734-386533313861/IMG_1689.jpeg") },
      { title: "Longhair British", text: ["Fluffy, clouds, balls of fur - they are called differently, but yes! Long-haired Golden Chinchillas are a separate form of art.", "They fall in love at first sight, but there are some peculiarities in caring for them 😉"], button: ["Longhair", "longhair"], photo: P("tild3733-6561-4964-b366-623935656339/IMG_8615.png") },
      { title: "Colours of Golden Chinchilla", text: ["Yes, Golden Chinchillas are not only red!", "There are many variants of British Golden Chinchillas in different colors that are charming in their own way✨", "Details about all colors 👇🏻"], button: ["Colours", "colours"], photo: P("tild3133-3836-4731-b065-306563346162/IMG_1683.jpeg") },
    ],
    faq: [
      ["About Breed", ["British cats are a popular breed known for their plush fur, large eyes, and calm, even-tempered nature.", "The Golden Chinchilla is often considered a separate breed, but in fact it is a rare and very spectacular color of British cats.", "British Golden Chinchillas are very gentle, affectionate, and attached to people. They have a calm nature and are great for family life. 🐾✨"]],
      ["How to toilet train?", ["In our cattery, kittens are trained to use the litter box from an early age. Thanks to this, they adapt quickly to their new home and usually have no problems with the toilet.", "New owners just need to show the kitten where the litter box is and keep it clean - usually this is enough for the kitten to immediately understand where it needs to go."]],
      ["Is there a lot of wool?", ["British cats have thick and dense fur, so during the seasonal molting it may fall out a little more. During this period, it is advisable to comb the cat regularly to remove excess fur.", "Long-haired British are recommended to be combed more often so that the fur remains beautiful and does not form tangles. With proper care, this does not create great difficulties for the owners."]],
    ],
    faqPhoto: P("tild3566-3061-4730-b439-353638353433/IMG_6779.jpeg", 1000),
  },

  /* Application form — same fields and texts as on the live site */
  form: {
    title: "Application for a kitten",
    text: "Leave a request on the website about your desired gender, color, and goals for your future kitten, and we will contact you!",
    fields: [
      { type: "phone", title: "Number", hint: "If your number does not start with Ukrainian digits, leave your Instagram or Telegram number below in the input field.", placeholder: "+1(000)000-0000" },
      { type: "radio", name: "gender", title: "What gender would you like a kitten?", options: ["Girl", "Boy", "I don’t know"], other: "Your version" },
      { type: "check", name: "color", title: "What color would you like a kitten?", hint: "If you don't know what color cats exist in this breed, we have left information about this on the website.", options: ["Black Golden Chinchilla", "Chocolate Golden Chinchilla", "Blue Golden Chinchilla", "Color Point Golden Chinchilla", "Lilac Golden Chinchilla"], note: "You may choose from several colors." },
      { type: "messenger", name: "messenger", title: "Which messenger would be convenient for you to use for communication?", options: ["Telegram", "Phone", "WhatsApp", "Viber", "Messenger"], placeholder: "Username or phone number" },
      { type: "radio", name: "purpose", title: "Pet or breed", options: ["For Pet", "For breeding"] },
      { type: "radio", name: "location", title: "Are you in Ukraine or abroad?", hint: "Kittens are shipped abroad with a verified courier. The delivery price is individual for each country!", options: ["I’m in Kyiv", "I’m in Ukraine, not in Kyiv", "I am abroad and want to pick up a kitten myself.", "I am abroad, I need delivery"], other: "Your Version" },
      { type: "radio", name: "budget", title: "Your budget", hint: "Write your budget for the kitten excluding shipping (if required)", options: ["400-600$", "600-800$", "800-1000$", "1000$+"] },
      { type: "radio", name: "coat", title: "What type of coat?", options: ["Longhair", "Shorthair", "No preference"] },
    ],
    button: "Send",
    consent: "By clicking the button, you agree to the rules and processing of personal data.",
  },

  footer: {
    tagline: "© More than 5 years of purebred breeding of British!",
    title: "CATTERY OF BRITISH CATS",
    perks: [
      "We help organize safe delivery in Ukraine or abroad.",
      "Many discounts from partners for a comfortable life for your little tail",
      "We maintain contact with our graduates and are always happy to receive photos and news about our kittens in new families.",
      "Baby Start - a package of gifts and everything you need for the first time for a kitten when moving to a new family!",
    ],
    instagram: "https://www.instagram.com/kittens.golden.garden?igsh=d216a2I5bGFkNmF5",
  },

  /* ================= AVAILABLE KITTENS ================= */
  kittensPage: {
    title: "AVAILABLE kittens",
    text: "On this page you can view kittens that are available and ready for reservation/adoption.",
    items: [
      { name: "Adrian", lines: ["Boy Scottish Fold Golden Chinchilla ny12", "Status: Available", "Born: 27.08.2026", "Price for pet: 700$"], photos: ["tild6165-6236-4332-a262-343631346264/IMG_4052.jpeg", "tild6366-3832-4264-b461-393931653133/IMG_4056.jpeg", "tild3464-6137-4561-b831-373139393566/IMG_4051.jpeg", "tild6363-6230-4239-b763-393661323638/IMG_4048.jpeg"] },
      { name: "Pier", lines: ["Boy British Blue Golden Chinchilla ay25", "Status: Reserved to Greece", "Born: 25.05.2026"], photos: ["tild3831-6166-4362-b731-333436356233/IMG_4211.jpeg", "tild3362-6565-4463-b065-613964353534/IMG_4213.jpeg", "tild3931-3764-4834-a465-323062343436/IMG_4212.jpeg", "tild6661-3836-4566-b366-366436613836/IMG_4214.jpeg"] },
      { name: "Solomon", lines: ["Boy British Blue Golden Chinchilla ay12", "Status: Reserved", "Born: 30.08.2026"], photos: ["tild3839-3235-4232-b939-623363343361/IMG_4231.jpeg", "tild3736-6431-4562-a334-373633626335/IMG_4226.jpeg", "tild6234-3665-4164-a139-613365326362/IMG_4225.jpeg", "tild6436-3265-4238-b465-653436383332/IMG_4227.jpeg"] },
      { name: "Sabrina", lines: ["Girl British Lilac Golden Chinchilla cy12", "Status: Available", "Born: 30.08.2026", "Prise for pet: 700$", "Prise for breeding: 1300€"], photos: ["tild3234-3766-4061-a335-366364303866/IMG_4224.jpeg", "tild6236-6135-4364-a162-393364343437/IMG_4229.jpeg", "tild6139-3466-4364-a532-353436636239/IMG_4230.jpeg", "tild3436-6564-4338-a431-333262393262/IMG_4228.jpeg"] },
      { name: "Sunny Bunny", lines: ["Girl British Golden Chinchilla ny12", "Status: Available", "Born: 30.08.2026", "Prise for pet: 700$", "Prise for breeding: 1300€"], photos: ["tild3562-3432-4461-b361-373966383939/IMG_4361.jpeg", "tild6633-3232-4436-a338-353530656637/IMG_4359.jpeg", "tild3030-3339-4464-b734-386263363433/IMG_4360.jpeg"] },
      { name: "Sebastian", lines: ["Boy British Golden Chinchilla ny12", "Status: Available", "Born: 30.08.2026", "Prise for pet: 500$", "Prise for breeding: 1000€"], photos: ["tild6637-3830-4532-b462-323231383162/IMG_4367.jpeg", "tild3539-3630-4561-a466-643338373839/IMG_4362.jpeg"] },
    ],
  },

  /* ================= PARENTS ================= */
  parentsPage: {
    title: "Parents of ours kittens",
    text: "All our cats have club registration and official pedigrees.",
    items: [
      ["British Silver Chinchilla ns11", "Lorins Pride Zarina", "tild3138-3139-4438-b839-343736663766/IMG_9857.jpeg"],
      ["British Chocolate Golden Chinchilla by12", "Lorins Pride Xerxes", "tild6461-3234-4535-a165-303836386531/823772C8-37FB-490C-B.jpeg"],
      ["British Black Golden Chinchilla ny11", "Zlata Sinta L", "tild3465-3466-4535-b637-613537353366/IMG_2156.jpeg"],
      ["British Black Golden Chinchilla ny12", "Sun Star Chester for Golden Garden", "tild6237-3034-4139-a462-633263623161/IMG_6634.jpeg"],
      ["British Longhair Black Golden Chinchilla ny12", "Sun Star Rozaline Royal Queen", "tild6135-3134-4665-b463-303363306462/IMG_8606.jpeg"],
      ["British Black Golden Chinchilla ny12", "Golden Garden Arabella", "tild6137-3837-4637-b037-623536373530/IMG_7943.jpeg"],
      ["British Black Golden Chinchilla ny12", "Serapfim Perina and Milan", "tild3262-3837-4332-b331-643263323664/IMG_7930.jpeg"],
      ["British Blue Golden Chinchilla ay12(25)", "Golden Garden Homura Akemi", "tild3331-3064-4333-b034-626534393564/IMG_7790.jpeg"],
      ["British Black Golden Chinchilla ny12", "Golden Garden Hrizantema Sweet Iriska", "tild3239-3233-4364-b061-373330636533/IMG_7934.jpeg"],
      ["British Black Golden Chinchilla ny12", "Golden Garden Molly", "tild3337-6433-4939-a134-666563313963/IMG_4040.jpeg"],
    ],
  },

  /* ================= INFORMATION ================= */
  infoPage: {
    kicker: "Cattery of british cats golden garden",
    title: "Information for new cat-parents",
    text: "What you need to know before booking a kitten",
    accordion: [
      { title: "Documents", body: ["We are an official cattery, so all kittens are registered with the club and at the request of new owners we can issue a pedigree (Not for breeding) for kittens in the pet.", "When moving, the kitten receives a package of documents:"], list: ["Veterinary passport with vaccination records", "International microchip", "Cat metrics/Pedigree"] },
      { title: "Delivery/Shipping", body: ["When traveling abroad, the kitten is fully vaccinated, neutered and dewormed.", "We work with specialized couriers who have experience in transporting animals. They help with the necessary documents and organize the safe delivery of the kitten directly to your address.", "During transportation, the animal is in comfortable and calm conditions so that the move is as smooth and stress-free as possible for the kitten."] },
      { title: "Pet/Breed", body: ["Kittens can move to a new home in the pet or breed class.", "All girls move to new families already sterilized to avoid unwanted breeding and ensure a comfortable life for the pet.", "Boys who move abroad are also neutered before moving. For kittens that remain in Ukraine, castration of boys can be carried out before moving at the request of the new owners.", "Before being transferred to a new home, all kittens undergo a veterinary examination, receive the necessary vaccinations for their age and have a veterinary passport.", "We pay great attention to the health and well-being of our kittens, so each kitten moves to a new family fully prepared for a comfortable life in a new home."] },
      { title: "Presents", body: ["When moving to a new home, the kitten receives a Baby Start package — with everything necessary for the first time (food: dry and wet, lots of toys, a kitten care guide, vitamins)"] },
    ],
    newParents: {
      title: "For new cat-parents",
      body: ["The arrival of a kitten in the house is a joyful and important event. A small pet needs time to get used to the new environment, smells and people. Therefore, in the first days after moving, it is important to provide the kitten with a calm and safe atmosphere.", "It is recommended to prepare a separate place for the kitten to rest, bowls for food and water, a tray and a scratching post. Most kittens quickly adapt to a new home, especially if there is attention, care and patience from the new owners.", "Kittens from our cattery grow up in home conditions, well socialized, accustomed to the tray and scratching post. We are always ready to help future owners with advice on care, nutrition and adaptation of the kitten in a new family.", "Our main goal is for each kitten to find a loving family and live a long, healthy and happy life."],
    },
    firstDays: { photo: P("tild6138-3162-4461-b831-636437386365/IMG_8096.jpeg", 1000), text: "In the first few days, it is important to give the kitten time to adapt. You should not introduce it to all the rooms at once or overload it with a lot of attention. It is best to prepare a separate, cozy place for the baby, where it can rest peacefully and gradually get used to new smells and sounds." },
    adaptation: { photo: P("tild6339-6535-4764-b762-373039646530/IMG_8093.jpeg", 1000), title: "Adaptation", body: ["Every kitten adapts to a new home differently. Some kittens start exploring the space within hours, while others may take a few days.", "It is important to be patient, speak to your kitten in a calm voice, and gradually introduce them to new family members. After a while, your kitten will start to feel confident and show their personality."] },
    quote: "We provide all the necessary recommendations on nutrition, toileting and other details to everyone individually!",
    deposit: ["If a kitten has been reserved, but for personal reasons the future owners refuse to purchase or cannot pick up the kitten at the agreed time, the reserve (deposit) is not refundable.", "The deposit confirms the seriousness of the intentions and fixes the kitten with the future owner. After the reserve is paid, the kitten is removed from sale and is no longer offered to other interested families.", "Our website contains all the necessary information about the rules of the kennel, the conditions of booking and the transfer of kittens. Please read it before making a decision to book."],
  },

  /* ================= GRADUATE ================= */
  graduatesPage: {
    kicker: "Cattery of british cats golden garden",
    title: "Graduate",
    text: "Here you can see the graduates of our nursery",
    items: [
      ["Graduate girl Tiffany", "Lives in Kyiv, Ukraine 🇺🇦", ["tild6663-6465-4532-b062-623665613537/IMG_7935.jpeg", "tild3566-3061-4432-b035-653333376461/1ED34836-77EC-47C5-B.jpeg", "tild3064-3635-4334-b363-643532393461/93289576-8080-4DEC-B.jpeg", "tild3963-3862-4662-b336-373739613636/B051F49A-3669-4EC7-8.jpeg"]],
      ["Graduate boy Lexus", "Lives in Katowice, Poland 🇵🇱", ["tild3563-3735-4433-b263-306566303630/IMG_7952.jpeg", "tild3766-6534-4533-b365-366139353732/IMG_7945.jpeg", "tild3864-3964-4430-b634-366332326265/IMG_7947.jpeg", "tild6332-3164-4434-b438-303232363333/IMG_7949.jpeg"]],
      ["Graduate boy Persik", "Lives in Athens, Greece 🇬🇷", ["tild3737-6164-4235-a262-633433326463/IMG_7944.jpeg", "tild6339-6633-4332-b463-616266666238/IMG_7943.jpeg", "tild6436-3734-4364-a630-353437376635/IMG_7953.jpeg", "tild3135-3832-4066-b062-366631653762/FD44A157-42F2-403B-9.jpeg"]],
      ["Two brothers in one family Amur and Berni Lee", "Amur lives in Kyiv Tbilisi 🇺🇦🇬🇪 Bernie lives in Odessa 🇺🇦", ["tild6537-6665-4533-a330-633866393036/IMG_7951.jpeg", "tild6362-3134-4264-a430-303831396561/IMG_7950.jpeg", "tild3632-6436-4637-b237-366131306165/IMG_7942.jpeg", "tild6438-3433-4561-b831-323462633061/IMG_7955.jpeg"]],
      ["Graduate girl Elly", "Lives in Athens, Greece 🇬🇷", ["tild6162-3036-4233-b538-363932616565/IMG_7956.jpeg", "tild3061-3130-4530-b631-303763383338/IMG_7957.jpeg", "tild3431-3935-4133-b339-633432376334/IMG_7959.jpeg", "tild3866-3462-4130-b134-363432353132/IMG_7961.jpeg"]],
      ["Graduate boy Archie", "Lives in Prague, Czech Republic🇨🇿", ["tild3435-6331-4263-b662-336639396530/96CD02B1-CB92-4E77-A.jpeg", "tild6334-3265-4837-b263-626635653134/IMG_7962.jpeg", "tild6437-3030-4265-a665-363833663133/AD03DC9B-F004-4D51-A.jpeg", "tild3437-3835-4834-b164-343632326361/D4DE29DF-7C99-4484-9.jpeg"]],
      ["Graduate girl Bulochka", "Lives in Kyiv 🇺🇦", ["tild3536-6162-4366-a332-336138623634/3E7BB15A-4535-4E87-A.jpeg", "tild6261-3564-4766-a530-333862653832/IMG_7973.jpeg", "tild3635-3564-4332-a566-303737396166/23AFE9BD-9F0C-4889-A.jpeg", "tild6465-3331-4561-a637-373332386637/F69D5BE4-1100-4FD3-A.jpeg"]],
      ["Graduate girl Fibi", "Lives in Munich, Germany 🇩🇪", ["tild3766-3431-4732-a264-636639373634/IMG_7968.jpeg", "tild3361-3431-4537-b365-313733376630/6B8DB948-08CD-4861-A.jpeg", "tild3331-6330-4633-a330-323938326463/IMG_7975.jpeg", "tild3030-6333-4239-a665-386336653637/035C0B1D-971A-4C70-8.jpeg"]],
      ["Graduate boy Nolan", "Lives in Valencia, Spain 🇪🇸", ["tild3230-3038-4531-a238-393636333864/IMG_7977.jpeg", "tild3831-3664-4532-b064-383637396435/IMG_7982.jpeg", "tild3331-6165-4366-b337-373032383731/IMG_7983.jpeg", "tild6335-3039-4631-a138-653533643532/IMG_7984.jpeg"]],
      ["Graduate girl Michel’", "Lives in Kyiv 🇺🇦", ["tild3435-3233-4335-a535-383635633438/IMG_7989.jpeg", "tild3936-6461-4233-b133-363966323138/IMG_7990.jpeg", "tild6234-3539-4064-b835-353334343563/IMG_7986.jpeg", "tild3532-3935-4431-b130-613731663361/IMG_7988.jpeg"]],
      ["Graduate girl Molly", "Lives in Hamburg, Germany 🇩🇪", ["tild3664-3237-4633-b333-633464393638/IMG_7992.jpeg", "tild3365-3533-4464-a333-383161636263/IMG_7993.jpeg"]],
      ["Graduate boy Klementin", "Lives in Kyiv 🇺🇦", ["tild3464-6631-4065-b139-313662643262/IMG_7666.jpeg", "tild3332-3666-4765-b537-313939653864/IMG_5097.jpeg", "tild6231-6534-4430-b964-333134323836/IMG_7997.jpeg", "tild6236-6161-4732-a239-353536363430/IMG_7860.jpeg"]],
      ["Graduate boy Dexter (Lexus 2.0)", "Lives in Kyiv 🇺🇦", ["tild6161-3161-4731-b939-333636383538/IMG_8009.jpeg", "tild3334-3535-4863-a131-323232336363/IMG_7967.jpeg", "tild6434-3563-4834-b038-343966353363/IMG_8006.jpeg", "tild3766-6632-4164-a131-323839386236/IMG_8008.jpeg"]],
      ["Graduate boy Bentlie", "Lives in Konche-Zaspa, Ukraine 🇺🇦", ["tild3437-3435-4464-a635-616632656538/IMG_8001.jpeg", "tild3637-3430-4235-b336-353330336563/IMG_8003.jpeg", "tild6265-3436-4262-b831-383033343238/IMG_8002.jpeg", "tild6432-6161-4266-b535-626261313636/IMG_8010.jpeg"]],
      ["Graduate girl Milana", "Lives in Kyiv 🇺🇦", ["tild3662-3933-4566-a232-616431303632/IMG_7999.jpeg"]],
      ["Випускниця Adriana", "Lives in Kyiv 🇺🇦", ["tild3264-3230-4065-b336-363339626236/IMG_8004.jpeg", "tild3139-3064-4637-a462-396465336364/IMG_8005.jpeg", "tild6331-6265-4035-b464-323964653037/IMG_4809.jpeg", "tild3037-6634-4035-b739-383863363261/IMG_8012.jpeg"]],
      ["Graduate boy Nike", "Lives in Kyiv 🇺🇦", ["tild6638-3833-4366-a465-313762346434/IMG_7998.jpeg"]],
      ["Graduate girl Achi-Teya", "Lives in Kyiv 🇺🇦", ["tild6138-3863-4633-a266-313033396434/IMG_4522.jpeg", "tild3462-3036-4537-b736-343736623463/IMG_4525.jpeg", "tild3335-3563-4939-b436-356366316364/IMG_4524.jpeg", "tild6533-3334-4239-a261-636235303136/IMG_8018.jpeg"]],
      ["Graduate girl Aisel’", "Lives in Kyiv🇺🇦", ["tild3233-3530-4535-a534-656430636237/IMG_8022.jpeg", "tild3061-3364-4264-b038-353836363233/IMG_8020.jpeg", "tild3661-3535-4964-a562-666535336266/IMG_8019.jpeg", "tild6665-6233-4864-a131-623139386462/IMG_8667.jpeg"]],
      ["Graduate girl Luna", "Lives in Kyiv 🇺🇦", ["tild6636-3235-4865-b639-333231653662/IMG_8023.jpeg", "tild6437-6662-4565-a432-396261363161/IMG_8024.jpeg", "tild3731-3136-4933-a134-316632366232/IMG_8025.jpeg"]],
    ],
  },

  /* ================= EXHIBITIONS & HEALTH ================= */
  showsPage: {
    title: "titles and tests",
    text: "We are an official kennel that primarily cares about the health of our pets. And we also want our tails to be seen by as many people as possible!",
    items: [
      { name: "UA*Sun Star Chester for Golden Garden", title: "Champion of Ukraine", photos: [P("tild6166-3839-4761-b539-656439623130/IMG_8127.jpeg", 1000), P("tild3735-3739-4336-a637-336530663433/IMG_8147.png", 1000)] },
      { name: "UA*Golden Garden Molly", title: "Champion of Ukraine", photos: [P("tild6333-3038-4336-b336-306339396531/IMG_8126.jpeg", 1000), P("tild6530-3664-4565-b230-363332353232/IMG_4038.jpeg", 1000)] },
    ],
  },

  /* ================= READ ABOUT KITTENS ================= */
  aboutKittens: {
    kicker: "Cattery of british cats golden garden",
    title: "What do you need to know about kittens?",
    text: "The basis - which will help you understand and learn more about this breed and the character and habits of cats.",
    photos: [P("tild3665-3163-4230-b563-383863613461/IMG_1685.jpeg", 1000), P("tild3436-3332-4261-a236-653231373631/IMG_1712.jpeg", 1000), P("tild3963-3532-4262-b865-336438323833/IMG_6150.jpeg", 1000), P("tild3136-6138-4036-a636-323730633064/IMG_6648.jpeg", 1000)],
    character: { title: "Character of British Cats", intro: "British golden chinchillas have a very comfortable character for living next to a person.", listTitle: "Main character traits:", list: ["calm and balanced", "gentle and friendly", "not too intrusive", "get along well with children", "get along easily with other animals"], after: "They like to observe everything that is happening around them, but rarely show excessive activity. They are ideal companions for those who value a calm and harmonious atmosphere at home." },
    quote: "The British cat is a harmony of calm, nobility, and tender attachment to its human.",
    coat: { title: "Coat care and shedding", intro: ["British golden chinchillas have thick, soft and plush fur, which gives them a special elegance. Despite its density, such fur does not require complex care and remains beautiful and well-groomed with regular combing.", "Like all cats, British go through a natural molting period. Most often this happens seasonally - in spring and autumn. During this period, the fur may fall out a little more actively, but proper care helps to easily control this process."], listTitle: "Care recommendations", list: ["comb the fur 1-2 times a week", "during seasonal molting - a little more often", "use a soft brush or furminator", "monitor the condition of the fur and skin", "provide a balanced diet"], after: "Regular grooming helps maintain a healthy coat, reduces the amount of shed hair in the house and makes the cat look even more luxurious." },
    moving: { intro: "Moving to a new home for a kitten is an important stage for a kitten. In the first days, he needs time to adapt.", listTitle: "What to do:", list: ["Prepare a cozy place to rest", "Show the location of the litter box", "Provide access to water and food", "Do not overload the kitten with attention on the first day"], after: "Usually, kittens adapt to a new home within a few days. But everything is individual, because each kitten has its own personal and unique character!" },
  },

  /* ================= BOY OR GIRL ================= */
  boyOrGirl: {
    title: "Boy or girl?",
    kicker: "Cattery of British cats Golden Garden",
    text: "What is the difference, character and appearance?",
    intro: "Prospective owners often ask if there is a difference between boys and girls of the British breed. In fact, the character largely depends on the individuality of the kitten and its upbringing, but certain differences still exist.",
    photos: [P("tild3437-6462-4637-b237-633133663138/IMG_8099.jpeg", 1000), P("tild3266-3762-4161-b537-336632616135/IMG_6154.jpeg", 1000)],
    nature: { title: "Nature", male: "Male cats are usually calmer and more even-tempered. They are often more affectionate, love attention from their owners, and enjoy spending time with people.", female: "Female cats can be a bit more independent and self-sufficient. They are also very affectionate and attached to their family, but sometimes show more character and caution.", note: "In general, British cats, regardless of gender, are known for their calm, even-tempered, and intelligent temperament." },
    looks: { title: "There are also external differences between cats and kittens.", boy: ["Cats (boy) are usually:", ["larger and more massive", "have a wider chest", "more pronounced cheeks", "the average weight of an adult cat is approximately 3-6 kg"]], girl: ["Cats (girl) are usually:", ["more graceful", "have a more compact physique", "look more gentle", "The average weight of an adult cat is approximately 2-4 kg."]] },
  },

  /* ================= LONGHAIR ================= */
  longhair: {
    title: "Longhair British Cats",
    text: "British Longhair cats with a golden chinchilla pattern are an extremely elegant and rare variety of the British breed. They combine the noble appearance of classic Britons with luxurious long fur, which makes them look even softer and fluffier.",
    photos: [P("tild6532-6135-4731-b439-323361616330/IMG_8079.jpeg", 1000), P("tild3438-6231-4130-b538-346632643332/IMG_8075.png", 1000)],
    body: ["The main feature of this color and coat length is a warm golden undercoat with dark tips. This gives the coat a shimmering effect and a slight sheen. Large expressive eyes, a round muzzle and plush fur make these cats particularly attractive.", "By nature, long-haired British remain as calm, gentle and balanced as short-haired representatives of the breed. They adapt well to apartment life, love a calm atmosphere and quickly become attached to their family."],
    diffTitle: "Difference from British Shorthairs",
    diff: ["The main difference is the length of the coat.", "Long-haired British have a fluffier and more voluminous coat and require a little more frequent brushing. Short-haired British have a dense plush coat that is shorter and easier to care for.", "At the same time, their character and basic breed traits remain the same."],
  },

  /* ================= COLOURS ================= */
  colours: {
    kicker: "Cattery of british cats golden garden",
    title: "Colours of British Chinchilla",
    text: "British Golden Chinchillas are not only red, and below we will show different color options.",
    items: [
      { name: "Blue Golden Chinchilla", text: ["This color is characterized by a colder and gentler shade. Instead of black tipping, the coat has a bluish-gray shade, which creates a soft and very noble look. The coat looks lighter and more gentle."],
        photos: ["tild3435-3233-4335-a535-383635633438/IMG_7989.jpeg", "tild3032-3030-4666-a663-383336666662/IMG_7757.jpeg", "tild3862-3461-4839-a565-613066646532/IMG_1723.jpeg", "tild6162-3036-4233-b538-363932616565/IMG_7956.jpeg", "tild6364-3261-4166-b631-646466353361/IMG_7791.jpeg", "tild6234-6663-4332-b663-313462666465/IMG_2808.jpeg"] },
      { name: "Standart (Black/Chocolate) Golden Chinchilla", text: ["There are Black and Chocolate Golden Chinchillas. Most are black, as chocolate is very rare.", "This is the classic and most famous color of golden chinchillas. The coat has a warm golden undercoat, and the tips of the hairs are darkened with black tipping. This makes the coat look very voluminous and shimmers in the light. The eyes are usually bright green or emerald."],
        photos: ["tild3930-6461-4666-b936-326431663862/IMG_8097.jpeg", "tild3663-6237-4263-a630-366365303864/IMG_8095.jpeg", "tild3233-3936-4638-b366-646435386639/IMG_5509.jpeg", "tild6465-6237-4636-b034-383233323835/IMG_8098.jpeg", "tild3466-6633-4435-b838-313165316237/IMG_8052.jpeg", "tild6365-3364-4433-a135-646637383961/IMG_7773.jpeg"] },
      { name: "Colour Point Golden Chinchilla", text: ["This color combines a golden undercoat with characteristic darkening on the muzzle, ears, paws and tail. Such cats have a lighter body and more contrasting “points”. The eyes of such cats are usually a rich blue color, which makes their appearance especially expressive."],
        photos: ["tild3238-3461-4661-b264-353162313364/IMG_8618.jpeg", "tild6432-3734-4235-b362-653532623638/IMG_8621.jpeg", "tild3338-3738-4837-b662-383633333939/IMG_8620.jpeg", "tild6636-3235-4865-b639-333231653662/IMG_8023.jpeg"] },
      { name: "Marble Golden Chinchilla", text: ["The marbled golden chinchilla is one of the rarest and most spectacular colors of British cats. The clear contrasting marble pattern on a warm golden background makes each kitten truly unique. This color is highly valued among connoisseurs of the breed due to its beauty and rarity."],
        photos: ["tild3033-6232-4232-a561-303662626435/IMG_7781.jpeg"] },
    ],
    outro: ["British Golden Chinchillas are a combination of noble appearance, balanced character and true feline elegance. Each cat of this breed has its own unique character, but all of them are united by a calm temperament, gentleness and devotion to their family.", "When choosing a kitten, it is important to pay attention not only to the color or appearance, but also to the conditions of upbringing, health and socialization of the babies. In a responsible cattery, kittens grow up in care, receive proper care and from an early age get used to life next to a person.", "We are always happy to help future owners, answer all questions and choose a kitten that will become a real member of your family."],
  },
};

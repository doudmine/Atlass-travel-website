import { Tour, Testimonial } from './types';

export const heroImage = "/images/hero.jpg"; // Placeholder, user should replace this file
export const agadirHeroImage = "/images/agadir-hero.jpg";
export const agadirMarinaImage = "/images/agadir-marina.jpg";
export const agadirSoukImage = "/images/agadir-souk-thumb.jpg";
export const agadirKasbahImage = "/images/agadir-kasbah.jpg";
export const taghazoutHeroImage = "/images/Taghazout-beach-boats.jpg";
export const taghazoutAnchorImage = "/images/taghazout-anchor.jpg";
export const taghazoutBoatsImage = "/images/taghazout-boats.jpg";
export const taghazoutSurfImage = "/images/taghazout-surf.jpg";
export const toursHeroImage = "/images/tours-hero.jpg";
export const toursDesertImage = "/images/tours-desert.jpg";
export const toursCultureImage = "/images/tours-culture.jpg";
export const toursNatureImage = "/images/tours-nature.jpg";
export const aboutHeroImage = "/images/about-hero.jpg";
export const aboutGuideImage = "/images/atlass-headquart.jpg";
export const aboutTeaImage = "/images/about-inside.jpg";
export const aboutSignatureImage = "/images/about-founder.png";
export const bookHeroImage = "/images/book-hero.jpg";
export const galleryPlaceholder1 = "/images/agadir-city-tour.jpg";
export const galleryPlaceholder2 = "/images/agadir-tour-.jpg";
export const galleryPlaceholder3 = "/images/Agadir-mosque.jpg";
export const galleryPlaceholder4 = "/images/agadir-city-tour-discovery.jpg";

export const tours: Tour[] = [
  {
    id: 1,
    title: {
      en: "Agadir Souk El Had Half Day Tour",
      fr: "Agadir Souk El Had Demi-journée",
      ar: "نصف يوم في سوق الأحد بأكادير",
      zgh: "ⴰⴳⴰⴷⵉⵔ ⵙⵓⵇ ⵍⵃⴷ ⴰⵣⴳⵏ ⵡⴰⵙⵙ"
    },
    description: {
      en: "Discover the vibrant Souk El Had with our half-day Agadir market transfer. Pickup included.",
      fr: "Découvrez le vibrant Souk El Had avec notre transfert d'une demi-journée au marché d'Agadir. Ramassage inclus.",
      ar: "اكتشف سوق الأحد النابض بالحياة مع خدمة النقل لنصف يوم في سوق أكادير. التوصيل مشمول.",
      zgh: "ⴰⴼ ⵙⵓⵇ ⵍⵃⴷ ⴰⵎⴰⵢⵏⵓ ⵙ ⵓⵙⵎⵓⵜⵜⵉ ⵏ ⴰⵣⴳⵏ ⵡⴰⵙⵙ ⵖⵔ ⴰⴳⴰⴷⵉⵔ. ⴰⵙⵉⵡⴹ ⵢⵍⵍⴰ."
    },
    longDescription: {
      en: "Explore the largest urban market in Morocco with over 6,000 shops. This authentic experience allows you to dive into the local culture, smell the spices, see the artisans at work, and shop for souvenirs, leather goods, and fresh produce. Our driver will pick you up from your hotel and ensure you have a comfortable experience.",
      fr: "Explorez le plus grand marché urbain du Maroc avec plus de 6 000 boutiques. Cette expérience authentique vous permet de plonger dans la culture locale, de sentir les épices, de voir les artisans au travail et d'acheter des souvenirs, de la maroquinerie et des produits frais.",
      ar: "استكشف أكبر سوق حضري في المغرب يضم أكثر من 6000 متجر. تتيح لك هذه التجربة الأصيلة الغوص في الثقافة المحلية وشم التوابل ورؤية الحرفيين وهم يعملون وتسوق الهدايا التذكارية.",
      zgh: "ⵔⵣⴼ ⵙⵓⵇ ⴰⵎⵇⵇⵔⴰⵏ ⴳ ⵍⵎⵖⵔⵉⴱ ⵙ ⵓⴳⴳⴰⵔ ⵏ 6000 ⵜⵃⴰⵏⵓⵜⵉⵏ. ⵜⴰⵔⵎⵉⵜ ⴰⴷ ⵜⴰⵎⴰⵣⵉⵖⵜ ⴰⵔ ⴽ ⵜⵜⴰⵊⵊⴰ ⴰⴷ ⵜⴽⵛⵎⵜ ⴳ ⵜⵓⵙⵙⵏⴰ ⵜⴰⴷⵖⴰⵔⴰⵏⵜ."
    },
    highlights: {
      en: ["Visit Souk El Had", "Free time for shopping", "Hotel Pickup & Drop-off", "Local tips"],
      fr: ["Visite du Souk El Had", "Temps libre pour le shopping", "Transfert hôtel inclus", "Conseils locaux"],
      ar: ["زيارة سوق الأحد", "وقت حر للتسوق", "نقل الفندق", "نصائح محلية"],
      zgh: ["ⵔⵣⴼ ⵙⵓⵇ ⵍⵃⴷ", "ⴰⵣⵎⵣ ⵏ ⵜⵙⵖⵉⵜ", "ⴰⵙⵉⵡⴹ ⵏ ⵓⵙⵏⵙⵓ", "ⵜⵉⵡⵉⵙⵉ ⵜⴰⴷⵖⴰⵔⴰⵏⵜ"]
    },
    price: "£10 (≈ €12)",
    rating: 5.0,
    imageSeed: 101,
    image: "/images/souk.jpg",
    category: 'Agadir'
  },
  {
    id: 2,
    title: {
      en: "Small Desert Trip",
      fr: "Petit Tour dans le Désert",
      ar: "رحلة الصحراء الصغيرة",
      zgh: "ⴰⵎⵓⴷⴷⵓ ⴰⵎⵥⵢⴰⵏ ⵖⵔ ⵜⵏⵣⵔⵓⴼⵜ"
    },
    description: {
      en: "Embark on a small desert day trip from Agadir to explore breathtaking landscapes and unique desert experiences.",
      fr: "Embarquez pour une petite excursion d'une journée dans le désert depuis Agadir pour explorer des paysages époustouflants.",
      ar: "انطلق في رحلة نهارية صغيرة إلى الصحراء من أكادير لاستكشاف المناظر الطبيعية الخلابة وتجارب الصحراء الفريدة.",
      zgh: "ⴰⵎⵥ ⴰⵎⵓⴷⴷⵓ ⴰⵎⵥⵢⴰⵏ ⵏ ⵡⴰⵙⵙ ⵖⵔ ⵜⵏⵣⵔⵓⴼⵜ ⵙⴳ ⴰⴳⴰⴷⵉⵔ ⴱⴰⵛ ⴰⴷ ⵜⵥⵕⵜ ⵉⵎⵏⴰⴹⵏ ⵉⴼⵓⵍⴽⵉⵏ."
    },
    longDescription: {
      en: "Leave the city behind and venture into the 'Small Sahara'. Visit the fisherman caves, the Massa nature reserve for bird watching, and enjoy a traditional lunch in a Berber house. The tour includes a stop at the Youssef Ben Tachfine dam for panoramic views.",
      fr: "Laissez la ville derrière vous et aventurez-vous dans le 'Petit Sahara'. Visitez les grottes des pêcheurs, la réserve naturelle de Massa pour observer les oiseaux et savourez un déjeuner traditionnel dans une maison berbère.",
      ar: "اترك المدينة خلفك وغامر في 'الصحراء الصغيرة'. قم بزيارة كهوف الصيادين ومحمية ماسة الطبيعية لمشاهدة الطيور واستمتع بوجبة غداء تقليدية في منزل أمازيغي.",
      zgh: "ⴰⵊⵊ ⵜⴰⵎⴷⵉⵏⵜ ⴷ ⴽⵛⵎ ⵖⵔ 'ⵜⵏⵣⵔⵓⴼⵜ ⵜⴰⵎⵥⵢⴰⵏⵜ'. ⵔⵣⴼ ⵉⴼⵔⴰⵏ ⵏ ⵉⴳⵔⴰⵎⵏ ⴷ ⵜⴰⴳⴰⵏⵜ ⵏ ⵎⴰⵙⵙⴰ ⴷ ⵛⵛ ⵉⵎⴽⵍⵉ ⴰⵎⴰⵣⵉⵖ."
    },
    highlights: {
      en: ["Massa Nature Reserve", "Fisherman Caves", "Berber Lunch", "Youssef Ben Tachfine Dam"],
      fr: ["Réserve naturelle de Massa", "Grottes des pêcheurs", "Déjeuner berbère", "Barrage Youssef Ben Tachfine"],
      ar: ["محمية ماسة", "كهوف الصيادين", "غداء أمازيغي", "سد يوسف بن تاشفين"],
      zgh: ["ⵜⴰⴳⴰⵏⵜ ⵏ ⵎⴰⵙⵙⴰ", "ⵉⴼⵔⴰⵏ ⵏ ⵉⴳⵔⴰⵎⵏ", "ⵉⵎⴽⵍⵉ ⴰⵎⴰⵣⵉⵖ", "ⵙⵙⴷ ⵢⵓⵙⴼ ⴱⵏ ⵜⴰⵛⴼⵉⵏ"]
    },
    price: "£30 (≈ €35)",
    rating: 5.0,
    imageSeed: 102,
    image: "/images/small-desert.jpeg",
    category: 'Excursion'
  },
  {
    id: 3,
    title: {
      en: "Horse Riding Experience",
      fr: "Expérience Équitation",
      ar: "تجربة ركوب الخيل",
      zgh: "ⵜⴰⵙⵉⵢⵢⴰ ⵏ ⵢⵉⵙⴰⵏ"
    },
    description: {
      en: "Experience a breathtaking horseback ride exploring golden beaches, eucalyptus forests, and the Souss River.",
      fr: "Vivez une promenade à cheval époustouflante explorant les plages dorées, les forêts d'eucalyptus et la rivière Souss.",
      ar: "استمتع بركوب الخيل المذهل واستكشف الشواطئ الذهبية وغابات الأوكالبتوس ونهر سوس.",
      zgh: "ⵥⵕ ⵜⴰⵙⵉⵢⵢⴰ ⵏ ⵢⵉⵙⴰⵏ ⵉⴼⵓⵍⴽⵉⵏ ⴳ ⵉⴼⵜⴰⵙⵏ ⵉⵡⵔⴰⵖⵏ ⴷ ⵜⴰⴳⴰⵏⵉⵏ ⵏ ⵍⴽⴰⵍⵉⴱⵜⵓⵙ."
    },
    longDescription: {
      en: "Enjoy a 2-hour horse riding experience. Whether you are a beginner or experienced rider, our guides will ensure a safe and enjoyable trip. Ride through the eucalyptus forest (home to flamingos) and reach the beautiful sandy beach of Agadir.",
      fr: "Profitez d'une expérience d'équitation de 2 heures. Que vous soyez débutant ou cavalier confirmé, nos guides vous assureront une balade agréable et en toute sécurité. Chevauchez à travers la forêt d'eucalyptus et rejoignez la belle plage de sable.",
      ar: "استمتع بتربة ركوب الخيل لمدة ساعتين. سواء كنت مبتدئًا أو متسابقًا متمرسًا، سيضمن مرشدونا رحلة آمنة وممتعة. اركب عبر غابة الأوكالبتوس والوصول إلى الشاطئ الرملي.",
      zgh: "ⵙⴼⵓⵊⵊ ⵙ 2 ⵜⵙⵔⴰⴳⵉⵏ ⵏ ⵜⴰⵙⵉⵢⵢⴰ ⵏ ⵢⵉⵙⴰⵏ. ⵣⵔⵉ ⴳ ⵜⴰⴳⴰⵏⵜ ⵏ ⵍⴽⴰⵍⵉⴱⵜⵓⵙ ⴰⵔ ⴰⴼⵜⴰⵙ ⵏ ⴰⴳⴰⴷⵉⵔ."
    },
    highlights: {
      en: ["Souss River", "Eucalyptus Forest", "Beach Ride", "Transport included"],
      fr: ["Rivière Souss", "Forêt d'Eucalyptus", "Balade sur la plage", "Transport inclus"],
      ar: ["نهر سوس", "غابة الأوكالبتوس", "ركوب الشاطئ", "النقل مشمول"],
      zgh: ["ⴰⵙⵉⴼ ⵏ ⵙⵓⵙ", "ⵜⴰⴳⴰⵏⵜ ⵏ ⵍⴽⴰⵍⵉⴱⵜⵓⵙ", "ⵜⴰⵙⵉⵢⵢⴰ ⴳ ⵓⴼⵜⴰⵙ", "ⴰⵙⵎⵓⵜⵜⵉ ⵢⵍⵍⴰ"]
    },
    price: "£15 (≈ €18)",
    rating: 4.9,
    imageSeed: 103,
    image: "/images/horse-riding.jpg",
    category: 'Agadir'
  },
  {
    id: 4,
    title: {
      en: "Airport Transfer",
      fr: "Transfert Aéroport",
      ar: "نقل المطار",
      zgh: "ⴰⵙⵎⵓⵜⵜⵉ ⵏ ⵓⵏⴰⴼⴰⴳ"
    },
    description: {
      en: "Book a reliable airport transfer to your hotel for a stress-free journey. Private taxi and minibus available.",
      fr: "Réservez un transfert aéroport fiable vers votre hôtel pour un voyage sans stress. Taxi privé et minibus disponibles.",
      ar: "احجز خدمة نقل مطار موثوقة إلى فندقك لرحلة خالية من التوتر. تتوفر سيارات أجرة خاصة وحافلات صغيرة.",
      zgh: "ⵃⵊⵣ ⴰⵙⵎⵓⵜⵜⵉ ⵏ ⵓⵏⴰⴼⴰⴳ ⵖⵔ ⵓⵙⵏⵙⵓ ⵏⴽ ⴱⵍⴰ ⴰⵖⴱⴰⵍ. ⵟⴰⴽⵙⵉ ⵓⵙⵍⵉⴳ ⴷ ⵍⴽⴰⵔ ⴰⵎⵥⵢⴰⵏ ⵍⵍⴰⵏ."
    },
    longDescription: {
      en: "Avoid the hassle of haggling with taxis. Our professional driver will meet you at Agadir Al Massira Airport with a name sign and drive you directly to your hotel or riad in a clean, air-conditioned vehicle.",
      fr: "Évitez les tracas de la négociation avec les taxis. Notre chauffeur professionnel vous accueillera à l'aéroport d'Agadir Al Massira avec une pancarte nominative et vous conduira directement à votre hôtel ou riad.",
      ar: "تجنب متاعب المساومة مع سيارات الأجرة. سيستقبلك سائقنا المحترف في مطار المسيرة بأكادير ومعه لافتة اسم وسيوصلك مباشرة إلى فندقك.",
      zgh: "ⵓⵔ ⵜⵜⵄⴷⴷⴰⴱ ⴷ ⵟⴰⴽⵙⵉⵢⴰⵜ. ⴰⵎⵙⵓⴷⴷⵓ ⵏⵏⵖ ⵔⴰⴷ ⴽ ⵉⵎⵏⴰⴳⴳⴰⵔ ⴳ ⵓⵏⴰⴼⴰⴳ ⵏ ⴰⴳⴰⴷⵉⵔ ⴷ ⵉⴰⵡⵉ ⴽ ⵙ ⵓⵙⵏⵙⵓ ⵏⴽ."
    },
    highlights: {
      en: ["Meet & Greet", "Air-conditioned Vehicle", "Fixed Price", "Professional Driver"],
      fr: ["Accueil personnalisé", "Véhicule climatisé", "Prix fixe", "Chauffeur professionnel"],
      ar: ["الاستقبال والترحيب", "مركبة مكيفة", "سعر ثابت", "سائق محترف"],
      zgh: ["ⴰⵎⵏⴰⴳⴳⴰⵔ", "ⵍⴽⴰⵔ ⵙ ⵓⵙⵎⵉⴹ", "ⴰⵜⵉⴳ ⵉⴱⵉⴷⴷⵏ", "ⴰⵎⵙⵓⴷⴷⵓ ⵉⵃⵕⴼⵏ"]
    },
    price: "£25 (≈ €30)",
    rating: 5.0,
    imageSeed: 104,
    image: "/images/airport-transfer.jpg",
    category: 'Transfer'
  },
  {
    id: 5,
    title: {
      en: "Sahara Dunes Trip",
      fr: "Excursion Dunes du Sahara",
      ar: "رحلة كثبان الصحراء",
      zgh: "ⴰⵎⵓⴷⴷⵓ ⵖⵔ ⵉⴳⴷⵉⵢⵏ ⵏ ⵜⵏⵣⵔⵓⴼⵜ"
    },
    description: {
      en: "The sand dunes trip from Agadir is a popular tourist attraction, offering visitors the chance to explore the wild.",
      fr: "L'excursion dans les dunes de sable depuis Agadir est une attraction touristique populaire pour explorer la nature sauvage.",
      ar: "تعتبر رحلة الكثبان الرملية من أكادير منطقة جذب سياحي شهيرة، وتوفر للزوار فرصة استكشاف البرية.",
      zgh: "ⴰⵎⵓⴷⴷⵓ ⵖⵔ ⵉⴳⴷⵉⵢⵏ ⵏ ⵍⵎⵍ ⵙⴳ ⴰⴳⴰⴷⵉⵔ ⵉⴳⴰ ⴰⵙⵏⵓⴱⴳ ⴰⵎⴰⵍⵍⴰⵢ ⵉⵜⵜⵡⴰⵙⵙⵏⵏ."
    },
    longDescription: {
      en: "Visit the 'Taboga' sand dunes north of Agadir. Experience the contrast between the golden sand and the deep blue Atlantic Ocean. Enjoy a tea break with a panoramic view and take amazing photos of the landscape.",
      fr: "Visitez les dunes de sable de 'Taboga' au nord d'Agadir. Découvrez le contraste entre le sable doré et l'océan Atlantique bleu profond. Profitez d'une pause thé avec vue panoramique.",
      ar: "قم بزيارة الكثبان الرملية 'تابوغا' شمال أكادير. جرب التباين بين الرمال الذهبية والمحيط الأطلسي الأزرق العميق. استمتع باستراحة الشاي مع إطلالة بانورامية.",
      zgh: "ⵔⵣⴼ ⵉⴳⴷⵉⵢⵏ ⵏ 'ⵜⴰⴱⵓⴳⴰ' ⴳ ⵉⵥⵥⵍⵎⴹ ⵏ ⴰⴳⴰⴷⵉⵔ. ⵥⵕ ⴰⵎⵢⴰⵍⵍⴰ ⴳⵔ ⵉⴳⴷⵉⵢⵏ ⵉⵡⵔⴰⵖⵏ ⴷ ⵡⴰⴳⴰⵔⵓ."
    },
    highlights: {
      en: ["Taboga Dunes", "Tea with locals", "Ocean Views", "Photo opportunities"],
      fr: ["Dunes de Taboga", "Thé chez l'habitant", "Vues sur l'océan", "Opportunités photo"],
      ar: ["كثبان تابوغا", "شاي مع السكان المحليين", "إطلالات على المحيط", "فرص للتصوير"],
      zgh: ["ⵉⴳⴷⵉⵢⵏ ⵏ ⵜⴰⴱⵓⴳⴰ", "ⴰⵜⴰⵢ ⴷ ⴰⵢⵜ ⵜⵎⴰⵣⵉⵔⵜ", "ⵉⵥⵕⵉ ⵏ ⵡⴰⴳⴰⵔⵓ", "ⵜⵉⵡⵍⴰⴼⵉⵏ"]
    },
    price: "£25 (≈ €30)",
    rating: 5.0,
    imageSeed: 105,
    image: "/images/sahara-dunes.jpg",
    category: 'Excursion'
  },
  {
    id: 6,
    title: {
      en: "Cooking Class in Taghazout",
      fr: "Cours de Cuisine à Taghazout",
      ar: "درس طبخ في تغازوت",
      zgh: "ⵜⵉⵎⵙⵉⵔⵉⵏ ⵏ ⵜⵡⴰⵍⴰ ⴳ ⵜⴰⵖⴰⵣⵓⵜ"
    },
    description: {
      en: "Immerse yourself in the rich flavors of Moroccan cuisine with our hands-on cooking classes in Taghazout.",
      fr: "Plongez dans les saveurs riches de la cuisine marocaine avec nos cours de cuisine pratiques à Taghazout.",
      ar: "انغمس في النكهات الغنية للمطبخ المغربي من خلال دروس الطبخ العملية لدينا في تغازوت.",
      zgh: "ⴽⵛⵎ ⴳ ⵜⵉⴹⴼⵉ ⵏ ⵜⵡⴰⵍⴰ ⵜⴰⵎⵖⵔⵉⴱⵉⵜ ⵙ ⵜⵎⵙⵉⵔⵉⵏ ⵏⵏⵖ ⵏ ⵜⵡⴰⵍⴰ ⴳ ⵜⴰⵖⴰⵣⵓⵜ."
    },
    longDescription: {
      en: "Learn the secrets of Moroccan spices and recipes. Start by buying fresh ingredients at the local market, then learn to cook a traditional Tagine or Couscous under the guidance of a local chef. Finally, enjoy the meal you prepared.",
      fr: "Apprenez les secrets des épices et recettes marocaines. Commencez par acheter des ingrédients frais au marché, puis apprenez à cuisiner un tajine ou un couscous traditionnel. Enfin, dégustez le repas que vous avez préparé.",
      ar: "تعلم أسرار التوابل والوصفات المغربية. ابدأ بشراء المكونات الطازجة من السوق المحلي، ثم تعلم طهي الطاجين أو الكسكس التقليدي تحت إشراف طاهٍ محلي.",
      zgh: "ⵍⵎⴷ ⵉⵙⵔⴰ ⵏ ⵉⵙⴰⴼⴰⵔⵏ ⴷ ⵜⵡⴰⵍⴰ ⵜⴰⵎⵖⵔⵉⴱⵉⵜ. ⵙⵖ ⵉⵎⵖⴰⵏ ⴳ ⵙⵓⵇ, ⵍⵎⴷ ⴰⴷ ⵜⵙⵏⵡⵜ ⵟⴰⵊⵉⵏ ⵏⵖ ⵙⴽⵙⵓ, ⵜⵛⵛⵜ ⵜ."
    },
    highlights: {
      en: ["Market Visit", "Cook Traditional Tagine", "Lunch included", "Recipe booklet"],
      fr: ["Visite du marché", "Cuisiner un Tajine", "Déjeuner inclus", "Livret de recettes"],
      ar: ["زيارة السوق", "طهي الطاجين التقليدي", "الغداء مشمول", "كتيب الوصفات"],
      zgh: ["ⵔⵣⴼ ⵙⵓⵇ", "ⵙⵏⵡ ⵟⴰⵊⵉⵏ", "ⵉⵎⴽⵍⵉ ⵢⵍⵍⴰ", "ⴰⴷⵍⵉⵙ ⵏ ⵜⵡⴰⵍⴰ"]
    },
    price: "£35 (≈ €40)",
    rating: 5.0,
    imageSeed: 106,
    image: "/images/cooking-class.jpg",
    category: 'Taghazout'
  },
  {
    id: 7,
    title: {
      en: "Buggy Tour in Agadir",
      fr: "Tour en Buggy à Agadir",
      ar: "جولة بالباغي في أكادير",
      zgh: "ⴰⵎⵓⴷⴷⵓ ⵙ ⴱⴰⴳⵉ ⴳ ⴰⴳⴰⴷⵉⵔ"
    },
    description: {
      en: "Enjoy a thrilling Agadir buggy tour through stunning coastal tracks and desert terrain.",
      fr: "Profitez d'un tour en buggy passionnant à Agadir à travers des pistes côtières époustouflantes et un terrain désertique.",
      ar: "استمتع بجولة باغي مثيرة في أكادير عبر المسارات الساحلية المذهلة والتضاريس الصحراوية.",
      zgh: "ⵙⴼⵓⵊⵊ ⵙ ⵓⵎⵓⴷⴷⵓ ⵏ ⴱⴰⴳⵉ ⴳ ⴰⴳⴰⴷⵉⵔ ⴳ ⵉⴱⵔⵉⴷⵏ ⵏ ⵓⴼⵜⴰⵙ ⴷ ⵜⵏⵣⵔⵓⴼⵜ."
    },
    longDescription: {
      en: "Get your adrenaline pumping with a 2-hour buggy ride. Drive through Berber villages, sand dunes, and along the beach. Our buggies are well-maintained and safe. Guide and safety equipment included.",
      fr: "Faites monter l'adrénaline avec une balade en buggy de 2 heures. Conduisez à travers les villages berbères, les dunes de sable et le long de la plage. Nos buggies sont bien entretenus et sûrs.",
      ar: "احصل على ضخ الأدرينالين مع رحلة باغي لمدة ساعتين. قم بالقيادة عبر القرى الأمازيغية والكثبان الرملية وعلى طول الشاطئ. العربات لدينا صيانة جيدة وآمنة.",
      zgh: "ⵙⵎⵓⵙⵙ ⴰⴷⵔⵉⵏⴰⵍⵉⵏ ⵏⴽ ⵙ 2 ⵜⵙⵔⴰⴳⵉⵏ ⵏ ⴱⴰⴳⵉ. ⵣⵔⵉ ⴳ ⵉⴷⵡⵡⴰⵕⵏ ⵉⵎⴰⵣⵉⵖⵏ ⴷ ⵉⴳⴷⵉⵢⵏ. ⴱⴰⴳⵉ ⵏⵏⵖ ⴼⵓⵍⴽⵉⵏ."
    },
    highlights: {
      en: ["Off-road adventure", "Berber villages", "Tea Break", "Safety Gear"],
      fr: ["Aventure hors-piste", "Villages berbères", "Pause thé", "Équipement de sécurité"],
      ar: ["مغامرة على الطرق الوعرة", "قرى أمازيغية", "استراحة الشاي", "معدات السلامة"],
      zgh: ["ⴰⵎⵓⴷⴷⵓ ⴳ ⵉⴱⵔⵉⴷⵏ", "ⵉⴷⵡⵡⴰⵕⵏ ⵉⵎⴰⵣⵉⵖⵏ", "ⴰⵙⵓⵏⴼⵓ ⵏ ⴰⵜⴰⵢ", "ⵉⵀⵉⵢⵢⴰⵏ ⵏ ⵜⵏⴼⵔⵓⵜ"]
    },
    price: "£50 (≈ €60)",
    rating: 5.0,
    imageSeed: 107,
    image: "/images/buggy-tour.jpg",
    category: 'Agadir'
  },
  {
    id: 8,
    title: {
      en: "Sandboarding in Taghazout",
      fr: "Sandboarding à Taghazout",
      ar: "التزلج على الرمال في تغازوت",
      zgh: "ⵓⴳⵓⵢ ⴳ ⵉⴳⴷⵉⵢⵏ ⵏ ⵜⴰⵖⴰⵣⵓⵜ"
    },
    description: {
      en: "Experience the thrill of sliding down the golden dunes near Taghazout beach. Perfect for adventure seekers.",
      fr: "Vivez le frisson de glisser sur les dunes dorées près de la plage de Taghazout. Parfait pour les amateurs d'aventure.",
      ar: "جرب إثارة الانزلاق على الكثبان الذهبية بالقرب من شاطئ تغازوت. مثالية للباحثين عن المغامرة.",
      zgh: "ⵥⵕ ⵜⴰⵔⵎⵉⵜ ⵏ ⵓⴳⵓⵢ ⴳ ⵉⴳⴷⵉⵢⵏ ⵉⵡⵔⴰⵖⵏ ⵜⴰⵎⴰ ⵏ ⵓⴼⵜⴰⵙ ⵏ ⵜⴰⵖⴰⵣⵓⵜ."
    },
    longDescription: {
      en: "Head to the Timlalin dunes for an exciting sandboarding session. Surf down the steep sand dunes overlooking the ocean. It's fun, safe, and suitable for all ages. Sunset trips offer the best views.",
      fr: "Dirigez-vous vers les dunes de Timlalin pour une séance de sandboarding passionnante. Surfez sur les dunes de sable escarpées surplombant l'océan. C'est amusant, sûr et adapté à tous les âges.",
      ar: "توجه إلى كثبان تملالين لجلسة تزلج مثيرة على الرمال. تصفح الكثبان الرملية شديدة الانحدار المطلة على المحيط. إنها ممتعة وآمنة ومناسبة لجميع الأعمار.",
      zgh: "ⵎⵓⴷⴷⵓ ⵖⵔ ⵉⴳⴷⵉⵢⵏ ⵏ ⵜⵉⵎⵍⴰⵍⵉⵏ ⴱⴰⵛ ⴰⴷ ⵜⴳⵓⵢⵜ. ⴳⵓⵢ ⴳ ⵉⴳⴷⵉⵢⵏ ⵖⵔ ⵡⴰⴳⴰⵔⵓ. ⵉⴼⵓⵍⴽⵉ ⵉ ⴽⵓ ⵢⴰⵏ."
    },
    highlights: {
      en: ["Timlalin Dunes", "Sandboarding Equipment", "Ocean Views", "Sunset Option"],
      fr: ["Dunes de Timlalin", "Équipement de Sandboarding", "Vues sur l'océan", "Option Coucher de soleil"],
      ar: ["كثبان تملالين", "معدات التزلج على الرمال", "إطلالات على المحيط", "خيار غروب الشمس"],
      zgh: ["ⵉⴳⴷⵉⵢⵏ ⵏ ⵜⵉⵎⵍⴰⵍⵉⵏ", "ⵉⵀⵉⵢⵢⴰⵏ ⵏ ⵓⴳⵓⵢ", "ⵉⵥⵕⵉ ⵏ ⵡⴰⴳⴰⵔⵓ", "ⵜⴰⵎⴰⵖⵔⴰ ⵏ ⵜⴰⴼⵓⴽⵜ"]
    },
    price: "£30 (≈ €35)",
    rating: 5.0,
    imageSeed: 113,
    image: "/images/sandboarding.jpg",
    category: 'Taghazout'
  },
  {
    id: 9,
    title: {
      en: "Quad Bike Tour",
      fr: "Tour en Quad",
      ar: "جولة بالدراجة الرباعية",
      zgh: "ⴰⵎⵓⴷⴷⵓ ⵙ ⴽⵡⴰⴷ"
    },
    description: {
      en: "Quad biking in Agadir offers an exciting adventure through diverse landscapes, from desert dunes to villages.",
      fr: "Le quad à Agadir offre une aventure passionnante à travers des paysages diversifiés, des dunes du désert aux villages.",
      ar: "يوفر ركوب الدراجات الرباعية في أكادير مغامرة مثيرة عبر مناظر طبيعية متنوعة، من الكثبان الصحراوية إلى القرى.",
      zgh: "ⴰⵎⵓⴷⴷⵓ ⵙ ⴽⵡⴰⴷ ⴳ ⴰⴳⴰⴷⵉⵔ ⴰⵔ ⵢⴰⴽⴽⴰ ⵜⴰⵔⵎⵉⵜ ⵉⴼⵓⵍⴽⵉⵏ ⴳ ⵉⵎⵏⴰⴹⵏ ⵉⵎⵢⴰⵍⵍⴰⵏ."
    },
    longDescription: {
      en: "Explore the countryside of Agadir on a 4-wheel quad bike. Ride through argan tree forests and rocky trails. A fun activity for families and friends. No previous experience required.",
      fr: "Explorez la campagne d'Agadir sur un quad à 4 roues. Roulez à travers les forêts d'arganiers et les sentiers rocailleux. Une activité amusante pour les familles et les amis.",
      ar: "استكشف ريف أكادير على دراجة رباعية الدفع. اركب عبر غابات شجر الأركان والمسارات الصخرية. نشاط ممتع للعائلات والأصدقاء.",
      zgh: "ⵙⵉⴳⴳⵍ ⵜⴰⵎⴰⵣⵉⵔⵜ ⵏ ⴰⴳⴰⴷⵉⵔ ⵙ ⴽⵡⴰⴷ. ⵣⵔⵉ ⴳ ⵜⴰⴳⴰⵏⵉⵏ ⵏ ⵡⴰⵔⴳⴰⵏ ⴷ ⵉⴱⵔⵉⴷⵏ ⵏ ⵓⵥⵕⵓ. ⵜⴰⵔⵎⵉⵜ ⵉⴼⵓⵍⴽⵉⵏ."
    },
    highlights: {
      en: ["Argan Forest", "Safety Briefing", "Tea with locals", "Hotel Pickup"],
      fr: ["Forêt d'Argan", "Briefing de sécurité", "Thé chez l'habitant", "Prise en charge hôtel"],
      ar: ["غابة الأركان", "إحاطة السلامة", "شاي مع السكان المحليين", "نقل الفندق"],
      zgh: ["ⵜⴰⴳⴰⵏⵜ ⵏ ⵡⴰⵔⴳⴰⵏ", "ⵜⴰⵏⴼⵔⵓⵜ", "ⴰⵜⴰⵢ ⴷ ⴰⵢⵜ ⵜⵎⴰⵣⵉⵔⵜ", "ⴰⵙⵉⵡⴹ ⵏ ⵓⵙⵏⵙⵓ"]
    },
    price: "£25 (≈ €30)",
    rating: 5.0,
    imageSeed: 109,
    image: "/images/quad-bike.jpg",
    category: 'Agadir'
  },
  {
    id: 10,
    title: {
      en: "Taroudant Day Trip",
      fr: "Excursion Taroudant",
      ar: "رحلة يومية إلى تارودانت",
      zgh: "ⴰⵎⵓⴷⴷⵓ ⵏ ⵡⴰⵙⵙ ⵖⵔ ⵜⴰⵔⵓⴷⴰⵏⵜ"
    },
    description: {
      en: "Taroudant is a historic walled city in Morocco, renowned for its impressive ramparts and souks.",
      fr: "Taroudant est une ville fortifiée historique au Maroc, renommée pour ses remparts impressionnants et ses souks.",
      ar: "تارودانت هي مدينة تاريخية مسورة في المغرب، تشتهر بأسوارها الرائعة وأسواقها.",
      zgh: "ⵜⴰⵔⵓⴷⴰⵏⵜ ⵜⴳⴰ ⵜⴰⵎⴷⵉⵏⵜ ⵜⴰⵎⵣⵔⴰⵢⵜ ⴳ ⵍⵎⵖⵔⵉⴱ, ⵜⵜⵡⴰⵙⵙⵏ ⵙ ⵉⴳⴰⴷⵉⵔⵏ ⵏⵏⵙ ⴷ ⵉⵙⴰⴳⴳⵏ."
    },
    longDescription: {
      en: "Visit 'Little Marrakech', the ancient capital of the Saadian dynasty. Walk along the impressive city walls, explore the traditional souks for jewelry and carpets, and visit the Tiout Oasis to see a huge palm grove.",
      fr: "Visitez le 'Petit Marrakech', l'ancienne capitale de la dynastie saadienne. Promenez-vous le long des impressionnants remparts de la ville, explorez les souks traditionnels et visitez l'oasis de Tiout.",
      ar: "قم بزيارة 'مراكش الصغيرة'، العاصمة القديمة للسعديين. تجول على طول أسوار المدينة الرائعة، واستكشف الأسواق التقليدية للمجوهرات والسجاد، وقم بزيارة واحة تيوت.",
      zgh: "ⵔⵣⴼ 'ⵎⵕⵕⴰⴽⵛ ⵜⴰⵎⵥⵢⴰⵏⵜ'. ⴰⴳⵓⵎ ⵜⴰⵎⴰ ⵏ ⵉⴳⴰⴷⵉⵔⵏ ⵏ ⵜⵎⴷⵉⵏⵜ, ⵙⵉⴳⴳⵍ ⵉⵙⴰⴳⴳⵏ ⵉⵎⵢⵓⵔⴰⵏⵏ, ⵔⵣⴼ ⵜⵉⵡⵜ."
    },
    highlights: {
      en: ["City Ramparts", "Medina Souks", "Tiout Oasis", "Lunch included"],
      fr: ["Remparts de la ville", "Souks de la médina", "Oasis de Tiout", "Déjeuner inclus"],
      ar: ["أسوار المدينة", "أسواق المدينة القديمة", "واحة تيوت", "الغداء مشمول"],
      zgh: ["ⵉⴳⴰⴷⵉⵔⵏ ⵏ ⵜⵎⴷⵉⵏⵜ", "ⵉⵙⴰⴳⴳⵏ ⵏ ⵍⵎⴷⵉⵏⵜ", "ⵜⵉⵡⵜ", "ⵉⵎⴽⵍⵉ ⵢⵍⵍⴰ"]
    },
    price: "£25 (≈ €30)",
    rating: 4.9,
    imageSeed: 110,
    image: "/images/taroudant.jpg",
    category: 'Excursion'
  },
  {
    id: 11,
    title: {
      en: "Paradise Valley Trip",
      fr: "Excursion Vallée du Paradis",
      ar: "رحلة وادي الجنة",
      zgh: "ⴰⵎⵓⴷⴷⵓ ⵖⵔ ⵜⴰⵖⵔⴰⵜ ⵏ ⵓⵊⵏⵏⴰ"
    },
    description: {
      en: "Enjoy a half day trip to Paradise Valley's natural springs and get to swim in beautiful rock pools.",
      fr: "Profitez d'une demi-journée aux sources naturelles de la Vallée du Paradis et baignez-vous dans de magnifiques piscines rocheuses.",
      ar: "استمتع برحلة نصف يوم إلى الينابيع الطبيعية في وادي الجنة واسبح في برك صخرية جميلة.",
      zgh: "ⵙⴼⵓⵊⵊ ⵙ ⵓⵎⵓⴷⴷⵓ ⵏ ⴰⵣⴳⵏ ⵡⴰⵙⵙ ⵖⵔ ⵉⵖⴱⵓⵍⴰ ⵏ ⵜⴰⵖⵔⴰⵜ ⵏ ⵓⵊⵏⵏⴰ ⴷ ⵄⵓⵎ ⴳ ⵉⴳⵍⵎⴰⵎⵏ."
    },
    longDescription: {
      en: "Travel deep into the Atlas Mountains to find Paradise Valley. A short hike leads you to natural swimming pools surrounded by palm trees and mountains. It's the perfect spot for swimming, cliff jumping, and relaxing in nature.",
      fr: "Voyagez au cœur des montagnes de l'Atlas pour trouver la Vallée du Paradis. Une courte randonnée vous mène à des piscines naturelles entourées de palmiers et de montagnes.",
      ar: "سافر عميقًا في جبال الأطلس للعثور على وادي الجنة. يؤدي ارتفاع قصير إلى حمامات سباحة طبيعية تحيط بها أشجار النخيل والجبال. إنه المكان المثالي للسباحة.",
      zgh: "ⵎⵓⴷⴷⵓ ⵖⵔ ⵉⴷⵔⴰⵔⵏ ⵏ ⵡⴰⵟⵍⴰⵙ ⴱⴰⵛ ⴰⴷ ⵜⴰⴼⵜ ⵜⴰⵖⵔⴰⵜ ⵏ ⵓⵊⵏⵏⴰ. ⵜⴰⴷⴰⵡⵜ ⵜⴰⵎⵥⵢⴰⵏⵜ ⴰⵔ ⴽ ⵜⵜⴰⵡⵉ ⵖⵔ ⵉⴳⵍⵎⴰⵎⵏ ⵏ ⵡⴰⵎⴰⵏ."
    },
    highlights: {
      en: ["Atlas Mountains", "Natural Pools", "Cliff Jumping", "Argan Cooperative"],
      fr: ["Montagnes de l'Atlas", "Piscines naturelles", "Saut de falaise", "Coopérative d'Argan"],
      ar: ["جبال الأطلس", "حمامات طبيعية", "القفز من الجرف", "تعاونية الأركان"],
      zgh: ["ⵉⴷⵔⴰⵔⵏ ⵏ ⵡⴰⵟⵍⴰⵙ", "ⵉⴳⵍⵎⴰⵎⵏ ⵏ ⵡⴰⵎⴰⵏ", "ⵓⴳⵓⵢ ⵙⴳ ⵓⵥⵕⵓ", "ⵜⴰⵎⵓⵏⵜ ⵏ ⵡⴰⵔⴳⴰⵏ"]
    },
    price: "£15 (≈ €18)",
    rating: 5.0,
    imageSeed: 111,
    image: "/images/paradise-valley.jpg",
    category: 'Excursion'
  },
  {
    id: 12,
    title: {
      en: "Surf Lesson in Taghazout",
      fr: "Cours de Surf à Taghazout",
      ar: "درس ركوب الأمواج في تغازوت",
      zgh: "ⵜⵉⵎⵙⵉⵔⵉⵏ ⵏ ⵙⵙⵓⵔⴼ ⴳ ⵜⴰⵖⴰⵣⵓⵜ"
    },
    description: {
      en: "Learn to ride the waves with professional instructors in Morocco's surf capital. All levels welcome.",
      fr: "Apprenez à surfer sur les vagues avec des instructeurs professionnels dans la capitale marocaine du surf. Tous niveaux bienvenus.",
      ar: "تعلم ركوب الأمواج مع مدربين محترفين في عاصمة ركوب الأمواج بالمغرب. نرحب بجميع المستويات.",
      zgh: "ⵍⵎⴷ ⴰⴷ ⵜⵙⵓⵔⴼⵜ ⴳ ⵜⴰⵖⴰⵣⵓⵜ ⴷ ⵉⵙⵍⵎⴰⴷⵏ ⵉⵃⵕⴼⵏ. ⵎⵔⵃⴱⴰ ⵙ ⴽⵓ ⵢⴰⵏ."
    },
    longDescription: {
      en: "Join a 2-hour surf lesson designed for beginners and intermediates. Wetsuits and surfboards are provided. Our qualified instructors will teach you the basics on the sand before helping you catch your first wave in the water.",
      fr: "Rejoignez un cours de surf de 2 heures conçu pour les débutants et intermédiaires. Combinaisons et planches de surf fournies. Nos instructeurs qualifiés vous apprendront les bases.",
      ar: "انضم إلى درس ركوب الأمواج لمدة ساعتين مصمم للمبتدئين والمتوسطين. يتم توفير بدلات الغوص وألواح ركوب الأمواج. سيعلمك مدربونا المؤهلون الأساسيات.",
      zgh: "ⴽⵛⵎ ⴳ ⵜⵉⵎⵙⵉⵔⵉⵏ ⵏ ⵙⵙⵓⵔⴼ ⵏ 2 ⵜⵙⵔⴰⴳⵉⵏ. ⵉⵀⵉⵢⵢⴰⵏ ⵍⵍⴰⵏ. ⵉⵙⵍⵎⴰⴷⵏ ⵏⵏⵖ ⵔⴰⴷ ⴰⴽ ⵎⵍⵏ ⵎⴰⵏⵎⴽ ⵙ ⴰⵔ ⵜⵙⵓⵔⴼⵜ."
    },
    highlights: {
      en: ["Professional Instructor", "Equipment included", "Taghazout Beach", "Hotel Pickup"],
      fr: ["Instructeur professionnel", "Équipement inclus", "Plage de Taghazout", "Prise en charge hôtel"],
      ar: ["مدرب محترف", "المعدات مشمولة", "شاطئ تغازوت", "نقل الفندق"],
      zgh: ["ⴰⵙⵍⵎⴰⴷ ⵉⵃⵕⴼⵏ", "ⵉⵀⵉⵢⵢⴰⵏ ⵍⵍⴰⵏ", "ⴰⴼⵜⴰⵙ ⵏ ⵜⴰⵖⴰⵣⵓⵜ", "ⴰⵙⵉⵡⴹ ⵏ ⵓⵙⵏⵙⵓ"]
    },
    price: "£25 (≈ €30)",
    rating: 5.0,
    imageSeed: 114,
    image: "/images/surf-lesson.jpg",
    category: 'Taghazout'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Maria Mularcikova",
    text: {
      en: "Skvelá spoľahlivá agentúra, sprievodca sa úplne prispôsobil našim požiadavkám. Malá Sahara bolo úžasné miesto. Určite odporúčame.",
      fr: "Excellente agence fiable, le guide s'est complètement adapté à nos exigences. Le petit Sahara était un endroit incroyable. Nous recommandons vivement.",
      ar: "وكالة ممتازة وموثوقة، المرشد تكيف تمامًا مع متطلباتنا. الصحراء الصغيرة كانت مكانًا رائعًا. نوصي بشدة.",
      zgh: "ⵜⴰⵙⵏⵓⵔⴰⵢⵜ ⵉⴼⵓⵍⴽⵉⵏ ⴱⴰⵀⵔⴰ, ⴰⵎⵏⴰⵢ ⵉⵙⵙⵓⵎⴳ ⵉⵅⴼ ⵏⵏⵙ ⴷ ⵉⵙⵓⵜⵔⵏ ⵏⵏⵖ. ⵜⴰⵏⵣⵔⵓⴼⵜ ⵜⴰⵎⵥⵢⴰⵏⵜ ⵜⴳⴰ ⴰⴷⵖⴰⵔ ⵉⴼⵓⵍⴽⵉⵏ."
    },
    date: {
      en: "2 days ago",
      fr: "il y a 2 jours",
      ar: "منذ يومين",
      zgh: "2 ⵡⵓⵙⵙⴰⵏ ⴰⵢⴰ"
    },
    rating: 5,
    avatarSeed: 1
  },
  {
    id: 2,
    name: "Marco Barnaba",
    text: {
      en: "Beautiful experience with Atlass tour, Mohamed the driver very helpful, then quad and camels people very kind. 100% recommended.",
      fr: "Belle expérience avec Atlass tour, Mohamed le chauffeur très serviable, puis les gens du quad et des chameaux très gentils. Recommandé à 100%.",
      ar: "تجربة جميلة مع جولة تازويت، محمد السائق كان متعاونًا للغاية، وأشخاص الدراجات الرباعية والجمال طيبون للغاية. موصى به 100٪.",
      zgh: "ⵜⴰⵔⵎⵉⵜ ⵉⴼⵓⵍⴽⵉⵏ ⴷ ⵜⴰⵣⵡⵉⵜ ⵜⵓⵔ, ⵎⵓⵃⴰⵎⵎⴰⴷ ⴰⵎⵙⵓⴷⴷⵓ ⵉⵄⴰⵡⵏ ⴱⴰⵀⵔⴰ, ⵓⵍⴰ ⵉⵎⴷⴷⵓⴽⴽⴰⵍ ⵏ ⴽⵡⴰⴷ ⴷ ⵉⵍⵖⵎⴰⵏ ⴰⵢⵜ ⵓⵍ ⵉⴼⵓⵍⴽⵉⵏ."
    },
    date: {
      en: "4 days ago",
      fr: "il y a 4 jours",
      ar: "منذ 4 أيام",
      zgh: "4 ⵡⵓⵙⵙⴰⵏ ⴰⵢⴰ"
    },
    rating: 5,
    avatarSeed: 2
  },
  {
    id: 3,
    name: "Vicki Smith",
    text: {
      en: "Arrived in Agadir last night booked in for the traditional Hamman through Atlass tours and it was amazing the ladies were fantastic.",
      fr: "Arrivé à Agadir hier soir, réservé pour le hammam traditionnel via Atlass tours et c'était incroyable, les dames étaient fantastiques.",
      ar: "وصلنا إلى أكادير الليلة الماضية وحجزنا للحمام التقليدي عبر جولات تازويت وكان رائعًا، السيدات كن رائعات.",
      zgh: "ⵏⵍⴽⵎ ⴰⴳⴰⴷⵉⵔ ⵉⴹⴳⴰⵎ, ⵏⵃⵊⵣ ⵃⵎⵎⴰⵎ ⴰⵎⵢⵓⵔⴰⵏ ⴷ ⵜⴰⵣⵡⵉⵜ ⵜⵓⵔ ⵉⴳⴰ ⴰⵖⵓⴷⴰⵏ, ⵜⵉⵎⵖⴰⵔⵉⵏ ⴼⵓⵍⴽⵉⵏⵜ."
    },
    date: {
      en: "1 week ago",
      fr: "il y a 1 semaine",
      ar: "منذ أسبوع",
      zgh: "1 ⵉⵎⴰⵍⴰⵙⵙ ⴰⵢⴰ"
    },
    rating: 5,
    avatarSeed: 3
  },
  {
    id: 4,
    name: "Paul Maxwell",
    text: {
      en: "Absolutely brilliant trip to Marrakesh. Luxury air conditioned coach driven so well. Our guide Akram was professional and informative.",
      fr: "Voyage absolument génial à Marrakech. Autocar de luxe climatisé très bien conduit. Notre guide Akram était professionnel et instructif.",
      ar: "رحلة رائعة للغاية إلى مراكش. حافلة فاخرة مكيفة القيادة بشكل جيد للغاية. كان دليلنا أكرم محترفًا وغنيًا بالمعلومات.",
      zgh: "ⴰⵎⵓⴷⴷⵓ ⵉⴼⵓⵍⴽⵉⵏ ⴱⴰⵀⵔⴰ ⵖⵔ ⵎⵕⵕⴰⴽⵛ. ⵍⴽⴰⵔ ⵉⴼⵓⵍⴽⵉ ⵙ ⵓⵙⵎⵉⴹ. ⴰⴽⵔⴰⵎ ⴰⵎⵏⴰⵢ ⵏⵏⵖ ⵉⴳⴰ ⴰⵏⵍⵎⴰⴷ."
    },
    date: {
      en: "3 weeks ago",
      fr: "il y a 3 semaines",
      ar: "منذ 3 أسابيع",
      zgh: "3 ⵉⵎⴰⵍⴰⵙⵙ ⴰⵢⴰ"
    },
    rating: 5,
    avatarSeed: 4
  }
];
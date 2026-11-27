export interface Wilaya {
  id: number;
  code: string;
  nameAr: string;
  nameFr: string;
  shippingHome: number;
  shippingDesk: number;
  communes: string[];
}

export const ALGERIA_WILAYAS: Wilaya[] = [
  {
    id: 1,
    code: "01",
    nameAr: "أدرار",
    nameFr: "Adrar",
    shippingHome: 1200,
    shippingDesk: 800,
    communes: ["Adrar", "Reggane", "In Zghmir", "Fenaoughil", "Bordj Badji Mokhtar", "Sbaa", "Aoulef", "Timimoun", "Bouda"]
  },
  {
    id: 2,
    code: "02",
    nameAr: "الشلف",
    nameFr: "Chlef",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Chlef", "Tenes", "Ouled Fares", "Boukadir", "Oued Fodda", "Chettia", "Moussadek", "Herenfa"]
  },
  {
    id: 3,
    code: "03",
    nameAr: "الأغواط",
    nameFr: "Laghouat",
    shippingHome: 700,
    shippingDesk: 500,
    communes: ["Laghouat", "Aflou", "Ain Madhi", "Ksar El Hirane", "Hassi R'Mel", "Sidi Makhlouf", "Oued Morra"]
  },
  {
    id: 4,
    code: "04",
    nameAr: "أم البواقي",
    nameFr: "Oum El Bouaghi",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Oum El Bouaghi", "Ain Beida", "Ain M'lila", "Aghlal", "F'kirina", "Sigus", "Souk Naamane"]
  },
  {
    id: 5,
    code: "05",
    nameAr: "باتنة",
    nameFr: "Batna",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Batna", "Barika", "Arris", "Merouana", "Tazoult", "N'Gaous", "Ain Touta", "Chemora"]
  },
  {
    id: 6,
    code: "06",
    nameAr: "بجاية",
    nameFr: "Béjaïa",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Béjaïa", "Akbou", "Amizour", "El Kseur", "Sidi Aich", "Kherrata", "Tichy", "Aokas", "Adekar"]
  },
  {
    id: 7,
    code: "07",
    nameAr: "بسكرة",
    nameFr: "Biskra",
    shippingHome: 700,
    shippingDesk: 500,
    communes: ["Biskra", "Tolga", "Ouled Djellal", "Sidi Okba", "El Kantara", "Zeribet El Oued", "Lichana"]
  },
  {
    id: 8,
    code: "08",
    nameAr: "بشار",
    nameFr: "Béchar",
    shippingHome: 900,
    shippingDesk: 600,
    communes: ["Béchar", "Kenadsa", "Abadla", "Taghit", "Beni Abbes", "Lahmar", "Beni Ounif", "Meridja"]
  },
  {
    id: 9,
    code: "09",
    nameAr: "البليدة",
    nameFr: "Blida",
    shippingHome: 400,
    shippingDesk: 250,
    communes: ["Blida", "Boufarik", "Ouled Yaich", "El Affroun", "Larbaa", "Meftah", "Chrea", "Beni Mered", "Mouzaia"]
  },
  {
    id: 10,
    code: "10",
    nameAr: "البويرة",
    nameFr: "Bouira",
    shippingHome: 500,
    shippingDesk: 350,
    communes: ["Bouira", "Lakhdaria", "Sour El Ghozlane", "Ain Bessem", "M'Chedallah", "Bechloul", "Kadiria"]
  },
  {
    id: 11,
    code: "11",
    nameAr: "تمنراست",
    nameFr: "Tamanrasset",
    shippingHome: 1200,
    shippingDesk: 800,
    communes: ["Tamanrasset", "In Salah", "In Amguel", "Abalessa", "Idles", "Tazrouk", "Tin Zaouatene"]
  },
  {
    id: 12,
    code: "12",
    nameAr: "تبسة",
    nameFr: "Tébessa",
    shippingHome: 700,
    shippingDesk: 500,
    communes: ["Tébessa", "Cheria", "Bir El Ater", "Ouenza", "El Ma Labiod", "Negrine", "Morsott", "Hammamet"]
  },
  {
    id: 13,
    code: "13",
    nameAr: "تلمسان",
    nameFr: "Tlemcen",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Tlemcen", "Maghnia", "Ghazaouet", "Nedroma", "Sebdou", "Remchi", "Hennaya", "Mansourah", "Chetouane"]
  },
  {
    id: 14,
    code: "14",
    nameAr: "تيارت",
    nameFr: "Tiaret",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Tiaret", "Sougueur", "Frenda", "Ksar Chellala", "Mahdia", "Rahouia", "Dahmouni", "Meghila"]
  },
  {
    id: 15,
    code: "15",
    nameAr: "تيزي وزو",
    nameFr: "Tizi Ouzou",
    shippingHome: 500,
    shippingDesk: 350,
    communes: ["Tizi Ouzou", "Azazga", "Tigzirt", "Larbaa Nath Irathen", "Draa El Mizan", "Beni Douala", "Azeffoun", "Boghni"]
  },
  {
    id: 16,
    code: "16",
    nameAr: "الجزائر",
    nameFr: "Algiers",
    shippingHome: 350,
    shippingDesk: 200,
    communes: ["Sidi M'hamed", "Bab El Oued", "Alger Centre", "El Harrach", "Hydra", "Scream Centre", "Zeralda", "Sidi Abdellah", "Cheraga", "Bir Mourad Rais", "Beni Messous", "Rouiba", "Dar El Beida", "Kouba", "Bachdjerrah"]
  },
  {
    id: 17,
    code: "17",
    nameAr: "الجلفة",
    nameFr: "Djelfa",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Djelfa", "Hassi Bahbah", "Ain Oussera", "Messaad", "Charef", "Dar Chioukh", "El Idrissia"]
  },
  {
    id: 18,
    code: "18",
    nameAr: "جيجل",
    nameFr: "Jijel",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Jijel", "Taher", "El Milia", "El Aouana", "Ziama Mansouriah", "Chekfa", "Sidi Abdelaziz"]
  },
  {
    id: 19,
    code: "19",
    nameAr: "سطيف",
    nameFr: "Sétif",
    shippingHome: 550,
    shippingDesk: 350,
    communes: ["Sétif", "El Eulma", "Ain Arnat", "Ain Oulmene", "Bouandas", "Ait Ourtilane", "Amoucha", "Guenzet"]
  },
  {
    id: 20,
    code: "20",
    nameAr: "سعيدة",
    nameFr: "Saïda",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Saïda", "Ouled Brahim", "Ain El Hadjar", "Youb", "Hassasna", "Sidi Boubekeur"]
  },
  {
    id: 21,
    code: "21",
    nameAr: "سكيكدة",
    nameFr: "Skikda",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Skikda", "Collo", "Azzaba", "El Harrouch", "Tamalous", "Ben Azzouz", "Sidi Mezghiche"]
  },
  {
    id: 22,
    code: "22",
    nameAr: "سيدي بلعباس",
    nameFr: "Sidi Bel Abbès",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Sidi Bel Abbès", "Tessala", "Sfisef", "Sidi Ali Benyoub", "Ben Badis", "Ras El Ma", "Marhoum"]
  },
  {
    id: 23,
    code: "23",
    nameAr: "عنابة",
    nameFr: "Annaba",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Annaba", "El Bouni", "El Hadjar", "Seraidi", "Berrahal", "Chetaibi", "Sidi Amar"]
  },
  {
    id: 24,
    code: "24",
    nameAr: "قالمة",
    nameFr: "Guelma",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Guelma", "Oued Zenati", "Bouchegouf", "Heliopolis", "Hammama Debagh", "Ain Larbi", "Roknia"]
  },
  {
    id: 25,
    code: "25",
    nameAr: "قسنطينة",
    nameFr: "Constantine",
    shippingHome: 550,
    shippingDesk: 350,
    communes: ["Constantine", "El Khroub", "Hamma Bouziane", "Didouche Mourad", "Zighoud Youcef", "Ain Abid"]
  },
  {
    id: 26,
    code: "26",
    nameAr: "المدية",
    nameFr: "Médéa",
    shippingHome: 550,
    shippingDesk: 350,
    communes: ["Médéa", "Ksar El Boukhari", "Berrouaghia", "Beni Slimane", "Tablat", "Ouzera", "Seghouane"]
  },
  {
    id: 27,
    code: "27",
    nameAr: "مستغانم",
    nameFr: "Mostaganem",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Mostaganem", "Ain Nouissy", "Achaacha", "Bouguirat", "Hassi Mameche", "Mesra", "Sidi Lakhdar"]
  },
  {
    id: 28,
    code: "28",
    nameAr: "المسيلة",
    nameFr: "M'Sila",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["M'Sila", "Bou Saada", "Sidi Aissa", "Maadid", "Ainel Hadjel", "M'Tarfa", "Belaiba"]
  },
  {
    id: 29,
    code: "29",
    nameAr: "معسكر",
    nameFr: "Mascara",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Mascara", "Sig", "Mohammadia", "Ghriss", "Tighennif", "Oued Taria", "Bou Hanifia"]
  },
  {
    id: 30,
    code: "30",
    nameAr: "ورقلة",
    nameFr: "Ouargla",
    shippingHome: 800,
    shippingDesk: 550,
    communes: ["Ouargla", "Hassi Messaoud", "Rouissat", "N'Goussa", "Sidi Khouiled", "El Borma"]
  },
  {
    id: 31,
    code: "31",
    nameAr: "وهران",
    nameFr: "Oran",
    shippingHome: 550,
    shippingDesk: 350,
    communes: ["Oran Centre", "Bir El Djir", "Es Senia", "Arzew", "Ain El Turk", "Sidi Chami", "Gdyel", "Mers El Kebir", "Oued Tlelat"]
  },
  {
    id: 32,
    code: "32",
    nameAr: "البيض",
    nameFr: "El Bayadh",
    shippingHome: 800,
    shippingDesk: 550,
    communes: ["El Bayadh", "Bougtob", "Rogassa", "El Abiodh Sidi Cheikh", "Brezina", "Chellala"]
  },
  {
    id: 33,
    code: "33",
    nameAr: "إليزي",
    nameFr: "Illizi",
    shippingHome: 1300,
    shippingDesk: 900,
    communes: ["Illizi", "Djanet", "In Amenas", "Bordj Omar Driss"]
  },
  {
    id: 34,
    code: "34",
    nameAr: "برج بوعريريج",
    nameFr: "Bordj Bou Arréridj",
    shippingHome: 550,
    shippingDesk: 350,
    communes: ["Bordj Bou Arréridj", "Ras El Oued", "Mansoura", "Medjana", "Bordj Ghdir", "Bir Kasdali"]
  },
  {
    id: 35,
    code: "35",
    nameAr: "بومرداس",
    nameFr: "Boumerdès",
    shippingHome: 400,
    shippingDesk: 250,
    communes: ["Boumerdès", "Dellys", "Boudouaou", "Khemis El Khechna", "Thenia", "Issers", "Naciria", "Baghlia"]
  },
  {
    id: 36,
    code: "36",
    nameAr: "الطارف",
    nameFr: "El Tarf",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["El Tarf", "El Kala", "Dréan", "Besbes", "Ben M'Hidi", "Bouhadjar"]
  },
  {
    id: 37,
    code: "37",
    nameAr: "تندوف",
    nameFr: "Tindouf",
    shippingHome: 1300,
    shippingDesk: 900,
    communes: ["Tindouf", "Oum El Assel"]
  },
  {
    id: 38,
    code: "38",
    nameAr: "تيسمسيلت",
    nameFr: "Tissemsilt",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Tissemsilt", "Theniet El Had", "Lardjem", "Khemisti", "Ammari"]
  },
  {
    id: 39,
    code: "39",
    nameAr: "الوادي",
    nameFr: "El Oued",
    shippingHome: 800,
    shippingDesk: 550,
    communes: ["El Oued", "Guemar", "Debila", "Robbah", "Hassi Khalifa", "Bayadha", "Kouinine"]
  },
  {
    id: 40,
    code: "40",
    nameAr: "خنشلة",
    nameFr: "Khenchela",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Khenchela", "Kais", "Chechar", "Mahmal", "Babar", "El Hamma"]
  },
  {
    id: 41,
    code: "41",
    nameAr: "سوق أهراس",
    nameFr: "Souk Ahras",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Souk Ahras", "Sedrata", "M'daourouch", "Haddada", "Merahna", "Taoura"]
  },
  {
    id: 42,
    code: "42",
    nameAr: "تيبازة",
    nameFr: "Tipaza",
    shippingHome: 400,
    shippingDesk: 250,
    communes: ["Tipaza", "Cherchell", "Kolea", "Bou Ismail", "Hadjout", "Fouka", "Gouraya", "Damous", "Ahmer El Ain"]
  },
  {
    id: 43,
    code: "43",
    nameAr: "ميلة",
    nameFr: "Mila",
    shippingHome: 600,
    shippingDesk: 400,
    communes: ["Mila", "Chelghoum Laid", "Teleghma", "Ferdjioua", "Grarem Gouga", "Oued Athmania"]
  },
  {
    id: 44,
    code: "44",
    nameAr: "عين الدفلى",
    nameFr: "Aïn Defla",
    shippingHome: 550,
    shippingDesk: 350,
    communes: ["Aïn Defla", "Miliana", "Khemis Miliana", "El Attaf", "Djelida", "Oued Chorfa"]
  },
  {
    id: 45,
    code: "45",
    nameAr: "النعامة",
    nameFr: "Naâma",
    shippingHome: 800,
    shippingDesk: 550,
    communes: ["Naâma", "Mecheria", "Ain Sefra", "Moghrar", "Asla", "Sfissifa"]
  },
  {
    id: 46,
    code: "46",
    nameAr: "عين تموشنت",
    nameFr: "Aïn Témouchent",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Aïn Témouchent", "Beni Saf", "Hammam Bou Hadjar", "El Amria", "Aghlal", "Oulhaça El Gheraba"]
  },
  {
    id: 47,
    code: "47",
    nameAr: "غرداية",
    nameFr: "Ghardaïa",
    shippingHome: 750,
    shippingDesk: 500,
    communes: ["Ghardaïa", "Metlili", "El Guerrara", "Bounoura", "Dhayet Bendhahoua", "Zelfana"]
  },
  {
    id: 48,
    code: "48",
    nameAr: "غليزان",
    nameFr: "Relizane",
    shippingHome: 650,
    shippingDesk: 450,
    communes: ["Relizane", "Oued Rhiou", "Mazouna", "Ammi Moussa", "Yellel", "Zemmora", "Djidiouia"]
  },
  {
    id: 49,
    code: "49",
    nameAr: "المغير",
    nameFr: "El M'Ghair",
    shippingHome: 850,
    shippingDesk: 600,
    communes: ["El M'Ghair", "Oum Touyour", "Sidi Khelil", "Sidi Amrane"]
  },
  {
    id: 50,
    code: "50",
    nameAr: "المنيعة",
    nameFr: "El Meniaa",
    shippingHome: 900,
    shippingDesk: 650,
    communes: ["El Meniaa", "Hassi Gara", "Hassi Fehal"]
  },
  {
    id: 51,
    code: "51",
    nameAr: "أولاد جلال",
    nameFr: "Ouled Djellal",
    shippingHome: 750,
    shippingDesk: 500,
    communes: ["Ouled Djellal", "Sidi Khaled", "Ras El Miaad", "Besbes", "Chaiba"]
  },
  {
    id: 52,
    code: "52",
    nameAr: "برج باجي مختار",
    nameFr: "Bordj Baji Mokhtar",
    shippingHome: 1400,
    shippingDesk: 1000,
    communes: ["Bordj Baji Mokhtar", "Timiaouine"]
  },
  {
    id: 53,
    code: "53",
    nameAr: "بني عباس",
    nameFr: "Béni Abbès",
    shippingHome: 1000,
    shippingDesk: 700,
    communes: ["Béni Abbès", "Kerzaz", "Ouled Khoudir", "Tabelbala", "El Ouata", "Igli"]
  },
  {
    id: 54,
    code: "54",
    nameAr: "عين صالح",
    nameFr: "In Salah",
    shippingHome: 1300,
    shippingDesk: 900,
    communes: ["In Salah", "In Ghar", "Foggaret Ezzaouia"]
  },
  {
    id: 55,
    code: "55",
    nameAr: "عين قزام",
    nameFr: "In Guezzam",
    shippingHome: 1400,
    shippingDesk: 1000,
    communes: ["In Guezzam", "Tin Zaouatene"]
  },
  {
    id: 56,
    code: "56",
    nameAr: "تقرت",
    nameFr: "Touggourt",
    shippingHome: 800,
    shippingDesk: 550,
    communes: ["Touggourt", "Nezla", "Tebesbest", "Zaouia El Abidia", "Megarine", "El Hadjira", "Temacine"]
  },
  {
    id: 57,
    code: "57",
    nameAr: "جانت",
    nameFr: "Djanet",
    shippingHome: 1300,
    shippingDesk: 900,
    communes: ["Djanet", "Bordj El Haouas"]
  },
  {
    id: 58,
    code: "58",
    nameAr: "المغير",
    nameFr: "El Meghaier",
    shippingHome: 850,
    shippingDesk: 600,
    communes: ["El Meghaier", "Oum Touyour", "Sidi Khelil"]
  }
];

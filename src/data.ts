export const products = [
  {
    id: '1',
    name: 'Gentle Cleanser',
    category: 'Reiniging',
    price: 24,
    skinType: 'Alle huidtypes',
    shortDescription: 'Een milde, niet-schuimende reiniger die onzuiverheden verwijdert zonder de huid te strippen.',
    description: 'Onze Gentle Cleanser is geformuleerd met kalmerende aloë vera en glycerine. Het verwijdert make-up en dagelijks vuil op een zachte manier, waardoor de huid schoon, zacht en in balans aanvoelt. Perfect voor dagelijks gebruik, ochtend en avond.',
    ingredients: ['Aqua', 'Glycerin', 'Aloe Barbadensis Leaf Juice', 'Cetearyl Alcohol', 'Stearic Acid', 'Phenoxyethanol'],
    activeIngredients: [
      { name: 'Aloë Vera', description: 'Kalmeert en hydrateert de huid.' },
      { name: 'Glycerine', description: 'Trekt vocht aan en houdt het vast.' }
    ],
    usage: 'Masseer een kleine hoeveelheid in op een vochtige huid. Spoel af met lauwwarm water en dep droog.',
    images: [
      'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4465125/pexels-photo-4465125.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4465126/pexels-photo-4465126.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      { name: 'Emma', age: 28, skinType: 'Gevoelige huid', rating: 5, text: 'Eindelijk een reiniger die mijn huid niet trekkerig achterlaat. Heel fijn!' },
      { name: 'Lisa', age: 34, skinType: 'Gemengde huid', rating: 4, text: 'Doet wat het moet doen. Lekkere neutrale geur.' }
    ]
  },
  {
    id: '2',
    name: 'Exfoliating Toner',
    category: 'Reiniging',
    price: 28,
    skinType: 'Normaal, Gemengd',
    shortDescription: 'Een zachte leave-on exfoliant met 2% BHA voor een heldere, egale teint.',
    description: 'Verwijder dode huidcellen en reinig poriën diep met onze Exfoliating Toner. De formule met salicylzuur (BHA) helpt bij onzuiverheden en roodheid, terwijl groene thee-extract de huid kalmeert.',
    ingredients: ['Aqua', 'Propanediol', 'Salicylic Acid', 'Camellia Sinensis Leaf Extract', 'Sodium Hydroxide', 'Phenoxyethanol'],
    activeIngredients: [
      { name: 'Salicylzuur (BHA)', description: 'Exfolieert in de porie en vermindert onzuiverheden.' },
      { name: 'Groene Thee', description: 'Antioxidant die de huid kalmeert.' }
    ],
    usage: 'Breng na het reinigen aan met een wattenschijfje of je handen. Niet afspoelen. Bouw het gebruik langzaam op.',
    images: [
      'https://images.pexels.com/photos/4465828/pexels-photo-4465828.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4465829/pexels-photo-4465829.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4465830/pexels-photo-4465830.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      { name: 'Sanne', age: 31, skinType: 'Onzuivere huid', rating: 5, text: 'Mijn poriën lijken echt kleiner en ik heb minder last van break-outs.' }
    ]
  },
  {
    id: '3',
    name: 'Hydrating Face Serum',
    category: 'Hydratatie',
    price: 38,
    skinType: 'Droog, Gevoelig',
    shortDescription: 'Een lichtgewicht serum met hyaluronzuur en aloë vera dat diep hydrateert zonder te plakken.',
    description: 'Dit krachtige serum is een dorstlesser voor je huid. Het bevat meerdere molecuulgewichten hyaluronzuur om hydratatie op verschillende niveaus in de huid te brengen. Voor een rustige, stralende en vollere huid.',
    ingredients: ['Aqua', 'Sodium Hyaluronate', 'Panthenol', 'Aloe Barbadensis Leaf Juice', 'Glycerin', 'Phenoxyethanol'],
    activeIngredients: [
      { name: 'Hyaluronzuur', description: 'Trekt tot 1000x het eigen gewicht aan vocht aan.' },
      { name: 'Vitamine B5 (Panthenol)', description: 'Ondersteunt het herstel van de huidbarrière.' }
    ],
    usage: 'Breng \'s ochtends en \'s avonds 2–3 druppels aan op een gereinigde, licht vochtige huid. Klop zachtjes in met je vingertoppen.',
    images: [
      'https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6621463/pexels-photo-6621463.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6621464/pexels-photo-6621464.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      { name: 'Sophie', age: 31, skinType: 'Gevoelige huid', rating: 5, text: 'Na twee weken al verschil. Mijn huid voelt rustiger en gehydrateerd.' },
      { name: 'Julia', age: 42, skinType: 'Droge huid', rating: 5, text: 'Trekt snel in en plakt niet. Mijn favoriete product uit de lijn.' }
    ]
  },
  {
    id: '4',
    name: 'Vitamin C Brightening Serum',
    category: 'Hydratatie',
    price: 42,
    skinType: 'Alle huidtypes',
    shortDescription: 'Een krachtig antioxidant serum dat de huid verheldert en beschermt tegen vrije radicalen.',
    description: 'Geef je huid een glow met ons Vitamin C Serum. Het helpt pigmentvlekjes te vervagen, stimuleert de collageenproductie en beschermt tegen dagelijkse invloeden van buitenaf. Bevat een stabiele vorm van vitamine C voor maximale effectiviteit zonder irritatie.',
    ingredients: ['Aqua', 'Sodium Ascorbyl Phosphate', 'Glycerin', 'Tocopherol', 'Ferulic Acid', 'Phenoxyethanol'],
    activeIngredients: [
      { name: 'Vitamine C', description: 'Verheldert de teint en stimuleert collageen.' },
      { name: 'Vitamine E', description: 'Versterkt de werking van Vitamine C.' }
    ],
    usage: 'Breng \'s ochtends 2-3 druppels aan op een gereinigde huid. Volg altijd met een SPF.',
    images: [
      'https://images.pexels.com/photos/6621471/pexels-photo-6621471.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6621472/pexels-photo-6621472.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6621473/pexels-photo-6621473.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      { name: 'Mila', age: 36, skinType: 'Normale huid', rating: 4, text: 'Mijn huid ziet er veel frisser uit sinds ik dit gebruik.' }
    ]
  },
  {
    id: '5',
    name: 'Daily Moisturizer SPF30',
    category: 'Bescherming',
    price: 32,
    skinType: 'Alle huidtypes',
    shortDescription: 'Een hydraterende dagcrème met breedspectrum zonbescherming die geen witte waas achterlaat.',
    description: 'De ultieme 2-in-1 voor je ochtendroutine. Deze lichte crème hydrateert de huid en biedt tegelijkertijd betrouwbare bescherming tegen UVA- en UVB-straling. Trekt snel in en is een perfecte basis voor make-up.',
    ingredients: ['Aqua', 'Zinc Oxide', 'Caprylic/Capric Triglyceride', 'Glycerin', 'Cetearyl Olivate', 'Sorbitan Olivate'],
    activeIngredients: [
      { name: 'Zinkoxide', description: 'Minerale zonnefilter die beschermt tegen UV-straling.' },
      { name: 'Squalane', description: 'Plantaardige olie die hydrateert zonder vet aan te voelen.' }
    ],
    usage: 'Breng elke ochtend royaal aan als laatste stap in je skincare routine. Herhaal elke 2 uur bij blootstelling aan de zon.',
    images: [
      'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4041391/pexels-photo-4041391.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4041390/pexels-photo-4041390.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      { name: 'Anouk', age: 29, skinType: 'Gemengde huid', rating: 5, text: 'Eindelijk een SPF die niet vet is en geen witte waas geeft!' },
      { name: 'Tessa', age: 38, skinType: 'Droge huid', rating: 4, text: 'Fijne crème, smeert goed uit.' }
    ]
  },
  {
    id: '6',
    name: 'Rich Night Cream',
    category: 'Verzorging',
    price: 36,
    skinType: 'Droog, Gevoelig',
    shortDescription: 'Een voedende nachtcrème die de huidbarrière herstelt terwijl je slaapt.',
    description: 'Word wakker met een zachte, herstelde huid. Deze rijke, maar niet-vette crème zit vol ceramiden en peptiden om de huidbarrière te versterken en vochtverlies gedurende de nacht te voorkomen.',
    ingredients: ['Aqua', 'Butyrospermum Parkii Butter', 'Glycerin', 'Ceramide NP', 'Peptide Complex', 'Phenoxyethanol'],
    activeIngredients: [
      { name: 'Ceramiden', description: 'Lipiden die de huidbarrière versterken.' },
      { name: 'Shea Boter', description: 'Voedt en verzacht de droge huid intens.' }
    ],
    usage: 'Breng \'s avonds aan op een gereinigde huid, na je serum. Masseer zachtjes in.',
    images: [
      'https://images.pexels.com/photos/4465121/pexels-photo-4465121.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4465122/pexels-photo-4465122.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4465123/pexels-photo-4465123.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      { name: 'Lotte', age: 45, skinType: 'Zeer droge huid', rating: 5, text: 'Mijn huid voelt zo zacht aan in de ochtend. Echt een aanrader.' }
    ]
  },
  {
    id: '7',
    name: 'Revitalizing Eye Cream',
    category: 'Verzorging',
    price: 34,
    skinType: 'Alle huidtypes',
    shortDescription: 'Een verfrissende oogcrème die donkere kringen en fijne lijntjes aanpakt.',
    description: 'De delicate huid rondom de ogen verdient speciale aandacht. Deze crème met cafeïne en peptiden vermindert wallen, verheldert donkere kringen en hydrateert intensief voor een wakkere blik.',
    ingredients: ['Aqua', 'Caffeine', 'Glycerin', 'Niacinamide', 'Peptide Complex', 'Phenoxyethanol'],
    activeIngredients: [
      { name: 'Cafeïne', description: 'Vermindert vochtophoping en wallen.' },
      { name: 'Niacinamide', description: 'Verheldert de huid en versterkt de barrière.' }
    ],
    usage: 'Klop \'s ochtends en \'s avonds een kleine hoeveelheid zachtjes in rondom de ogen met je ringvinger.',
    images: [
      'https://images.pexels.com/photos/4465830/pexels-photo-4465830.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4465832/pexels-photo-4465832.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    reviews: [
      { name: 'Fleur', age: 33, skinType: 'Normale huid', rating: 4, text: 'Fijne textuur, trekt snel in. Wallen lijken iets minder.' }
    ]
  }
];

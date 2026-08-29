export const doctorProfile = {
  name: "Dr. Khyati Jariwala",
  credentials: "BAMS Ayurveda",
  title: "Senior Ayurvedic Physician & Panchakarma Specialist",
  experienceYears: 16,
  tagline: "Ancient Wisdom, Modern Wellness",
  shortBio: "Combining 16+ years of clinical expertise with timeless Ayurvedic principles, Dr. Khyati Jariwala guides patients toward root-cause healing, hormonal vitality, and lifelong wellness without side effects.",
  fullBio: `Dr. Khyati Jariwala is a celebrated Ayurvedic physician with over 16 years of dedicated clinical practice in holistic medicine and Panchakarma therapy. She earned her BAMS (Bachelor of Ayurvedic Medicine and Surgery) degree and has specialized expertise in classical Ayurvedic treatments and Garbhsanskar (prenatal and maternal wellness).

Before establishing Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center in Surat, Dr. Khyati served as a Senior Medical Officer at renowned wellness retreats in Kerala and Rishikesh. Her clinical approach integrates Nadi Pariksha (traditional pulse diagnosis) with modern diagnostic investigations, ensuring a scientifically rigorous yet deeply empathetic healing experience.

Dr. Khyati specializes in managing chronic lifestyle disorders, autoimmune conditions, gut dysbiosis, stress-related neurological symptoms, and women's hormonal health. She is a firm believer that healing is not merely the absence of disease, but the restoration of harmony between mind, body, and spirit.`,
  philosophy: `In Ayurveda, we recognize that every individual is born with a unique psycho-biological constitution known as Prakriti (Dosha balance of Vata, Pitta, and Kapha). Disease occurs when environmental stressors, dietary indiscretions, or emotional strain create an imbalance (Vikriti). 

My philosophy is centered on gentle, sustainable transformation. Instead of suppressing symptoms with harsh chemicals, we work together to reignite your digestive fire (Agni), clear cellular toxins (Ama), and nourish your vital tissues (Dhatus) through personalized herbal formulations, tailored nutrition, and therapeutic Panchakarma bodywork.`,
  certifications: [
    "BAMS (Bachelor of Ayurvedic Medicine and Surgery)",
    "Certified Specialist in Garbh Sanskar & Maternal Care",
    "Certified Panchakarma Specialist — Kerala Ayurvedic Academy",
    "Member of the National Medical Commission (Ayurveda Board)",
    "Advanced Nadi Pariksha (Pulse Diagnosis) Practitioner",
    "Keynote Speaker — Global Ayurveda & Integrative Health Summit"
  ],
  clinic: {
    name: "Nisarg Ayurveda and Garbh Sanskar Center",
    address: "Saitej Apartment, Opposite Jain Derasar, Near Old Mahavir Hospital, Sagrampura, Surat, Gujarat 395001",
    phone: "+91 9427106247",
    whatsapp: "919427106247",
    email: "care@nisarg-ayurveda.in",
    hours: [
      { days: "Monday – Saturday", time: "Morning: 10:00 AM – 12:00 PM | Evening: 05:00 PM – 07:00 PM" },
      { days: "Sunday", time: "By Prior Appointment Only for Panchakarma" }
    ]
  },
  stats: [
    { label: "Years of Practice", value: "16+" },
    { label: "Patients Healed", value: "250+" },
    { label: "Success Rate", value: "98%" },
    { label: "Herbal Medicines", value: "100% Pure" }
  ]
};

export const treatments = [
  {
    id: "panchakarma",
    title: "Panchakarma Bio-Purification (5 Classical Karmas)",
    tagline: "The 5 Root-Cleansing Procedures: Vamana, Virechana, Nasya, Basti & Raktamokshana",
    iconName: "Sparkles",
    category: "detox",
    duration: "5 – 21 Days Protocol",
    shortDesc: "Complete classical bio-cleansing comprising Vamana, Virechana, Nasya, Basti, and Raktamokshana to eradicate chronic diseases from their root.",
    fullDesc: "Panchakarma is the supreme therapeutic methodology in Ayurveda. Rather than suppressing symptoms, it eliminates chronic, obstinate illnesses from their root. 'Pancha' means five and 'Karma' means therapeutic actions—representing five specialized bio-cleansing procedures tailored to your Prakriti, seasonal rhythm, and disease state:\n\n• Vamana (Therapeutic Emesis): Eliminates deep-seated Kapha toxins from the stomach and respiratory tract. Best for asthma, chronic sinusitis, allergies, eczema, psoriasis, obesity, and diabetes (5-7 days).\n• Virechana (Therapeutic Purgation): Flushes excess Pitta and liver toxins through the intestinal tract. Infallible for obesity, skin diseases, infertility, constipation, gout, and digestive disorders (~10 days).\n• Nasya (Nasal Herb Administration): Medicated oils/juices instilled into nasal passages—the gateway to the brain. Instant relief for stress, anxiety, insomnia, migraine, hair loss, high BP, and sinus congestion.\n• Basti (Medicated Herbal Enema): Administering herbal oils or decoctions via the colon. Regarded as 'Half of all Ayurvedic Medicine' (Ardha Chikitsa). Supreme cure for arthritis, paralysis, sciatica, and cervical/lumbar spondylosis.\n• Raktamokshana (Bloodletting/Purification): Specialized blood purification using leeches or cupping to cure gout, severe acne, eczema, and non-healing ulcers.\n\nWho Should Undergo Panchakarma?\n1. Diseased individuals seeking complete eradication of illness.\n2. Healthy individuals wishing to maintain lifelong immunity and vitality.\n3. Anyone seeking anti-aging Rasayana rejuvenation.\n4. Couples desiring fertility resolution and healthy conception.",
    benefits: [
      "Complete eradication of chronic, obstinate illnesses from the root",
      "Total elimination of deep-seated cellular toxins (Ama)",
      "Enhanced immunity, digestive fire (Agni), and mental clarity",
      "Anti-aging Rasayana benefits and lifelong cellular protection"
    ],
    conditionsTreated: [
      "Chronic Asthma, Sinusitis & Respiratory Allergies",
      "Obesity, Diabetes & Metabolic Disorders",
      "Severe Eczema, Psoriasis & Chronic Skin Ulcers",
      "Rheumatoid Arthritis, Gout & Sciatica",
      "Infertility & Hormonal Imbalances"
    ],
    whatToExpect: "Following pulse diagnosis (Nadi Pariksha), Dr. Khyati prescribes a customized detox roadmap. Not all 5 Karmas are required; only procedures suited to your body and illness are gently administered in our hygienic Sagrampura clinic.",
    priceRange: "Consultation + Custom Karma Protocol from ₹3,500"
  },
  {
    id: "garbh-sanskar",
    title: "Garbh Sanskar & Maternal Science (Garbh Vigyan)",
    tagline: "Ayurvedic Science for an Ideal, Healthy & Intelligent Child",
    iconName: "Heart",
    category: "womens",
    duration: "Pre-Conception to Postpartum",
    shortDesc: "Vedic prenatal holistic care, Beej Sanskar, infertility resolution, pregnancy nutrition, and Swarna Prashana for brilliant offspring.",
    fullDesc: "In today's stressful era, every couple dreams of conceiving a child who is disease-free, mentally resilient, highly intelligent, and endowed with exceptional physical and mental talents. Developed by ancient Ayurvedic sages, Garbh Vigyan (Garbh Sanskar) is a proven prenatal holistic science that makes this dream reality.\n\nOur Available Garbh Sanskar & Maternal Care Services include:\n• Scientific Conception Guidance for couples desiring healthy offspring.\n• Infertility Resolution via Panchakarma: Cleansing sperm and ovum (Beej Shuddhi) to eradicate hereditary defects and genetic vulnerabilities.\n• Beej Sanskar: Pre-conception cellular purification and preparation.\n• Garbh Sanskar Workshops: Music therapy, prenatal yoga, positive autosuggestion, visualization, and customized diet to nurture the fetus's IQ and EQ.\n• Masanumasik Paricharya: Month-by-month Ayurvedic nutritional and herbal regimens throughout pregnancy for smooth delivery.\n• Postpartum Mother Care (Sutika Paricharya): Specialized diet and therapies for rapid recovery and lactation after delivery.\n• Bal Manovigyan: Child psychological guidance and conscious parenting support.\n• Suvarnaprashan (Swarna Prashana): Classical Ayurvedic gold drops administered to infants and children to supercharge immunity, memory, and intellectual growth.",
    benefits: [
      "Prevention of hereditary illnesses, birth defects, and genetic weaknesses",
      "Enhancement of the baby's intelligence (IQ), emotional stability, and physical vigor",
      "Natural resolution of infertility and repeated conception challenges",
      "Smooth pregnancy, easier labor, and rapid postpartum maternal recovery"
    ],
    conditionsTreated: [
      "Infertility & Unexplained Conception Delays",
      "Recurrent Pregnancy Loss or Weak Uterine Health",
      "Pre-Conception Detox & Preparation (Beej Shuddhi)",
      "Pregnancy Anemia, Morning Sickness & Fatigue",
      "Infant Immunity & Memory Enhancement (Suvarnaprashan)"
    ],
    whatToExpect: "Couples receive step-by-step guidance from pre-conception through postpartum. Sessions include gentle counseling, herbal supplementation, prenatal meditation, and regular monitoring of maternal vitality.",
    priceRange: "₹1,800 Initial Consultation + Customized Maternal Plan"
  },
  {
    id: "orthopedic-pain-basti",
    title: "Orthopedic & Spine Pain Management (Basti & Agnikarma)",
    tagline: "Kati Basti, Greeva Basti, Janu Basti & Thermal Cautery",
    iconName: "Activity",
    category: "pain",
    duration: "45 – 60 Minutes per Session",
    shortDesc: "Localized warm herbal oil retention and Agnikarma thermal cautery for instant relief in sciatica, slipped disc, and joint wear.",
    fullDesc: "Chronic musculoskeletal pain occurs when Vata dosha accumulates in the joints and skeletal structures, drying up lubricating synovial fluid and causing cartilage wear. Our specialized classical pain relief procedures deliver deep, localized healing:\n\n• Kati Basti & Greeva Basti: Warm medicated oil is retained over the lower back (Kati) or cervical neck (Greeva) within a specially constructed black gram dough ring. This deeply lubricates vertebrae and nerves. Extremely effective for chronic back pain, slipped disc, sciatica, spinal disc degeneration, cervical spondylosis, and frozen shoulder.\n• Janu Basti: Medicated oil retention over the knee joints. Excellent for chronic knee pain, osteoarthritis, cartilage wear-and-tear, and joint stiffness.\n• Agnikarma (Thermal Cautery): A highly specialized Ayurvedic para-surgical procedure where precise thermal heat is applied to pain points using a heated gold or metal probe (Shalaka). Provides instant, long-lasting pain relief in severe sciatica, frozen shoulder, joint degeneration, and chronic migraines without oral painkillers.",
    benefits: [
      "Immediate reduction in joint stiffness, swelling, and sharp nerve pain",
      "Deep lubrication and regeneration of spinal discs and knee cartilage",
      "Restoration of full joint mobility and walking comfort",
      "Non-surgical resolution for sciatica, spondylosis, and frozen shoulder"
    ],
    conditionsTreated: [
      "Sciatica & Lumbar Slipped Disc",
      "Cervical Spondylosis & Stiff Neck",
      "Knee Osteoarthritis & Cartilage Degeneration",
      "Frozen Shoulder (Avabahuka) & Muscular Stiffness",
      "Chronic Migraine & Localized Nerve Pain"
    ],
    whatToExpect: "Therapists prepare a warm herbal dough ring on the painful area and continuously pour temperature-controlled medicated oils. For severe pain, Dr. Khyati performs precise Agnikarma cautery for immediate relief.",
    priceRange: "₹1,800 – ₹3,200 per session"
  },
  {
    id: "fomentation-kizhi",
    title: "Neurological & Muscular Fomentation (Kizhi & Steam)",
    tagline: "Shashtika Shali Pinda Sweda, Patra Pinda Sweda & Swedana",
    iconName: "Droplets",
    category: "pain",
    duration: "60 Minutes per Session",
    shortDesc: "Specialized herbal leaf boluses, medicated red rice massages, and steam fomentation for paralysis, polio, and muscular stiffness.",
    fullDesc: "For severe neuromuscular conditions, stiffness, and paralysis, classical Ayurveda utilizes intensive bolus fomentation (Kizhi) and therapeutic steam (Swedana) to rebuild muscle mass and stimulate nerve conductivity:\n\n• Swedana (Herbal Steam Therapy): Exposing the body to herbal steam opens micro-channels, strengthening muscles and joints while inducing lightness and vigor. Deep sweating flushes cellular toxins and pacifies aggravated Vata.\n• Shashtika Shali Pinda Sweda (Navarakizhi): Special medicinal red rice is cooked in herbal decoctions and milk, tied into boluses (potlis), and massaged over the body with continuous warmth. Highly nourishing for paralysis, polio, joint pain, cerebral palsy, muscular dystrophy, and bodily stiffness.\n• Patra Pinda Sweda (Elakizhi): Fresh leaves of medicinal trees (like Nirgundi and Eranda) are sautéed in herbal oils, tied into cloth boluses, and rubbed over painful joints. Unbeatable for neurological disorders, back pain, limb rigidity, and polio recovery.",
    benefits: [
      "Deep nourishment and regeneration of wasted muscle tissues and nerves",
      "Elimination of deep cellular toxins through induced herbal sweating",
      "Significant improvement in limb mobility, flexibility, and motor control",
      "Relief from chronic stiffness, spasticity, and joint inflammation"
    ],
    conditionsTreated: [
      "Paralysis, Hemiplegia & Facial Palsy",
      "Polio & Cerebral Palsy Support",
      "Muscular Dystrophy & General Body Stiffness",
      "Chronic Joint Pain & Rheumatoid Arthritis",
      "Post-Trauma Neurological Rehabilitation"
    ],
    whatToExpect: "Two therapists perform synchronized rhythmic massage using warm herbal boluses dipped in warm medicated milk or oils, followed by relaxing herbal steam fomentation.",
    priceRange: "₹2,200 – ₹3,800 per therapy"
  },
  {
    id: "abhyanga-shirodhara",
    title: "Abhyanga, Shirodhara & Stress Relief",
    tagline: "Synchronized Medicated Oil Massage & Rhythmic Forehead Stream",
    iconName: "Smile",
    category: "stress",
    duration: "60 – 90 Minutes",
    shortDesc: "Full-body medicated oil massage and continuous warm forehead oil streaming for insomnia, anxiety, headaches, and high BP.",
    fullDesc: "Modern lifestyles cause severe burnout, anxiety, and sleep disorders by overstimulating the nervous system. Our classical relaxation therapies soothe the mind and rejuvenate the body:\n\n• Abhyanga: Synchronized full-body massage using herb-infused oils chosen for your Dosha. Improves blood circulation, eliminates fatigue, insomnia, obesity, and body aches while drawing out toxins from the cellular level.\n• Shirodhara: A continuous, rhythmic stream of medicated liquid (herbal oil, medicated ghee, herbal decoction, or Takradhara buttermilk) is poured gently over the third-eye point on the forehead. This ancient procedure is an infallible cure for chronic headaches, hair loss, high blood pressure, paralysis, migraines, insomnia, and mental stress. It significantly sharpens memory and imparts profound mental peace.",
    benefits: [
      "Instant reduction in stress hormones, cortisol, and mental fatigue",
      "Cure for chronic insomnia and restoration of deep restorative sleep",
      "Relief from tension headaches, migraines, and high blood pressure",
      "Enhanced memory retention, cognitive focus, and emotional calmness"
    ],
    conditionsTreated: [
      "Chronic Insomnia & Sleep Wake Cycle Disorders",
      "Anxiety, Burnout & Mental Stress",
      "Migraines & Chronic Headaches",
      "High Blood Pressure (Stress-Induced)",
      "Memory Loss & Lack of Concentration"
    ],
    whatToExpect: "In a serene, temperature-controlled room with calming Vedic chants, experience rhythmic warm oil massage followed by the meditative bliss of Shirodhara. A warm herbal shower concludes your treatment.",
    priceRange: "₹2,500 – ₹4,000 per session"
  },
  {
    id: "udvartana-obesity",
    title: "Udvartana & Metabolic Obesity Management",
    tagline: "Herbal Powder Friction Massage for Fat Reduction & Skin Health",
    iconName: "Apple",
    category: "detox",
    duration: "45 – 60 Minutes",
    shortDesc: "Vigorous dry herbal powder massage that breaks down subcutaneous fat, reduces obesity, stimulates lymphatic flow, and cures skin diseases.",
    fullDesc: "In Ayurveda, obesity (Sthaulya) is caused by an accumulation of Kapha and adipose tissue (Meda Dhatu) obstructing metabolic channels. Udvartana is a highly specialized, vigorous upward friction massage performed using dry, astringent, and thermogenic herbal powders (Churnas like Kolakulathadi or Triphala).\n\n• Mechanism of Action: The rhythmic upward friction generates mild local heat that penetrates subcutaneous fat layers, liquefying trapped cellulite and accelerating lymphatic drainage. At the same time, it exfoliates the skin, cures skin disorders, reduces excess sweating and body odor, and imparts a toned, radiant complexion.",
    benefits: [
      "Rapid breakdown of stubborn subcutaneous fat and cellulite",
      "Significant reduction in body measurements and weight regulation",
      "Exfoliation and purification of the skin, curing dermatological disorders",
      "Elimination of lethargy, heaviness, and foul body odor"
    ],
    conditionsTreated: [
      "Obesity & Stubborn Weight Gain",
      "Cellulite & Subcutaneous Fat Accumulation",
      "Sluggish Lymphatic Circulation & Fluid Retention",
      "Chronic Skin Disorders, Eczema & Dullness",
      "Metabolic Sluggishness & Lethargy"
    ],
    whatToExpect: "Therapists apply warm herbal powders with upward strokes against the hair follicles. The invigorating massage creates a warming sensation, leaving you feeling exceptionally light, energized, and refreshed.",
    priceRange: "₹2,000 – ₹3,500 per session"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Rajeshwari Mehta",
    location: "Surat, Gujarat",
    treatment: "Panchakarma Detox",
    category: "detox",
    rating: 5,
    quote: "After suffering from severe chronic fatigue and joint inflammation for 4 years, modern medicine only offered steroids. Dr. Khyati's 14-day Panchakarma protocol was a miracle for me. Within two weeks, my joint swelling vanished, and I feel lighter and more energetic than I did in my twenties!",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Vikramaditya Shah",
    location: "Surat, Gujarat",
    treatment: "Abhyanga & Shirodhara",
    category: "stress",
    rating: 5,
    quote: "As a corporate tech founder, severe insomnia and stress headaches were ruining my life. Just three sessions of Shirodhara at Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center completely reset my sleep cycle. Dr. Khyati's calming aura and Nadi diagnosis accuracy left me speechless. Highly recommended!",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Priyanka Desai",
    location: "Surat, Gujarat",
    treatment: "Women's Hormonal Care (PCOS)",
    category: "womens",
    rating: 5,
    quote: "I was diagnosed with PCOS and told it would be very difficult to conceive. Dr. Khyati designed a 4-month Ayurvedic dietary protocol with special herbal ghees. Not only did my cycles become completely regular, but I am now 5 months pregnant! She is an absolute blessing.",
    date: "3 weeks ago"
  },
  {
    id: 4,
    name: "Suresh Patel",
    location: "Surat, Gujarat",
    treatment: "Arthritis & Pain Care",
    category: "pain",
    rating: 5,
    quote: "My knee osteoarthritis was so painful that climbing stairs was impossible. The Janu Basti oil treatments and Dr. Khyati's joint-strengthening herbs reduced my stiffness by 80% in just one month. I avoided knee replacement surgery thanks to Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center.",
    date: "2 months ago"
  },
  {
    id: 5,
    name: "Neelam Jhaveri",
    location: "Surat, Gujarat",
    treatment: "Digestive & Gut Healing",
    category: "gut",
    rating: 5,
    quote: "I suffered from severe IBS and bloating after almost every meal. Dr. Khyati explained how my Agni was compromised and gave me simple kitchen remedies along with Ayurvedic powders. Within 10 days, my digestion transformed completely. No more bloating or acidity!",
    date: "3 weeks ago"
  },
  {
    id: 6,
    name: "Aarav Singhania",
    location: "Surat, Gujarat",
    treatment: "Skin & Hair Rasayana",
    category: "beauty",
    rating: 5,
    quote: "I had severe cystic acne on my cheeks that wouldn't respond to dermatological creams. Dr. Khyati treated my blood and liver toxicity from the inside out. My skin is now completely clear, glowing, and the acne scars have faded significantly.",
    date: "1 month ago"
  },
  {
    id: 7,
    name: "Kavita Ramachandran",
    location: "Surat, Gujarat",
    treatment: "Shirodhara & Stress Relief",
    category: "stress",
    rating: 5,
    quote: "The atmosphere at Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center is so tranquil that healing begins the moment you step through the doors. The staff is extremely professional, hygiene is impeccable, and Dr. Khyati gives you generous time to explain every detail of your health.",
    date: "2 weeks ago"
  },
  {
    id: 8,
    name: "Manish Trivedi",
    location: "Surat, Gujarat",
    treatment: "Panchakarma Rejuvenation",
    category: "detox",
    rating: 5,
    quote: "An authentic Ayurvedic clinic in Gujarat that truly upholds classical traditions without commercial shortcuts. The 7-day detox program cleared my sinus congestion and gave my skin a remarkable radiance. Will make this an annual ritual!",
    date: "1 month ago"
  }
];

export const blogPosts = [
  {
    id: "understanding-your-dosha",
    image: "/images/dosha.jpg",
    title: "Understanding Your Dosha: The Secret to Vata, Pitta & Kapha Balance",
    slug: "understanding-your-dosha",
    category: "Doshas Explained",
    readTime: "6 min read",
    date: "June 28, 2026",
    author: "Dr. Khyati Jariwala",
    excerpt: "Why does one person thrive on raw salads while another feels bloated? Why do some individuals gain weight easily while others struggle to put on a pound? Discover how your unique constitution dictates your ideal diet and lifestyle.",
    content: `In modern medicine, dietary advice is often standardized—one-size-fits-all meal plans that ignore biochemical individuality. Ayurveda took a profound evolutionary leap over 5,000 years ago by recognizing that each human being is governed by three fundamental biological energies, or **Doshas**: Vata, Pitta, and Kapha.

### The Three Fundamental Energies

1. **Vata (Air + Ether)**: The principle of movement and communication. When balanced, Vata individuals are energetic, creative, and quick-thinking. When aggravated by stress, cold weather, or irregular eating, Vata imbalances manifest as anxiety, dry skin, constipation, insomnia, and joint cracking.
   
2. **Pitta (Fire + Water)**: The principle of transformation and metabolism. Balanced Pitta creates sharp intelligence, strong leadership, and robust digestion. When excess heat accumulates due to spicy foods, caffeine, or intense pressure, it triggers acid reflux, anger, skin rashes, and inflammation.

3. **Kapha (Earth + Water)**: The principle of structure and lubrication. Kapha provides endurance, calm emotional stability, and strong immunity. When aggravated by sedentary habits, heavy dairy, or sweets, it causes lethargy, sinus congestion, weight gain, and depressive stagnation.

### How to Eat for Your Dosha

* **To Balance Vata**: Prioritize warm, freshly cooked, grounding meals with healthy fats (like organic ghee or sesame oil). Soups, stews, root vegetables, and herbal teas with ginger and cinnamon work wonders. Avoid cold, dry, or raw foods.
* **To Balance Pitta**: Opt for cooling, hydrating, and slightly alkaline foods. Sweet fruits, cucumbers, coconut water, coriander, and fennel pacify excess internal heat. Avoid chili peppers, alcohol, fermented foods, and excess coffee.
* **To Balance Kapha**: Choose light, warm, and stimulating meals seasoned with pungent spices like black pepper, turmeric, cumin, and mustard seeds. Intermittent fasting and light steamed vegetables help clear mucus and heaviness.

By knowing your primary Dosha, you stop fighting your natural biology and start eating in harmony with your body's intrinsic wisdom.`
  },
  {
    id: "seasonal-eating-summer-monsoon",
    image: "/images/monsoon.jpg",
    title: "Seasonal Eating for Summer & Monsoon: Ayurvedic Ritucharya Guide",
    slug: "seasonal-eating-summer-monsoon",
    category: "Seasonal Tips",
    readTime: "5 min read",
    date: "June 15, 2026",
    author: "Dr. Khyati Jariwala",
    excerpt: "As the scorching summer transitions into the humid monsoon, our digestive fire naturally dips. Learn how classical Ritucharya guidelines protect your immunity and prevent seasonal infections.",
    content: `Nature operates in cycles, and so does the human body. In Ayurvedic medicine, **Ritucharya** (seasonal regimen) is a foundational pillar of preventive health. As we experience the transition from Grishma Ritu (intense summer) to Varsha Ritu (monsoon rain), atmospheric shifts create profound changes in our internal physiology.

### Why Digestion Weakens During Monsoon

During summer, the intense heat evaporates moisture and weakens physical stamina. When the first monsoon rains arrive, the earth releases heat and humidity increases. This sudden dampness aggravates Vata dosha and significantly dampens **Jatharagni** (our central digestive fire). This is precisely why gastrointestinal infections, bloating, and food poisoning spike during rainy months.

### Golden Rules for Monsoon Wellness

1. **Drink Warm Herbal Water**: Never drink ice-cold water during the rains. Boil water with a few slices of fresh ginger, cumin seeds, and a pinch of carrom seeds (Ajwain). Sip this throughout the day to keep Agni bright and prevent water-borne pathogens.
2. **Favor Easily Digestible Foods**: Choose warm Khichdi (moong dal and rice cooked with ghee and turmeric), vegetable broths, and steamed greens. Avoid heavy meats, deep-fried street foods, and stale leftovers.
3. **Embrace Bitter & Astringent Tastes**: Incorporate bitter gourd (karela), fenugreek, and neem leaves into your weekly diet. These tastes purify the blood and prevent skin fungal infections common in humid weather.
4. **Practice Dry Skin Brushing (Garshana)**: Before your shower, vigorously rub your limbs with a raw silk glove or dry herbal powders like Triphala. This stimulates lymphatic drainage and counters rainy-day lethargy.

Aligning your daily habits with seasonal rhythms is the secret to staying buoyant and energetic year-round.`
  },
  {
    id: "morning-ayurvedic-rituals",
    image: "/images/morning.jpg",
    title: "5 Simple Morning Ayurvedic Rituals to Transform Your Energy",
    slug: "morning-ayurvedic-rituals",
    category: "Home Remedies",
    readTime: "7 min read",
    date: "May 29, 2026",
    author: "Dr. Khyati Jariwala",
    excerpt: "How you spend the first 45 minutes after waking determines your mental clarity, digestion, and stress resilience for the rest of the day. Here is a realistic daily routine (Dinacharya).",
    content: `We live in an era of chronic morning rush—waking up to jarring phone alarms, immediately checking emails, and gulping down strong coffee on an empty stomach. This instantly floods the bloodstream with cortisol and sets an anxious, reactive tone for the entire day.

Ayurveda prescribes **Dinacharya** (daily self-care routine)—a sequence of gentle, grounding morning habits designed to align your biological clock with the rising sun.

### 1. Waking During Brahma Muhurta (Before Sunrise)
Try waking up about 45 to 60 minutes before sunrise. At this peaceful hour, Vata energy in the atmosphere imparts clarity, freshness, and mental stillness. Even waking just 20 minutes earlier than usual can make a remarkable difference.

### 2. Tongue Scraping (Jihwa Prakshalana)
While sleeping, your digestive system detoxifies and deposits metabolic waste (Ama) onto your tongue as a white or yellowish coating. Before drinking water, gently scrape your tongue 5–7 times from back to front using a copper or stainless-steel scraper. This removes toxins and stimulates internal organs.

### 3. Warm Water with Copper Boost (Ushapan)
Drink 2 glasses of warm water stored overnight in a pure copper vessel. Copper has natural antimicrobial properties and stimulates peristalsis, ensuring smooth morning elimination and flushing the kidneys.

### 4. Oil Pulling (Gandusha)
Swish 1 tablespoon of organic cold-pressed sesame oil or coconut oil in your mouth for 5–10 minutes, then spit it into a trash bin (not the sink). This ancient practice strengthens gums, whitens teeth, clears sinus drainage, and removes oral bacteria.

### 5. Abhyanga (Self-Oil Massage)
Spend just 5 minutes warming a little sesame or almond oil between your palms and massaging your limbs, joints, and ears before your warm shower. This simple self-love ritual calms the nervous system and provides all-day skin hydration.`
  },
  {
    id: "golden-spice-turmeric-benefits",
    image: "/images/turmeric.jpg",
    title: "The Golden Spice: Why Turmeric & Golden Milk Cure Inflammation",
    slug: "golden-spice-turmeric-benefits",
    category: "Diet & Nutrition",
    readTime: "4 min read",
    date: "May 12, 2026",
    author: "Dr. Khyati Jariwala",
    excerpt: "Turmeric (Haridra) is hailed in ancient Sanskrit texts as a natural antibiotic, blood purifier, and cellular protector. Learn how to prepare authentic Ayurvedic Golden Milk for deep sleep.",
    content: `Long before modern laboratories isolated curcumin and confirmed its potent anti-inflammatory properties, classical Ayurvedic Maharishis revered **Haridra** (Turmeric) as a divine healer. It is one of the rare botanicals that balances all three Doshas when consumed in appropriate combinations.

### Why Turmeric Needs Fat & Black Pepper

Many people take turmeric powder in cold water or capsules without realizing that curcumin is fat-soluble and poorly absorbed by the human digestive tract on its own. 

In Ayurveda, turmeric is always cooked into healthy fats like organic cow ghee or whole milk, accompanied by a pinch of freshly ground black pepper (which contains piperine, increasing curcumin absorption by over 2,000%).

### Authentic Ayurvedic Golden Milk Recipe (Haldi Doodh)

Drink this soothing elixir 45 minutes before bedtime to cure joint stiffness, soothe a sore throat, and promote deep, uninterrupted sleep:

* **Ingredients**:
  * 1 cup organic A2 cow milk (or almond/coconut milk for vegan preference)
  * 1/2 teaspoon pure organic turmeric powder
  * 1/4 teaspoon crushed cardamom seeds
  * A tiny pinch of black pepper powder
  * 1 teaspoon half-melted organic cow ghee
  * 1 teaspoon raw honey or jaggery (added ONLY after the milk cools to warm drinking temperature; never boil honey!)

* **Preparation**:
  Bring the milk, turmeric, cardamom, and black pepper to a gentle boil in a saucepan. Let it simmer for 3 minutes so the spices infuse. Pour into your favorite mug, stir in the ghee and raw honey once warm, and sip mindfully in quiet reflection.`
  }
];

export const faqs = [
  {
    q: "What is Ayurveda, and how does it differ from modern medicine?",
    a: "Ayurveda is a 5,000-year-old holistic medical system from India that focuses on identifying and treating the root cause of disease rather than just suppressing symptoms. While modern medicine excels in acute emergencies and surgical interventions, Ayurveda triumphs in chronic disease prevention, metabolic healing, and lifestyle disorders by restoring harmony between your unique body constitution (Dosha), digestion (Agni), and mental well-being."
  },
  {
    q: "What should I expect during my first consultation with Dr. Khyati?",
    a: "Your initial consultation lasts approximately 45 minutes. Dr. Khyati will conduct an in-depth evaluation of your current symptoms, medical history, dietary habits, emotional health, and sleep patterns. She will perform classical Nadi Pariksha (pulse diagnosis) along with tongue and physical examination to determine your exact Prakriti (nature) and Vikriti (imbalance). You will leave with a personalized roadmap including dietary guidelines, custom herbal supplements, and lifestyle adjustments."
  },
  {
    q: "Are Ayurvedic medicines and herbal remedies safe? Do they have side effects?",
    a: "When prescribed by a qualified physician like Dr. Khyati Jariwala, genuine Ayurvedic medicines are exceptionally safe and non-habit forming. At Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center, we use only GMP-certified, 100% organic, heavy-metal-free classical herbal extracts and decoctions. Unlike synthetic drugs, Ayurvedic herbs work synergistically with your body's natural biochemistry without causing dependency or harsh side effects."
  },
  {
    q: "How long does it take to see results with Ayurvedic treatment?",
    a: "Because Ayurveda heals from the root, the timeline depends on the chronicity and severity of your condition. For acute digestive issues like acidity, bloating, or sleep disturbances, patients typically experience relief within 7 to 14 days. For deep-seated chronic conditions like arthritis, psoriasis, or PCOS, a comprehensive 3 to 6-month protocol with Panchakarma therapy provides profound and lasting reversal."
  },
  {
    q: "Do I need to follow a strict vegetarian diet while taking treatment?",
    a: "While a clean, freshly prepared, predominantly vegetarian or plant-rich diet is recommended because it is lighter on digestion and reduces inflammatory toxins (Ama), Ayurveda is not rigid or dogmatic. Dr. Khyati customizes nutrition recommendations based on your cultural habits, profession, and digestion strength, making gradual, realistic adjustments that fit seamlessly into your modern lifestyle."
  },
  {
    q: "What is Panchakarma, and how do I know if I need it?",
    a: "Panchakarma is Ayurveda's premier five-stage detoxification and rejuvenation therapy designed to clear deep-seated cellular toxins, reset metabolic hormones, and boost immunity. If you experience chronic fatigue, stubborn weight gain, recurring skin allergies, joint stiffness, brain fog, or high stress, a customized 7, 14, or 21-day Panchakarma cleanse will be life-changing for you."
  }
];

export const doshaQuizQuestions = [
  {
    id: 1,
    question: "How would you describe your natural physical frame and body build?",
    options: [
      { text: "Slim, light frame, prominent joints, find it hard to gain weight.", dosha: "Vata" },
      { text: "Medium, athletic build, good muscle definition, easy to gain or lose weight.", dosha: "Pitta" },
      { text: "Broad, sturdy, solid frame, tendency to gain weight easily and struggle to lose it.", dosha: "Kapha" }
    ]
  },
  {
    id: 2,
    question: "How does your digestion and appetite usually behave?",
    options: [
      { text: "Irregular appetite; prone to gas, bloating, or occasional constipation.", dosha: "Vata" },
      { text: "Strong, sharp appetite; get irritable if a meal is delayed; prone to acidity.", dosha: "Pitta" },
      { text: "Steady, slow appetite; can skip meals easily without discomfort; feel heavy after eating.", dosha: "Kapha" }
    ]
  },
  {
    id: 3,
    question: "How is your skin texture and sensitivity in typical weather?",
    options: [
      { text: "Dry, rough, or cool to the touch; prone to chapping in winter.", dosha: "Vata" },
      { text: "Warm, reddish, sensitive; prone to freckles, rashes, acne, or sunburns.", dosha: "Pitta" },
      { text: "Smooth, moist, soft, and thick; tends to be oily or glowing.", dosha: "Kapha" }
    ]
  },
  {
    id: 4,
    question: "How do you react under intense workplace stress or personal pressure?",
    options: [
      { text: "I tend to feel anxious, worried, restless, or overwhelmed quickly.", dosha: "Vata" },
      { text: "I become impatient, frustrated, critical, or angry.", dosha: "Pitta" },
      { text: "I remain calm and withdrawn, or tend to procrastinate and seek comfort.", dosha: "Kapha" }
    ]
  },
  {
    id: 5,
    question: "What is your typical sleep pattern like?",
    options: [
      { text: "Light sleeper; wake up easily; often struggle with racing thoughts at bedtime.", dosha: "Vata" },
      { text: "Sound, moderate sleep (6-7 hours); wake up feeling alert and ready to go.", dosha: "Pitta" },
      { text: "Deep, heavy sleeper; love sleeping 8+ hours and find it hard to wake up in the morning.", dosha: "Kapha" }
    ]
  },
  {
    id: 6,
    question: "How is your memory and learning style when taking in new information?",
    options: [
      { text: "I grasp new concepts very quickly, but also forget them just as fast.", dosha: "Vata" },
      { text: "I have a sharp intellect, precise memory, and love logical problem-solving.", dosha: "Pitta" },
      { text: "It takes me time to learn new things, but once learned, I never forget them.", dosha: "Kapha" }
    ]
  }
];

export const doshaProfiles = {
  Vata: {
    title: "Vata Dominant (Air + Ether)",
    tagline: "The Creative, Energetic & Visionary Spirit",
    description: "You are governed by the elements of Air and Space. When in balance, Vata individuals are enthusiastic, vibrant, adaptable, and highly creative. You love new experiences and think outside the box.",
    imbalanceSigns: "When Vata is aggravated by cold weather, travel, or stress, you may experience dry skin, anxiety, insomnia, joint clicking, and bloating.",
    recommendations: [
      "Favor warm, grounding, and oily foods like nourishing soups, root vegetables, and organic ghee.",
      "Establish a consistent daily routine (Dinacharya) for waking, eating, and sleeping at the exact same time.",
      "Practice daily self-oil massage (Abhyanga) with warm sesame oil before showering to calm your nervous system.",
      "Avoid cold salads, iced drinks, caffeine, and over-scheduling your calendar."
    ],
    idealTreatments: ["Panchakarma Detox", "Abhyanga & Shirodhara Therapy", "Digestive & Gut Healing"]
  },
  Pitta: {
    title: "Pitta Dominant (Fire + Water)",
    tagline: "The Passionate, Dynamic & Focused Leader",
    description: "You are governed by the element of Fire. Pitta gives you a sharp intellect, strong leadership abilities, excellent digestion, and immense determination. You thrive on achieving goals and organizing systems.",
    imbalanceSigns: "When Pitta accumulates excess heat, it manifests as impatience, anger, acid reflux, skin rashes, inflammatory joint pain, and burnout.",
    recommendations: [
      "Incorporate cooling, hydrating foods like sweet fruits, cucumbers, coconut water, and cilantro.",
      "Engage in calming exercises during the cooler parts of the day (early morning or evening walks near water).",
      "Avoid chili peppers, excessive salt, alcohol, fermented foods, and working late into the night.",
      "Practice cooling pranayama (Sheetali breath) and mindfulness to release tension."
    ],
    idealTreatments: ["Skin, Hair & Anti-Aging Rasayana", "Abhyanga & Shirodhara Therapy", "Women's Hormonal Care"]
  },
  Kapha: {
    title: "Kapha Dominant (Earth + Water)",
    tagline: "The Nurturing, Resilient & Grounded Peacekeeper",
    description: "You are governed by Earth and Water. Kapha individuals are blessed with physical stamina, a calm and affectionate disposition, strong immunity, and loyal emotional depth. You bring stability and warmth to everyone around you.",
    imbalanceSigns: "When Kapha becomes stagnant due to lack of exercise or heavy foods, you may struggle with weight gain, lethargy, sinus congestion, fluid retention, and resistance to change.",
    recommendations: [
      "Embrace light, warm, and spicy meals flavored with ginger, black pepper, turmeric, and cumin.",
      "Engage in vigorous daily physical exercise (cardio, brisk walking, or dynamic yoga) first thing in the morning.",
      "Practice dry body brushing (Garshana) to stimulate lymphatic circulation and metabolism.",
      "Avoid heavy dairy products, cold desserts, daytime napping, and overeating."
    ],
    idealTreatments: ["Panchakarma Detox", "Chronic Pain & Arthritis Care", "Digestive & Gut Healing"]
  }
};

import type { Article, Category, DashboardMetric, GalleryItem, Panchangam, Temple, VideoAsset } from "@/types";

export const categories: Category[] = [
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0001",
    name: "ఆలయ వార్తలు",
    nameEn: "Temple News",
    slug: "temple-news",
    description: "ప్రధాన ఆలయాల నిర్వహణ, సేవలు, క్యూ లైన్, ప్రసాదం, భక్తుల సౌకర్యాల విశేషాలు.",
    color: "#f47c20"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0002",
    name: "నిత్య దర్శనం",
    nameEn: "Daily Darshan",
    slug: "daily-darshan",
    description: "రోజువారీ దర్శన చిత్రాలు, అలంకరణలు, ప్రత్యేక సేవల సమాచారం.",
    color: "#007c89"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0003",
    name: "పండుగలు",
    nameEn: "Festivals",
    slug: "festivals",
    description: "హిందూ పండుగలు, వ్రతాలు, ఉత్సవాలు, ప్రాంతీయ సంప్రదాయాల వివరాలు.",
    color: "#b42359"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0004",
    name: "పంచాంగం",
    nameEn: "Panchangam",
    slug: "panchangam",
    description: "తిథి, నక్షత్రం, యోగం, కరణం, రాహుకాలం, యమగండం వివరాలు.",
    color: "#7c3aed"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0005",
    name: "ఆధ్యాత్మిక వార్తలు",
    nameEn: "Spiritual News",
    slug: "spiritual-news",
    description: "ప్రవచనాలు, సేవా కార్యక్రమాలు, ధార్మిక చర్చలు, ఆధ్యాత్మిక జీవన విశేషాలు.",
    color: "#166534"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0006",
    name: "శ్లోకాలు",
    nameEn: "Slokas",
    slug: "slokas",
    description: "ప్రతిరోజూ పారాయణం చేయదగిన శ్లోకాలు, అర్థాలు, పఠన సూచనలు.",
    color: "#c2410c"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0007",
    name: "మంత్రాలు",
    nameEn: "Mantras",
    slug: "mantras",
    description: "మంత్రాల భావం, జప విధానం, ఆచరణలో పాటించాల్సిన శ్రద్ధ.",
    color: "#0369a1"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0008",
    name: "భజనలు",
    nameEn: "Bhajans",
    slug: "bhajans",
    description: "భజన సంప్రదాయం, పాటల జాబితా, సంగీత సేవల విశేషాలు.",
    color: "#be123c"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0009",
    name: "భక్తి పాటలు",
    nameEn: "Devotional Songs",
    slug: "devotional-songs",
    description: "కీర్తనలు, సుప్రభాతం, నామసంకీర్తనం, భక్తి సంగీత మార్గదర్శకాలు.",
    color: "#4338ca"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0010",
    name: "ఆలయ చరిత్ర",
    nameEn: "Temple History",
    slug: "temple-history",
    description: "క్షేత్ర పురాణం, శిల్పకళ, సంప్రదాయాలు, చారిత్రక ఆధారాలు.",
    color: "#854d0e"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0011",
    name: "ఆలయ ఈవెంట్లు",
    nameEn: "Temple Events",
    slug: "temple-events",
    description: "ప్రత్యేక సేవలు, హోమాలు, సాంస్కృతిక కార్యక్రమాలు, వార్షికోత్సవాలు.",
    color: "#0f766e"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0012",
    name: "ఆలయ సమయాలు",
    nameEn: "Temple Timings",
    slug: "temple-timings",
    description: "దర్శనం, ఆర్జిత సేవలు, ప్రసాదం, విరామ సమయాల తాజా మార్గదర్శకాలు.",
    color: "#b45309"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0013",
    name: "ఆలయ వీడియోలు",
    nameEn: "Temple Videos",
    slug: "temple-videos",
    description: "ఆలయ వీడియో కథనాలు, ప్రత్యేక సేవల కవరేజ్, భక్తి డాక్యుమెంటరీలు.",
    color: "#0e7490"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0014",
    name: "ఫోటో గ్యాలరీ",
    nameEn: "Photo Gallery",
    slug: "photo-gallery",
    description: "ఆలయ అలంకరణలు, ఉత్సవ దృశ్యాలు, తీర్థయాత్ర ఫోటో కథనాలు.",
    color: "#a21caf"
  },
  {
    id: "2fd5d006-7eda-49c6-bd58-3c056cde0015",
    name: "ప్రత్యక్ష దర్శనం",
    nameEn: "Live Darshan",
    slug: "live-darshan",
    description: "అధికారిక YouTube ప్రత్యక్ష ప్రసారాలు మరియు లైవ్ దర్శన సూచనలు.",
    color: "#dc2626"
  }
];

export const tags = [
  { id: "3ed5d006-7eda-49c6-bd58-3c056cde0001", name: "తిరుమల", slug: "tirumala" },
  { id: "3ed5d006-7eda-49c6-bd58-3c056cde0002", name: "శ్రావణం", slug: "sravanam" },
  { id: "3ed5d006-7eda-49c6-bd58-3c056cde0003", name: "లైవ్ దర్శనం", slug: "live-darshan" },
  { id: "3ed5d006-7eda-49c6-bd58-3c056cde0004", name: "వ్రతం", slug: "vratam" },
  { id: "3ed5d006-7eda-49c6-bd58-3c056cde0005", name: "పంచాంగం", slug: "panchangam" },
  { id: "3ed5d006-7eda-49c6-bd58-3c056cde0006", name: "ఆలయ చరిత్ర", slug: "temple-history" }
];

const author = {
  id: "4fd5d006-7eda-49c6-bd58-3c056cde0001",
  name: "8 NEWS భక్తి డెస్క్",
  role: "Devotional Editorial Desk"
};

const image = {
  temple: "https://images.unsplash.com/photo-1601058497548-f247dfe349d6?auto=format&fit=crop&w=1600&q=82",
  lamps: "https://images.unsplash.com/photo-1605292356183-a77d0a9c9d1d?auto=format&fit=crop&w=1600&q=82",
  festival: "https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=1600&q=82",
  prayer: "https://images.unsplash.com/photo-1534289692684-c02577d5560d?auto=format&fit=crop&w=1600&q=82",
  bells: "https://images.unsplash.com/photo-1589136777351-fdc9c9cab193?auto=format&fit=crop&w=1600&q=82",
  music: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1600&q=82",
  gopuram: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1600&q=82",
  river: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=82"
};

export const articles: Article[] = [
  {
    id: "5fd5d006-7eda-49c6-bd58-3c056cde0001",
    slug: "tirumala-darshan-seva-planning-guide",
    title: "తిరుమల దర్శనానికి వెళ్లే భక్తులు ముందుగా చూసుకోవాల్సిన ముఖ్య విషయాలు",
    subtitle: "సమయ నిర్వహణ, టోకెన్ సమాచారం, వసతి, లడ్డూ ప్రసాదం వరకు సమగ్ర మార్గదర్శి",
    excerpt:
      "తిరుమల యాత్రను ప్రశాంతంగా పూర్తి చేసుకోవాలనుకునే భక్తులకు దర్శన సమయాలు, అధికారిక బుకింగ్, ప్రయాణ ప్రణాళిక, సేవా నియమాలపై ఉపయోగకరమైన సూచనలు.",
    content: [
      "తిరుమల దర్శనం అనేది కోట్లాది భక్తుల జీవితంలో అత్యంత ఆధ్యాత్మిక అనుభూతిగా నిలుస్తుంది. యాత్రకు ముందు అధికారిక సమాచారం, దర్శన స్లాట్, వసతి వివరాలు, ప్రయాణ మార్గం, ఆరోగ్య అవసరాలు వంటి అంశాలను సరిచూసుకుంటే యాత్ర మరింత సౌకర్యంగా ఉంటుంది.",
      "భక్తులు టికెట్ లేదా టోకెన్ వివరాలను అధికారిక ఛానెల్స్ ద్వారా మాత్రమే ధృవీకరించాలి. సోషల్ మీడియాలో తిరిగే అనధికారిక సమాచారం ఆధారంగా ప్రయాణ నిర్ణయాలు తీసుకోవడం మంచిది కాదు. పిల్లలు, వృద్ధులు, ఆరోగ్య సమస్యలు ఉన్నవారి కోసం అవసరమైన విరామాలు ముందుగానే ప్లాన్ చేయాలి.",
      "ప్రసాదం, వసతి, రవాణా, మొబైల్ భద్రత, క్యూలైన్ నియమాలు వంటి అంశాలపై ఆలయ పరిపాలన సూచనలు పాటించడం భక్తుని బాధ్యత. ప్రశాంతత, సహనం, శుభ్రత, సేవాభావం కలిసినప్పుడే యాత్ర సంపూర్ణంగా అనుభవించబడుతుంది."
    ],
    heroImage: image.temple,
    imageAlt: "ఆలయ గోపురం సమీపంలో భక్తుల దర్శన వాతావరణం",
    category: categories[0],
    tags: [tags[0], tags[2]],
    author,
    status: "published",
    publishedAt: "2026-08-06T05:30:00.000Z",
    updatedAt: "2026-08-06T09:45:00.000Z",
    readingTime: 4,
    featured: true,
    breaking: true,
    trendingScore: 98,
    seoTitle: "తిరుమల దర్శనం మార్గదర్శి | 8 NEWS Devotional",
    seoDescription: "తిరుమల దర్శనానికి వెళ్లే భక్తుల కోసం సమయాలు, సేవలు, వసతి, భద్రతపై తెలుగు మార్గదర్శి."
  },
  {
    id: "5fd5d006-7eda-49c6-bd58-3c056cde0002",
    slug: "varalakshmi-vratam-puja-vidhanam",
    title: "వరలక్ష్మీ వ్రతం: పూజా విధానం, సంకల్పం, నైవేద్యం వివరాలు",
    subtitle: "శ్రద్ధతో వ్రతం చేయాలనుకునే కుటుంబాల కోసం సులభమైన తెలుగు గైడ్",
    excerpt:
      "వరలక్ష్మీ వ్రతంలో కలశ స్థాపన నుంచి ఆరతి వరకు పాటించే విధానం, నైవేద్య సూచనలు, కుటుంబ సభ్యుల భాగస్వామ్యం గురించి సమగ్ర వివరాలు.",
    content: [
      "వరలక్ష్మీ వ్రతం అనేది ఐశ్వర్యం, ఆరోగ్యం, కుటుంబ శ్రేయస్సు కోసం మహిళలు భక్తిశ్రద్ధలతో ఆచరించే పవిత్ర వ్రతం. పూజకు ముందు ఇల్లు, పూజా మందిరం శుభ్రపరచి, కలశం, పసుపు, కుంకుమ, పుష్పాలు, ఫలాలు, నైవేద్యం సిద్ధం చేసుకోవాలి.",
      "సంకల్పం చేసే సమయంలో కుటుంబ శాంతి, సమాజ శ్రేయస్సు, ధర్మాచరణ కోసం ప్రార్థించడం వ్రతానికి అంతరార్థం. అష్టలక్ష్మీ స్తోత్రం, లక్ష్మీ అష్టోత్తరం, మహాలక్ష్మీ మంత్ర జపం కుటుంబ సభ్యులతో కలిసి చేయవచ్చు.",
      "పూజ తర్వాత ప్రసాదాన్ని పంచుకోవడం, అవసరమైన వారికి అన్నదానం చేయడం, సేవా భావాన్ని ఆచరణలో పెట్టడం వ్రత పరమార్థాన్ని మరింత గాఢంగా చేస్తుంది. ప్రాంతీయ సంప్రదాయం ప్రకారం చిన్న తేడాలు ఉండవచ్చు కాబట్టి కుటుంబ పెద్దల సూచనలు గౌరవించాలి."
    ],
    heroImage: image.lamps,
    imageAlt: "దీపాలు మరియు పూజా సామగ్రితో వరలక్ష్మీ వ్రత వాతావరణం",
    category: categories[2],
    tags: [tags[1], tags[3]],
    author,
    status: "published",
    publishedAt: "2026-08-05T04:15:00.000Z",
    updatedAt: "2026-08-05T07:20:00.000Z",
    readingTime: 4,
    featured: true,
    breaking: false,
    trendingScore: 92,
    seoTitle: "వరలక్ష్మీ వ్రతం పూజా విధానం తెలుగులో",
    seoDescription: "వరలక్ష్మీ వ్రతం పూజా విధానం, సంకల్పం, నైవేద్యం, స్తోత్రాలు, కుటుంబ సంప్రదాయాలపై పూర్తి తెలుగు వివరాలు."
  },
  {
    id: "5fd5d006-7eda-49c6-bd58-3c056cde0003",
    slug: "daily-panchangam-editorial-guidance",
    title: "రోజువారీ పంచాంగం చదివేటప్పుడు గమనించాల్సిన అయిదు అంశాలు",
    subtitle: "తిథి, నక్షత్రం, రాహుకాలం వివరాలను బాధ్యతగా అర్థం చేసుకునే విధానం",
    excerpt:
      "పంచాంగంలోని ప్రతి అంశం స్థానిక సమయానికి అనుసంధానమై ఉంటుంది. తిథి, నక్షత్రం, యోగం, కరణం, రాహుకాలం వివరాలను ఎలా చదవాలో వివరణ.",
    content: [
      "పంచాంగం అనేది కేవలం తేదీల జాబితా కాదు. అది సూర్యోదయం, చంద్రగతి, ప్రాంతీయ కాలమానం, సంప్రదాయ ఆచరణల సమ్మేళనం. అందుకే ఒకే రోజు వివిధ పట్టణాల కోసం సమయాల్లో స్వల్ప తేడాలు కనిపించవచ్చు.",
      "తిథి ఒక రోజంతా ఉండకపోవచ్చు; అది ప్రారంభం, ముగింపు సమయాల ఆధారంగా ఆచరణకు సంబంధిస్తుంది. నక్షత్రం, యోగం, కరణం వంటి వివరాలు పూజలు, వ్రతాలు, శుభకార్యాల ప్రణాళికకు సూచనలుగా ఉపయోగపడతాయి.",
      "రాహుకాలం, యమగండం వంటి కాలాలు ప్రాంతీయ సూర్యోదయ సమయంపై ఆధారపడతాయి. భక్తులు ముఖ్య నిర్ణయాలకు ముందు తమ కుటుంబ పండితులు లేదా ఆలయ అధికారిక పంచాంగాన్ని సంప్రదించడం ఉత్తమం."
    ],
    heroImage: image.prayer,
    imageAlt: "పంచాంగం చదువుతున్న భక్తుడి ప్రార్థన వాతావరణం",
    category: categories[3],
    tags: [tags[4]],
    author,
    status: "published",
    publishedAt: "2026-08-04T03:45:00.000Z",
    updatedAt: "2026-08-04T08:05:00.000Z",
    readingTime: 3,
    featured: false,
    breaking: false,
    trendingScore: 80,
    seoTitle: "రోజువారీ పంచాంగం ఎలా చదవాలి",
    seoDescription: "తిథి, నక్షత్రం, యోగం, కరణం, రాహుకాలం వివరాలను తెలుగులో అర్థం చేసుకునే మార్గదర్శి."
  },
  {
    id: "5fd5d006-7eda-49c6-bd58-3c056cde0004",
    slug: "annavaram-satyanarayana-vratam-timings",
    title: "అన్నవరం సత్యనారాయణ స్వామి వ్రతం: భక్తులు తెలుసుకోవాల్సిన సమయాలు",
    subtitle: "వ్రతం కోసం ముందస్తు సిద్ధత, దర్శన క్రమం, కుటుంబ యాత్ర సూచనలు",
    excerpt:
      "అన్నవరం సత్యనారాయణ స్వామి వ్రతానికి వెళ్లే భక్తులు అధికారిక సమయాలు, టికెట్ విధానం, వసతి, నైవేద్యం గురించి ముందుగానే తెలుసుకోవాలి.",
    content: [
      "అన్నవరం క్షేత్రం సత్యనారాయణ స్వామి వ్రతానికి విశేషంగా ప్రసిద్ధి చెందింది. కుటుంబ సమేతంగా వ్రతం చేసుకునే భక్తులు తమ ప్రయాణ తేదీ, వ్రత స్లాట్, దర్శన సమయం, వసతి అవసరాలను ముందుగానే ప్రణాళిక చేసుకోవాలి.",
      "వ్రతం సమయంలో పూజా సామగ్రి, నైవేద్యం, కుటుంబ సభ్యుల కూర్చునే విధానం, ఆలయ సూచనలు పాటించడం ముఖ్యం. రద్దీ రోజుల్లో భక్తులు వృద్ధులు, చిన్నారుల కోసం తగిన నీరు, ఔషధాలు, విరామ సమయం కల్పించాలి.",
      "ఆలయ సమయాలు సందర్భానుసారం మారవచ్చు. అధికారిక ఆలయ ప్రకటనలే తుది ఆధారం. 8 NEWS Devotionalలో ప్రచురించే సమయాలు ఎడిటోరియల్ ధృవీకరణ తర్వాత నవీకరించబడతాయి."
    ],
    heroImage: image.river,
    imageAlt: "పుణ్యక్షేత్రానికి వెళ్లే యాత్ర మార్గం",
    category: categories[11],
    tags: [tags[3]],
    author,
    status: "published",
    publishedAt: "2026-08-03T06:30:00.000Z",
    updatedAt: "2026-08-03T10:10:00.000Z",
    readingTime: 3,
    featured: false,
    breaking: false,
    trendingScore: 73,
    seoTitle: "అన్నవరం వ్రతం సమయాలు మరియు యాత్ర సూచనలు",
    seoDescription: "అన్నవరం సత్యనారాయణ స్వామి వ్రతం సమయాలు, దర్శనం, వసతి, కుటుంబ యాత్రకు తెలుగు గైడ్."
  },
  {
    id: "5fd5d006-7eda-49c6-bd58-3c056cde0005",
    slug: "kanipakam-vinayaka-temple-history",
    title: "కాణిపాకం వినాయక స్వామి ఆలయ చరిత్రలో విశేషమైన ఆధ్యాత్మికత",
    subtitle: "క్షేత్ర పురాణం, సంప్రదాయం, భక్తుల విశ్వాసానికి సంబంధించిన విశ్లేషణ",
    excerpt:
      "కాణిపాకం వినాయక స్వామి ఆలయం భక్తి, చరిత్ర, స్థానిక సంప్రదాయాల సమ్మేళనంగా నిలిచిన క్షేత్రం. ఈ క్షేత్ర విశేషాలను తెలుసుకుందాం.",
    content: [
      "కాణిపాకం వినాయక స్వామి ఆలయం ఆంధ్రప్రదేశ్ భక్తి పటంలో ప్రత్యేక స్థానం పొందింది. స్వయంభూ వినాయకుడి విశ్వాసం, నీటి సంబంధిత క్షేత్ర పురాణం, నిత్య పూజా సంప్రదాయాలు ఈ ఆలయాన్ని ప్రత్యేకంగా నిలబెడతాయి.",
      "ఆలయానికి వచ్చే భక్తులు వినాయక చవితి, సంకటహర చతుర్థి, ప్రత్యేక అభిషేకాల సందర్భాల్లో పెద్ద ఎత్తున పాల్గొంటారు. క్షేత్ర చరిత్రను అర్థం చేసుకోవడం దర్శన అనుభూతిని మరింత లోతుగా చేస్తుంది.",
      "ఇలాంటి చారిత్రక క్షేత్రాల పరిరక్షణలో భక్తుల పాత్ర కూడా ముఖ్యమే. శుభ్రత, క్రమశిక్షణ, స్థానిక సంప్రదాయాల గౌరవం, అధికారిక మార్గదర్శకాల పాటింపు క్షేత్ర గౌరవాన్ని నిలబెడతాయి."
    ],
    heroImage: image.gopuram,
    imageAlt: "దక్షిణ భారత ఆలయ గోపురం మరియు శిల్ప సంప్రదాయం",
    category: categories[9],
    tags: [tags[5]],
    author,
    status: "published",
    publishedAt: "2026-08-02T04:50:00.000Z",
    updatedAt: "2026-08-02T05:30:00.000Z",
    readingTime: 4,
    featured: true,
    breaking: false,
    trendingScore: 88,
    seoTitle: "కాణిపాకం వినాయక స్వామి ఆలయ చరిత్ర",
    seoDescription: "కాణిపాకం వినాయక స్వామి ఆలయ చరిత్ర, క్షేత్ర పురాణం, భక్తి సంప్రదాయాలపై తెలుగు కథనం."
  },
  {
    id: "5fd5d006-7eda-49c6-bd58-3c056cde0006",
    slug: "live-darshan-youtube-temple-streams-guide",
    title: "లైవ్ దర్శనం చూస్తున్నప్పుడు అధికారిక ప్రసారాలను ఎలా గుర్తించాలి",
    subtitle: "YouTube ప్రత్యక్ష ప్రసారాల్లో భక్తులు పాటించాల్సిన భద్రతా సూచనలు",
    excerpt:
      "ఆలయ ప్రత్యక్ష దర్శనం కోసం అధికారిక YouTube లింకులు ఉపయోగించడం, మోసపూరిత ఛానెల్స్ గుర్తించడం, విరాళాల భద్రతపై ప్రాక్టికల్ మార్గదర్శి.",
    content: [
      "ప్రత్యక్ష దర్శనం భక్తులకు ఇంటి నుంచే ఆలయ వాతావరణాన్ని అనుభవించే అవకాశం ఇస్తుంది. అయితే YouTubeలో అధికారిక ఛానెల్ పేరుతో పోలిన అనేక అనధికారిక ప్రసారాలు కనిపించవచ్చు. వీటిని జాగ్రత్తగా గుర్తించడం అవసరం.",
      "విరాళాలు, సేవా టికెట్లు, ప్రత్యేక పూజల పేరుతో ఇచ్చే లింకులను నమ్మే ముందు ఆలయ అధికారిక వెబ్‌సైట్ లేదా ధృవీకరించబడిన సోషల్ మీడియా పేజీలను పరిశీలించాలి. వ్యక్తిగత వివరాలు, OTP, బ్యాంకింగ్ సమాచారం ఎప్పుడూ పంచకూడదు.",
      "8 NEWS Devotionalలో లైవ్ దర్శనం విభాగం అధికారికంగా ప్రకటించిన లేదా ఎడిటోరియల్‌గా ధృవీకరించిన ప్రసారాలకు ప్రాధాన్యం ఇస్తుంది. భక్తుల భద్రత, విశ్వసనీయత మా లైవ్ కవరేజ్ ప్రమాణాల్లో మొదటి స్థానంలో ఉంటాయి."
    ],
    heroImage: image.bells,
    imageAlt: "ఆలయ గంటలు మరియు ప్రత్యక్ష దర్శన వాతావరణం",
    category: categories[14],
    tags: [tags[2]],
    author,
    status: "published",
    publishedAt: "2026-08-01T08:00:00.000Z",
    updatedAt: "2026-08-01T08:30:00.000Z",
    readingTime: 3,
    featured: false,
    breaking: true,
    trendingScore: 84,
    seoTitle: "లైవ్ దర్శనం అధికారిక YouTube ప్రసారాలు ఎలా చూడాలి",
    seoDescription: "లైవ్ దర్శనం కోసం అధికారిక ఆలయ YouTube ప్రసారాలు గుర్తించడం, విరాళాల భద్రత, మోసాల నివారణపై తెలుగు గైడ్."
  },
  {
    id: "5fd5d006-7eda-49c6-bd58-3c056cde0007",
    slug: "simple-suprabhatam-and-bhajan-practice",
    title: "ఉదయం సుప్రభాతం, సాయంత్రం భజన: ఇంట్లో భక్తి సంగీత సాధన",
    subtitle: "కుటుంబంతో కలిసి నిత్య భక్తి వాతావరణాన్ని సృష్టించే సరళ పద్ధతి",
    excerpt:
      "ప్రతిరోజూ కొద్దిసేపు సుప్రభాతం, నామసంకీర్తనం, భజనను ఆచరించడం ఇంటి వాతావరణంలో ప్రశాంతతను పెంచుతుంది.",
    content: [
      "భక్తి సంగీతం ఇంటి దైనందిన జీవితానికి ప్రశాంతమైన లయను ఇస్తుంది. ఉదయం చిన్న సుప్రభాతం, సాయంత్రం ఒక భజన లేదా నామసంకీర్తనం కుటుంబ సభ్యుల మధ్య ఆధ్యాత్మిక అనుబంధాన్ని పెంచుతుంది.",
      "పాటలో శ్రుతి, లయ కంటే భావం ప్రధానమని భక్తి సంప్రదాయం చెబుతుంది. పిల్లలకు అర్థం చెప్పుతూ చిన్న శ్లోకాలు, సరళమైన భజనలు నేర్పితే భాష, విలువలు, సంగీతం ఒకేసారి చేరుతాయి.",
      "ప్రతిరోజూ ఐదు నిమిషాలైనా స్థిరంగా పాటించడం పెద్ద మార్పును తీసుకొస్తుంది. పూజా గది, దీపం, తులసి, సన్నని సంగీతం కలిసినప్పుడు ఇంటి వాతావరణం సహజంగా సాత్వికంగా మారుతుంది."
    ],
    heroImage: image.music,
    imageAlt: "భక్తి సంగీత సాధన కోసం మైక్రోఫోన్ మరియు వేదిక",
    category: categories[8],
    tags: [tags[1]],
    author,
    status: "published",
    publishedAt: "2026-07-31T07:10:00.000Z",
    updatedAt: "2026-07-31T07:40:00.000Z",
    readingTime: 3,
    featured: false,
    breaking: false,
    trendingScore: 76,
    seoTitle: "ఇంట్లో సుప్రభాతం మరియు భజన సాధన",
    seoDescription: "కుటుంబంతో కలిసి సుప్రభాతం, భజన, నామసంకీర్తనం ఆచరించేందుకు తెలుగు సూచనలు."
  },
  {
    id: "5fd5d006-7eda-49c6-bd58-3c056cde0008",
    slug: "sravanam-temple-service-calendar",
    title: "శ్రావణ మాసంలో ఆలయ సేవలకు భక్తులు ఎలా సిద్ధం కావాలి",
    subtitle: "ప్రత్యేక అభిషేకాలు, వ్రతాలు, దీపారాధనల కోసం సమగ్ర చెక్లిస్ట్",
    excerpt:
      "శ్రావణ మాసం ఆలయ సేవలు, వ్రతాలు, ప్రత్యేక పూజలకు భక్తులు ముందస్తుగా సిద్ధం కావడానికి తేదీలు, సామగ్రి, ఆరోగ్య సూచనలు.",
    content: [
      "శ్రావణ మాసం భక్తి, సేవ, వ్రతాచరణకు విశేషమైన కాలంగా భావించబడుతుంది. ఆలయాల్లో ప్రత్యేక అభిషేకాలు, దీపారాధనలు, సత్సంగాలు, అన్నదాన కార్యక్రమాలు ఎక్కువగా జరుగుతాయి.",
      "భక్తులు పూజా తేదీలు, టికెట్ లేదా దాత సేవ వివరాలు, ఆలయ రద్దీ, రవాణా, వాతావరణ పరిస్థితులు ముందుగానే చూసుకోవాలి. వ్రతం పాటించే వారు ఆరోగ్య పరిస్థితిని దృష్టిలో పెట్టుకుని వైద్య సూచనలు కూడా తీసుకోవడం మంచిది.",
      "శ్రావణంలో సేవా భావం ముఖ్యమైనది. ఆలయ శుభ్రత, నీటి పంపిణీ, అన్నదానం, వృద్ధులకు సహాయం వంటి కార్యక్రమాల్లో పాల్గొనడం భక్తి ఆచరణకు సామాజిక అర్థం ఇస్తుంది."
    ],
    heroImage: image.festival,
    imageAlt: "పండుగ రోజున దీపాలు మరియు భక్తి అలంకరణలు",
    category: categories[10],
    tags: [tags[1], tags[3]],
    author,
    status: "published",
    publishedAt: "2026-07-30T05:20:00.000Z",
    updatedAt: "2026-07-30T06:10:00.000Z",
    readingTime: 4,
    featured: false,
    breaking: false,
    trendingScore: 82,
    seoTitle: "శ్రావణ మాసం ఆలయ సేవల క్యాలెండర్",
    seoDescription: "శ్రావణ మాసంలో ఆలయ సేవలు, వ్రతాలు, అభిషేకాలు, దాత సేవల కోసం భక్తుల సిద్ధతపై తెలుగు కథనం."
  }
];

export const temples: Temple[] = [
  {
    id: "6fd5d006-7eda-49c6-bd58-3c056cde0001",
    name: "శ్రీ వేంకటేశ్వర స్వామి ఆలయం",
    location: "తిరుమల, ఆంధ్రప్రదేశ్",
    deity: "శ్రీ వేంకటేశ్వర స్వామి",
    image: image.temple,
    description: "నిత్య దర్శనం, సేవలు, ప్రపంచవ్యాప్తంగా భక్తుల విశ్వాసానికి కేంద్రం.",
    timings: "03:00 AM - 11:30 PM",
    liveUrl: "https://www.youtube.com/watch?v=live_stream"
  },
  {
    id: "6fd5d006-7eda-49c6-bd58-3c056cde0002",
    name: "శ్రీ భ్రమరాంబ మల్లికార్జున స్వామి దేవస్థానం",
    location: "శ్రీశైలం, ఆంధ్రప్రదేశ్",
    deity: "శ్రీ మల్లికార్జున స్వామి",
    image: image.gopuram,
    description: "ద్వాదశ జ్యోతిర్లింగాలలో ఒకటి, శక్తి పీఠ ప్రాధాన్యంతో ప్రసిద్ధి.",
    timings: "04:30 AM - 10:00 PM"
  },
  {
    id: "6fd5d006-7eda-49c6-bd58-3c056cde0003",
    name: "శ్రీ వరాహ లక్ష్మీ నరసింహ స్వామి ఆలయం",
    location: "సింహాచలం, ఆంధ్రప్రదేశ్",
    deity: "శ్రీ నరసింహ స్వామి",
    image: image.bells,
    description: "చందనోత్సవం, నిత్యారాధన, క్షేత్ర పురాణ విశేషాలతో భక్తులకు ప్రసిద్ధి.",
    timings: "06:30 AM - 08:30 PM"
  },
  {
    id: "6fd5d006-7eda-49c6-bd58-3c056cde0004",
    name: "శ్రీ సత్యనారాయణ స్వామి దేవస్థానం",
    location: "అన్నవరం, ఆంధ్రప్రదేశ్",
    deity: "శ్రీ సత్యనారాయణ స్వామి",
    image: image.river,
    description: "సత్యనారాయణ వ్రతం కోసం కుటుంబాలతో వచ్చే భక్తులకు ప్రముఖ క్షేత్రం.",
    timings: "05:00 AM - 09:00 PM"
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "7fd5d006-7eda-49c6-bd58-3c056cde0001",
    title: "దీపాల అలంకరణ",
    type: "photo",
    image: image.lamps,
    href: "/photo-gallery"
  },
  {
    id: "7fd5d006-7eda-49c6-bd58-3c056cde0002",
    title: "గోపుర శిల్పకళ",
    type: "photo",
    image: image.gopuram,
    href: "/photo-gallery"
  },
  {
    id: "7fd5d006-7eda-49c6-bd58-3c056cde0003",
    title: "ఉత్సవ ప్రదర్శన",
    type: "video",
    image: image.festival,
    href: "/temple-videos"
  },
  {
    id: "7fd5d006-7eda-49c6-bd58-3c056cde0004",
    title: "భజన సేవ",
    type: "video",
    image: image.music,
    href: "/bhajans"
  }
];

export const videos: VideoAsset[] = [
  {
    id: "8fd5d006-7eda-49c6-bd58-3c056cde0001",
    title: "తిరుమల ప్రత్యక్ష దర్శనం",
    description: "అధికారిక ప్రసారం లింక్‌ను నిర్వాహకులు మార్చుకోవచ్చు.",
    source: "live",
    videoUrl: "https://www.youtube.com/watch?v=live_stream",
    thumbnailUrl: "https://i.ytimg.com/vi/live_stream/hqdefault.jpg",
    featured: true,
    createdAt: "2026-08-06T05:00:00.000Z"
  },
  {
    id: "8fd5d006-7eda-49c6-bd58-3c056cde0002",
    title: "వరలక్ష్మీ వ్రత పూజా మార్గదర్శి",
    description: "భక్తి డెస్క్ రూపొందించిన పూజా విధానం వీడియో.",
    source: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    featured: true,
    createdAt: "2026-08-05T05:00:00.000Z"
  }
];

export const panchangamToday: Panchangam = {
  date: "2026-08-07T00:00:00.000+05:30",
  tithi: "నిర్వాహకులు ధృవీకరించిన తిథి",
  nakshatram: "నిర్వాహకులు ధృవీకరించిన నక్షత్రం",
  yoga: "రోజువారీ నమోదు",
  karana: "రోజువారీ నమోదు",
  sunrise: "06:01 AM",
  sunset: "06:39 PM",
  rahukalam: "స్థానిక కాలమానం ప్రకారం నవీకరించాలి",
  yamagandam: "స్థానిక కాలమానం ప్రకారం నవీకరించాలి",
  festivals: ["ఎడిటోరియల్ డెస్క్ ధృవీకరించిన పండుగ వివరాలు"]
};

export const dashboardMetrics: DashboardMetric[] = [
  { label: "Published Articles", value: "1,248", change: "+12.4%", tone: "primary" },
  { label: "Monthly Readers", value: "4.8M", change: "+18.2%", tone: "secondary" },
  { label: "Live Darshan Views", value: "682K", change: "+9.7%", tone: "accent" },
  { label: "Push Subscribers", value: "96K", change: "+21.1%", tone: "secondary" }
];

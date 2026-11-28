/**
 * Per-category sample content for the full invitation website preview.
 * EN + HI. Override via editor / query params at runtime.
 */

export interface ScheduleItem {
  time: string;
  title: string;
  titleHi: string;
  detail: string;
  detailHi: string;
}

export interface InviteTemplate {
  category: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  names: string;
  namesHi: string;
  host: string;
  hostHi: string;
  dateISO: string; // for countdown
  dateLabel: string;
  dateLabelHi: string;
  timeLabel: string;
  timeLabelHi: string;
  city: string;
  cityHi: string;
  venue: string;
  venueHi: string;
  address: string;
  addressHi: string;
  mapsQuery: string;
  aboutTitle: string;
  aboutTitleHi: string;
  about: string;
  aboutHi: string;
  coverHint: string;
  coverHintHi: string;
  schedule: ScheduleItem[];
  galleryLabels: string[];
  galleryLabelsHi: string[];
  rsvpTitle: string;
  rsvpTitleHi: string;
}

export const INVITE_TEMPLATES: Record<string, InviteTemplate> = {
  wedding: {
    category: "wedding",
    title: "Together Forever",
    titleHi: "साथ हमेशा",
    subtitle: "Request the honour of your presence",
    subtitleHi: "आपकी उपस्थिति का सादर अनुरोध",
    names: "Abhay & Shreya",
    namesHi: "अभि और श्रेया",
    host: "The Sharma & Kapoor Families",
    hostHi: "शर्मा और कपूर परिवार",
    dateISO: "2026-02-14T19:00:00+05:30",
    dateLabel: "Saturday, 14 February 2026",
    dateLabelHi: "शनिवार, 14 फ़रवरी 2026",
    timeLabel: "7:00 PM onwards",
    timeLabelHi: "शाम 7:00 बजे से",
    city: "Jaipur",
    cityHi: "जयपुर",
    venue: "The Grand Pavilion",
    venueHi: "द ग्रैंड पवेलियन",
    address: "Amber Road, Jaipur, Rajasthan 302002",
    addressHi: "आमेर रोड, जयपुर, राजस्थान 302002",
    mapsQuery: "The Grand Pavilion Amber Road Jaipur",
    aboutTitle: "Our Story",
    aboutTitleHi: "हमारी कहानी",
    about:
      "From a chance meeting over chai to a lifetime of promises — Abhay and Shreya invite you to celebrate their wedding, filled with colour, music, and love.",
    aboutHi:
      "चाय की एक मुलाकात से लेकर जीवन भर के वादों तक — अभि और श्रेया आपको अपने रंगीन, संगीतमय विवाह उत्सव में आमंत्रित करते हैं।",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "4:00 PM", title: "Mehendi", titleHi: "मेहंदी", detail: "Garden lawns", detailHi: "गार्डन लॉन" },
      { time: "7:00 PM", title: "Sangeet", titleHi: "संगीत", detail: "Open-air stage", detailHi: "ओपन-एयर स्टेज" },
      { time: "10:00 AM", title: "Haldi", titleHi: "हल्दी", detail: "Courtyard", detailHi: "आंगन" },
      { time: "6:30 PM", title: "Pheras", titleHi: "फेरे", detail: "Mandap hall", detailHi: "मंडप हॉल" },
      { time: "8:30 PM", title: "Reception", titleHi: "रिसेप्शन", detail: "Grand ballroom", detailHi: "ग्रैंड बॉलरूम" },
    ],
    galleryLabels: ["Mehendi", "Sangeet", "Mandap", "Couple", "Family", "Reception"],
    galleryLabelsHi: ["मेहंदी", "संगीत", "मंडप", "जोड़ा", "परिवार", "रिसेप्शन"],
    rsvpTitle: "RSVP",
    rsvpTitleHi: "आरएसवीपी",
  },
  birthday: {
    category: "birthday",
    title: "Birthday Bash",
    titleHi: "जन्मदिन उत्सव",
    subtitle: "You're invited to celebrate!",
    subtitleHi: "जश्न में शामिल हों!",
    names: "Riya's 1st Birthday",
    namesHi: "रिया का पहला जन्मदिन",
    host: "The Malhotra Family",
    hostHi: "मल्होत्रा परिवार",
    dateISO: "2026-03-21T16:00:00+05:30",
    dateLabel: "Saturday, 21 March 2026",
    dateLabelHi: "शनिवार, 21 मार्च 2026",
    timeLabel: "4:00 PM – 8:00 PM",
    timeLabelHi: "शाम 4:00 – 8:00",
    city: "Mumbai",
    cityHi: "मुंबई",
    venue: "Sunshine Kids Club",
    venueHi: "सनशाइन किड्स क्लब",
    address: "Bandra West, Mumbai 400050",
    addressHi: "बांद्रा वेस्ट, मुंबई 400050",
    mapsQuery: "Sunshine Kids Club Bandra West Mumbai",
    aboutTitle: "About the celebration",
    aboutTitleHi: "उत्सव के बारे में",
    about: "Join us for games, cake, balloons, and lots of giggles as we celebrate Riya turning one!",
    aboutHi: "खेल, केक, गुब्बारे और खूब हँसी के साथ रिया के पहले जन्मदिन में शामिल हों!",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "4:00 PM", title: "Welcome", titleHi: "स्वागत", detail: "Entry & photos", detailHi: "एंट्री और फ़ोटो" },
      { time: "4:30 PM", title: "Games", titleHi: "खेल", detail: "Kids zone", detailHi: "किड्स ज़ोन" },
      { time: "5:30 PM", title: "Cake cutting", titleHi: "केक कटिंग", detail: "Main hall", detailHi: "मेन हॉल" },
      { time: "6:00 PM", title: "Dinner", titleHi: "डिनर", detail: "Buffet", detailHi: "बुफ़े" },
    ],
    galleryLabels: ["Decor", "Cake", "Games", "Friends", "Family", "Fun"],
    galleryLabelsHi: ["डेकोर", "केक", "खेल", "दोस्त", "परिवार", "मज़ा"],
    rsvpTitle: "Will you join?",
    rsvpTitleHi: "क्या आप आएँगे?",
  },
  anniversary: {
    category: "anniversary",
    title: "Celebrating Love",
    titleHi: "प्रेम का उत्सव",
    subtitle: "Years of togetherness",
    subtitleHi: "साथ बिताए साल",
    names: "Raj & Sunita · 25 Years",
    namesHi: "राज और सुनीता · 25 वर्ष",
    host: "With love from our children",
    hostHi: "हमारे बच्चों के प्रेम सहित",
    dateISO: "2026-04-12T19:30:00+05:30",
    dateLabel: "Sunday, 12 April 2026",
    dateLabelHi: "रविवार, 12 अप्रैल 2026",
    timeLabel: "7:30 PM",
    timeLabelHi: "शाम 7:30",
    city: "Delhi",
    cityHi: "दिल्ली",
    venue: "Rosewood Banquet",
    venueHi: "रोज़वुड बैंक्वेट",
    address: "Aerocity, New Delhi 110037",
    addressHi: "एरोसिटी, नई दिल्ली 110037",
    mapsQuery: "Rosewood Banquet Aerocity New Delhi",
    aboutTitle: "Our Story",
    aboutTitleHi: "हमारी कहानी",
    about: "Twenty-five years of laughter, patience, and partnership. Join us as we toast to silver memories ahead.",
    aboutHi: "पच्चीस वर्ष की हँसी, धैर्य और साझेदारी। चाँदी जैसे यादों के लिए हमारे साथ टोस्ट करें।",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "7:30 PM", title: "Welcome drinks", titleHi: "स्वागत", detail: "Lobby lounge", detailHi: "लॉबी लाउंज" },
      { time: "8:15 PM", title: "Toasts", titleHi: "टोस्ट", detail: "Main hall", detailHi: "मेन हॉल" },
      { time: "8:45 PM", title: "Dinner", titleHi: "डिनर", detail: "Seated dinner", detailHi: "सीटेड डिनर" },
      { time: "10:00 PM", title: "Dance", titleHi: "डांस", detail: "Floor open", detailHi: "डांस फ़्लोर" },
    ],
    galleryLabels: ["Then", "Now", "Family", "Travel", "Home", "Joy"],
    galleryLabelsHi: ["तब", "अब", "परिवार", "यात्रा", "घर", "खुशी"],
    rsvpTitle: "RSVP",
    rsvpTitleHi: "आरएसवीपी",
  },
  "baby-shower": {
    category: "baby-shower",
    title: "Baby Shower",
    titleHi: "बेबी शावर",
    subtitle: "A little miracle is on the way",
    subtitleHi: "एक नन्हा चमत्कार आने वाला है",
    names: "Welcome Baby Sharma",
    namesHi: "बेबी शर्मा का स्वागत",
    host: "Hosted by Ananya & Friends",
    hostHi: "अनन्या और सहेलियों द्वारा",
    dateISO: "2026-05-10T11:00:00+05:30",
    dateLabel: "Sunday, 10 May 2026",
    dateLabelHi: "रविवार, 10 मई 2026",
    timeLabel: "11:00 AM – 3:00 PM",
    timeLabelHi: "सुबह 11:00 – दोपहर 3:00",
    city: "Pune",
    cityHi: "पुणे",
    venue: "Bloom Garden Cafe",
    venueHi: "ब्लूम गार्डन कैफ़े",
    address: "Koregaon Park, Pune 411001",
    addressHi: "कोरेगाँव पार्क, पुणे 411001",
    mapsQuery: "Bloom Garden Cafe Koregaon Park Pune",
    aboutTitle: "About the celebration",
    aboutTitleHi: "उत्सव के बारे में",
    about: "Help us shower the parents-to-be with love, gifts, and blessings before the little one arrives.",
    aboutHi: "नन्हे मेहमान के आने से पहले माता-पिता को प्यार, उपहार और आशीर्वाद दें।",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "11:00 AM", title: "Welcome", titleHi: "स्वागत", detail: "Brunch starts", detailHi: "ब्रंच शुरू" },
      { time: "12:00 PM", title: "Games", titleHi: "खेल", detail: "Fun activities", detailHi: "मज़ेदार गतिविधियाँ" },
      { time: "1:00 PM", title: "Gifts", titleHi: "उपहार", detail: "Open gifts", detailHi: "गिफ्ट ओपन" },
      { time: "2:00 PM", title: "Cake & wishes", titleHi: "केक और शुभकामनाएँ", detail: "Photo corner", detailHi: "फ़ोटो कॉर्नर" },
    ],
    galleryLabels: ["Nursery", "Decor", "Gifts", "Brunch", "Friends", "Joy"],
    galleryLabelsHi: ["नर्सरी", "डेकोर", "गिफ्ट", "ब्रंच", "दोस्त", "खुशी"],
    rsvpTitle: "RSVP",
    rsvpTitleHi: "आरएसवीपी",
  },
  engagement: {
    category: "engagement",
    title: "She Said Yes!",
    titleHi: "उसने हाँ कहा!",
    subtitle: "Celebrate our engagement",
    subtitleHi: "हमारी सगाई मनाएँ",
    names: "Rohan & Priya",
    namesHi: "रोहन और प्रिया",
    host: "The Mehta & Iyer Families",
    hostHi: "मेहता और अय्यर परिवार",
    dateISO: "2026-01-25T18:00:00+05:30",
    dateLabel: "Sunday, 25 January 2026",
    dateLabelHi: "रविवार, 25 जनवरी 2026",
    timeLabel: "6:00 PM",
    timeLabelHi: "शाम 6:00",
    city: "Bengaluru",
    cityHi: "बेंगलुरु",
    venue: "Skyline Terrace",
    venueHi: "स्काईलाइन टेरेस",
    address: "MG Road, Bengaluru 560001",
    addressHi: "एमजी रोड, बेंगलुरु 560001",
    mapsQuery: "Skyline Terrace MG Road Bengaluru",
    aboutTitle: "Our Story",
    aboutTitleHi: "हमारी कहानी",
    about: "A spark, a ring, and a promise. Join Rohan & Priya as they begin this beautiful chapter together.",
    aboutHi: "एक चिंगारी, एक अंगूठी और एक वादा। रोहन और प्रिया के नए अध्याय में शामिल हों।",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "6:00 PM", title: "Welcome", titleHi: "स्वागत", detail: "Terrace entry", detailHi: "टेरेस एंट्री" },
      { time: "6:45 PM", title: "Ring ceremony", titleHi: "रिंग सेरेमनी", detail: "Stage", detailHi: "स्टेज" },
      { time: "7:30 PM", title: "Dinner", titleHi: "डिनर", detail: "Buffet", detailHi: "बुफ़े" },
      { time: "9:00 PM", title: "Music", titleHi: "संगीत", detail: "Live set", detailHi: "लाइव सेट" },
    ],
    galleryLabels: ["Proposal", "Ring", "Couple", "Friends", "Family", "Night"],
    galleryLabelsHi: ["प्रपोजल", "रिंग", "कपल", "दोस्त", "परिवार", "रात"],
    rsvpTitle: "RSVP",
    rsvpTitleHi: "आरएसवीपी",
  },
  housewarming: {
    category: "housewarming",
    title: "Griha Pravesh",
    titleHi: "गृह प्रवेश",
    subtitle: "Bless our new home",
    subtitleHi: "हमारे नए घर को आशीर्वाद दें",
    names: "The Patel Family",
    namesHi: "पटेल परिवार",
    host: "Amit & Neha Patel",
    hostHi: "अमित और नेहा पटेल",
    dateISO: "2026-06-07T10:00:00+05:30",
    dateLabel: "Sunday, 7 June 2026",
    dateLabelHi: "रविवार, 7 जून 2026",
    timeLabel: "10:00 AM",
    timeLabelHi: "सुबह 10:00",
    city: "Ahmedabad",
    cityHi: "अहमदाबाद",
    venue: "Our New Home",
    venueHi: "हमारा नया घर",
    address: "Science City Road, Ahmedabad 380060",
    addressHi: "साइंस सिटी रोड, अहमदाबाद 380060",
    mapsQuery: "Science City Road Ahmedabad",
    aboutTitle: "About the celebration",
    aboutTitleHi: "उत्सव के बारे में",
    about: "Join us for Griha Pravesh puja followed by lunch as we take our first steps into our new home.",
    aboutHi: "गृह प्रवेश पूजा और लंच के लिए जुड़ें — हमारे नए घर की पहली शुरुआत में शामिल हों।",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "10:00 AM", title: "Puja", titleHi: "पूजा", detail: "Home mandir", detailHi: "घर मंदिर" },
      { time: "11:30 AM", title: "Aarti", titleHi: "आरती", detail: "Living room", detailHi: "लिविंग रूम" },
      { time: "12:30 PM", title: "Lunch", titleHi: "लंच", detail: "Courtyard", detailHi: "आंगन" },
      { time: "2:00 PM", title: "Open house", titleHi: "ओपन हाउस", detail: "Tour", detailHi: "घर का दौरा" },
    ],
    galleryLabels: ["Exterior", "Puja", "Living", "Kitchen", "Garden", "Family"],
    galleryLabelsHi: ["बाहर", "पूजा", "लिविंग", "किचन", "गार्डन", "परिवार"],
    rsvpTitle: "RSVP",
    rsvpTitleHi: "आरएसवीपी",
  },
  corporate: {
    category: "corporate",
    title: "Annual Summit 2026",
    titleHi: "वार्षिक समिट 2026",
    subtitle: "Innovation · Leadership · Growth",
    subtitleHi: "इनोवेशन · लीडरशिप · ग्रोथ",
    names: "InviteHub Summit",
    namesHi: "InviteHub समिट",
    host: "InviteHub Events Team",
    hostHi: "InviteHub इवेंट्स टीम",
    dateISO: "2026-09-18T09:00:00+05:30",
    dateLabel: "Friday, 18 September 2026",
    dateLabelHi: "शुक्रवार, 18 सितंबर 2026",
    timeLabel: "9:00 AM – 6:00 PM",
    timeLabelHi: "सुबह 9:00 – शाम 6:00",
    city: "Hyderabad",
    cityHi: "हैदराबाद",
    venue: "HICC Novotel",
    venueHi: "HICC नोवोटेल",
    address: "HITEC City, Hyderabad 500081",
    addressHi: "हाइटेक सिटी, हैदराबाद 500081",
    mapsQuery: "HICC Novotel HITEC City Hyderabad",
    aboutTitle: "About the event",
    aboutTitleHi: "इवेंट के बारे में",
    about: "A day of keynotes, workshops, and networking with leaders shaping the future of digital celebrations.",
    aboutHi: "कीनोट, वर्कशॉप और नेटवर्किंग — डिजिटल सेलिब्रेशन के भविष्य को आकार देने वाले लीडर्स के साथ एक दिन।",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "9:00 AM", title: "Registration", titleHi: "रजिस्ट्रेशन", detail: "Lobby", detailHi: "लॉबी" },
      { time: "10:00 AM", title: "Keynote", titleHi: "कीनोट", detail: "Main hall", detailHi: "मेन हॉल" },
      { time: "1:00 PM", title: "Lunch", titleHi: "लंच", detail: "Dining area", detailHi: "डाइनिंग" },
      { time: "2:30 PM", title: "Workshops", titleHi: "वर्कशॉप", detail: "Breakout rooms", detailHi: "ब्रेकआउट रूम" },
      { time: "5:00 PM", title: "Networking", titleHi: "नेटवर्किंग", detail: "Lounge", detailHi: "लाउंज" },
    ],
    galleryLabels: ["Stage", "Audience", "Booths", "Workshop", "Lounge", "Team"],
    galleryLabelsHi: ["स्टेज", "ऑडियंस", "बूथ", "वर्कशॉप", "लाउंज", "टीम"],
    rsvpTitle: "Confirm attendance",
    rsvpTitleHi: "उपस्थिति पुष्टि करें",
  },
  festival: {
    category: "festival",
    title: "Diwali Celebration",
    titleHi: "दिवाली उत्सव",
    subtitle: "Festival of Lights",
    subtitleHi: "रोशनी का त्योहार",
    names: "Sharma Family Diwali",
    namesHi: "शर्मा परिवार दिवाली",
    host: "The Sharma Household",
    hostHi: "शर्मा परिवार",
    dateISO: "2026-11-08T18:30:00+05:30",
    dateLabel: "Sunday, 8 November 2026",
    dateLabelHi: "रविवार, 8 नवंबर 2026",
    timeLabel: "6:30 PM",
    timeLabelHi: "शाम 6:30",
    city: "Lucknow",
    cityHi: "लखनऊ",
    venue: "Home Courtyard",
    venueHi: "घर का आंगन",
    address: "Gomti Nagar, Lucknow 226010",
    addressHi: "गोमती नगर, लखनऊ 226010",
    mapsQuery: "Gomti Nagar Lucknow",
    aboutTitle: "About the celebration",
    aboutTitleHi: "उत्सव के बारे में",
    about: "Diya lighting, sweets, fireworks, and warm company — celebrate Diwali with us at home.",
    aboutHi: "दीये, मिठाई, पटाखे और अपनों का साथ — घर पर दिवाली मनाएँ।",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "6:30 PM", title: "Lakshmi Puja", titleHi: "लक्ष्मी पूजा", detail: "Home mandir", detailHi: "घर मंदिर" },
      { time: "7:15 PM", title: "Diya lighting", titleHi: "दीप प्रज्वलन", detail: "Courtyard", detailHi: "आंगन" },
      { time: "8:00 PM", title: "Dinner", titleHi: "डिनर", detail: "Family feast", detailHi: "पारिवारिक भोज" },
      { time: "9:00 PM", title: "Fireworks", titleHi: "आतिशबाज़ी", detail: "Terrace", detailHi: "टेरेस" },
    ],
    galleryLabels: ["Diyas", "Decor", "Sweets", "Family", "Lights", "Joy"],
    galleryLabelsHi: ["दीये", "सजावट", "मिठाई", "परिवार", "रोशनी", "खुशी"],
    rsvpTitle: "RSVP",
    rsvpTitleHi: "आरएसवीपी",
  },
  party: {
    category: "party",
    title: "Night Out",
    titleHi: "नाइट आउट",
    subtitle: "Dance · Lights · Vibes",
    subtitleHi: "डांस · लाइट्स · वाइब्स",
    names: "Ishaan's Glow Party",
    namesHi: "ईशान की ग्लो पार्टी",
    host: "Ishaan & Friends",
    hostHi: "ईशान और दोस्त",
    dateISO: "2026-08-15T21:00:00+05:30",
    dateLabel: "Saturday, 15 August 2026",
    dateLabelHi: "शनिवार, 15 अगस्त 2026",
    timeLabel: "9:00 PM onwards",
    timeLabelHi: "रात 9:00 से",
    city: "Goa",
    cityHi: "गोवा",
    venue: "Neon Beach Club",
    venueHi: "नियॉन बीच क्लब",
    address: "Anjuna, Goa 403509",
    addressHi: "अंजुना, गोवा 403509",
    mapsQuery: "Neon Beach Club Anjuna Goa",
    aboutTitle: "About the party",
    aboutTitleHi: "पार्टी के बारे में",
    about: "Glow sticks, DJ sets, and midnight cake — dress bright and bring your energy.",
    aboutHi: "ग्लो स्टिक्स, डीजे और मिडनाइट केक — चमकदार कपड़े पहनें और एनर्जी लेकर आएँ।",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "9:00 PM", title: "Doors open", titleHi: "एंट्री", detail: "Check-in", detailHi: "चेक-इन" },
      { time: "10:00 PM", title: "DJ set", titleHi: "डीजे सेट", detail: "Main floor", detailHi: "मेन फ़्लोर" },
      { time: "12:00 AM", title: "Cake", titleHi: "केक", detail: "VIP deck", detailHi: "वीआईपी डेक" },
      { time: "1:00 AM", title: "After hours", titleHi: "आफ्टर आवर्स", detail: "Lounge", detailHi: "लाउंज" },
    ],
    galleryLabels: ["Lights", "Crowd", "DJ", "Cake", "Friends", "Sunrise"],
    galleryLabelsHi: ["लाइट्स", "क्राउड", "डीजे", "केक", "दोस्त", "सूर्योदय"],
    rsvpTitle: "I'm in",
    rsvpTitleHi: "मैं आ रहा/रही हूँ",
  },
  ceremony: {
    category: "ceremony",
    title: "Naamkaran",
    titleHi: "नामकरण",
    subtitle: "A sacred naming ceremony",
    subtitleHi: "पवित्र नामकरण संस्कार",
    names: "Baby Vihaan",
    namesHi: "बेबी विहान",
    host: "The Joshi Family",
    hostHi: "जोशी परिवार",
    dateISO: "2026-07-19T09:30:00+05:30",
    dateLabel: "Sunday, 19 July 2026",
    dateLabelHi: "रविवार, 19 जुलाई 2026",
    timeLabel: "9:30 AM",
    timeLabelHi: "सुबह 9:30",
    city: "Indore",
    cityHi: "इंदौर",
    venue: "Shree Temple Hall",
    venueHi: "श्री टेम्पल हॉल",
    address: "Rajwada Area, Indore 452001",
    addressHi: "राजवाड़ा क्षेत्र, इंदौर 452001",
    mapsQuery: "Shree Temple Hall Rajwada Indore",
    aboutTitle: "About the ceremony",
    aboutTitleHi: "संस्कार के बारे में",
    about: "Join us as we seek blessings and formally welcome baby Vihaan into the family with love and tradition.",
    aboutHi: "आशीर्वाद और परंपरा के साथ बेबी विहान का परिवार में स्वागत करने के लिए जुड़ें।",
    coverHint: "Tap to open",
    coverHintHi: "खोलने के लिए टैप करें",
    schedule: [
      { time: "9:30 AM", title: "Welcome", titleHi: "स्वागत", detail: "Hall entry", detailHi: "हॉल एंट्री" },
      { time: "10:00 AM", title: "Puja", titleHi: "पूजा", detail: "Mandap", detailHi: "मंडप" },
      { time: "11:00 AM", title: "Naming", titleHi: "नामकरण", detail: "Blessings", detailHi: "आशीर्वाद" },
      { time: "12:00 PM", title: "Lunch", titleHi: "लंच", detail: "Prasad & meal", detailHi: "प्रसाद और भोजन" },
    ],
    galleryLabels: ["Mandap", "Baby", "Family", "Puja", "Blessings", "Lunch"],
    galleryLabelsHi: ["मंडप", "बेबी", "परिवार", "पूजा", "आशीर्वाद", "लंच"],
    rsvpTitle: "RSVP",
    rsvpTitleHi: "आरएसवीपी",
  },
};

export function getInviteTemplate(category: string): InviteTemplate {
  return INVITE_TEMPLATES[category] ?? INVITE_TEMPLATES.wedding;
}

export type InviteEditorData = {
  names: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
  city: string;
  host: string;
  message: string;
  dateISO: string;
  /** Guest RSVP WhatsApp (digits). Empty = demo mode. */
  hostWhatsApp?: string;
  /** Dress-code swatches; defaults to design.colors when omitted */
  palette?: string[];
  /** Optional music override (public path) */
  musicSrc?: string;
};

export function templateToEditor(t: InviteTemplate, locale: "en" | "hi"): InviteEditorData {
  const hi = locale === "hi";
  return {
    names: hi ? t.namesHi : t.names,
    dateLabel: hi ? t.dateLabelHi : t.dateLabel,
    timeLabel: hi ? t.timeLabelHi : t.timeLabel,
    venue: hi ? t.venueHi : t.venue,
    address: hi ? t.addressHi : t.address,
    city: hi ? t.cityHi : t.city,
    host: hi ? t.hostHi : t.host,
    message: "",
    dateISO: t.dateISO,
  };
}

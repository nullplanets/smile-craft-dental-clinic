import type {
  DoctorDTO,
  TreatmentDTO,
  WebsiteSettingsDTO,
} from "@/types";

export const CLINIC_CONSTANTS = {
  businessName: "Smile Craft Dental Clinic",
  phone: "8089426329",
  whatsappNumber: "918089426329",
  email: "smilecraftdentalwing@gmail.com",
  addressLines: [
    "3, Kuthanur Road, Kulavanmukku,",
    "Kuzhalmannam, Palakkad,",
    "Kerala – 678702",
  ],
  fullAddress:
    "3, Kuthanur Road, Kulavanmukku, Kuzhalmannam, Palakkad, Kerala – 678702",
  googleBusinessUrl: "https://share.google/amODtwDaiczv4WXhO",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Smile%20Craft%20Dental%20Clinic%2C%203%20Kuthanur%20Road%2C%20Kulavanmukku%2C%20Kuzhalmannam%2C%20Palakkad%2C%20Kerala%20678702&output=embed",
  workingHours: [
    { days: "Monday – Saturday", hours: "9:30 AM – 7:00 PM" },
    { days: "Sunday", hours: "10:00 AM – 2:00 PM" },
  ],
  weekdaySlots: [
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
    "05:00 PM",
    "05:30 PM",
    "06:00 PM",
    "06:30 PM",
  ],
  sundaySlots: [
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "01:00 PM",
    "01:30 PM",
  ],
};

export const DEFAULT_SETTINGS: WebsiteSettingsDTO = {
  key: "default",
  businessName: CLINIC_CONSTANTS.businessName,
  tagline: "Thoughtful, patient-focused dental care in Kuzhalmannam, Palakkad.",
  addressLines: CLINIC_CONSTANTS.addressLines,
  fullAddress: CLINIC_CONSTANTS.fullAddress,
  phone: CLINIC_CONSTANTS.phone,
  whatsappNumber: CLINIC_CONSTANTS.whatsappNumber,
  email: CLINIC_CONSTANTS.email,
  workingHours: CLINIC_CONSTANTS.workingHours,
  googleBusinessUrl: CLINIC_CONSTANTS.googleBusinessUrl,
  googleMapsEmbedUrl: CLINIC_CONSTANTS.googleMapsEmbedUrl,
  socialLinks: {
    instagram: "",
    facebook: "",
    youtube: "",
    linkedin: "",
  },
  hero: {
    eyebrow: "Smile Craft Dental Clinic · Kuzhalmannam, Palakkad",
    headline: "Your Smile Deserves Expert Care.",
    subheadline:
      "Experience advanced dental care, personalised treatments, and comfortable dental solutions at Smile Craft Dental Clinic.",
    primaryCtaLabel: "Book an Appointment",
    secondaryCtaLabel: "Explore Our Treatments",
    imageUrl: "/images/hero-clinic.jpg",
    trustIndicators: [
      "Professional Dental Care",
      "Personalised Treatment",
      "Patient-Focused Approach",
    ],
  },
  about: {
    eyebrow: "About Our Clinic",
    headline: "Creating Healthy Smiles With Care and Precision.",
    description:
      "At Smile Craft Dental Clinic in Kulavanmukku, Kuzhalmannam, every visit begins with careful listening and a clear clinical assessment. We believe good dental care should feel unhurried, transparent, and genuinely focused on your long-term oral health.",
    secondaryDescription:
      "From routine preventive consultations and root canal care to orthodontic alignment and restorative treatments, our clinicians design personalised treatment plans tailored to each patient's comfort and needs.",
    highlights: [
      "Clear explanations before every treatment step",
      "Individualised care plans for adults and children",
      "Calm, hygienic consultation environment",
      "Convenient appointment scheduling seven days a week",
    ],
    imageUrl: "/images/about-lounge.jpg",
  },
  whyChooseUs: {
    eyebrow: "Why Choose Us",
    headline: "Thoughtful Dentistry Built Around Your Comfort.",
    subheadline:
      "We focus on clinical clarity, gentle communication, and dependable care options for families across Kuzhalmannam and Palakkad.",
    items: [
      {
        icon: "HeartHandshake",
        title: "Patient-Focused Dental Care",
        description:
          "Every appointment is centred on your comfort, concerns, and long-term oral wellbeing.",
      },
      {
        icon: "ClipboardList",
        title: "Personalised Treatment Plans",
        description:
          "Care recommendations are tailored to your individual dental needs rather than one-size-fits-all templates.",
      },
      {
        icon: "Stethoscope",
        title: "Professional Dental Consultation",
        description:
          "Thorough oral evaluation and straightforward guidance so you can make informed decisions with confidence.",
      },
      {
        icon: "Layers",
        title: "Multiple Treatment Options",
        description:
          "From preventive dentistry and extractions to orthodontics, implants, and gum care under one roof.",
      },
      {
        icon: "Smile",
        title: "Comfortable Patient Experience",
        description:
          "An unhurried, welcoming setting designed to help patients of all ages feel calm and supported.",
      },
      {
        icon: "CalendarCheck",
        title: "Convenient Appointment Booking",
        description:
          "Request appointments online, by phone, or via WhatsApp with flexible weekday and Sunday hours.",
      },
    ],
  },
  cta: {
    headline: "Ready to Take the First Step Towards a Healthier Smile?",
    description:
      "Book your dental consultation with Smile Craft Dental Clinic today.",
    buttonLabel: "Book Your Appointment",
  },
  footer: {
    description:
      "Providing personalised, patient-focused dental consultations and treatments in Kulavanmukku, Kuzhalmannam, Palakkad.",
    copyrightText: "Smile Craft Dental Clinic. All rights reserved.",
  },
  seo: {
    defaultTitle:
      "Smile Craft Dental Clinic | Dental Clinic in Kuzhalmannam, Palakkad",
    defaultDescription:
      "Visit Smile Craft Dental Clinic in Kulavanmukku, Kuzhalmannam, Palakkad for professional dental care, root canal treatment, braces & orthodontics, implants, teeth whitening, and family dentistry.",
    keywords: [
      "Dental Clinic in Kuzhalmannam",
      "Dentist in Kuzhalmannam",
      "Dental Clinic in Palakkad",
      "Best Dental Clinic in Palakkad",
      "Dental Treatments in Palakkad",
      "Smile Craft Dental Clinic",
    ],
  },
  appointmentSlots: {
    weekday: CLINIC_CONSTANTS.weekdaySlots,
    sunday: CLINIC_CONSTANTS.sundaySlots,
    slotDurationLabel: "30-minute preferred consultation windows",
  },
  notifications: {
    clinicEmailNotifications: true,
    patientEmailNotifications: true,
    whatsappNotifications: true,
  },
};

export const DEFAULT_TREATMENTS: Omit<TreatmentDTO, "_id">[] = [
  {
    title: "General Dentistry",
    slug: "general-dentistry",
    shortDescription:
      "Comprehensive oral examinations, preventive care, cleanings, and tooth-coloured fillings to protect your daily smile.",
    description:
      "General dentistry forms the foundation of lasting oral health. At Smile Craft Dental Clinic, our consultations include careful evaluation of your teeth, gums, and bite, helping catch concerns early before they require extensive care. Whether you need a routine dental check-up, scaling and polishing, or conservative fillings, we focus on gentle, preventive guidance tailored to you.",
    icon: "ShieldCheck",
    benefits: [
      "Early detection of tooth decay and gum concerns",
      "Routine scaling, polishing, and oral hygiene guidance",
      "Conservative, tooth-coloured restorations",
      "Clear preventive care plans for individuals and families",
    ],
    infoSections: [
      {
        heading: "What to Expect During Your Visit",
        body: "Your dentist reviews your dental concerns and medical history, examines your teeth and gums thoroughly, and walks you through any recommended preventive or restorative steps in plain language.",
      },
      {
        heading: "Ongoing Preventive Care",
        body: "Regular consultations allow us to monitor enamel health, gum stability, and existing restorations so minor issues can be managed comfortably and promptly.",
      },
    ],
    faqs: [
      {
        question: "How often should I schedule a dental check-up?",
        answer:
          "For most patients, a routine dental evaluation every six months is helpful. Your dentist may suggest a different interval depending on your gum health and dental needs.",
      },
      {
        question: "Is a dental cleaning uncomfortable?",
        answer:
          "Scaling and polishing are generally gentle. If you experience tooth sensitivity, let us know beforehand so we can pace the session comfortably.",
      },
    ],
    seoTitle: "General Dentistry in Kuzhalmannam, Palakkad | Smile Craft Dental Clinic",
    seoDescription:
      "Book routine dental check-ups, preventive cleanings, and fillings at Smile Craft Dental Clinic in Kuzhalmannam, Palakkad.",
    order: 1,
    isActive: true,
  },
  {
    title: "Root Canal Treatment",
    slug: "root-canal-treatment",
    shortDescription:
      "Careful endodontic therapy designed to relieve tooth pain and preserve your natural tooth structure.",
    description:
      "When deep decay, cracks, or trauma reach the inner pulp of a tooth, root canal treatment helps clear the infection and protect the surrounding bone while saving the natural tooth. Our clinicians prioritise clear diagnosis, patient comfort, and step-by-step communication throughout the procedure and restorative follow-up.",
    icon: "Activity",
    benefits: [
      "Relieves pain caused by inner tooth inflammation or infection",
      "Helps save and maintain your natural tooth",
      "Restores comfortable chewing once properly sealed",
      "Structured follow-up guidance for long-term protection",
    ],
    infoSections: [
      {
        heading: "Signs You May Need an Evaluation",
        body: "Lingering sensitivity to hot or cold, discomfort when biting, swelling near a tooth, or spontaneous toothache should be evaluated promptly by a dentist.",
      },
      {
        heading: "After Root Canal Care",
        body: "Depending on the remaining tooth structure, your dentist will discuss restoring the tooth with a suitable filling or protective crown for durability during everyday chewing.",
      },
    ],
    faqs: [
      {
        question: "Is root canal treatment painful?",
        answer:
          "Modern local anaesthesia helps keep the tooth numb and comfortable during treatment. Most patients feel relief from the source of their toothache after care.",
      },
      {
        question: "How many visits are required?",
        answer:
          "The number of visits depends on the tooth and extent of infection. Your dentist will explain the expected timeline after examining your tooth.",
      },
    ],
    seoTitle: "Root Canal Treatment in Kuzhalmannam, Palakkad | Smile Craft Dental Clinic",
    seoDescription:
      "Gentle, careful root canal treatment in Kuzhalmannam, Palakkad to relieve toothache and preserve your natural tooth.",
    order: 2,
    isActive: true,
  },
  {
    title: "Dental Implants",
    slug: "dental-implants",
    shortDescription:
      "Stable, natural-looking tooth replacement options to restore confident chewing and complete your smile.",
    description:
      "Missing teeth can affect chewing efficiency, speech, and how neighbouring teeth shift over time. Dental implants provide a durable foundation for replacement teeth designed to look and function harmoniously with your natural dentition. Every case begins with a thorough consultation to review bone support, oral health, and treatment alternatives.",
    icon: "Anchor",
    benefits: [
      "Designed to blend naturally with neighbouring teeth",
      "Helps restore comfortable biting and chewing",
      "Supports jaw stability after tooth loss",
      "Individualised planning based on thorough clinical evaluation",
    ],
    infoSections: [
      {
        heading: "Assessment & Planning",
        body: "We evaluate your oral health, gum condition, bite alignment, and overall suitability before recommending an implant plan or alternative restorative choices.",
      },
      {
        heading: "Long-Term Maintenance",
        body: "With consistent home oral hygiene and routine dental check-ups, dental implant restorations can provide dependable support for years.",
      },
    ],
    faqs: [
      {
        question: "Am I a candidate for dental implants?",
        answer:
          "Suitability depends on gum health, jawbone support, and general medical history. A consultation at the clinic will help determine the best replacement option for you.",
      },
      {
        question: "How long does the implant process take?",
        answer:
          "Timelines vary based on healing needs and the number of teeth involved. Your dentist will outline each phase clearly before beginning.",
      },
    ],
    seoTitle: "Dental Implants in Kuzhalmannam, Palakkad | Smile Craft Dental Clinic",
    seoDescription:
      "Explore natural-looking dental implant consultations and tooth replacement options at Smile Craft Dental Clinic, Palakkad.",
    order: 3,
    isActive: true,
  },
  {
    title: "Teeth Whitening",
    slug: "teeth-whitening",
    shortDescription:
      "Safe, dentist-guided brightening options to refresh discoloured teeth and enhance your natural smile.",
    description:
      "Everyday coffee, tea, diet, and natural ageing can gradually dull tooth shade. Dentist-supervised teeth whitening offers a safe, measured way to lift surface stains and brighten your smile while considering tooth sensitivity and enamel health. Before whitening, we evaluate your teeth and existing restorations to recommend realistic expectations.",
    icon: "Sparkles",
    benefits: [
      "Clinician-guided approach respecting enamel comfort",
      "Addresses staining from diet and everyday wear",
      "Tailored shade goals for natural-looking results",
      "Clear aftercare tips to maintain brightness",
    ],
    infoSections: [
      {
        heading: "Consultation First",
        body: "Existing fillings, crowns, or surface plaque can influence whitening outcomes. We check your oral health first so you receive honest guidance on expected results.",
      },
      {
        heading: "Maintaining Your Results",
        body: "Good brushing habits, routine cleanings, and mindful intake of staining beverages help keep your smile refreshed longer.",
      },
    ],
    faqs: [
      {
        question: "Will whitening harm my teeth?",
        answer:
          "When performed under dental supervision on suitable teeth, whitening is designed to be safe for enamel. Mild temporary sensitivity can occur and is discussed prior to treatment.",
      },
      {
        question: "Do crowns or fillings change colour?",
        answer:
          "Whitening works on natural tooth enamel only. Your dentist will review any visible restorations before planning your treatment.",
      },
    ],
    seoTitle: "Teeth Whitening in Kuzhalmannam, Palakkad | Smile Craft Dental Clinic",
    seoDescription:
      "Brighten your smile safely with dentist-guided teeth whitening at Smile Craft Dental Clinic in Kuzhalmannam, Palakkad.",
    order: 4,
    isActive: true,
  },
  {
    title: "Braces & Orthodontics",
    slug: "braces-and-orthodontics",
    shortDescription:
      "Structured orthodontic alignment for children, teens, and adults led by specialist orthodontic consultation.",
    description:
      "Crowded teeth, spacing, or bite imbalances can affect both confidence and how easily you keep your teeth clean. Led with specialist orthodontic expertise (MDS Orthodontics), Smile Craft Dental Clinic evaluates alignment concerns carefully and recommends clear, individualised orthodontic options for healthier, balanced smiles.",
    icon: "ScanLine",
    benefits: [
      "Addresses crowding, spacing, and bite misalignment",
      "Specialist orthodontic planning for teens and adults",
      "Supports easier brushing and long-term gum hygiene",
      "Step-by-step progress reviews throughout treatment",
    ],
    infoSections: [
      {
        heading: "Your Orthodontic Assessment",
        body: "We examine tooth position, jaw harmony, and bite function to discuss suitable orthodontic options, estimated duration, and retention planning.",
      },
      {
        heading: "Retention & Smile Stability",
        body: "After active alignment is completed, retainers play an essential role in helping keep teeth in their new positions.",
      },
    ],
    faqs: [
      {
        question: "Can adults get orthodontic treatment?",
        answer:
          "Yes. Teeth can be aligned at any age as long as gums and supporting bone are healthy. Book an orthodontic consultation to explore suitable options.",
      },
      {
        question: "When should children have an orthodontic check?",
        answer:
          "An early screening helps monitor how permanent teeth and jaws are developing so any timely guidance can be offered.",
      },
    ],
    seoTitle: "Braces & Orthodontics in Kuzhalmannam, Palakkad | Smile Craft Dental Clinic",
    seoDescription:
      "Consult Dr. Ashwin K. Mathew, MDS (Orthodontics), for braces and personalised orthodontic care at Smile Craft Dental Clinic, Palakkad.",
    order: 5,
    isActive: true,
  },
  {
    title: "Tooth Extraction",
    slug: "tooth-extraction",
    shortDescription:
      "Gentle, well-managed tooth removal performed with local anaesthesia and attentive aftercare guidance.",
    description:
      "While saving natural teeth is always our first priority, there are times when severe damage, advanced gum disease, crowding, or problematic wisdom teeth make extraction the healthiest option. We take time to explain the procedure, maintain a calm environment, and provide straightforward recovery instructions.",
    icon: "HeartPulse",
    benefits: [
      "Careful clinical evaluation before deciding on removal",
      "Performed gently under appropriate local anaesthesia",
      "Clear written and verbal post-extraction recovery guidance",
      "Discussion of replacement options when needed",
    ],
    infoSections: [
      {
        heading: "Focus on Comfort",
        body: "We ensure the area is thoroughly numb before starting and answer all your questions so you feel supported at every step.",
      },
      {
        heading: "Smooth Healing Aftercare",
        body: "Simple steps around rest, soft foods, and gentle oral hygiene help support clean healing after an extraction.",
      },
    ],
    faqs: [
      {
        question: "How long does recovery take?",
        answer:
          "Initial comfort usually improves within a few days, though healing varies depending on the tooth and procedure. We will review personalised care steps with you.",
      },
      {
        question: "Do all missing teeth need replacement?",
        answer:
          "Depending on the location, replacing an extracted tooth can help maintain chewing balance and keep nearby teeth from shifting. We will explain your options clearly.",
      },
    ],
    seoTitle: "Tooth Extraction in Kuzhalmannam, Palakkad | Smile Craft Dental Clinic",
    seoDescription:
      "Gentle tooth extraction and attentive aftercare guidance at Smile Craft Dental Clinic in Kuzhalmannam, Palakkad.",
    order: 6,
    isActive: true,
  },
  {
    title: "Cosmetic Dentistry",
    slug: "cosmetic-dentistry",
    shortDescription:
      "Subtle aesthetic improvements thoughtfully planned to refine tooth shape, shade, and overall harmony.",
    description:
      "Cosmetic dentistry focuses on enhancing the natural appearance of your smile while respecting healthy tooth structure. Whether addressing chipped edges, uneven spacing, or discolouration, we discuss realistic options that complement your facial features and everyday comfort.",
    icon: "Gem",
    benefits: [
      "Subtle enhancements tailored to natural facial harmony",
      "Conservative aesthetic bonding and contouring options",
      "Clear consultation on expectations and upkeep",
      "Coordinated with underlying tooth and gum health",
    ],
    infoSections: [
      {
        heading: "Natural-Looking Approach",
        body: "We aim for refined, believable results rather than overly artificial changes, ensuring aesthetics always go hand in hand with oral health.",
      },
      {
        heading: "Personalised Smile Discussion",
        body: "Bring your questions and preferences to your consultation—we will walk through suitable options step by step without pressure.",
      },
    ],
    faqs: [
      {
        question: "What concerns can cosmetic dentistry address?",
        answer:
          "Minor chips, worn edges, gaps, discolouration, and uneven tooth shapes can often be improved through conservative cosmetic options.",
      },
      {
        question: "How do I know which option fits me?",
        answer:
          "A brief consultation allows your dentist to examine your teeth, hear your goals, and explain the advantages and care requirements of each option.",
      },
    ],
    seoTitle: "Cosmetic Dentistry in Kuzhalmannam, Palakkad | Smile Craft Dental Clinic",
    seoDescription:
      "Natural-looking cosmetic dentistry consultations in Kuzhalmannam, Palakkad at Smile Craft Dental Clinic.",
    order: 7,
    isActive: true,
  },
  {
    title: "Pediatric Dentistry",
    slug: "pediatric-dentistry",
    shortDescription:
      "Patient, friendly dental care helping children build confident oral health habits from an early age.",
    description:
      "Early dental experiences shape how children feel about oral care for life. At Smile Craft Dental Clinic, we welcome young patients with patience, calm explanations, and gentle preventive visits—supporting parents with practical guidance on brushing, nutrition, cavity prevention, and healthy tooth development.",
    icon: "Baby",
    benefits: [
      "Gentle, reassuring visits tailored for young patients",
      "Preventive check-ups and cavity-risk guidance",
      "Monitoring growth and eruption of permanent teeth",
      "Practical home-care tips for parents and caregivers",
    ],
    infoSections: [
      {
        heading: "Building Positive Habits Early",
        body: "Friendly introductions to the dental environment help reduce anxiety and encourage children to take pride in brushing and regular check-ups.",
      },
      {
        heading: "Working With Parents",
        body: "We keep parents informed at every step and share straightforward advice on daily oral hygiene and protective habits.",
      },
    ],
    faqs: [
      {
        question: "When should my child first visit the dentist?",
        answer:
          "Routine early visits are helpful once primary teeth begin emerging or whenever parents have questions about brushing, diet, or tooth development.",
      },
      {
        question: "How can I prepare my child for their visit?",
        answer:
          "Speak positively about the visit as a simple check to keep their teeth strong and healthy, and feel free to share any anxieties with our team beforehand.",
      },
    ],
    seoTitle: "Pediatric Dentistry in Kuzhalmannam, Palakkad | Smile Craft Dental Clinic",
    seoDescription:
      "Gentle children's dental care and preventive guidance at Smile Craft Dental Clinic in Kuzhalmannam, Palakkad.",
    order: 8,
    isActive: true,
  },
  {
    title: "Gum Treatment",
    slug: "gum-treatment",
    shortDescription:
      "Targeted periodontal care to address bleeding gums, inflammation, and long-term tooth support.",
    description:
      "Healthy gums are essential for holding your teeth securely and supporting overall oral comfort. Bleeding during brushing, persistent bad breath, redness, or gum recession can all signal early gum inflammation. Our gum care focuses on gentle deep cleaning, personalised hygiene coaching, and regular follow-up.",
    icon: "Leaf",
    benefits: [
      "Evaluates bleeding, swelling, and gum sensitivity early",
      "Removes plaque and tartar buildup below the gumline",
      "Supports long-term stability of natural teeth",
      "Practical daily hygiene routines to keep gums healthy",
    ],
    infoSections: [
      {
        heading: "Why Gum Health Matters",
        body: "Untreated gum inflammation can gradually affect the tissues supporting your teeth. Early care helps maintain comfort, fresher breath, and lasting oral stability.",
      },
      {
        heading: "Follow-Up & Home Care",
        body: "We pair in-clinic cleaning with tailored brushing and interdental hygiene tips so you can protect your progress between visits.",
      },
    ],
    faqs: [
      {
        question: "Is it normal for gums to bleed when brushing?",
        answer:
          "Bleeding gums are commonly a sign of plaque buildup or gum inflammation and are worth checking early with a dentist.",
      },
      {
        question: "Can gum health improve with care?",
        answer:
          "Yes. Early gum inflammation often responds well to professional cleaning combined with consistent daily oral hygiene.",
      },
    ],
    seoTitle: "Gum Treatment in Kuzhalmannam, Palakkad | Smile Craft Dental Clinic",
    seoDescription:
      "Professional gum care for bleeding gums and periodontal health at Smile Craft Dental Clinic, Kuzhalmannam, Palakkad.",
    order: 9,
    isActive: true,
  },
];

export const DEFAULT_DOCTORS: Omit<DoctorDTO, "_id">[] = [
  {
    name: "Dr. Ajith Unni",
    slug: "dr-ajith-unni",
    qualification: "Oral Medicine and Radiology",
    specialisation: "Oral Medicine and Radiology",
    bio: "Dr. Ajith Unni brings specialised focus in Oral Medicine and Radiology, emphasising careful clinical diagnosis, clear imaging interpretation, and attentive patient communication so every treatment journey begins with accuracy and trust.",
    order: 1,
    isActive: true,
  },
  {
    name: "Dr. Ashwin K. Mathew",
    slug: "dr-ashwin-k-mathew",
    qualification: "MDS (Orthodontics)",
    specialisation: "Orthodontics & Dentofacial Alignment",
    bio: "Dr. Ashwin K. Mathew holds an MDS in Orthodontics and focuses on individualised alignment care for children, teenagers, and adults—combining functional bite planning with balanced, natural smile aesthetics.",
    order: 2,
    isActive: true,
  },
];

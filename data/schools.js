    const LOCATIONS = [
      'ALL', 'Kharadi', 'Upper Kharadi', 'Chandan Nagar', 'Keshav Nagar', 'Mundhwa',
      'Viman Nagar', 'Wadgaon Sheri', 'Kalyani Nagar', 'Magarpatta', 'Hadapsar',
      'Manjari', 'Tingre Nagar', 'Lohegaon', 'Wagholi / Kesnand', 'Camp / Yerawada'
    ];

    const SCHOOLS = [
      // --- CENTRAL KHARADI ---
      {
        id: 'eon-gyanankur', name: 'EON Gyanankur English School', location: 'Kharadi',
        locality: 'Rakshak Nagar, Kharadi', distance: 0.6, category: 'Private', boards: ['CBSE'],
        website: 'https://pdeaeonschool.edu.in/', feeYear: '2024–26', annualFee: 81000, annualFeeDisplay: '₹81,000',
        firstYearTotal: 81000, feeLocked: false, refundableDeposit: 0, str: 25, strText: '25:1',
        busStatus: 'available', busText: 'Bus routes published on site (confirm exact stop & annual slab).',
        admissionMode: 'assessment', admissionBadge: 'Age + Std Rules',
        admissionCriteria: 'Strict age rule (as on 30 Sep): Std I = 6 completed to 7 yrs. No lottery/sibling/RTE details published online.',
        rating: 4.3, ratingSource: 'Justdial (48)',
        reviewPros: 'Supportive/expert faculty, clean & disciplined campus, parents returning for 2nd child.',
        reviewCons: 'Fee perceived high relative to limited extracurriculars; some complaints about late private vans & missing attendants.',
        tags: ['sports', 'stem'],
        feeProgression: [
          ['Pre-Primary', '₹55,000 – ₹60,100/yr'],
          ['Class 1', '₹81,000/yr (₹6,750/mo)'],
          ['Class 2–3', '₹81,200 – ₹81,300/yr'],
          ['Upper Grades', '₹85,000 – ₹85,200/yr (top ₹7.5K/mo)']
        ],
        breakdown: [
          ['Tuition / Composite (Class 1)', '₹81,000 / yr'],
          ['One-time Admission', 'Not publicly itemized'],
          ['Exclusions', 'Transport, uniform, books, exam fees']
        ],
        highlights: 'PDEA-backed CBSE school (Nursery–12) just 0.6 km from Evolvus. Science/computer labs, cricket, kho-kho, kabaddi, chess, karate/Half Kudo.',
        sources: [
          { label: 'Official Site', url: 'https://pdeaeonschool.edu.in/admission/' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/eon-gyanankur-english-school-kharadi-pune/fees-structure' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Eon-Gyanankur-School-Rakshak-Nagar-Kharadi/020PXX20-XX20-130716141403-J1E5_BZDET/reviews' }
        ]
      },
      {
        id: 'euroschool-kharadi', name: 'EuroSchool Kharadi', location: 'Kharadi',
        locality: 'Near EON Free Zone, Opp. Barclays, Kharadi', distance: 1.2, category: 'Private', boards: ['CBSE'],
        website: 'https://www.euroschoolindia.com/best-schools-in-pune/cbse-kharadi/', feeYear: '2026–28', annualFee: 137990, annualFeeDisplay: '₹1,37,990',
        firstYearTotal: 178990, feeLocked: false, refundableDeposit: 0, str: 22, strText: '22:1',
        busStatus: 'kharadi', busText: 'Yes — covers Kharadi IT Park & nearby areas (limited routes into deeper Wagholi).',
        admissionMode: 'fcfs', admissionBadge: 'FCFS / Test',
        admissionCriteria: 'FCFS subject to seats (Edustoke); SchoolScout notes form → written/oral test → parent interaction → doc check. Form ₹750.',
        rating: 4.5, ratingSource: 'Google (880)',
        reviewPros: 'Strong campus infra, robotics/science labs, sports coaches, happy kids for nearby IT families.',
        reviewCons: 'Reddit parents call it costly ("₹1.68L + ₹40K adm"), question academic depth & teacher consistency, no sibling discount.',
        tags: ['sports', 'lowstr', 'stem', 'arts', 'daycare'],
        feeProgression: [
          ['Class 1–4', '₹1,37,990/yr (₹11,499/mo)'],
          ['Class 5–7', '₹1,59,940/yr (₹13,328/mo)'],
          ['Class 8', '₹1,63,050/yr (₹13,588/mo)'],
          ['Reddit Parent Quote (Nov 2026)', '₹1,67,960/yr + ₹40K adm']
        ],
        breakdown: [
          ['Form / Application Fee', '₹750 (₹1,000 noted by Reddit)'],
          ['Tuition / Annual (Class 1–4)', '₹1,37,990 / yr'],
          ['Admission (est. Nov 2026)', '~₹40,000 (verify directly)']
        ],
        highlights: 'Swimming pool, skating rink, robotics & science labs, theatre, daycare/post-school care, STR 22:1.',
        sources: [
          { label: 'Official Site', url: 'https://www.euroschoolindia.com/best-schools-in-pune/cbse-kharadi/' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/euroschool-kharadi-pune/fees-structure' },
          { label: 'Reddit Discussion', url: 'https://www.reddit.com/r/pune/comments/1y42cmh/need_honest_reviews_schools_in_wagholi_kharadi/' }
        ]
      },
      {
        id: 'kothari-kharadi', name: 'Kothari International School', location: 'Kharadi',
        locality: 'Fountain Road, Kharadi', distance: 1.5, category: 'Private', boards: ['CBSE'],
        website: 'https://kispune.com/fee-structure/', feeYear: '2025–27', annualFee: 165540, annualFeeDisplay: '₹1,65,540',
        firstYearTotal: 266040, feeLocked: false, refundableDeposit: 30000, str: 22, strText: '22:1',
        busStatus: 'kharadi', busText: 'Yes — GPS-tracked buses covering Kharadi (transport form online).',
        admissionMode: 'assessment', admissionBadge: 'Test + Interaction',
        admissionCriteria: 'Form → written test → parent interaction → oral test → doc check. Original TC mandatory. Sibling discount: 25% Facility, 10% Tuition & Caution. Opens ~Dec.',
        rating: 4.6, ratingSource: 'Google (729)',
        reviewPros: 'Strong infra/AC classrooms, counselling dept, AI/financial literacy, new principal reportedly improving standards.',
        reviewCons: 'Recurring Reddit complaints about extra-charge monetization and formerly rude admin; verify actual AI/coding hours.',
        tags: ['sports', 'lowstr', 'stem', 'arts', 'daycare'],
        feeProgression: [
          ['Nursery', '₹1,14,240/yr'],
          ['K1–K2', '₹1,38,000/yr'],
          ['Class 1–5', '₹1,65,540/yr (+15% in 2027–29)'],
          ['Class 6–12', '₹1,74,264/yr (+15% in 2027–29)']
        ],
        breakdown: [
          ['Reg + Admission (one-time)', '₹2,000 + ₹13,500'],
          ['Facility Fee (one-time)', '₹55,000 (non-ref)'],
          ['Caution Money (refundable)', '₹30,000'],
          ['Tuition + Term Fee (Class 1–5)', '₹1,41,900 + ₹23,640 = ₹1,65,540'],
          ['Discount', '5% off if paid annually by 30 Apr']
        ],
        highlights: '2.82-acre campus (est. 2016), Pre-Nursery–12, STR 22:1, AC smart classes, indoor sports, cricket, football, karate, daycare.',
        sources: [
          { label: 'Official Fee PDF', url: 'https://kispune.com/wp-content/uploads/2026/07/Fee-Structure-2025-2027-30-July-2026.pdf' },
          { label: 'SchoolScout', url: 'https://myschoolscout.in/school/kothari-international-school-kharadi-pune' },
          { label: 'Pune Mirror Guide', url: 'https://punemirror.com/pune-guides/educations/pune-schools/kothari-international-school-kharadi-pune-mirror-school-intelligence-2027/' }
        ]
      },
      {
        id: 'victorious-kidss', name: 'Victorious Kidss Educares', location: 'Kharadi',
        locality: 'Fountain Road, off Nagar Rd, Kharadi', distance: 1.5, category: 'Private', boards: ['IB'],
        website: 'https://victoriouskidsseducares.org/admission.php', feeYear: '2026–27', annualFee: 258072, annualFeeDisplay: '₹2.58L–₹3.24L',
        firstYearTotal: 333072, feeLocked: false, refundableDeposit: 51000, str: 15, strText: '15:1',
        busStatus: 'kharadi', busText: 'Yes — covers Kharadi & East Pune routes (exact fee unpublished).',
        admissionMode: 'assessment', admissionBadge: 'Readiness Assess.',
        admissionCriteria: 'Enquiry → campus tour → leadership meeting → readiness assessment (9am–1pm) → doc check → non-refundable confirmation payment. No lottery/RTE listed.',
        rating: 4.2, ratingSource: 'Justdial (351)',
        reviewPros: 'IB + Vedanta philosophy, warm nurturing environment, 37,500 sq ft indoor stadium, 9,600 sq ft library.',
        reviewCons: 'Mixed older reviews (YellowSlate 3.2/5) criticizing academic rigor and leadership attitude toward parents/staff.',
        tags: ['sports', 'lowstr', 'arts'],
        feeProgression: [
          ['Toddler / Nursery', '₹1.60L – ₹1.64L/yr'],
          ['LKG / UKG', '₹2.20L – ₹2.25L/yr'],
          ['Class 1–5', '₹2.58L → ₹2.9L → ₹3.2L → ₹3.4L → ₹3.6L'],
          ['Class 6–10', '₹4.4L → ₹4.5L → ₹4.7L → ₹4.8L → ₹5.5L'],
          ['Class 11–12 (IB DP)', '₹7.50L/yr (+₹78K caution + ₹42K adm)']
        ],
        breakdown: [
          ['Admission Fee (one-time)', '₹24,000 (Ezyschooling; ₹6K on UniApply)'],
          ['Caution Deposit (refundable)', '₹51,000 (₹33K on UniApply)'],
          ['Class 1 Recurring', '₹2,58,072/yr (Ezyschooling) – ₹3,24,072 (UniApply)']
        ],
        highlights: 'Full IB continuum (PYP/MYP/DP) + Vedanta, massive indoor stadium, small class caps (15–20 students).',
        sources: [
          { label: 'Official Admissions', url: 'https://victoriouskidsseducares.org/admission.php' },
          { label: 'SchoolScout Fees', url: 'https://myschoolscout.in/school/victorious-kidss-educares-kharadi-pune/fees-structure' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Victorious-Kidss-Educares-Near-Eon-IT-Park-Tulja-Bhawani-Nagar-Kharadi/020PXX20-XX20-120605175048-A4P7_BZDET/reviews' }
        ]
      },
      {
        id: 'orchids-kharadi', name: 'Orchids The International School (Kharadi)', location: 'Kharadi',
        locality: 'Behind IT Tower, Rakshak Nagar, Kharadi', distance: 1.5, category: 'Private', boards: ['CBSE'],
        website: 'https://www.orchidsinternationalschool.com/pune-branches', feeYear: '2026–27', annualFee: 140000, annualFeeDisplay: '₹98K–₹1.75L',
        firstYearTotal: 151300, feeLocked: false, refundableDeposit: 0, str: 30, strText: '30:1',
        busStatus: 'kharadi', busText: 'Yes — confirm pickup & annual fee with campus.',
        admissionMode: 'assessment', admissionBadge: 'Interaction',
        admissionCriteria: 'Enquiry → application → campus visit → interaction/assessment → document submission. No lottery/RTE listed.',
        rating: 2.1, ratingSource: 'Google (7)',
        reviewPros: 'Standardized robotics, coding, chess, astronomy & sports modules.',
        reviewCons: 'Major red flag: sharp low local ratings (2.1/5 Google Kharadi; 2.8/5 Justdial) citing 50% refund retention & affiliation complaints.',
        tags: ['stem', 'arts'],
        feeProgression: [
          ['Pre-Nursery – UKG (chain)', '₹1,10,000/yr'],
          ['Grade 1–2 (chain)', '₹1,40,000/yr'],
          ['Grade 3–5 (chain)', '₹1,45,000/yr'],
          ['Grade 6–8 (chain)', '₹1,60,000/yr'],
          ['Grade 9–10 (chain)', '₹1,80,000/yr']
        ],
        breakdown: [
          ['Application + Admission', '₹1,300 + ₹10,000 (aggregator)'],
          ['Tuition Range', '₹98,000 – ₹1,75,000 / yr']
        ],
        highlights: 'Est. 2021 right behind IT Tower in Rakshak Nagar (Nursery–Class 9). Verify affiliation & faculty closely before applying.',
        sources: [
          { label: 'Official Site', url: 'https://www.orchidsinternationalschool.com/fee-structure' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Orchids-The-International-School-Behind-It-Tower-Rakshak-Nagar-Mahadev-Nagar-Vadgaon-Sheri/020PXX20-XX20-220125081649-W2M8_BZDET/reviews' }
        ]
      },
      {
        id: 'pdea-kharadi', name: "PDEA's Sharadabai Pawar EMS", location: 'Kharadi',
        locality: 'Near Zensar IT Park, Kharadi', distance: 1.5, category: 'Private', boards: ['CBSE'],
        website: 'https://pdeaspschool.edu.in/', feeYear: '2026–28', annualFee: 56600, annualFeeDisplay: '₹42.9K–₹57.4K',
        firstYearTotal: 57350, feeLocked: false, refundableDeposit: 0, str: 37, strText: '37:1',
        busStatus: 'unverified', busText: 'Not verified online.',
        admissionMode: 'assessment', admissionBadge: 'Age Rules',
        admissionCriteria: 'Strict age rule (as on 30 Sep): Std I = 6 completed to 7 yrs. No lottery/RTE details published online.',
        rating: 4.6, ratingSource: 'Justdial (48)',
        reviewPros: 'Caring approachable teachers, pleasant atmosphere, strong value for money, YellowSlate 4.9/5 (150).',
        reviewCons: 'High 37:1 student–teacher ratio (Justdial); verify CBSE affiliation status in person.',
        tags: [],
        feeProgression: [
          ['Nursery / LKG / UKG', '₹49,500 / ₹60,000 / ₹50,060'],
          ['Class 1–4', '₹56,600 – ₹57,400/yr'],
          ['Class 5', '₹61,000/yr'],
          ['Class 6–7', '₹45,000 – ₹45,150/yr (verify dip)'],
          ['Class 8–10', '₹90,000 – ₹1,02,000/yr'],
          ['Class 11–12', '₹86,000 – ₹1,20,000/yr']
        ],
        breakdown: [
          ['One-time Fee', '₹750 listed on some grades'],
          ['Class 1 Recurring', '₹56,600/yr (Ezyschooling) – ₹42.9K base (Justdial)']
        ],
        highlights: 'Affordable PDEA trust school right beside Zensar IT Park (Nursery–12).',
        sources: [
          { label: 'Official Site', url: 'https://pdeaspschool.edu.in/admission/' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/pdea-english-medium-school-kharadi-pune' },
          { label: 'YellowSlate Reviews', url: 'https://yellowslate.com/pune/pdeas-shardabai-pawarsp-english-medium-school-kharadi-reviews' }
        ]
      },
      {
        id: 'silver-bell-tree', name: 'Silver Bell Tree School', location: 'Kharadi',
        locality: 'Opp. More Store, near Zensar IT Park, Kharadi', distance: 1.7, category: 'Private', boards: ['CBSE'],
        website: 'http://www.silverbelltreeschool.com/', feeYear: '2026–27', annualFee: 32000, annualFeeDisplay: '₹32K–₹45K',
        firstYearTotal: 32000, feeLocked: false, refundableDeposit: 0, str: 20, strText: '20:1',
        busStatus: 'available', busText: 'Bus listed on SchoolScout (fee & stops not published).',
        admissionMode: 'assessment', admissionBadge: 'Test + Interaction',
        admissionCriteria: 'Form → written test → parent interaction → oral test → doc check. No lottery/RTE details published.',
        rating: 4.6, ratingSource: 'Google (97)',
        reviewPros: 'Homely environment, hardworking/caring teachers, small personalized feel.',
        reviewCons: 'Cramped/outdated spaces, limited amenities, rude admin feedback during admission queries.',
        tags: ['lowstr', 'arts', 'daycare'],
        feeProgression: [
          ['Pre-Nursery – Class 10', '₹32,000/yr listed flat (est. band ₹32K–₹45K/yr)']
        ],
        breakdown: [
          ['Recurring Fee', '₹32,000 – ₹45,000/yr (Ezyschooling; verify live)']
        ],
        highlights: 'Low-fee CBSE option near Zensar IT Park with daycare, smart classes, Wi-Fi & art.',
        sources: [
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/silver-bell-tree-school-kharadi-pune' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Silver-Bell-Tree-School-Opposite-More-Store-Red-Chillies-Restaurant-Kharadi/020PXX20-XX20-160208151616-U3V4_BZDET/reviews' }
        ]
      },
      {
        id: 'marathon-kharadi', name: 'Marathon International School', location: 'Kharadi',
        locality: 'Tukaram Nagar, Kharadi', distance: 2.3, category: 'Private', boards: ['CBSE', 'SSC'],
        website: 'https://www.marathoninternationalschoolspune.com/', feeYear: '2026–27', annualFee: 45000, annualFeeDisplay: '₹45,000 (CBSE)',
        firstYearTotal: 45000, feeLocked: true, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'unverified', busText: 'Not published online.',
        admissionMode: 'fcfs', admissionBadge: 'Zero Adm. Fee',
        admissionCriteria: 'Markets "No Donation, No Admission Fee, No Exam Fee, No fee change till 12th." Walk-in/online enquiry.',
        rating: 4.5, ratingSource: 'Google (210)',
        reviewPros: 'Very affordable all-in fees, weekly tests, disciplined principal, active annual functions.',
        reviewCons: 'Critical Justdial reviews allege high intake volume, hygiene/security issues & CBSE/SSC students mixed in classes.',
        tags: [],
        feeProgression: [
          ['Nursery – Sr. KG', '₹30,500/yr'],
          ['Class 1–2 (SSC)', '₹32,000/yr'],
          ['Class 1–5 (CBSE)', '₹45,000/yr ("locked till 12th" claimed)']
        ],
        breakdown: [
          ['CBSE Class 1–5', '₹45,000 / yr'],
          ['Admission Fee', '₹0 marketed on official site']
        ],
        highlights: 'Budget K–12 CBSE & SSC option inside Kharadi with strong affordability.',
        sources: [
          { label: 'Official Site', url: 'https://www.marathoninternationalschoolspune.com/' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Marathon-International-School-and-Junior-College-Near-Reliance-Mall-Kharadi/020PXX20-XX20-190510175609-P6F6_BZDET' }
        ]
      },

      // --- CHANDAN NAGAR (INCL. KV & DEFENCE) ---
      {
        id: 'kv3-9brd', name: 'PM SHRI KV No. 3 (9 BRD, AFS Pune)', location: 'Chandan Nagar',
        locality: '9 BRD, Air Force Station, Chandan Nagar', distance: 2.7, category: 'KV', boards: ['CBSE'],
        website: 'https://no3pune.kvs.ac.in/en/', feeYear: '2026–27 (Official)', annualFee: 6000, annualFeeDisplay: '₹6,000/yr',
        firstYearTotal: 6025, feeLocked: false, refundableDeposit: 0, str: 40, strText: '40:1',
        busStatus: 'unverified', busText: 'No official KV bus. Parents use private vans/autos (some pick up at Kharadi Bypass).',
        admissionMode: 'priority', admissionBadge: 'KV Lottery / Priority',
        admissionCriteria: '25% RTE neighbourhood lottery + SC/ST/OBC-NCL + KVS Priority 1–5 (Central Govt/Ex-servicemen → Private Cat 5). Age: 6 to <8 yrs as on 31 Mar. Capped 40/section.',
        rating: 4.3, ratingSource: 'SchoolMyKids (92)',
        reviewPros: 'Ultra-subsidized fees, disciplined secure Air Force campus, supportive teachers, good sports/cultural exposure.',
        reviewCons: 'No school buses; very low admission odds for private-sector civilians (Cat 5) at 9 BRD.',
        tags: ['sports'],
        feeProgression: [
          ['Class 1–2', '₹6,000/yr (VVN ₹500/mo; Tuition ₹0)'],
          ['Class 3–8', '₹7,200/yr (+₹100/mo comp)'],
          ['Class 9–10 (Boys / Girls)', '₹9,600 / ₹7,200/yr'],
          ['Class 11–12 Sci (Boys / Girls)', '₹12,000–₹12,600 / ₹7,200–₹7,800/yr']
        ],
        breakdown: [
          ['Admission Fee (one-time)', '₹25 (re-adm ₹100)'],
          ['Tuition (Class 1)', '₹0'],
          ['VVN (Vidyalaya Vikas Nidhi)', '₹500 / mo (₹6,000/yr)'],
          ['Exemptions', 'SC/ST, BPL, Girls (tuition), SGC (VI–XII) if no CEA']
        ],
        highlights: 'Nearest Central Govt PM SHRI Kendriya Vidyalaya to Majestique Evolvus (2.7 km / 7 min). CBSE affiliation 1100034, est. 1984.',
        sources: [
          { label: 'Official Website', url: 'https://no3pune.kvs.ac.in/en/fee-structure/' },
          { label: 'KVS Guidelines', url: 'https://cdnbbsr.s3waas.gov.in/s32d2ca7eedf739ef4c3800713ec482e1a/uploads/2026/03/2026031831.pdf' },
          { label: 'SchoolMyKids', url: 'https://www.schoolmykids.com/school/kendriya-vidyalaya-9brd-af-pune-pune-pune-maharashtra-s10014634' }
        ]
      },
      {
        id: 'afs-chandan-nagar', name: 'Air Force School, Chandan Nagar (9 BRD)', location: 'Chandan Nagar',
        locality: '9 BRD, Air Force Station, Chandan Nagar', distance: 2.9, category: 'Defence', boards: ['CBSE'],
        website: 'https://afscn.edu.in/', feeYear: '2026–27 (Official)', annualFee: 57244, annualFeeDisplay: '₹38.4K–₹57.2K',
        firstYearTotal: 65178, feeLocked: false, refundableDeposit: 3967, str: 19, strText: '19:1',
        busStatus: 'unverified', busText: 'No official Kharadi bus verified (2.9 km / 8 min from Evolvus).',
        admissionMode: 'priority', admissionBadge: 'IAF Priority I–V',
        admissionCriteria: 'Priority I (Serving IAF) → II (AFS/MES/DSC/NPF) → III (Retd IAF / Army / Navy) → IV (IAF grandchildren) → V (Civilians, vacancy only).',
        rating: 4.4, ratingSource: 'UniApply / Edustoke',
        reviewPros: '9-acre green campus, STR 19:1, 100% board exam pass rate, NCC, Scouts & Guides, Robotics lab, Vedic Maths.',
        reviewCons: 'Civilian admission depends strictly on leftover vacancies; verify website quarterly fee typos directly.',
        tags: ['sports', 'lowstr', 'stem'],
        feeProgression: [
          ['LKG–V (Off / Airmen / Civ)', '₹47,752 / ₹44,584 / ₹57,244/yr'],
          ['VI–VIII (Off / Airmen / Civ)', '₹54,064 / ₹51,076 / ₹63,376/yr'],
          ['IX–XII (Off / Airmen / Civ)', '₹63,376 / ₹57,244 / ₹72,868/yr']
        ],
        breakdown: [
          ['Adm + Ref. Caution (Civilian)', '₹3,967 + ₹3,967 = ₹7,934'],
          ['Annual Charges (Civilian)', '₹7,240 (Dev/Exam/Lib/Act/Sports)'],
          ['Quarterly Tuition+Lab+E-Learn', '₹12,501 × 4 = ₹50,004/yr']
        ],
        highlights: 'Est. 1965 on 9-acre 9 BRD campus, very low STR (19:1) and strong discipline/academics just 2.9 km away.',
        sources: [
          { label: 'Official Fee Page', url: 'https://afscn.edu.in/disclosure/fee-structure/' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/admissions/cbse-school-admission-in-chandan-nagar-pune' }
        ]
      },
      {
        id: 'new-wisdom', name: 'New Wisdom International School', location: 'Chandan Nagar',
        locality: 'Eknath Pathare Wasti, Chandan Nagar', distance: 2.7, category: 'Private', boards: ['CBSE'],
        website: 'https://newwisdomschool.com/', feeYear: '2026–27', annualFee: 33000, annualFeeDisplay: '₹33,000',
        firstYearTotal: 33000, feeLocked: false, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'unverified', busText: 'Private vans only; complaints about upfront annual van fees.',
        admissionMode: 'fcfs', admissionBadge: 'Online Form',
        admissionCriteria: 'Online registration form on school website; no lottery/RTE details published.',
        rating: 4.1, ratingSource: 'Justdial (158)',
        reviewPros: 'Hardworking/caring teachers, personal attention, focused on core academics.',
        reviewCons: 'No outdoor sports ground; private van driver fee complaints & unresponsive management noted.',
        tags: [],
        feeProgression: [
          ['UKG', '₹26,000/yr'],
          ['Class 1–5', '₹33,000/yr (₹2,750/mo)'],
          ['Class 6–7+', '₹45,000/yr (₹3,750/mo)']
        ],
        breakdown: [
          ['Class 1–5 Recurring', '₹33,000 / yr']
        ],
        highlights: 'Budget CBSE option in Chandan Nagar near Kharadi.',
        sources: [
          { label: 'Official Site', url: 'https://newwisdomschool.com/' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/new-wisdom-international-school-chandan-nagar-pune/fees-structure' }
        ]
      },

      // --- UPPER KHARADI / WAGHOLI EDGE ---
      {
        id: 'podar-wagholi', name: 'Podar International School (Upper Kharadi)', location: 'Upper Kharadi',
        locality: 'Ubale Nagar, Upper Kharadi Main Rd', distance: 2.6, category: 'Private', boards: ['CBSE'],
        website: 'https://www.podareducation.org/school/wagholi', feeYear: '2027–28', annualFee: 69600, annualFeeDisplay: '₹69,600',
        firstYearTotal: 75400, feeLocked: false, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'kharadi', busText: 'Yes — official transport routes cover Upper Kharadi & Kharadi.',
        admissionMode: 'fcfs', admissionBadge: 'FCFS',
        admissionCriteria: 'Official FAQ: First-come, first-served (FCFS) subject to seat availability. Easy inter-branch Podar transfers.',
        rating: 4.2, ratingSource: 'Google (404)',
        reviewPros: 'Structured CBSE curriculum, good hygiene/discipline, caring teachers, far cheaper than Hadapsar branch.',
        reviewCons: 'Justdial (4.1/5, 604) notes bus/transport admin hassles and occasional rude staff feedback.',
        tags: ['stem', 'arts'],
        feeProgression: [
          ['Nursery', '₹61,300/yr (+₹4,650 adm)'],
          ['LKG / UKG', '₹67,300/yr (+₹5,150 adm)'],
          ['Class 1–4', '₹69,600/yr (+₹5,800 adm)'],
          ['Class 5–10', '₹75,600/yr (+₹6,300 adm)']
        ],
        breakdown: [
          ['Admission Fee (one-time)', '₹5,800'],
          ['Tuition (Class 1–4)', '₹69,600 / yr (₹5,800/mo)']
        ],
        highlights: 'Fast 8-minute commute from Evolvus (west of Wagholi bottlenecks), Innovation Lab, thematic learning.',
        sources: [
          { label: 'Official Site', url: 'https://www.podareducation.org/school/wagholi' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/podar-international-school-wagholi-pune' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Podar-International-School-Wagholi/020PXX20-XX20-130123151750-W6W5_BZDET/reviews' }
        ]
      },
      {
        id: 'wellington-college', name: 'Wellington College International Pune', location: 'Upper Kharadi',
        locality: 'Near Gera Commerzone, Upper Kharadi / Wagholi', distance: 3.0, category: 'Private', boards: ['IB', 'IGCSE'],
        website: 'https://pune.wellingtoncollege.in/admissions/process', feeYear: '2026–27', annualFee: 720000, annualFeeDisplay: '₹5.35L–₹7.20L',
        firstYearTotal: 885000, feeLocked: false, refundableDeposit: 50000, str: null, strText: 'N/A',
        busStatus: 'available', busText: 'Yes — distance-based term/annual bus rates (bustransport@wellingtoncollege.in).',
        admissionMode: 'assessment', admissionBadge: 'Rolling Assess.',
        admissionCriteria: 'Rolling: Enquiry → tour → reg fee → character & readiness assessment → decision in 10 working days. Scholarships up to 100%.',
        rating: 4.4, ratingSource: 'Edoovi (Infra 4.7)',
        reviewPros: 'UK heritage brand (est. 1853), lush riverfront campus, strong pastoral house system & facilities (4.5/5).',
        reviewCons: 'Newer campus with low mature parent-review volume on Justdial/Reddit; confirm exact Year 1 booklet fee directly.',
        tags: ['sports', 'arts', 'lowstr'],
        feeProgression: [
          ['IB PYP & MYP (Edustoke)', '₹7,20,000/yr (+₹1L adm + ₹15K app + ₹50K sec)'],
          ['IB DP (Class 11–12)', '₹18,50,000/yr (+₹2.5L adm + ₹2.5L sec)']
        ],
        breakdown: [
          ['App + Adm + Ref. Deposit', '₹15K + ₹1L–₹2.5L + ₹50K–₹2.5L (verify Yr 1)'],
          ['Sibling Discount', '5% (1st), 10% (2nd/3rd) on tuition']
        ],
        highlights: 'Ultra-premium British international school just 10 mins from Evolvus.',
        sources: [
          { label: 'Official Admissions', url: 'https://pune.wellingtoncollege.in/admissions/process' },
          { label: 'Edustoke', url: 'https://www.edustoke.com/pune/wellington-college-international-pune-wagholi' }
        ]
      },
      {
        id: 'dhole-patil', name: 'Dhole Patil School for Excellence', location: 'Upper Kharadi',
        locality: 'Dhole Patil College Rd, Kharadi–Wagholi border', distance: 3.5, category: 'Private', boards: ['CBSE'],
        website: 'https://dpse.edu.in/', feeYear: '2026–27 (Official)', annualFee: 83650, annualFeeDisplay: '₹83,650',
        firstYearTotal: 93650, feeLocked: false, refundableDeposit: 0, str: 30, strText: '30:1',
        busStatus: 'kharadi', busText: 'Yes — GPS-tracked buses covering Kharadi (limited after-school transport noted).',
        admissionMode: 'assessment', admissionBadge: 'Interaction',
        admissionCriteria: 'Online enquiry → campus visit → Principal/Coordinator interaction → docs + fee. Merit & sports scholarships; RTE cert on MPD.',
        rating: 4.4, ratingSource: 'Justdial (242)',
        reviewPros: 'Strong sports/indigenous games, clean 10,000 sq m campus, smartboards, MUN/leadership, 100% Class X pass (2024–26).',
        reviewCons: 'Recent 1-star Justdial feedback cites inconsistent teaching/parent connection and ₹10K advance refund frustration.',
        tags: ['sports', 'stem'],
        feeProgression: [
          ['Class 1–10 (Official PDF)', '₹83,650/yr (Year 1: ₹93,650)'],
          ['Class 11–12 Science', '₹85,000/yr (Year 1: ₹95,000)'],
          ['Class 11–12 Commerce', '₹75,000/yr (Year 1: ₹85,000)']
        ],
        breakdown: [
          ['Admission Fee (one-time)', '₹10,000'],
          ['Annual Recurring (Class 1–10)', '₹83,650 / yr (₹6,971/mo)']
        ],
        highlights: '60 classrooms, 6 labs, 1,272 sq m library, dedicated special educator & counsellor.',
        sources: [
          { label: 'Official Fee PDF', url: 'https://dpse.edu.in/wp-content/uploads/2026/05/Fee-Structure-2026-27-1.docx.pdf' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Dhole-Patil-School-For-Excellence-Near-Eon-It-Park-Wagholi/020PXX20-XX20-171206141140-W2A6_BZDET/reviews' }
        ]
      },
      {
        id: 'oxford-world', name: 'Oxford World School', location: 'Upper Kharadi',
        locality: 'Opp. Panchshil Towers, Kharadi Annex', distance: 3.5, category: 'Private', boards: ['CBSE'],
        website: 'https://oxfordworldschool.com/', feeYear: '2026–28 (Official)', annualFee: 88550, annualFeeDisplay: '₹88,550',
        firstYearTotal: 88550, feeLocked: false, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'available', busText: 'Yes — transport billed separately.',
        admissionMode: 'fcfs', admissionBadge: 'Online Form',
        admissionCriteria: 'Online form & payment (ongoing Jul 2026–Mar 2027 cycle). No lottery/RTE details surfaced.',
        rating: 4.7, ratingSource: 'YellowSlate (140)',
        reviewPros: 'Clean campus, strong cultural/creative activities, supportive teachers, transparent E-PTA fee PDF.',
        reviewCons: 'Justdial (4.2/5, 119) flags poor approach road, faculty turnover, rude admin & expensive XSEED book kits (~₹10K).',
        tags: [],
        feeProgression: [
          ['Nursery – UKG', '₹79,350/yr'],
          ['Class 1–8', '₹88,550/yr'],
          ['Class 9–10', '₹1,07,525/yr']
        ],
        breakdown: [
          ['Tuition + Term + Other (Gr 1–8)', '₹70,840 + ₹5,313 + ₹12,397 = ₹88,550'],
          ['Exclusions', 'Book kit, uniform, transport, annual day']
        ],
        highlights: 'Transparent E-PTA approved fee structure under Maharashtra Fee Regulation Act; 8:30 AM–3:00 PM schedule.',
        sources: [
          { label: 'Official Fee PDF', url: 'http://owsworldschool.com/wp-content/uploads/2025/11/Fee-Structure-2026-27.pdf' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Oxford-World-School-Opposite-to-Panchshil-Towers-Kharadi/020PXX20-XX20-170307123137-A5P9_BZDET/reviews' }
        ]
      },
      {
        id: 'cp-goenka-wagholi', name: 'CP Goenka International School', location: 'Upper Kharadi',
        locality: 'Ubale Nagar, Pune–Nagar Rd, Wagholi', distance: 5.0, category: 'Private', boards: ['IGCSE', 'CBSE', 'ICSE'],
        website: 'https://www.cpgoenkainternationalschool.com/international-school-in-pune/', feeYear: '2027–28', annualFee: 181000, annualFeeDisplay: '₹1,81,000',
        firstYearTotal: 206750, feeLocked: false, refundableDeposit: 0, str: 15, strText: '15:1',
        busStatus: 'kharadi', busText: 'Yes — explicitly lists daily bus routes covering Kharadi, Kalyani Nagar, Viman Nagar & Hadapsar.',
        admissionMode: 'assessment', admissionBadge: 'Scholarships',
        admissionCriteria: 'Merit/achievement scholarships available. Specific Class 1 lottery/sibling/RTE rules not published online.',
        rating: 4.3, ratingSource: 'Justdial (220)',
        reviewPros: 'Supportive faculty, organized classrooms, safe campus, swimming pool, skating, karate & gym.',
        reviewCons: 'Complaints of high fees, limited outdoor sports (Reddit), strict term-fee retention on early withdrawal.',
        tags: ['sports', 'lowstr', 'arts'],
        feeProgression: [
          ['Nursery / UKG', '₹1,15,000 / ₹1,25,000/yr'],
          ['Class 1–4', '₹1,81,000/yr (₹15,083/mo)'],
          ['Class 5–7', '₹1,96,000/yr'],
          ['Class 8 / 9 / 10', '₹2,11,000 / ₹2,26,000 / ₹2,11,000'],
          ['Class 11–12', '₹2,35,000/yr']
        ],
        breakdown: [
          ['Reg + Admission (one-time)', '₹750 + ₹25,000'],
          ['Class 1–4 Recurring', '₹1,81,000 / yr']
        ],
        highlights: 'Co-ed Nursery–12 with STR ~15:1; confirm exact active board affiliation for Class 1.',
        sources: [
          { label: 'Official Site', url: 'https://www.cpgoenkainternationalschool.com/international-school-in-pune/' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/cp-goenka-international-school-wagholi-pune' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/C-P-Goenka-International-School-Kalyani-Nagar-Behind-Shree-Hospital-Khandve-Nagar-Wagholi/020PXX20-XX20-131203143212-Z8F4_BZDET/reviews' }
        ]
      },

      // --- KESHAV NAGAR & MUNDHWA ---
      {
        id: 'orbis-tos1', name: 'The Orbis School (TOS 1)', location: 'Keshav Nagar',
        locality: 'Keshav Nagar, Mundhwa', distance: 4.5, category: 'Private', boards: ['CBSE'],
        website: 'https://www.theorbisschool.com/cbse-school-admission-process-pune', feeYear: '2026–28', annualFee: 119650, annualFeeDisplay: '₹1,19,650',
        firstYearTotal: 249610, feeLocked: false, refundableDeposit: 120000, str: 24, strText: '24:1',
        busStatus: 'available', busText: 'Yes — dedicated transport dept, GPS bus tracking (2 installments/yr).',
        admissionMode: 'assessment', admissionBadge: 'Coordinator Int.',
        admissionCriteria: 'Enquiry → campus visit → Registration Form → interaction with Academic Coordinator → shortlisted offer. Age: Class 1 = 6 yrs as on 31 Dec. No lottery published.',
        rating: 4.4, ratingSource: 'SchoolScout',
        reviewPros: 'Balanced CBSE academics, robotics/science labs, GPS tracking, strong sports & extracurricular breadth.',
        reviewCons: 'Reddit parent comment notes perceived quality dip recently; heavy Mundhwa/Keshavnagar bridge traffic.',
        tags: ['sports', 'arts', 'stem'],
        feeProgression: [
          ['Playgroup / Nursery', '₹50,600 – ₹95,000/yr'],
          ['Class 1–4', '₹1,10,000 – ₹1,19,650/yr'],
          ['Class 5–8', '₹1,19,700 – ₹1,20,000/yr'],
          ['Class 9–10', '₹1,21,050 – ₹1,60,000/yr'],
          ['Class 11–12 Sci / Com', '₹1.35L–₹1.60L / ₹80K–₹96K/yr']
        ],
        breakdown: [
          ['Admission + Ref. Caution', '₹9,960 + ₹1,20,000 (verify TOS 1 schedule)'],
          ['Tuition + PTA (Class 1)', '₹1,19,600 + ₹50 = ₹1,19,650/yr']
        ],
        highlights: 'East Pune CBSE flagship (est. 2010), full K–12 continuity, E-PTA governance, eNACH payments.',
        sources: [
          { label: 'Official Fee Page', url: 'https://www.theorbisschool.com/keshav-nagar-pune/cbse-school-fee-structure' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/the-orbis-school-keshav-nagar-pune' }
        ]
      },
      {
        id: 'orbis-tos2', name: 'The Orbis School (TOS 2)', location: 'Mundhwa',
        locality: 'Mundhwa–Manjari Rd, Keshav Nagar', distance: 4.8, category: 'Private', boards: ['CBSE'],
        website: 'https://www.theorbisschool.com/mundhwa-pune/cbse-school-fee-structure', feeYear: '2026–27', annualFee: null, annualFeeDisplay: 'Pending PDF',
        firstYearTotal: null, feeLocked: false, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'available', busText: 'Shared Orbis transport framework (verify stops/fees).',
        admissionMode: 'assessment', admissionBadge: 'Coordinator Int.',
        admissionCriteria: 'Same Orbis selection flow: tour → registration → Academic Coordinator interaction → offer. 5-yr Class 1 fee links posted on site.',
        rating: 4.3, ratingSource: 'Orbis Group',
        reviewPros: 'Sister campus to TOS 1 with identical E-PTA governance and K–12 CBSE pathway.',
        reviewCons: 'Exact Class 1 PDF figures not indexed publicly—download directly from portal.',
        tags: ['sports', 'arts'],
        feeProgression: [
          ['Pre-Primary 2026–27', '₹50K adm + ₹57,264–₹1,05,395/yr'],
          ['Class 1–12', 'Published behind direct PDF download']
        ],
        breakdown: [
          ['Class 1 Official PDF', 'Request at school office / official portal']
        ],
        highlights: 'Sister campus to TOS 1 offering full CBSE continuity near Mundhwa–Manjari Rd.',
        sources: [
          { label: 'Official Fee Page', url: 'https://www.theorbisschool.com/mundhwa-pune/cbse-school-fee-structure' }
        ]
      },

      // --- VIMAN NAGAR ---
      {
        id: 'symbiosis-intl', name: 'Symbiosis International School', location: 'Viman Nagar',
        locality: 'Ishanya Campus, Viman Nagar', distance: 6.0, category: 'Private', boards: ['IB', 'IGCSE'],
        website: 'https://www.symbiosisinternationalschool.net/fee-details', feeYear: '2025–26 (Official)', annualFee: 440000, annualFeeDisplay: '₹4,40,000',
        firstYearTotal: 580000, feeLocked: false, refundableDeposit: 50000, str: 30, strText: '30:1',
        busStatus: 'available', busText: 'Yes — 3rd-party bus vendor (transport@sis.ac.in).',
        admissionMode: 'assessment', admissionBadge: 'Test + Interaction',
        admissionCriteria: 'Form → readiness check/written test → parent interaction → doc verification. No lottery/RTE listed.',
        rating: 4.0, ratingSource: 'Justdial (389)',
        reviewPros: 'Full IB continuum + IGCSE, strong university placements, Symbiosis backing, visual arts, theatre & SEN support.',
        reviewCons: 'Harsh Justdial/YellowSlate (2.7/5) complaints cite peer culture/bullying, MYP teacher turnover & cafeteria hygiene.',
        tags: ['sports', 'arts', 'stem'],
        feeProgression: [
          ['EY1 / EYP2 / EYP3', '₹1.95L / ₹1.72L / ₹1.57L/yr'],
          ['PYP 1–5 (Class 1–5)', '₹4,40,000/yr (2×₹2.20L)'],
          ['MYP 1–3 & IGCSE (6–10)', '₹4,70,000/yr (2×₹2.35L)'],
          ['IBDP 1–2 (Class 11–12)', '₹7,70,000/yr (2×₹3.85L)']
        ],
        breakdown: [
          ['Reg + Adm (one-time)', '₹15,000 + ₹75,000'],
          ['Security Deposit (refundable)', '₹50,000'],
          ['PYP-1 Tuition + Term', '₹3,77,200 + ₹62,800 = ₹4,40,000/yr']
        ],
        highlights: 'Premier IB/IGCSE campus with strong global university counseling & half-fee SEN track.',
        sources: [
          { label: 'Official Fee Page', url: 'https://www.symbiosisinternationalschool.net/fee-details' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Symbiosis-International-School-Lunkad-Goldcoast-Viman-Nagar/020PXX20-XX20-170901131522-G7V8_BZDET/reviews' }
        ]
      },
      {
        id: 'afs-viman-nagar', name: 'Air Force School, Viman Nagar', location: 'Viman Nagar',
        locality: '213, Air Force Campus, Viman Nagar', distance: 6.1, category: 'Defence', boards: ['CBSE'],
        website: 'https://www.airforceschoolpune.ac.in/', feeYear: '2026–27 (Official)', annualFee: 52292, annualFeeDisplay: '₹35.6K–₹52.3K',
        firstYearTotal: 59862, feeLocked: false, refundableDeposit: 3785, str: 23, strText: '23:1',
        busStatus: 'unverified', busText: 'No official Kharadi bus route verified online.',
        admissionMode: 'priority', admissionBadge: 'IAF Priority I–II',
        admissionCriteria: 'Education Code Priorities I–V. Historically Class I restricted to Priority I & II (Serving IAF/AFS/MES staff) unless vacant. Forms open Jan–Feb.',
        rating: 4.2, ratingSource: 'Justdial (321)',
        reviewPros: 'Ultra-affordable CBSE school with strong discipline, STR 23:1, convenient 17-min Nagar Rd drive.',
        reviewCons: 'Recent r/pune (Aug 2026) calls it an "ok option, academically not so great record"; tough civilian entry.',
        tags: ['sports'],
        feeProgression: [
          ['I–V (Off / Airmen / Civ)', '₹43,730 / ₹40,949 / ₹52,292/yr'],
          ['VI–VII (Off / Civ)', '₹49,231 / ₹57,698/yr'],
          ['IX–XII Sci (Off / Civ)', '₹57,921 / ₹66,577/yr']
        ],
        breakdown: [
          ['Adm + Ref. Caution (Civilian)', '₹3,785 + ₹3,785 = ₹7,570'],
          ['Annual Charges', '₹5,672 (Dev/Act/Sports/Exam)'],
          ['Monthly Tuition + E-Learn', '₹3,785×12 + ₹100×12 = ₹46,620']
        ],
        highlights: 'Established IAF CBSE campus (code 34034) with high value and discipline.',
        sources: [
          { label: 'Official Fee PDF', url: 'https://www.airforceschoolpune.ac.in/admin/downloads/1461552415fees_new.pdf' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Air-Force-School-Viman-Nagar/020P5021746_BZDET' }
        ]
      },
      {
        id: 'rosary-viman-nagar', name: 'The Rosary School', location: 'Viman Nagar',
        locality: 'Viman Nagar', distance: 6.0, category: 'Private', boards: ['SSC'],
        website: 'https://therosaryschool.com/', feeYear: '2026–27', annualFee: 53400, annualFeeDisplay: '₹45K–₹53.4K',
        firstYearTotal: 62850, feeLocked: false, refundableDeposit: 7050, str: 20, strText: '20:1',
        busStatus: 'available', busText: 'Est. ₹15,000/yr listed on SchoolsUniverse (verify routes).',
        admissionMode: 'fcfs', admissionBadge: 'Enquiry Form',
        admissionCriteria: 'Enquiry form on new management website; no Class 1 lottery/minority policy published.',
        rating: 4.2, ratingSource: 'Google (255)',
        reviewPros: 'Shift toward interactive/conceptual learning, language & logic focus, affordable neighborhood option.',
        reviewCons: 'Currently under "New Management"—verify faculty stability, fee transparency & board affiliation in person.',
        tags: ['lowstr'],
        feeProgression: [
          ['Base Estimate (SchoolsUniverse)', '₹53,400/yr (exact Class 1–12 not published)']
        ],
        breakdown: [
          ['App + Adm + Security', '₹400 + ₹2,000 + ₹7,050'],
          ['Annual Fee', '₹45,000 – ₹53,400 / yr']
        ],
        highlights: 'Long-standing neighborhood school in Viman Nagar with low STR (20:1).',
        sources: [
          { label: 'Official Site', url: 'https://therosaryschool.com/' },
          { label: 'SchoolsUniverse', url: 'https://www.schoolsuniverse.com/school/the-rosary-school-pune' }
        ]
      },
      {
        id: 'hind-english-viman', name: 'Hind English Medium School', location: 'Viman Nagar',
        locality: 'Clover Park, Viman Nagar', distance: 6.0, category: 'Private', boards: ['CBSE'],
        website: 'https://myschoolscout.in/schools-in/viman-nagar-pune', feeYear: '2026 est.', annualFee: 58250, annualFeeDisplay: '₹31.5K–₹85K',
        firstYearTotal: 58250, feeLocked: false, refundableDeposit: 0, str: 20, strText: '20:1',
        busStatus: 'unverified', busText: 'Not verified online.',
        admissionMode: 'fcfs', admissionBadge: 'Contact Office',
        admissionCriteria: 'No public lottery/admission circular found online; verify directly.',
        rating: 4.0, ratingSource: 'SchoolScout',
        reviewPros: 'Co-ed Nursery–12 CBSE, CCTV, play area, indoor sports, STR 20:1.',
        reviewCons: 'Limited online fee transparency & official site details.',
        tags: ['lowstr', 'sports'],
        feeProgression: [['Overall Range', '₹43K–₹85K/yr (SchoolScout)']],
        breakdown: [['Indicative Fee', '₹31,500 – ₹85,000 / yr']],
        highlights: 'Moderate-fee CBSE option in Clover Park, Viman Nagar.',
        sources: [{ label: 'SchoolScout', url: 'https://myschoolscout.in/schools-in/viman-nagar-pune' }]
      },

      // --- WADGAON SHERI ---
      {
        id: 'st-arnolds', name: "St. Arnold's Central School", location: 'Wadgaon Sheri',
        locality: 'Adarsh Nagar, Wadgaon Sheri', distance: 6.4, category: 'Private', boards: ['CBSE'],
        website: 'https://arnoldcentralschoolpune.edu.in/', feeYear: '2026–27 (Official)', annualFee: 51500, annualFeeDisplay: '₹51.5K–₹59.6K',
        firstYearTotal: 59600, feeLocked: false, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'unverified', busText: 'Not published on fee page.',
        admissionMode: 'fcfs', admissionBadge: 'Nursery/XI Only',
        admissionCriteria: 'Official notice (Dec 2026): "No Admissions available for any classes as of now." Nursery & XI instructions announced Jan 2027. Direct Class 1 seats rarely open.',
        rating: 4.0, ratingSource: 'Justdial (427)',
        reviewPros: 'Strong discipline culture ("DISCIPLINE ACE" app), very affordable CBSE fees, strong ethics & academics.',
        reviewCons: 'Strict rules & very limited direct Class 1 vacancies outside Nursery progression.',
        tags: [],
        feeProgression: [
          ['Nursery–LKG / UKG', '₹60,500 / ₹49,500/yr'],
          ['Class 1–10', '₹51,500 (Ezyschooling) – ₹59,600/yr (Official)'],
          ['Class 11 / 12', '₹58,500 / ₹53,000/yr']
        ],
        breakdown: [
          ['Official 3 Installments', '₹21,900 (Apr) + ₹19,000 (Aug) + ₹18,700 (Jan) = ₹59,600']
        ],
        highlights: 'Christian SVD-managed CBSE school (Class 1–12) on Nagar Rd corridor.',
        sources: [
          { label: 'Official Site', url: 'https://arnoldcentralschoolpune.edu.in/' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/st-arnolds-central-school-wadgaon-sheri-pune/fees-structure' }
        ]
      },
      {
        id: 'sfds-wadgaon-sheri', name: 'St. Francis De Sales School', location: 'Wadgaon Sheri',
        locality: '5th Mile, Shaanwadi, Wadgaon Sheri', distance: 5.5, category: 'Private', boards: ['SSC'],
        website: 'https://www.sfsschoolpune.in/', feeYear: '2026–27', annualFee: 40000, annualFeeDisplay: '₹40,000',
        firstYearTotal: 40000, feeLocked: false, refundableDeposit: 0, str: 22, strText: '22–40:1',
        busStatus: 'unverified', busText: 'Not verified online.',
        admissionMode: 'priority', admissionBadge: 'Christian Minority',
        admissionCriteria: 'Permanent Unaided Private Christian Minority School (exempt from 25% RTE quota). Shift timings: Primary (I–V) runs 12:40–5:30 pm.',
        rating: 4.3, ratingSource: 'Justdial (144)',
        reviewPros: 'Low fees, convent-style values & discipline, balanced studies & sports.',
        reviewCons: 'Afternoon shift for Primary (I–V); isolated Justdial complaint on waste burning.',
        tags: [],
        feeProgression: [['Nursery – Class 10', '₹40,000/yr flat (est. band ₹40K–₹60K)']],
        breakdown: [['Recurring Annual', '₹40,000 / yr (AcadSetu tuition ₹30K)']],
        highlights: 'Established 1995 convent minority school directly on Nagar Rd.',
        sources: [
          { label: 'Official Site', url: 'https://www.sfsschoolpune.in/' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/St-Francis-De-Sales-School-Near-Panch-Mile-Shaanwadi-Aga-Nagar-Vadgaon-Sheri/020PXX20-XX20-171028072219-C7T9_BZDET' }
        ]
      },
      {
        id: 'orchids-wadgaon', name: 'Orchids The International (Wadgaon Sheri)', location: 'Wadgaon Sheri',
        locality: 'Siddhi Nagar, Wadgaon Sheri', distance: 6.4, category: 'Private', boards: ['CBSE'],
        website: 'https://www.orchidsinternationalschool.com/pune-branches/wadgaon-sheri', feeYear: '2026–27', annualFee: 130000, annualFeeDisplay: '₹82K–₹1.40L',
        firstYearTotal: 141300, feeLocked: false, refundableDeposit: 0, str: 40, strText: '40:1',
        busStatus: 'available', busText: 'Confirm Kharadi route & annual fee directly.',
        admissionMode: 'assessment', admissionBadge: 'Interaction',
        admissionCriteria: 'Enquiry → campus visit → interaction/assessment → doc check. No lottery/RTE listed.',
        rating: 2.8, ratingSource: 'Justdial (21)',
        reviewPros: 'Robotics, coding, chess, astronomy & structured sports modules.',
        reviewCons: 'Low local Justdial rating (2.8/5) vs. peer schools; higher STR (~40:1 listed).',
        tags: ['stem', 'arts'],
        feeProgression: [
          ['Pre-Nursery – UKG (chain)', '₹1,10,000/yr'],
          ['Grade 1–2 (chain)', '₹1,40,000/yr'],
          ['Grade 3–5 / 6–8 / 9–10', '₹1.45L / ₹1.60L / ₹1.80L/yr']
        ],
        breakdown: [['App + Admission', '₹1,300 + ₹10,000'], ['Tuition (Official starting)', '₹10,833/mo+ (~₹1.30L/yr)']],
        highlights: 'Tech-enabled CBSE branch in Wadgaon Sheri.',
        sources: [
          { label: 'Official Site', url: 'https://www.orchidsinternationalschool.com/pune-branches/wadgaon-sheri' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Orchids-The-International-School-Behind-It-Tower-Rakshak-Nagar-Mahadev-Nagar-Vadgaon-Sheri/020PXX20-XX20-220125081649-W2M8_BZDET/reviews' }
        ]
      },

      // --- KALYANI NAGAR ---
      {
        id: 'bishops-kalyani-nagar', name: "The Bishop's Co-Ed School", location: 'Kalyani Nagar',
        locality: 'Kalyani Nagar', distance: 7.8, category: 'Private', boards: ['ICSE'],
        website: 'https://thebishopsschool.org/pd/otherinfo.html', feeYear: 'Indicative', annualFee: 85000, annualFeeDisplay: '~₹80K–₹90K',
        firstYearTotal: 85000, feeLocked: false, refundableDeposit: 0, str: 30, strText: '30:1',
        busStatus: 'available', busText: 'Yes — buses operate (verify Kharadi route & fee).',
        admissionMode: 'priority', admissionBadge: 'Minority / Alumni',
        admissionCriteria: 'Minority unaided institution (no RTE 25% quota); very competitive entry; Playgroup/KG progression.',
        rating: 4.5, ratingSource: 'YellowSlate / Local',
        reviewPros: '1864 Bishop’s Society legacy, stellar academics, soccer, basketball, karate, gymnastics, debate & music.',
        reviewCons: 'Official Class 1 fee PDF not publicly indexed; very hard to secure mid-entry Class 1 seats.',
        tags: ['sports', 'arts'],
        feeProgression: [['Playgroup Ref (2025–26)', '₹80K tuition + ₹15K term + ₹5K adm'], ['Class 1 Est.', '~₹80K–₹90K/yr']],
        breakdown: [['Indicative Annual', '~₹80,000 – ₹90,000 / yr']],
        highlights: 'Iconic ICSE/ISC institution in Kalyani Nagar (est. 2003).',
        sources: [
          { label: 'Official Society Info', url: 'https://thebishopsschool.org/pd/otherinfo.html' },
          { label: 'YellowSlate', url: 'https://yellowslate.com/blog/best-schools-in-viman-nagar-pune' }
        ]
      },
      {
        id: 'lexicon-kalyani-nagar', name: 'The Lexicon Intl (Kalyani Nagar)', location: 'Kalyani Nagar',
        locality: 'Central Avenue, Kalyani Nagar', distance: 7.8, category: 'Private', boards: ['CBSE'],
        website: 'https://myschoolscout.in/school/the-lexicon-international-school-kalyani-nagar-pune/fees-structure', feeYear: '2026–27', annualFee: 166750, annualFeeDisplay: '₹1,66,750',
        firstYearTotal: 196750, feeLocked: false, refundableDeposit: 0, str: 30, strText: '30:1',
        busStatus: 'unverified', busText: 'Not verified online.',
        admissionMode: 'lottery', admissionBadge: 'Minority / Draw',
        admissionCriteria: 'Lexicon group policy typically prioritizes Punjabi linguistic minority (FCFS) with general seats via Lucky Draw; confirm Kalyani Nagar branch notice.',
        rating: 4.3, ratingSource: 'SchoolScout',
        reviewPros: 'Established East Pune CBSE brand, holistic focus, labs & sports.',
        reviewCons: 'Class 1–3 fee is nearly double Classes 4–6 (~₹87K/yr)—confirm fee slab directly.',
        tags: ['sports', 'arts'],
        feeProgression: [['Class 1–3', '₹1,66,750/yr (+₹30K adm)'], ['Class 4–6', '~₹87,000/yr']],
        breakdown: [['Admission (one-time)', '₹30,000'], ['Tuition + Term (Class 1)', '₹1,42,929 + ₹23,821']],
        highlights: 'Central Avenue Kalyani Nagar CBSE campus.',
        sources: [{ label: 'SchoolScout Fees', url: 'https://myschoolscout.in/school/the-lexicon-international-school-kalyani-nagar-pune/fees-structure' }]
      },
      {
        id: 'finland-intl', name: 'Finland International School', location: 'Kalyani Nagar',
        locality: 'Kalyani Nagar', distance: 7.8, category: 'Private', boards: ['IB', 'IGCSE', 'CBSE', 'ICSE'],
        website: 'https://ezyschooling.com/admissions/school-admission-in-kalyani-nagar-pune', feeYear: '2026 est.', annualFee: 343500, annualFeeDisplay: '₹1.70L–₹5.17L',
        firstYearTotal: 343500, feeLocked: false, refundableDeposit: 0, str: 25, strText: '25:1',
        busStatus: 'unverified', busText: 'Not verified online.',
        admissionMode: 'assessment', admissionBadge: 'Interaction',
        admissionCriteria: 'Verify active board affiliation & grade expansion beyond Class 6.',
        rating: 4.2, ratingSource: 'Ezyschooling',
        reviewPros: 'Nordic inquiry-based pedagogy (est. 2022), STR 25:1.',
        reviewCons: 'Newer school currently listed up to Class 6 only; wide unitemized fee band.',
        tags: ['arts'],
        feeProgression: [['Nursery – Class 6', '₹14.17K–₹43.08K/mo']],
        breakdown: [['Monthly Range', '₹14,170 – ₹43,080 / mo']],
        highlights: 'Boutique Nordic-style school in Kalyani Nagar.',
        sources: [{ label: 'Ezyschooling', url: 'https://ezyschooling.com/admissions/school-admission-in-kalyani-nagar-pune' }]
      },
      {
        id: 'nagarvala-day', name: 'Nagarvala Day School', location: 'Kalyani Nagar',
        locality: 'Nilanjali Society, Kalyani Nagar', distance: 7.8, category: 'Private', boards: ['SSC'],
        website: 'https://ezyschooling.com/school/nagarvala-day-school-kalyani-nagar-pune/fees-structure', feeYear: '2026–27', annualFee: 37500, annualFeeDisplay: '₹35K–₹40K',
        firstYearTotal: 37500, feeLocked: false, refundableDeposit: 0, str: 30, strText: '30:1',
        busStatus: 'unverified', busText: 'Not verified online.',
        admissionMode: 'fcfs', admissionBadge: 'Contact Office',
        admissionCriteria: 'Contact school office directly for Class 1 seat availability.',
        rating: 4.1, ratingSource: 'Edustoke',
        reviewPros: 'Heritage day-cum-boarding school (est. 1947/1968), very affordable.',
        reviewCons: 'SSC board; limited online fee breakdown or bus details.',
        tags: [],
        feeProgression: [['Day School (Class 1)', '₹35K–₹40K/yr'], ['Boarding Option', '₹1,60,000/yr']],
        breakdown: [['Day Tuition', '₹35,000 – ₹40,000 / yr']],
        highlights: 'Established heritage SSC school in Kalyani Nagar.',
        sources: [{ label: 'Ezyschooling', url: 'https://ezyschooling.com/school/nagarvala-day-school-kalyani-nagar-pune/fees-structure' }]
      },

      // --- MAGARPATTA & HADAPSAR / AMANORA ---
      {
        id: 'vibgyor-magarpatta', name: 'VIBGYOR High, Magarpatta', location: 'Magarpatta',
        locality: 'MP4, Magarpatta City, Hadapsar', distance: 6.0, category: 'Private', boards: ['CBSE', 'ICSE'],
        website: 'https://www.vibgyorhigh.com/school/pune/cbse/magarpatta', feeYear: '2026–27', annualFee: 264320, annualFeeDisplay: '₹2,64,320',
        firstYearTotal: 280320, feeLocked: false, refundableDeposit: 0, str: 10, strText: '10:1',
        busStatus: 'available', busText: 'Yes — bus available (some parent complaints on pickup safety; verify Kharadi route).',
        admissionMode: 'assessment', admissionBadge: 'Written + Oral Test',
        admissionCriteria: 'Written test + oral test + parent interaction + doc check (no lottery/minority rule). 2027–28 enquiry open Dec 2026.',
        rating: 4.5, ratingSource: 'SchoolScout (2.9 SMK)',
        reviewPros: 'AC smart classrooms, strong security, Sports & Performing Arts (SPA) & Post-School Activities.',
        reviewCons: 'SchoolMyKids 2.9/5 (63 reviews): high fees ("money oriented"), rude admin & transport pickup safety complaints.',
        tags: ['sports', 'lowstr', 'arts'],
        feeProgression: [
          ['Class 1–4', '₹2,64,320/yr (₹22,027/mo)'],
          ['Class 5–7', '₹2,82,576/yr (₹23,548/mo)'],
          ['Class 8–9', '₹3,06,768/yr (₹25,564/mo)']
        ],
        breakdown: [
          ['Admission Fee (one-time)', '₹16,000'],
          ['Class 1–4 Composite', '₹2,64,320 / yr']
        ],
        highlights: '2-acre Magarpatta campus with CBSE & CISCE (MA221) options and SPA focus.',
        sources: [
          { label: 'Official Site', url: 'https://www.vibgyorhigh.com/school/pune/cbse/magarpatta' },
          { label: 'Ezyschooling', url: 'https://ezyschooling.com/school/vibgyor-high-school-magarpatta-city-pune/fees-structure' },
          { label: 'SchoolMyKids Reviews', url: 'https://www.schoolmykids.com/school/vibgyor-high-magarpatta-pune-pune-maharashtra-india-s10011798' }
        ]
      },
      {
        id: 'knowledge-habitat', name: 'The Knowledge Habitat (HDFC School)', location: 'Magarpatta',
        locality: 'Behind Kalyan Jewellers, Magarpatta / Hadapsar', distance: 6.0, category: 'Private', boards: ['CBSE'],
        website: 'https://theknowledgehabitat.com/schools/pune/admission', feeYear: '2025–28 (Official)', annualFee: 193760, annualFeeDisplay: '₹1,93,760',
        firstYearTotal: 347400, feeLocked: false, refundableDeposit: 50000, str: 14, strText: '14:1',
        busStatus: 'available', busText: 'Yes — Surakshit Vaahan Policy compliant buses.',
        admissionMode: 'assessment', admissionBadge: 'Assess. + RTE',
        admissionCriteria: 'EOI → Reg ₹1,500 → application → interaction/assessment → offer. Age: 6 yrs as on 30 Sep. Explicitly admits under RTE Act & SEN inclusive.',
        rating: 4.0, ratingSource: 'Justdial (122)',
        reviewPros: 'Well-trained teachers, Microsoft Showcase digital campus, strong extracurriculars, low STR (14:1).',
        reviewCons: 'Steep 2027–28 one-time upfront fees (~₹88.5K non-ref + ₹50K refundable deposit + 1 mo tuition).',
        tags: ['sports', 'lowstr', 'stem', 'arts'],
        feeProgression: [
          ['Gr I (2025–26)', '₹13,840/mo + 2×₹27,680 term'],
          ['Gr II (2026–27)', '₹15,090/mo'],
          ['Gr III (2027–28)', '₹16,450/mo'],
          ['Gr IV (2028–29)', '₹17,930/mo'],
          ['Gr V (2029–30)', '₹19,540/mo'],
          ['XI–XII Comm / Sci', '₹17,540 / ₹18,130/mo']
        ],
        breakdown: [
          ['2027–28 One-Time (Gr 1–12)', 'Reg ₹1.5K + Facilities ₹50,780 + Co-curr ₹36,280 + 1 mo tuition'],
          ['Security Deposit (refundable)', '₹50,000']
        ],
        highlights: '3+ acre green campus under Shiv Nadar Foundation stewardship; Nursery–12 CBSE.',
        sources: [
          { label: 'Official Site', url: 'https://theknowledgehabitat.com/schools/pune/admission' },
          { label: 'Legacy Fee Schedule', url: 'https://www.thehdfcschool.com/pune/admission-process.html' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/The-HDFC-School-Behind-Kalyan-Jewellers-Hadapsar/020PXX20-XX20-170110081609-S2H4_BZDET/reviews' }
        ]
      },
      {
        id: 'mentor-magarpatta', name: 'Mentor International School', location: 'Magarpatta',
        locality: 'Near West Gate, MP5, Magarpatta City', distance: 6.0, category: 'Private', boards: ['CBSE'],
        website: 'https://www.mentorinternationalschool.com/', feeYear: '2026–27', annualFee: 80750, annualFeeDisplay: '₹71.5K–₹90K',
        firstYearTotal: 81500, feeLocked: false, refundableDeposit: 0, str: 22, strText: '22–40:1',
        busStatus: 'available', busText: 'GPS-tracked transport (minor transport issues noted in reviews).',
        admissionMode: 'fcfs', admissionBadge: 'FCFS + Assess.',
        admissionCriteria: 'FCFS after eligibility & readiness assessment + campus tour. Form fee ₹1,000. Govt. of Maharashtra age norms.',
        rating: 4.3, ratingSource: 'Justdial (274)',
        reviewPros: 'GPS transport, approachable principal/management, BVG housekeeping cleanliness.',
        reviewCons: 'Fee brochure gated behind enquiry; occasional washroom/transport complaints.',
        tags: ['lowstr'],
        feeProgression: [['Class 1 (UniApply / SU)', '₹71,500 – ₹90,000/yr (full PDF gated)']],
        breakdown: [['Form + Adm (est.)', '₹1,000 + ₹10,000'], ['Class 1 Recurring', '₹71,500 – ₹90,000 / yr']],
        highlights: 'Est. 2018 inside Magarpatta City; CBSE affil. 1131255.',
        sources: [
          { label: 'Official Site', url: 'https://www.mentorinternationalschool.com/admission/' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Mentor-International-School-Near-West-Gate-Magarpatta-City-hadapsar/020PXX20-XX20-180521095029-Y8J8_BZDET/reviews' }
        ]
      },
      {
        id: 'billabong-hadapsar', name: 'Billabong High International', location: 'Hadapsar',
        locality: 'Amanora / Malwadi Rd, Hadapsar', distance: 6.5, category: 'Private', boards: ['CBSE', 'IGCSE'],
        website: 'https://www.billabonghighschool.com/cbse-school-amanora-hadapsar-pune/admissions/', feeYear: 'Official PDF', annualFee: 202000, annualFeeDisplay: '₹2,02,000',
        firstYearTotal: 223500, feeLocked: false, refundableDeposit: 0, str: 22, strText: '22:1',
        busStatus: 'available', busText: 'Yes — billed extra (not on FeeCard PDF).',
        admissionMode: 'assessment', admissionBadge: 'Skill Assess.',
        admissionCriteria: 'Counsellor interaction → form → docs → Skill Assessment (aptitude & grade fitment) → orientation.',
        rating: 4.5, ratingSource: 'YellowSlate (101)',
        reviewPros: 'Strong extracurriculars, holistic experiential pedagogy, CBSE + Cambridge/CAIE tracks.',
        reviewCons: 'Higher tuition vs. peer CBSE schools; exact session year omitted on FeeCard PDF.',
        tags: ['lowstr', 'arts', 'sports'],
        feeProgression: [
          ['Grade 1–4 (CBSE)', '₹2,02,000/yr (Q1 ₹80.8K; Q2–Q4 ₹40.4K)'],
          ['Grade 5–8 (CBSE)', '₹2,15,600/yr'],
          ['Grade 9–10 (CBSE)', '₹2,28,300/yr']
        ],
        breakdown: [['Form + Admission', '₹1,500 + ₹20,000'], ['Grade 1–4 Annual', '₹2,02,000 / yr (incl. ₹50 PTA)']],
        highlights: 'Experiential CBSE (Gr 1–12) & Cambridge/CAIE (Gr 5–A Levels) campus near Amanora.',
        sources: [
          { label: 'Official Site', url: 'https://www.billabonghighschool.com/cbse-school-amanora-hadapsar-pune/admissions/' },
          { label: 'Official FeeCard PDF', url: 'https://www.billabonghighschool.com/docs/hadapsar/FeeCard.pdf' },
          { label: 'YellowSlate Reviews', url: 'https://yellowslate.com/pune/billabong-high-international-school-hadapsar-reviews' }
        ]
      },
      {
        id: 'giis-hadapsar', name: 'Global Indian International School', location: 'Hadapsar',
        locality: 'Leisure Town, Sade Satra Nali, Hadapsar', distance: 6.5, category: 'Private', boards: ['CBSE'],
        website: 'https://globalindianschool.org/pune/hadapsar/', feeYear: 'Official myGIIS', annualFee: 122472, annualFeeDisplay: '₹1,22,472',
        firstYearTotal: 198772, feeLocked: false, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'available', busText: 'Yes — published zone slabs: ₹1,675–₹4,525/mo. Confirm Kharadi zone.',
        admissionMode: 'assessment', admissionBadge: 'Interactive',
        admissionCriteria: 'Enquiry → tour → counsellor interaction. Age: Class 1 = 6–7 yrs. 10% sibling tuition discount.',
        rating: 4.0, ratingSource: 'Listing (sparse)',
        reviewPros: 'Global Schools Group, SMART classrooms, published monthly bus slabs, scholarships.',
        reviewCons: 'Few verified public parent review counts; ₹24K deposit listed non-refundable (verify directly).',
        tags: ['stem', 'arts'],
        feeProgression: [
          ['Std 1 (3 terms/yr)', '₹40,824/term (~₹1,22,472/yr)'],
          ['Std 2 / 3 / 4 / 5', '₹41,472 / ₹41,580 / ₹41,688 / ₹41,796/term'],
          ['Std 6 / 7', '₹47,412 / ₹47,844/term (~₹1.42L–₹1.44L/yr)']
        ],
        breakdown: [
          ['One-Time (myGIIS)', 'Reg ₹2K + Adm ₹50.3K + Deposit ₹24K (flagged non-ref)'],
          ['Std 1 Recurring', '₹1,22,472 / yr']
        ],
        highlights: 'Only school in this radius with transparent official monthly bus slabs.',
        sources: [
          { label: 'Official Site', url: 'https://globalindianschool.org/pune/hadapsar/' },
          { label: 'Official myGIIS Fees', url: 'https://mygiis.org/GIISStudentcontract/FeesStructure.aspx?Campus=Pun4u1yv&show=E' }
        ]
      },
      {
        id: 'amanora-hadapsar', name: 'Amanora School', location: 'Hadapsar',
        locality: 'Amanora Park Town, Hadapsar', distance: 6.5, category: 'Private', boards: ['CBSE'],
        website: 'https://www.amanoraschool.edu.in/admission', feeYear: '2025–26 (Official)', annualFee: 115000, annualFeeDisplay: '₹1,15,000',
        firstYearTotal: 124600, feeLocked: false, refundableDeposit: 0, str: 20, strText: '20:1',
        busStatus: 'available', busText: 'Yes — buses operate (confirm Kharadi stop & slab).',
        admissionMode: 'fcfs', admissionBadge: 'FCFS',
        admissionCriteria: 'Official Circular CIR/26: FCFS basis; deadline Oct 6. Age: Class I = 5y 5m as on Jun 1. Student + parent interaction (no written test).',
        rating: 4.2, ratingSource: 'Edustoke (4.0 Ezy)',
        reviewPros: 'Clean solar green campus, smartboards, friendly primary teachers, international exposure, STR 20:1.',
        reviewCons: 'Complaints of dismissive admission desk, overcrowded feel, weak 11–12th academics & historic 2018 fee dispute.',
        tags: ['lowstr', 'sports', 'daycare'],
        feeProgression: [
          ['Grade 1 (Official)', '₹1,15,000/yr'],
          ['Grades 2–4', '₹1.09L – ₹1.10L/yr'],
          ['Grades 5–8', '₹1.11L – ₹1.12L/yr'],
          ['Grades 9–10', '₹1.07L – ₹1.08L/yr'],
          ['XI–XII Sci / Comm-Hum', '₹1,24,890 / ₹1,11,090/yr']
        ],
        breakdown: [['Reg + Adm (Ezyschooling)', '₹2,000 + ₹7,600'], ['Grade 1 Tuition', '₹1,15,000 / yr']],
        highlights: 'Ryan-managed 3,000+ student green campus inside Amanora Park Town with daycare & meals.',
        sources: [
          { label: 'Official Site', url: 'https://www.amanoraschool.edu.in/admission' },
          { label: 'Official Fee PDF', url: 'https://www.amanoraschool.edu.in/public/uploads/disclosure/C1.%20Fee%20Structure.pdf' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Amanora-School-Village-Sade-Satara-Nali-Hadapsar-Kharadi-Bypass-Hadapsar/020PXX20-XX20-101229075028-G7X4_BZDET/reviews' }
        ]
      },
      {
        id: 'wisdom-world-hadapsar', name: 'Wisdom World School', location: 'Hadapsar',
        locality: 'Ramchandra Sakure Marg, Hadapsar', distance: 6.5, category: 'Private', boards: ['ICSE'],
        website: 'https://www.wisdomworldschool.in/Hadapsar/school-admission-process.php', feeYear: '2026 est.', annualFee: 110000, annualFeeDisplay: '~₹1,10,000',
        firstYearTotal: 150000, feeLocked: false, refundableDeposit: 15000, str: 40, strText: '40:1',
        busStatus: 'available', busText: 'Yes — GPS bus tracking (~₹18K/yr est. on Edustoke).',
        admissionMode: 'assessment', admissionBadge: 'Principal Int.',
        admissionCriteria: 'Forms open Oct 6. Online form → mandatory printed office submission (₹1,500 fee) → Principal interaction → email shortlist.',
        rating: 4.3, ratingSource: 'SchoolScout',
        reviewPros: 'Organized principal, positive balanced environment, robotics/labs, skating & taekwondo.',
        reviewCons: '40:1 STR; complaints about non-refundable admission charges and perceived bias.',
        tags: ['sports', 'stem', 'daycare'],
        feeProgression: [['Indicative (Edustoke)', '~₹1,10,000/yr + ₹25K adm + ₹15K sec + ₹18K bus']],
        breakdown: [['Processing Fee', '₹1,500'], ['Est. Recurring', '~₹1,10,000 / yr']],
        highlights: 'Permanent ICSE affiliation (2022), Pre-Nursery–Class 10.',
        sources: [
          { label: 'Official Site', url: 'https://www.wisdomworldschool.in/Hadapsar/school-admission-process.php' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Wisdom-World-School-Near-Dsk-Toyoto-Showroom-Ramchandra-Sakure-Marg-Hadapsar/020PXX20-XX20-150123115740-P5A1_BZDET/reviews' }
        ]
      },
      {
        id: 'podar-hadapsar', name: 'Podar International School (Hadapsar)', location: 'Hadapsar',
        locality: 'Kalepadal, Hadapsar', distance: 6.5, category: 'Private', boards: ['CBSE'],
        website: 'https://www.podareducation.org/school/hadapsar/fee-structure-hadapsar', feeYear: '2025–26', annualFee: 137920, annualFeeDisplay: '₹1,37,920',
        firstYearTotal: 146540, feeLocked: false, refundableDeposit: 0, str: 30, strText: '30:1',
        busStatus: 'unverified', busText: 'Not verified online.',
        admissionMode: 'fcfs', admissionBadge: 'FCFS',
        admissionCriteria: 'FCFS (confirmed upon document check + 1st-term fee). 5% off full-year payment & GrayQuest 0% EMI.',
        rating: 4.7, ratingSource: 'Google (151)',
        reviewPros: 'Caring teachers, smartboards, security, strong parent satisfaction (4.6/5 on 164 Justdial reviews).',
        reviewCons: 'Extra fees for sports/events, frequent monthly testing & bureaucratic PTMs. Much costlier than Podar Upper Kharadi.',
        tags: ['stem'],
        feeProgression: [['Class 1–4', '₹1,37,920/yr (+₹8,620 adm)'], ['Class 5', '₹1,37,920/yr (+₹9,190 adm)']],
        breakdown: [['Admission (one-time)', '₹8,620'], ['Quarterly Fee (Class 1–4)', '₹34,480 × 4 = ₹1,37,920']],
        highlights: 'CBSE est. 2022 (affil. 1131517), Nursery–Class 10.',
        sources: [
          { label: 'Official Fees Page', url: 'https://www.podareducation.org/school/hadapsar/fee-structure-hadapsar' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Podar-International-School-Near-Navratna-Exotica-Opposite-Mayur-Geminus-Ganesh-Colony-Kalepadal-Hadapsar/020PXX20-XX20-221222125925-V5Z9_BZDET/reviews' }
        ]
      },
      {
        id: 'pawar-public-amanora', name: 'Pawar Public School', location: 'Hadapsar',
        locality: 'Amanora Park Town, Hadapsar', distance: 6.5, category: 'Private', boards: ['ICSE'],
        website: 'https://pawarpublicschool.com/hadapsar/', feeYear: '2027–28 (Nur ref)', annualFee: 90890, annualFeeDisplay: '₹90,890 (Nur ref)',
        firstYearTotal: 208390, feeLocked: false, refundableDeposit: 80000, str: 22, strText: '22:1',
        busStatus: 'unverified', busText: 'Not verified online.',
        admissionMode: 'lottery', admissionBadge: 'Lottery System',
        admissionCriteria: 'Confirmed lottery system (e.g. Nursery Nov 17–19 forms → Nov 30 lottery draw). Strict DOB cutoff; Class 1 filled mostly via Sr. KG progression unless vacant.',
        rating: 4.3, ratingSource: 'Justdial (554)',
        reviewPros: 'Strong ICSE board results (~90% avg), caring interactive teachers, structured syllabus, STR 22:1.',
        reviewCons: 'Strict DD-only payment + ₹80K refundable caution deposit; occasional communication/transparency complaints.',
        tags: ['lowstr', 'sports'],
        feeProgression: [
          ['Nursery 2027–28 (Official)', '₹90,890/yr (revised every 2 yrs)'],
          ['Gr 1–10 (SchoolsUniverse est.)', '₹6K/mo rising to ₹10K/mo']
        ],
        breakdown: [
          ['Form + Adm + Infra (Nur ref)', '₹2,500 + ₹20,000 + ₹15,000'],
          ['Caution Money (refundable)', '₹80,000 (DD only)']
        ],
        highlights: 'Sought-after CISCE/ICSE school (MA128, est. 2013) inside Amanora Park Town.',
        sources: [
          { label: 'Official Site', url: 'https://pawarpublicschool.com/hadapsar/' },
          { label: 'Lottery PDF', url: 'https://pawarpublicschool.com/hadapsar/images/pdffiles/Lottery_1_-_Nursery_Admission_2027-2028.pdf' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Pawar-Public-School-Hadapsar/020P1227162436R3Q2H3_BZDET/reviews' }
        ]
      },
      {
        id: 'lexicon-hadapsar', name: 'The Lexicon School, Hadapsar', location: 'Hadapsar',
        locality: 'Near SP Infocity, Saswad Rd, Hadapsar', distance: 6.5, category: 'Private', boards: ['CBSE'],
        website: 'https://hadapsar.lexiconedu.in/admission-policy/', feeYear: '2026–27 (Official)', annualFee: 63113, annualFeeDisplay: '₹63,113',
        firstYearTotal: 83113, feeLocked: false, refundableDeposit: 0, str: 40, strText: '40:1',
        busStatus: 'unverified', busText: 'Not listed on official fee PDF.',
        admissionMode: 'lottery', admissionBadge: 'Minority + Draw',
        admissionCriteria: 'Punjabi Linguistic Minority priority (FCFS); general applicants via Lucky Draw. Age (Class 1): 6 to <7 yrs as on 31 Dec.',
        rating: 4.8, ratingSource: 'Google (362)',
        reviewPros: 'Cooperative teachers, C2B stage-confidence program, active sports/exhibitions, 4.5/5 Justdial (602).',
        reviewCons: 'Isolated complaints of senior-junior bullying, strictness & pushing C2B for Google ratings.',
        tags: ['sports'],
        feeProgression: [
          ['Nursery', '₹69,000/yr (+₹10K adm)'],
          ['Class 1', '₹63,113/yr (+₹20K adm)'],
          ['Class 10', '₹59,913/yr (+₹30K adm)']
        ],
        breakdown: [['Admission (Class I–IX)', '₹20,000'], ['Tuition + Term (Class I)', '₹54,097 + ₹9,016 = ₹63,113']],
        highlights: 'Est. 2012, Pre-Nursery–12 CBSE, strong parent rating.',
        sources: [
          { label: 'Official Policy', url: 'https://hadapsar.lexiconedu.in/admission-policy/' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/The-Lexicon-School-Near-Sp-Infocity-Flying-Club-Tukai-Darshan/020PXX20-XX20-120511121302-S5S7_BZDET/reviews' }
        ]
      },
      {
        id: 'narayana-hadapsar', name: 'Narayana e-Techno School', location: 'Hadapsar',
        locality: 'Amanora / Hadapsar', distance: 6.5, category: 'Private', boards: ['CBSE'],
        website: 'https://branches.narayanaschools.in/narayana-school/education-in-pune/education-in-hadapsar/narayana-etechno-school-in-hadapsar-pune--hZPrCy/products/narayana-schools-in-Hadapsar-Pune-fees-%26-facilities', feeYear: 'Unpublished', annualFee: null, annualFeeDisplay: 'Enquire',
        firstYearTotal: null, feeLocked: false, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'unverified', busText: 'Confirm routes directly with branch.',
        admissionMode: 'assessment', admissionBadge: 'Enquiry',
        admissionCriteria: 'Competitive-exam oriented (eChamps/eTechno/JEE-NEET); verify Class 1 entry criteria at branch.',
        rating: 4.5, ratingSource: 'Justdial (123)',
        reviewPros: '4.6/5 branch rating (96), strong competitive-exam & Olympiad focus.',
        reviewCons: 'Fees not published online; heavily academic/exam-driven approach may be intense for young kids.',
        tags: ['stem'],
        feeProgression: [['Class 1–12', 'Not published online']],
        breakdown: [['Fee Sheet', 'Obtain directly from Hadapsar/Amanora branch']],
        highlights: 'Nursery–Class 12 CBSE with Olympiad & STEM foundation.',
        sources: [{ label: 'Official Branch Page', url: 'https://branches.narayanaschools.in/narayana-school/education-in-pune/education-in-hadapsar/narayana-etechno-school-in-hadapsar-pune--hZPrCy/products/narayana-schools-in-Hadapsar-Pune-fees-%26-facilities' }]
      },
      {
        id: 'sadhana-hadapsar', name: 'Sadhana English Medium School', location: 'Hadapsar',
        locality: 'Malwadi, Hadapsar', distance: 6.5, category: 'Private', boards: ['SSC', 'CBSE'],
        website: 'https://ezyschooling.com/school/sadhana-english-medium-school-hadapsar-pune', feeYear: '2026–27', annualFee: 32000, annualFeeDisplay: '₹32,000',
        firstYearTotal: 32000, feeLocked: false, refundableDeposit: 0, str: 30, strText: '30:1',
        busStatus: 'unverified', busText: 'Not verified online.',
        admissionMode: 'fcfs', admissionBadge: 'Opens Mar',
        admissionCriteria: 'Admissions listed opening in March; no official website or lottery notice verified.',
        rating: 4.2, ratingSource: 'Google (218)',
        reviewPros: 'Very affordable (est. 1994), caring foundational-years teachers.',
        reviewCons: 'Rude admin when seats full, poor homework/WhatsApp communication complaints.',
        tags: [],
        feeProgression: [['Nursery–UKG', '₹28,000/yr'], ['Class 1–5', '₹32,000/yr'], ['Class 6–8 / 9–10', '₹35,000 / ₹38,000/yr']],
        breakdown: [['Class 1–5 Recurring', '₹32,000 / yr (₹2,667/mo)']],
        highlights: 'Low-fee neighborhood school in Malwadi, Hadapsar.',
        sources: [{ label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/Sadhana-English-Medium-School-Near-Sane-Guru-Ji-Hospital-Malwadi-Hadapsar/020P1219829755F1P1P2_BZDET/reviews' }]
      },

      // --- MANJARI ---
      {
        id: 'kalyani-manjari', name: 'The Kalyani School', location: 'Manjari',
        locality: 'Manjari Budruk (near Hadapsar)', distance: 7.5, category: 'Private', boards: ['CBSE'],
        website: 'https://www.thekalyanischool.com/assets/pdf/mandatory/Fee-Structure2026-27.pdf', feeYear: '2026–27 (Official)', annualFee: 230000, annualFeeDisplay: '₹2,30,000',
        firstYearTotal: 303000, feeLocked: false, refundableDeposit: 70000, str: 20, strText: '20:1',
        busStatus: 'available', busText: 'Yes — confirm Kharadi route & slab.',
        admissionMode: 'assessment', admissionBadge: 'Official Form',
        admissionCriteria: 'Verify exact Class 1 interaction/lottery guidelines directly via official site.',
        rating: 4.4, ratingSource: 'Local CBSE',
        reviewPros: 'Spacious 22,350 sq m campus (est. 2015), popular premium CBSE school near Hadapsar/Manjari.',
        reviewCons: 'High fee + ₹70K refundable caution deposit; Manjari–Kharadi peak traffic.',
        tags: ['sports', 'lowstr', 'arts'],
        feeProgression: [['2026–27 Official PDF', '₹2,30,000/yr (₹57,500/qtr)'], ['Class 10 (Careers360)', '₹2,31,600/yr']],
        breakdown: [['Reg + Ref. Caution', '₹3,000 + ₹70,000'], ['Annual Tuition', '₹2,30,000 / yr']],
        highlights: 'LKG–Class 12 premium CBSE campus on 22,350 sq m land.',
        sources: [{ label: 'Official Fee PDF', url: 'https://www.thekalyanischool.com/assets/pdf/mandatory/Fee-Structure2026-27.pdf' }]
      },

      // --- TINGRE NAGAR & LOHEGAON (INCL. KVs) ---
      {
        id: 'pune-intl-tingre', name: 'Pune International School', location: 'Tingre Nagar',
        locality: 'Vidyanagar, Tingre Nagar', distance: 8.0, category: 'Private', boards: ['CBSE'],
        website: 'https://www.puneinternationalschool.in/school_fee_structure.php', feeYear: '2026–27 (Locked)', annualFee: 56500, annualFeeDisplay: '₹56,500',
        firstYearTotal: 56500, feeLocked: true, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'available', busText: 'Yes — transport available (confirm Kharadi stop).',
        admissionMode: 'fcfs', admissionBadge: 'Fee Locked 29–30',
        admissionCriteria: 'Govt/minority concessions available; confirm Class 1 form window.',
        rating: 4.1, ratingSource: 'UniApply',
        reviewPros: 'Official fee lock through AY 2029–30 — huge predictability for 2028–29 planning.',
        reviewCons: 'One-time admission fee & bus stops not listed online.',
        tags: ['stem'],
        feeProgression: [['Std 1–4 (locked till 2029–30)', '₹56,500/yr']],
        breakdown: [['Tuition + Terms + Comp + Misc', '₹45,500 + ₹6,000 + ₹4,000 + ₹1,000 = ₹56,500']],
        highlights: 'Nursery–Class 12 CBSE continuity with locked fee schedule.',
        sources: [{ label: 'Official Fee Page', url: 'https://www.puneinternationalschool.in/school_fee_structure.php' }]
      },
      {
        id: 'kv2-afs', name: 'PM SHRI KV No. 2 (AFS Lohegaon)', location: 'Lohegaon',
        locality: 'Burma Shell, Lohegaon Rd (near Airport)', distance: 8.0, category: 'KV', boards: ['CBSE'],
        website: 'https://no2puneafs.kvs.ac.in/en/fee-structure/', feeYear: '2026–27 (Official)', annualFee: 6000, annualFeeDisplay: '₹6,000/yr',
        firstYearTotal: 6025, feeLocked: false, refundableDeposit: 0, str: 40, strText: '40:1',
        busStatus: 'unverified', busText: 'No official KV bus; private vans/autos only.',
        admissionMode: 'priority', admissionBadge: 'KV Lottery / Priority',
        admissionCriteria: 'KVS guidelines: 25% RTE lottery + SC/ST/OBC-NCL + Priority 1–5 (Cat 1 Central Govt/Defence first). Age: 6 to <8 yrs as on 31 Mar.',
        rating: 4.2, ratingSource: 'Justdial (182)',
        reviewPros: '₹6,000/yr CBSE, established AFS campus, strong academic consistency.',
        reviewCons: 'No school buses; tough entry for private-sector civilians.',
        tags: ['sports'],
        feeProgression: [
          ['Class 1–2', '₹6,000/yr'],
          ['Class 3–8', '₹7,200/yr'],
          ['Class 9–10 (Boys / Girls)', '₹9,600 / ₹7,200/yr'],
          ['Class 11–12 Sci (Boys / Girls)', '₹12,000–₹12,600 / ₹7,200–₹7,800/yr']
        ],
        breakdown: [['Admission (one-time)', '₹25'], ['VVN (Class 1)', '₹500 / mo (₹6,000/yr)']],
        highlights: 'KV Code 1224; CBSE affil. 1100031; 22 min drive from Evolvus.',
        sources: [{ label: 'Official Fee Page', url: 'https://no2puneafs.kvs.ac.in/en/fee-structure/' }]
      },
      {
        id: 'kv1-afs', name: 'PM SHRI KV No. 1 (AFS Lohegaon)', location: 'Lohegaon',
        locality: 'Air Force Station, Lohegaon Rd', distance: 8.2, category: 'KV', boards: ['CBSE'],
        website: 'https://no1afspune.kvs.ac.in/en/', feeYear: '2026–27 (Official)', annualFee: 6000, annualFeeDisplay: '₹6,000/yr',
        firstYearTotal: 6025, feeLocked: false, refundableDeposit: 0, str: 40, strText: '40:1',
        busStatus: 'unverified', busText: 'No official KV bus; private vans/autos only.',
        admissionMode: 'priority', admissionBadge: 'KV Lottery / Priority',
        admissionCriteria: 'KVS guidelines: 25% RTE lottery + SC/ST/OBC-NCL + Priority 1–5. Age: 6 to <8 yrs as on 31 Mar.',
        rating: 4.3, ratingSource: 'KVS Flagship',
        reviewPros: 'Oldest AFS Lohegaon KV (affil. 1100010), ₹6,000/yr, strong CBSE standards.',
        reviewCons: 'Ignore erroneous Ezyschooling fees; tough entry for Cat 5 civilians.',
        tags: ['sports'],
        feeProgression: [['Class 1–2', '₹6,000/yr'], ['Class 3–8', '₹7,200/yr'], ['Class 11–12 Sci (Boys)', '₹12,000–₹12,600/yr']],
        breakdown: [['Admission (one-time)', '₹25'], ['VVN (Class 1)', '₹500 / mo']],
        highlights: 'KV Code 1223; 21 min drive from Evolvus.',
        sources: [{ label: 'Official Fee Page', url: 'https://no1afspune.kvs.ac.in/en/fee-structure/' }]
      },

      // --- CAMP / YERAWADA (DEFENCE & KV) ---
      {
        id: 'aps-ghorpadi', name: 'Army Public School (APS) Pune', location: 'Camp / Yerawada',
        locality: 'Ghorpadi Lines / Jr. Wing Camp', distance: 7.1, category: 'Defence', boards: ['CBSE'],
        website: 'https://www.uniapply.com/school/army-public-school-ghorpadi-pune/fee-structure/', feeYear: '2026 est.', annualFee: 21589, annualFeeDisplay: '~₹21,589',
        firstYearTotal: 23189, feeLocked: false, refundableDeposit: 0, str: null, strText: 'N/A',
        busStatus: 'unverified', busText: 'Served by School Bus Cell Pune (Ghorpadi/military quarters; Kharadi not listed).',
        admissionMode: 'priority', admissionBadge: 'AWES Priority 1–3',
        admissionCriteria: 'AWES rules: Priority 1 (Serving Army) → 2 (Ex-Army) → 3+ (Defence civilians / others strictly on vacancy). Rare for civilians.',
        rating: 4.1, ratingSource: 'Justdial (358)',
        reviewPros: 'Alumni on r/pune praise it as "one of the best APSs in India for 11th & 12th" with strong discipline.',
        reviewCons: 'Extra-curriculars "only on paper" per alumni; Jr Wing Camp is 9.3 km; verify Ghorpadi Maps "temp closed" pin.',
        tags: ['sports'],
        feeProgression: [
          ['Class 1–5 (UniApply est.)', '₹21,589/yr (₹1,650/mo tuition)'],
          ['Class 6–10', '₹24,619/yr'],
          ['Class 11–12', '₹27,319/yr']
        ],
        breakdown: [['Admission (one-time)', '₹1,600'], ['Tuition (I–V)', '₹1,650 / mo']],
        highlights: 'Premier Army Public School near Southern Command / Ghorpadi.',
        sources: [
          { label: 'UniApply Fees', url: 'https://www.uniapply.com/school/army-public-school-ghorpadi-pune/fee-structure/' },
          { label: 'Reddit Feedback', url: 'https://www.reddit.com/r/pune/comments/14vjl8j/feedback_of_aps_pune/' }
        ]
      },
      {
        id: 'kv-sc', name: 'PM SHRI KV Southern Command', location: 'Camp / Yerawada',
        locality: 'Tarapore Rd, Camp', distance: 8.8, category: 'KV', boards: ['CBSE'],
        website: 'https://scpune.kvs.ac.in/en/fee-structure/', feeYear: '2026–27 (Official)', annualFee: 6000, annualFeeDisplay: '₹6,000/yr',
        firstYearTotal: 6025, feeLocked: false, refundableDeposit: 0, str: 40, strText: '40:1',
        busStatus: 'unverified', busText: 'Served by School Bus Cell Pune (Kharadi not listed).',
        admissionMode: 'priority', admissionBadge: 'KV Lottery / Priority',
        admissionCriteria: 'Uniform KVS Priority 1–5 + 25% RTE lottery. Age: 6 to <8 yrs as on 31 Mar.',
        rating: 4.3, ratingSource: 'KVS Camp',
        reviewPros: '₹6,000/yr CBSE, central Camp heritage campus.',
        reviewCons: '26 min+ peak commute across river/Camp; no Kharadi official bus.',
        tags: ['sports'],
        feeProgression: [['Class 1–2', '₹6,000/yr'], ['Class 3–8', '₹7,200/yr'], ['Class 11–12 Sci (Boys)', '₹12,000–₹12,600/yr']],
        breakdown: [['Admission', '₹25'], ['VVN (Class 1)', '₹500 / mo']],
        highlights: 'PM SHRI KV inside Southern Command Camp area.',
        sources: [{ label: 'Official Fee Page', url: 'https://scpune.kvs.ac.in/en/fee-structure/' }]
      },
      {
        id: 'kv-beg', name: 'PM SHRI KV BEG & Centre', location: 'Camp / Yerawada',
        locality: 'Deccan College Rd, Yerawada', distance: 9.8, category: 'KV', boards: ['CBSE'],
        website: 'https://begpune.kvs.ac.in/en/', feeYear: '2026–27 (Official)', annualFee: 6000, annualFeeDisplay: '₹6,000/yr',
        firstYearTotal: 6025, feeLocked: false, refundableDeposit: 0, str: 40, strText: '40:1',
        busStatus: 'unverified', busText: 'No official Kharadi bus verified.',
        admissionMode: 'priority', admissionBadge: 'KV Lottery / Priority',
        admissionCriteria: 'Uniform KVS Priority 1–5 + 25% RTE lottery. Age: 6 to <8 yrs as on 31 Mar.',
        rating: 4.4, ratingSource: 'KVS Results',
        reviewPros: '100% Class X pass rate (2024–25 & 2025–26), Digital Language Lab, Scouts & Guides, regional medals in Kabaddi/Swimming/Boxing.',
        reviewCons: '9.8 km away (right at edge of 10 km limit); tough Cat 5 civilian entry.',
        tags: ['sports'],
        feeProgression: [['Class 1–2', '₹6,000/yr'], ['Class 3–8', '₹7,200/yr'], ['Class 11–12 Sci (Boys)', '₹12,000–₹12,600/yr']],
        breakdown: [['Admission', '₹25'], ['VVN (Class 1)', '₹500 / mo']],
        highlights: 'KV Code 1227 (affil. 1100009); strong sports & board track record.',
        sources: [{ label: 'Official Fee Page', url: 'https://begpune.kvs.ac.in/en/fee-structure/' }]
      },
      // --- EXTENDED RADIUS (>10 KM, WITH KHARADI / EON / BNY BUS CHECK) ---
      {
        id: 'lexicon-wagholi', name: 'The Lexicon International School, Wagholi', location: 'Wagholi / Kesnand',
        locality: 'Lexicon Estate, Pune–Nagar Hwy, Wagholi', distance: 14.6, category: 'Private', boards: ['CBSE'],
        website: 'https://wagholi.lexiconedu.in/', feeYear: '2026–27 (Official)', annualFee: 88574, annualFeeDisplay: '₹88,574',
        firstYearTotal: 108574, feeLocked: false, refundableDeposit: 0, str: 20, strText: '20:1',
        busStatus: 'kharadi', busText: 'Yes — school buses operate along Nagar Hwy; parent reviews specifically note daily commute from Kharadi (confirm Evolvus/BNY stop).',
        admissionMode: 'assessment', admissionBadge: 'Form + Policy Rules',
        admissionCriteria: 'Nursery–XII CBSE (affil. 1130282). One-time admission fee ₹20,000 for new admissions. Confirm AY 2028–29 draw/interaction rules directly.',
        rating: 4.6, ratingSource: 'Google (280)',
        reviewPros: 'Praised by parents for approachable teachers, experiential learning, monthly "Buzz" updates, and coding from Class 1.',
        reviewCons: 'Heavy Pune–Nagar Highway traffic during peak hours; 14.6 km commute from Central Kharadi.',
        tags: ['sports', 'stem'],
        feeProgression: [
          ['Class 1 (Batch 2026–36)', '₹88,574/yr (Term ₹12,653 + Tuition ₹75,921)'],
          ['Class 1 Year 2 proj.', '₹1,17,139/yr (official schedule)'],
          ['One-time Admission', '₹20,000 (new admission)']
        ],
        breakdown: [
          ['Tuition Fee (Class 1)', '₹75,921 / yr'],
          ['Term Fee (Class 1)', '₹12,653 / yr'],
          ['One-time Admission', '₹20,000']
        ],
        highlights: 'Well-known CBSE flagship on Nagar Hwy (Class 1–4: 9:00 AM–3:00 PM). Strong brand with active Kharadi parent base.',
        sources: [
          { label: 'Official Admission Policy', url: 'https://wagholi.lexiconedu.in/admission-policy/' },
          { label: 'Justdial Reviews', url: 'https://www.justdial.com/Pune/The-Lexicon-International-School-Near-Ivy-Estate-Wagholi/020PK007595_BZDET/reviews' }
        ]
      },
      {
        id: 'sanskriti-wagholi', name: 'Sanskriti School, Wagholi Campus', location: 'Wagholi / Kesnand',
        locality: 'Wagholi, Pune–Nagar Road', distance: 14.5, category: 'Private', boards: ['CBSE'],
        website: 'https://sanskritischoolpune.org/campuses/wagholi/', feeYear: '2026–27 (Est.)', annualFee: 50000, annualFeeDisplay: '₹50,000 – ₹75,204',
        firstYearTotal: 50000, feeLocked: false, refundableDeposit: 0, str: 17, strText: '17:1',
        busStatus: 'available', busText: 'Yes — school buses with live tracking app & female attendant ("Taae") on every bus. Confirm Kharadi / BNY stop.',
        admissionMode: 'assessment', admissionBadge: 'Merit / Vacancy',
        admissionCriteria: '2026–27 seats noted as against cancellation/withdrawal only. Watch Sept–Dec 2027 window for AY 2028–29.',
        rating: 4.5, ratingSource: 'Parent Portals',
        reviewPros: 'Strong board outcomes (100% pass, 35.2% above 90%, 82.3% batch avg), caring teachers, low turnover, large sports ground, daycare 11 AM–6 PM.',
        reviewCons: '14.5 km distance along busy Nagar Road can make morning commute hectic.',
        tags: ['sports', 'low_str', 'holistic', 'daycare'],
        feeProgression: [
          ['Class 1 (Ezyschooling)', '₹50,000/yr (₹4,167/mo)'],
          ['Class 1 (UniApply)', '₹75,204/yr (₹6,267/mo)'],
          ['Higher Grades', 'Confirm official 2027–28 sheet']
        ],
        breakdown: [
          ['Recurring Tuition (Class 1)', '₹50,000 – ₹75,204 / yr'],
          ['Transport / Uniform / Meals', 'Separate (optional daycare extra)']
        ],
        highlights: 'High-value CBSE school (Class I–X: 8:00 AM–2:00 PM Mon–Thu, Fri till 3 PM) praised for values, academics, and attentive bus staff.',
        sources: [
          { label: 'Official Site', url: 'https://sanskritischoolpune.org/campuses/wagholi/' },
          { label: 'Ezyschooling Fees', url: 'https://ezyschooling.com/school/sanskriti-school-wagholi-pune/fees-structure' }
        ]
      },
      {
        id: 'st-marys-camp', name: "St. Mary's School, Camp", location: 'Camp / Yerawada',
        locality: '5B, General Bhagat Marg, Camp', distance: 10.5, category: 'Private', boards: ['ICSE'],
        website: 'https://www.smspune.com/', feeYear: '2025–26 (Est.)', annualFee: 168000, annualFeeDisplay: '₹1,68,000 – ₹2,50,000',
        firstYearTotal: 273600, feeLocked: false, refundableDeposit: 25000, str: 30, strText: '30:1',
        busStatus: 'unverified', busText: 'No direct Kharadi / BNY bus verified — confirm private van/school transport directly.',
        admissionMode: 'assessment', admissionBadge: 'Selective Entry',
        admissionCriteria: 'LKG–XII ICSE/ISC (affil. MA037). Primary entry points: Nursery, Prep (Boys), Std 1 (Girls). Confirm boys Class 1 vacancies.',
        rating: 4.5, ratingSource: 'Legacy ICSE',
        reviewPros: 'Historic Pune ICSE/ISC legacy school, strong academics, discipline, basketball/football, and music/arts.',
        reviewCons: '10.5 km away in Camp; older parent reviews cite competitive admissions and limited transparent communication.',
        tags: ['sports', 'holistic'],
        feeProgression: [
          ['Primary / Secondary (est.)', '₹1,68,000 – ₹2,50,000/yr'],
          ['One-time Admission (est.)', '₹80,000 + ₹25,000 sec.']
        ],
        breakdown: [
          ['Annual Tuition (est.)', '₹1,68,000 – ₹2,50,000 / yr'],
          ['One-time Admission (est.)', '₹80,000'],
          ['Security Deposit (est.)', '₹25,000']
        ],
        highlights: 'Iconic CISCE school in Camp (just over 10 km from Evolvus). Separate boys (7:20 AM–1:25 PM) & girls (7:30 AM–1:55 PM) timings.',
        sources: [
          { label: 'Official Site', url: 'https://www.smspune.com/' },
          { label: 'SchoolsUniverse', url: 'https://www.schoolsuniverse.com/school/st-marys-school-pune' }
        ]
      }
    ];


export const LANGUAGE_OPTIONS = [
  {
    code: 'gu',
    shortLabel: 'ગુ',
    nativeName: 'ગુજરાતી',
    englishName: 'Gujarati',
    description: 'સંપૂર્ણ વેબસાઇટ ગુજરાતીમાં જુઓ',
  },
  {
    code: 'hi',
    shortLabel: 'हि',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    description: 'पूरी वेबसाइट हिन्दी में देखें',
  },
  {
    code: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    englishName: 'English',
    description: 'View the full website in English',
  },
];

export const translations = {
  en: {
    meta: {
      title: 'Deep Eye Hospital - Advanced Cataract & Eye Care Clinic in Becharaji',
    },
    languageModal: {
      badge: 'Welcome to Deep Eye Hospital',
      title: 'Choose Your Preferred Language',
      subtitle: 'Select Gujarati, Hindi, or English to view the entire website in your language. You can change it anytime from the top bar.',
      continueHint: 'Click any language below to continue',
    },
    logo: {
      managedBy: 'Managed by Eye Care Charitable Trust',
      hospitalLine: 'Deep Eye Hospital, Becharaji',
    },
    nav: {
      services: 'Services',
      quiz: 'Vision Quiz',
      reviews: 'Reviews',
      about: 'About',
      contact: 'Hours & Location',
      bookAppointment: 'Book Appointment',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      languageLabel: 'Change language',
      toggleMenu: 'Toggle Navigation Menu',
    },
    common: {
      scrollToTop: 'Scroll to top',
    },
    hero: {
      ratingBadge: 'Top-Rated Eye Care: 4.6 Stars (Google Reviews)',
      titleLine1: 'Restore Clear Vision,',
      titleLine2: 'Renew Your Life',
      descriptionBeforeName: 'Welcome to ',
      hospitalName: 'Deep Eye Hospital',
      descriptionMiddle:
        ' in Becharaji. Our state-of-the-art facility combines advanced diagnostic laser technology with the surgical expertise of our award-winning, ',
      surgeonHighlight: 'Gold Medalist Eye Surgeon',
      descriptionAfter: ' to deliver precise and comfortable vision care.',
      bookAppointment: 'Book Appointment',
      exploreServices: 'Explore Services',
      benefitClean: 'Neat & Clean Clinic',
      benefitSurgeon: 'Gold Medalist Surgeon',
      benefitParking: 'Free Open Lot Parking',
      imageAlt: 'Deep Eye Hospital Clinic',
      galleryAlts: [
        'Sacred silver Ganesha idol at Deep Eye Hospital entrance',
        'Eye examination and consultation room at Deep Eye Hospital',
        'Advanced slit-lamp diagnostic equipment at Deep Eye Hospital',
        'Semi-special patient recovery room at Deep Eye Hospital',
        'Optical eyewear counter and Eye Care reception desk',
        'Ophthalmic micro-surgery in progress at Deep Eye Hospital',
        'Operation theatre corridor and Deep Eye Hospital board',
        'Clean general female ward at Deep Eye Hospital',
      ],
      floatingReviewQuote:
        '"The experience was very delightful... now my friend has zero issues with his eyes."',
      floatingReviewAuthor: '— Mehul Chaudhari',
      goldBadgeTop: 'GOLD',
      goldBadgeBottom: 'Medalist Surgeon',
    },
    stats: {
      items: [
        {
          value: '4.6 Rating',
          label: '9+ Google Reviews',
        },
        {
          value: 'Gold Medalist',
          label: 'Expert Eye Surgeon',
        },
        {
          value: 'Becharaji',
          label: 'Block-B / S-213–218, Seth Prahlad Bajar',
        },
        {
          value: 'Accessibility',
          label: 'Wheelchair Access & Open Lot Parking',
        },
      ],
    },
    services: {
      badge: 'Our Clinical Expertise',
      heading: 'Specialized Vision Care Services',
      subheading:
        'Click any service below to explore clinical procedure details and treatment options.',
      viewDetails: 'View Clinical Details',
      modalTag: 'Deep Eye Hospital Specialization',
      modalHighlightsTitle: 'Key Highlights & Clinical Features:',
      modalClose: 'Close',
      items: [
        {
          id: 'cataract',
          title: 'Advanced Cataract Surgery',
          description:
            'State-of-the-art micro-incision phacoemulsification surgery performed by our Gold Medalist surgeon for rapid, painless vision restoration.',
          ctaLabel: 'Book Appointment for Cataract',
          details: [
            'No-stitch, no-bandage, no-injection painless phacoemulsification',
            'Soft foldable Intraocular Lenses (IOLs) at subsidized charitable rates',
            'Dedicated Cataract Operation Day every Sunday',
            '2,000+ successful subsidized eye operations (2019–2025)',
          ],
        },
        {
          id: 'exams',
          title: 'Comprehensive Eye Exams',
          description:
            'Detailed pediatric and adult visual acuity screening, dry-eye evaluation, and comprehensive health checks of internal eye structures.',
          ctaLabel: 'Book Appointment for Eye Exam',
          details: [
            'Completely FREE eye checkup every Friday (9:00 AM – 5:00 PM, zero fee)',
            'Slit-lamp biomicroscopy & modern diagnostic equipment',
            'Computerized refraction & Dry Eye Syndrome assessment',
            'Diabetic & Hypertensive eye health screening',
          ],
        },
        {
          id: 'optical',
          title: 'Optical Services',
          description:
            'Convenient on-site prescription glasses, fashion frames, and precision optical lenses tailored to your vision needs.',
          ctaLabel: 'Book Appointment for Optical',
          details: [
            'Wide range of anti-glare, blue-filter, and progressive spectacle lenses',
            'Accurate prescription verification & optical frame fitting',
            'Precision spectacle alignment & frame adjustment',
            'Durable pediatric and adult eyewear collections',
          ],
        },
      ],
    },
    quiz: {
      badge: 'Interactive Tool',
      heading: 'Vision Self-Assessment Quiz',
      subheading:
        'Answer 4 simple questions to check if you should get a professional clinical eye screening.',
      questionProgress: 'Question {current} of {total}',
      bookExam: 'Book Clinical Exam',
      retakeQuiz: 'Take Quiz Again',
      questions: [
        {
          question: 'How would you describe your vision at night or in dim lighting?',
          options: [
            { text: 'Clear and comfortable, no major glare', points: 1 },
            { text: 'Headlights look blurry, or have rings/halos around them', points: 2 },
            { text: 'Extremely difficult, I avoid night driving entirely', points: 3 },
          ],
        },
        {
          question: 'Do you experience cloudiness, double vision, or faded colors?',
          options: [
            { text: 'Never, colors look bright and details are sharp', points: 1 },
            { text: 'Occasionally, things look slightly hazy or faded', points: 2 },
            { text: 'Frequently, text looks doubled and color contrast is poor', points: 3 },
          ],
        },
        {
          question: 'Do you experience dry eyes, irritation, or frequent headaches during screen use?',
          options: [
            { text: 'Rarely/Never, my eyes feel fine', points: 1 },
            { text: 'Sometimes after a long workday, but it passes', points: 2 },
            { text: 'Almost daily, it significantly affects my reading/work', points: 3 },
          ],
        },
        {
          question: 'When was your last comprehensive professional eye exam?',
          options: [
            { text: 'Within the past 12 months', points: 1 },
            { text: '1 to 2 years ago', points: 2 },
            { text: 'More than 2 years ago (or never)', points: 3 },
          ],
        },
      ],
      results: {
        healthy: {
          title: 'Healthy Vision Profile',
          status: 'Good standing',
          message:
            'Your visual habits indicate healthy vision! However, to maintain optimal eye health, we recommend a routine comprehensive eye exam every 1-2 years.',
          action: 'Schedule a routine check-up to keep your eyes in top condition.',
        },
        mild: {
          title: 'Mild Vision Strain Detected',
          status: 'Moderate concern',
          message:
            "Your symptoms suggest some computer vision strain or slight refractive changes. It's highly recommended to have your eyes evaluated, especially if it has been over a year.",
          action:
            'Book a comprehensive screening to assess for prescription adjustments or dry eye therapy.',
        },
        priority: {
          title: 'Clinical Evaluation Recommended',
          status: 'Priority review',
          message:
            'Your answers indicate notable symptoms such as halos, dim light difficulties, or significant strain. These can be early signs of cataract development, refractive errors, or dry eye syndrome.',
          action:
            'We recommend scheduling a priority clinical eye examination with our Gold Medalist surgeon.',
        },
      },
    },
    reviews: {
      badge: 'Real Experiences',
      heading: 'Loved & Trusted By Our Patients',
      verifiedRating: 'Verified Google Rating',
      satisfactionHeading: 'Patient Satisfaction Rating',
      basedOn: 'Based on 9 Verified Google Reviews',
      writeReview: 'Write a Google Review',
      prevAria: 'Previous Testimonial',
      nextAria: 'Next Testimonial',
      slideAriaPrefix: 'Go to slide',
      items: [
        {
          author: 'Mehul Chaudhari',
          role: 'Patient Friend',
          initial: 'M',
          bgColor: 'bg-blue-600',
          rating: 5,
          time: 'a year ago',
          text: 'A few months ago, I visited this hospital, it was a very neat and clean hospital. I had an eye operation of one of my closest friends, Kuldeep. The experience was very delightful. Now Kuldeep has zero issues with his eyes. Me and my friend are thankful of Deep eye hospital 🙏',
        },
        {
          author: 'Vishnubhai Patel',
          role: 'Patient',
          initial: 'V',
          bgColor: 'bg-purple-700',
          rating: 5,
          time: 'a year ago',
          text: 'Best Eye Operation done in this DEEP EYE HOSPITAL BECHARAJI by gold medalist Eye Surgeon. Very nice work & noble staff hear.',
        },
        {
          author: 'Faizan Padhiyar',
          role: 'Local Guide • 68 reviews',
          initial: 'F',
          bgColor: 'bg-indigo-600',
          rating: 5,
          time: '8 months ago',
          text: "Excellent service and high professional standards. Deep Eye Hospital offers pristine cleanliness, highly advanced testing instruments, and an outstanding surgeon. Highly recommend Becharaji's best eye clinic.",
        },
      ],
    },
    about: {
      imageAlt: 'Gold Medalist Eye Surgeon',
      badgeTop: 'Gold Medalist',
      badgeBottom: 'Ophthalmology',
      kicker: 'Who We Are',
      heading: 'Pioneering Vision Care in Becharaji',
      para1Before: 'At ',
      hospitalName: 'Deep Eye Hospital',
      para1After:
        ', our focus is simple: your vision and comfort. Under the guidance of our award-winning Gold Medalist Eye Surgeon, we have successfully treated thousands of patients in Gujarat, returning them to their daily activities with improved sight.',
      para2:
        'We take pride in maintaining an exceptionally neat, sterile, and clean hospital environment. Our clinic features advanced laser diagnostics and comfortable recovery suites, designed to provide a completely delightful medical experience.',
      credentials: [
        {
          title: 'Gold Medalist Surgeon',
          desc: 'Recognized nationally for excellence in advanced ophthalmic surgeries.',
        },
        {
          title: 'Noble & Caring Staff',
          desc: 'Known for compassionate, patient-first care and clear consultations.',
        },
        {
          title: 'Wheelchair Accessible',
          desc: 'Wheelchair access for patients with convenient entrance and open lot car parking.',
        },
      ],
    },
    appointment: {
      kicker: 'Easy Online Booking',
      heading: 'Schedule Your Eye Examination',
      subheading:
        'Fill out the form below, and our noble clinical staff will reach out to you within 2 hours to confirm your time slot.',
      validationAlert: 'Please fill in Name, Phone Number, and Date.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'Enter your mobile number',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@example.com',
      dateLabel: 'Preferred Date',
      timeLabel: 'Preferred Time Slot',
      timeOptions: {
        morning: 'Morning (9:00 AM - 12:00 PM)',
        afternoon: 'Afternoon (12:00 PM - 3:00 PM)',
        evening: 'Late Afternoon (3:00 PM - 5:00 PM)',
      },
      timeLabels: {
        morning: 'Morning',
        afternoon: 'Afternoon',
        evening: 'Late Afternoon',
      },
      serviceLabel: 'Care Service Needed',
      serviceOptions: {
        general: 'Routine Eye Checkup',
        cataract: 'Advanced Cataract Consultation',
        prescription: 'Optical & Spectacles Fitting',
      },
      notesLabel: 'Additional Notes or Symptoms (Optional)',
      notesPlaceholder:
        'Tell us about any symptoms or visual concerns you are experiencing...',
      submitButton: 'Request Appointment Slot',
      successTitle: 'Appointment Request Received!',
      successBody1: 'Thank you, ',
      successBody2:
        '. Our clinical staff at Deep Eye Hospital will contact you shortly at ',
      successBody3: ' to confirm your slot.',
      receiptService: 'Service Requested:',
      receiptDate: 'Preferred Date:',
      receiptSession: 'Preferred Session:',
      submitAnother: 'Submit Another Request',
    },
    charitable: {
      badge: 'Trust Reg. No. F/1983 / Mehsana',
      heading: 'Charitable Eye Care & Netramani Donation',
      subheading:
        'Managed by Eye Care Charitable Trust — providing affordable, compassionate vision care and free surgeries for those in need.',
      statsPeriod: 'Impact from 01-11-2019 to 31-03-2025',
      stats: [
        {
          value: '2,000',
          label: 'Subsidized Phaco Eye Operations',
        },
        {
          value: '350',
          label: '100% Free Operations for BPL (0–20 Score)',
        },
        {
          value: '275',
          label: 'Patients Assisted with ₹1,000 Extra Relief',
        },
      ],
      programs: [
        {
          tag: 'Every Friday • Zero Fee',
          title: 'Completely Free Eye Checkup',
          desc: 'Every Friday from 9:00 AM to 5:00 PM, comprehensive eye testing with modern equipment is conducted completely free without any consultation fee.',
        },
        {
          tag: 'Every Sunday',
          title: 'Stitchless Phaco Cataract Surgery',
          desc: 'No-stitch, no-bandage, no-injection cataract surgery with soft foldable IOLs using an advanced Phaco machine at charitable subsidized rates.',
        },
        {
          tag: 'Extra ₹1,000/- Relief',
          title: 'Support for BPL, Widows & Differently-Abled',
          desc: 'An additional ₹1,000/- hospital relief is provided on any eye operation for BPL cardholders, widowed/abandoned women, and differently-abled patients.',
        },
        {
          tag: 'Daily 9:00 AM – 5:00 PM',
          title: 'Affordable Daily Vision Care',
          desc: 'Every day from 9:00 AM to 5:00 PM, modern eye examinations and treatments are available at subsidized charitable rates.',
        },
      ],
      donationTitle: 'Donate Netramani (IOL) for Free BPL Surgeries',
      donationDesc:
        'Sponsor an intraocular lens for ultra-poor BPL (0–20 score) patients on your child’s or loved one’s birthday, babri ceremony, wedding anniversary, or memorial day.',
      taxBenefitBadge: 'Donations are eligible for Income Tax Exemption under Section 80G',
      bankTitle: 'Netramani Donation Bank Details',
      bankFields: {
        bankNameLabel: 'Bank Name',
        bankNameValue: 'Bank of Baroda',
        branchLabel: 'Branch',
        branchValue: 'Industrial Estate - Mehsana',
        holderLabel: 'Account Holder',
        holderValue: 'Eye Care Charitable Trust',
        accountLabel: 'Account Number',
        accountValue: '20060200001101',
        ifscLabel: 'IFSC Code',
        ifscValue: 'BARB0INDMEH',
      },
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      contactsTitle: 'Trust & Hospital Contact',
      contactsSubtitle: 'Reach out directly for surgical guidance or charitable donations',
      contacts: [
        {
          name: 'Dr. V. M. Patel',
          role: 'Chairman • Eye Care Charitable Trust, Mehsana',
          phone: '98985 28899',
          tel: '09898528899',
        },
        {
          name: 'Shri I. R. Desai',
          role: 'Hospital In-charge • Deep Eye Hospital, Becharaji',
          phone: '96386 12295',
          tel: '09638612295',
        },
      ],
    },
    contact: {
      kicker: 'Find Us',
      heading: 'Hours & Location Details',
      clinicName: 'Deep Eye Hospital',
      trustReg: 'Trust Reg. No. F/1983 / Mehsana',
      addressLabel: 'Address',
      addressLine1: 'Block-B / S-213 to 218, Seth Prahlad Bajar, Opp. Umiavadi,',
      addressLine2: 'Shankhalpur Road, Becharaji, Gujarat 384415',
      plusCode: 'Google Plus Code: G23V+6J Becharaji, Gujarat',
      phoneLabel: 'Phone Call',
      phoneSubtext: 'Shri I. R. Desai (Hospital In-charge) • 9:00 AM – 5:00 PM',
      wheelchairTitle: 'Wheelchair Access',
      wheelchairSubtitle: 'Wheelchair access for patients',
      parkingTitle: 'Car Parking',
      parkingSubtitle: 'Free open lot parking for clients',
      directionsButton: 'Get Directions on Google Maps',
      timingsTitle: 'Clinic Timings',
      timingsSubtitle: 'Daily 9:00 AM – 5:00 PM schedule',
      fridayTag: 'Free Checkup',
      sundayTag: 'Cataract Surgery',
      statusOpenNow: 'Open Now',
      statusOpensAt: 'Opens 9:00 AM',
      statusClosedNow: 'Closed Now',
      statusClosedToday: 'Closed Today',
      todayBadge: 'Today',
      closedLabel: 'Closed',
      openHours: '9:00 AM - 5:00 PM',
      days: {
        Monday: 'Monday',
        Tuesday: 'Tuesday',
        Wednesday: 'Wednesday',
        Thursday: 'Thursday',
        Friday: 'Friday',
        Saturday: 'Saturday',
        Sunday: 'Sunday',
      },
      holidayNote:
        '* Free eye checkups every Friday (zero fee) and Phaco cataract operations every Sunday. Please call ahead on public holidays.',
    },
    footer: {
      description:
        'Managed by Eye Care Charitable Trust (Reg. No. F/1983 / Mehsana). Providing subsidized eye exams, stitchless cataract surgeries, and optical care in Becharaji.',
      quickLinksTitle: 'Quick Links',
      links: {
        services: 'Our Services',
        charitable: 'Charity & Donation',
        quiz: 'Vision Quiz',
        reviews: 'Patient Reviews',
        about: 'Surgeon Profile',
        contact: 'Hours & Address',
      },
      contactInfoTitle: 'Contact Info',
      phoneConsultation: 'Hospital In-charge (Shri I. R. Desai)',
      clinicAddress: 'Clinic Address',
      fullAddress:
        'Block-B / S-213 to 218, Seth Prahlad Bajar, Opp. Umiavadi, Shankhalpur Road, Becharaji, Gujarat 384415',
      newsletterTitle: 'Newsletter',
      newsletterDesc:
        'Get monthly healthy eye habits and vision care tips from our surgeon.',
      newsletterPlaceholder: 'Your email',
      newsletterSuccess: 'Successfully subscribed!',
      disclaimer:
        'Disclaimer: The Vision Self-Assessment Quiz provided on this website is for educational and screening guidance only. It is not a substitute for professional clinical medical advice, eye exam, or diagnosis. Always consult with a qualified ophthalmologist.',
      madeFor: 'Made for',
      hospitalName: 'Deep Eye Hospital',
      rights: 'Deep Eye Hospital. All rights reserved.',
    },
  },

  gu: {
    meta: {
      title: 'દીપ આઈ હોસ્પિટલ - બેચરાજીમાં આધુનિક મોતિયા અને આંખની સારવારનું કેન્દ્ર',
    },
    languageModal: {
      badge: 'દીપ આઈ હોસ્પિટલમાં આપનું સ્વાગત છે',
      title: 'તમારી પસંદગીની ભાષા પસંદ કરો',
      subtitle:
        'સંપૂર્ણ વેબસાઇટ જોવા માટે ગુજરાતી, હિન્દી અથવા અંગ્રેજી પસંદ કરો. તમે ઉપરના મેનૂમાંથી ગમે ત્યારે ભાષા બદલી શકો છો.',
      continueHint: 'આગળ વધવા માટે નીચેની કોઈપણ ભાષા પસંદ કરો',
    },
    logo: {
      managedBy: 'આઈ કેર ચેરિટેબલ ટ્રસ્ટ દ્વારા સંચાલિત',
      hospitalLine: 'દીપ આઈ હોસ્પિટલ, બેચરાજી',
    },
    nav: {
      services: 'સેવાઓ',
      quiz: 'દ્રષ્ટિ ક્વિઝ',
      reviews: 'અભિપ્રાયો',
      about: 'અમારા વિશે',
      contact: 'સમય અને સરનામું',
      bookAppointment: 'એપોઇન્ટમેન્ટ બુક કરો',
      lightMode: 'લાઇટ મોડ',
      darkMode: 'ડાર્ક મોડ',
      languageLabel: 'ભાષા બદલો',
      toggleMenu: 'મેનૂ ખોલો અથવા બંધ કરો',
    },
    common: {
      scrollToTop: 'ઉપર જાઓ',
    },
    hero: {
      ratingBadge: 'શ્રેષ્ઠ આંખની સંભાળ: 4.6 સ્ટાર (Google રિવ્યૂઝ)',
      titleLine1: 'સ્પષ્ટ દ્રષ્ટિ પાછી મેળવો,',
      titleLine2: 'જીવનને નવી રોશની આપો',
      descriptionBeforeName: 'બેચરાજીમાં સ્થિત ',
      hospitalName: 'દીપ આઈ હોસ્પિટલ',
      descriptionMiddle:
        'માં આપનું સ્વાગત છે. અમારી અત્યાધુનિક હોસ્પિટલમાં આધુનિક નિદાન ટેકનોલોજી અને અમારા એવોર્ડ વિજેતા ',
      surgeonHighlight: 'ગોલ્ડ મેડાલિસ્ટ આંખના સર્જન',
      descriptionAfter:
        'ના શસ્ત્રક્રિયા અનુભવ દ્વારા સચોટ અને આરામદાયક આંખની સંભાળ પૂરી પાડવામાં આવે છે.',
      bookAppointment: 'એપોઇન્ટમેન્ટ બુક કરો',
      exploreServices: 'સેવાઓ જુઓ',
      benefitClean: 'સ્વચ્છ અને સુઘડ ક્લિનિક',
      benefitSurgeon: 'ગોલ્ડ મેડાલિસ્ટ સર્જન',
      benefitParking: 'મફત ખુલ્લું કાર પાર્કિંગ',
      imageAlt: 'દીપ આઈ હોસ્પિટલ ક્લિનિક',
      galleryAlts: [
        'દીપ આઈ હોસ્પિટલના પ્રવેશદ્વાર પર શ્રી ગણેશજીની મૂર્તિ',
        'દીપ આઈ હોસ્પિટલમાં આંખની તપાસ અને પરામર્શ રૂમ',
        'દીપ આઈ હોસ્પિટલમાં આધુનિક સ્લિટ-લેમ્પ નિદાન ઉપકરણ',
        'દીપ આઈ હોસ્પિટલમાં સેમી-સ્પેશિયલ દર્દી રૂમ',
        'દીપ આઈ હોસ્પિટલમાં ઓપ્ટિકલ વિભાગ અને આઈ કેર રિસેપ્શન ડેસ્ક',
        'દીપ આઈ હોસ્પિટલમાં આંખની માઇક્રો-સર્જરી પ્રક્રિયા',
        'દીપ આઈ હોસ્પિટલ ઓપરેશન થિયેટર અને હોસ્પિટલ બોર્ડ',
        'દીપ આઈ હોસ્પિટલમાં સ્વચ્છ જનરલ ફીમેલ વોર્ડ',
      ],
      floatingReviewQuote:
        '"અનુભવ ખૂબ જ આનંદદાયક રહ્યો... હવે મારા મિત્રને આંખોમાં કોઈ જ તકલીફ નથી."',
      floatingReviewAuthor: '— મેહુલ ચૌધરી',
      goldBadgeTop: 'GOLD',
      goldBadgeBottom: 'મેડાલિસ્ટ સર્જન',
    },
    stats: {
      items: [
        {
          value: '4.6 રેટિંગ',
          label: '9+ Google રિવ્યૂઝ',
        },
        {
          value: 'ગોલ્ડ મેડાલિસ્ટ',
          label: 'નિષ્ણાત આંખના સર્જન',
        },
        {
          value: 'બેચરાજી',
          label: 'બ્લોક-બી / એસ-૨૧૩ થી ૨૧૮, શેઠ પ્રહલાદ બજાર',
        },
        {
          value: 'સુવિધાજનક પ્રવેશ',
          label: 'દર્દીઓ માટે વ્હીલચેર અને ખુલ્લું કાર પાર્કિંગ',
        },
      ],
    },
    services: {
      badge: 'અમારી તબીબી કુશળતા',
      heading: 'વિશેષ આંખ અને દ્રષ્ટિ સંભાળ સેવાઓ',
      subheading:
        'સારવારની વિગતો અને પ્રક્રિયાઓ જાણવા માટે નીચેની કોઈપણ સેવા પર ક્લિક કરો.',
      viewDetails: 'તબીબી વિગતો જુઓ',
      modalTag: 'દીપ આઈ હોસ્પિટલ વિશેષતા',
      modalHighlightsTitle: 'મુખ્ય વિશેષતાઓ અને ક્લિનિકલ સુવિધાઓ:',
      modalClose: 'બંધ કરો',
      items: [
        {
          id: 'cataract',
          title: 'અત્યાધુનિક મોતિયાની શસ્ત્રક્રિયા',
          description:
            'ઝડપી અને પીડારહિત દ્રષ્ટિ પુનઃસ્થાપન માટે અમારા ગોલ્ડ મેડાલિસ્ટ સર્જન દ્વારા માઇક્રો-ઇન્સિઝન ફેકોઇમલ્સિફિકેશન પદ્ધતિથી મોતિયાનું ઓપરેશન.',
          ctaLabel: 'મોતિયાની તપાસ માટે એપોઇન્ટમેન્ટ લો',
          details: [
            'ટાંકા, પટ્ટી અને ઇન્જેક્શન વગર પીડારહિત ફેકોઇમલ્સિફિકેશન પદ્ધતિ',
            'રાહતદરે સોફ્ટ ફોલ્ડેબલ નેત્રમણી (IOL) નું પ્રત્યારોપણ',
            'દર રવિવારે વિશેષ મોતિયાના ઓપરેશનની સુવિધા',
            '2019–2025 દરમિયાન રાહતદરે 2,000+ સફળ આંખના ઓપરેશન',
          ],
        },
        {
          id: 'exams',
          title: 'સંપૂર્ણ આંખની તપાસ',
          description:
            'બાળકો અને પુખ્ત વયના લોકો માટે વિગતવાર દ્રષ્ટિ તપાસ, ડ્રાય-આઈ મૂલ્યાંકન અને આંખના આંતરિક ભાગોની સંપૂર્ણ આરોગ્ય તપાસ.',
          ctaLabel: 'આંખની તપાસ માટે એપોઇન્ટમેન્ટ લો',
          details: [
            'દર શુક્રવારે સવારે 9 થી સાંજે 5 સંપૂર્ણ ફ્રી આંખની તપાસ (કોઈ ફી નહીં)',
            'સ્લિટ-લેમ્પ બાયોમાઇક્રોસ્કોપી અને આધુનિક નિદાન સાધનો',
            'કમ્પ્યુટરાઇઝ્ડ રિફ્રેક્શન અને ડ્રાય આઈ વિશ્લેષણ',
            'ડાયાબિટીસ અને બ્લડ પ્રેશર સંબંધિત આંખની તપાસ',
          ],
        },
        {
          id: 'optical',
          title: 'ઓપ્ટિકલ સેવાઓ',
          description:
            'તમારી દ્રષ્ટિની જરૂરિયાત મુજબ હોસ્પિટલમાં જ પ્રિસ્ક્રિપ્શન ચશ્મા, ફેશન ફ્રેમ્સ અને ચોક્કસ ઓપ્ટિકલ લેન્સની સુવિધા.',
          ctaLabel: 'ઓપ્ટિકલ સેવા માટે એપોઇન્ટમેન્ટ લો',
          details: [
            'એન્ટી-ગ્લેર, બ્લુ-ફિલ્ટર અને પ્રોગ્રેસિવ ચશ્માના લેન્સની વિશાળ શ્રેણી',
            'ચોક્કસ નંબર ચકાસણી અને ઓપ્ટિકલ ફ્રેમ ફિટિંગ',
            'ચશ્માની સચોટ ગોઠવણી અને ફ્રેમ એડજસ્ટમેન્ટ',
            'બાળકો અને પુખ્ત વયના લોકો માટે મજબૂત ચશ્માનું કલેક્શન',
          ],
        },
      ],
    },
    quiz: {
      badge: 'ઇન્ટરેક્ટિવ સાધન',
      heading: 'દ્રષ્ટિ સ્વ-મૂલ્યાંકન ક્વિઝ',
      subheading:
        'તમારે નિષ્ણાત આંખની તપાસ કરાવવાની જરૂર છે કે નહીં તે જાણવા 4 સરળ પ્રશ્નોના જવાબ આપો.',
      questionProgress: 'પ્રશ્ન {current} / {total}',
      bookExam: 'ક્લિનિકલ તપાસ બુક કરો',
      retakeQuiz: 'ક્વિઝ ફરીથી આપો',
      questions: [
        {
          question: 'રાત્રે અથવા ઓછા પ્રકાશમાં તમારી દ્રષ્ટિ કેવી રહે છે?',
          options: [
            { text: 'સ્પષ્ટ અને આરામદાયક, કોઈ ચકાચૌંધ થતી નથી', points: 1 },
            { text: 'વાહનોની હેડલાઇટ ઝાંખી દેખાય છે અથવા તેની આસપાસ ગોળા દેખાય છે', points: 2 },
            { text: 'ખૂબ મુશ્કેલ છે, હું રાત્રે વાહન ચલાવવાનું સંપૂર્ણપણે ટાળું છું', points: 3 },
          ],
        },
        {
          question: 'શું તમને ધૂંધળું દેખાવું, બેવડું દેખાવું અથવા રંગો ઝાંખા પડવાનો અનુભવ થાય છે?',
          options: [
            { text: 'ક્યારેય નહીં, રંગો તેજસ્વી અને વિગતો સ્પષ્ટ દેખાય છે', points: 1 },
            { text: 'ક્યારેક વસ્તુઓ થોડી ધૂંધળી કે ફિક્કી લાગે છે', points: 2 },
            { text: 'વારંવાર અક્ષરો બેવડા દેખાય છે અને રંગોનો તફાવત ઓછો લાગે છે', points: 3 },
          ],
        },
        {
          question: 'શું તમને સ્ક્રીનના ઉપયોગ દરમિયાન આંખોમાં સુકાપણું, બળતરા કે માથાનો દુખાવો થાય છે?',
          options: [
            { text: 'ભાગ્યે જ અથવા ક્યારેય નહીં, મારી આંખો બરાબર રહે છે', points: 1 },
            { text: 'લાંબા કામકાજના દિવસ પછી ક્યારેક થાય છે, પણ પછી મટી જાય છે', points: 2 },
            { text: 'લગભગ રોજ થાય છે અને વાંચવા-કામ કરવામાં મુશ્કેલી પડે છે', points: 3 },
          ],
        },
        {
          question: 'તમે છેલ્લે નિષ્ણાત દ્વારા આંખની સંપૂર્ણ તપાસ ક્યારે કરાવી હતી?',
          options: [
            { text: 'છેલ્લા 12 મહિનામાં', points: 1 },
            { text: '1 થી 2 વર્ષ પહેલાં', points: 2 },
            { text: '2 વર્ષથી વધુ સમય પહેલાં (અથવા ક્યારેય નહીં)', points: 3 },
          ],
        },
      ],
      results: {
        healthy: {
          title: 'સ્વસ્થ દ્રષ્ટિ પ્રોફાઇલ',
          status: 'સારી સ્થિતિ',
          message:
            'તમારા જવાબો સ્વસ્થ દ્રષ્ટિ દર્શાવે છે! તેમ છતાં, આંખોનું શ્રેષ્ઠ આરોગ્ય જાળવવા માટે દર 1-2 વર્ષે નિયમિત આંખની તપાસ કરાવવાની સલાહ આપવામાં આવે છે.',
          action: 'તમારી આંખોને સ્વસ્થ રાખવા માટે નિયમિત ચેક-અપનું આયોજન કરો.',
        },
        mild: {
          title: 'આંખો પર હળવો તાણ જણાયો છે',
          status: 'મધ્યમ ચિંતાજનક',
          message:
            'તમારા લક્ષણો કોમ્પ્યુટર વિઝન સ્ટ્રેન અથવા નંબરમાં હળવા ફેરફાર સૂચવે છે. ખાસ કરીને જો એક વર્ષથી વધુ સમય થયો હોય, તો આંખની તપાસ કરાવવી ખૂબ જ હિતાવહ છે.',
          action: 'નંબરની તપાસ અથવા ડ્રાય આઈ સારવાર માટે સંપૂર્ણ સ્ક્રીનિંગ બુક કરો.',
        },
        priority: {
          title: 'નિષ્ણાત તબીબી તપાસ જરૂરી છે',
          status: 'અગ્રતા તપાસ',
          message:
            'તમારા જવાબો પ્રકાશના ગોળા, ઓછા પ્રકાશમાં મુશ્કેલી અથવા વધુ તાણ જેવા લક્ષણો દર્શાવે છે. આ મોતિયા, નંબરની તકલીફ અથવા ડ્રાય આઈના પ્રારંભિક સંકેતો હોઈ શકે છે.',
          action:
            'અમે અમારા ગોલ્ડ મેડાલિસ્ટ સર્જન પાસે અગ્રતાના ધોરણે આંખની તપાસ કરાવવાની ભલામણ કરીએ છીએ.',
        },
      },
    },
    reviews: {
      badge: 'વાસ્તવિક અનુભવો',
      heading: 'દર્દીઓનો વિશ્વાસ અને પ્રેમ',
      verifiedRating: 'ચકાસાયેલ Google રેટિંગ',
      satisfactionHeading: 'દર્દી સંતોષ રેટિંગ',
      basedOn: '9 ચકાસાયેલ Google રિવ્યૂઝ પર આધારિત',
      writeReview: 'Google રિવ્યૂ લખો',
      prevAria: 'પાછલો અભિપ્રાય',
      nextAria: 'આગલો અભિપ્રાય',
      slideAriaPrefix: 'સ્લાઇડ પર જાઓ',
      items: [
        {
          author: 'મેહુલ ચૌધરી',
          role: 'દર્દીના મિત્ર',
          initial: 'M',
          bgColor: 'bg-blue-600',
          rating: 5,
          time: '1 વર્ષ પહેલાં',
          text: 'થોડા મહિના પહેલા હું આ હોસ્પિટલની મુલાકાતે આવ્યો હતો, તે ખૂબ જ સ્વચ્છ અને સુઘડ હોસ્પિટલ છે. મેં મારા ખાસ મિત્ર કુલદીપનું આંખનું ઓપરેશન કરાવ્યું હતું. અનુભવ ખૂબ જ આનંદદાયક રહ્યો. હવે કુલદીપને આંખોમાં કોઈ જ સમસ્યા નથી. હું અને મારો મિત્ર દીપ આઈ હોસ્પિટલના આભારી છીએ 🙏',
        },
        {
          author: 'વિષ્ણુભાઈ પટેલ',
          role: 'દર્દી',
          initial: 'V',
          bgColor: 'bg-purple-700',
          rating: 5,
          time: '1 વર્ષ પહેલાં',
          text: 'બેચરાજીની આ દીપ આઈ હોસ્પિટલમાં ગોલ્ડ મેડાલિસ્ટ આંખના સર્જન દ્વારા શ્રેષ્ઠ આંખનું ઓપરેશન કરવામાં આવ્યું. અહીંનું કામ અને સેવાભાવી સ્ટાફ ખૂબ જ સારો છે.',
        },
        {
          author: 'ફૈઝાન પઢિયાર',
          role: 'લોકલ ગાઇડ • 68 રિવ્યૂઝ',
          initial: 'F',
          bgColor: 'bg-indigo-600',
          rating: 5,
          time: '8 મહિના પહેલાં',
          text: 'ઉત્તમ સેવા અને ઉચ્ચ વ્યાવસાયિક ધોરણો. દીપ આઈ હોસ્પિટલમાં ઉત્તમ સ્વચ્છતા, અત્યાધુનિક તપાસ સાધનો અને ઉત્કૃષ્ટ સર્જન ઉપલબ્ધ છે. બેચરાજીના શ્રેષ્ઠ આંખના ક્લિનિક તરીકે ખાસ ભલામણ કરું છું.',
        },
      ],
    },
    about: {
      imageAlt: 'ગોલ્ડ મેડાલિસ્ટ આંખના સર્જન',
      badgeTop: 'ગોલ્ડ મેડાલિસ્ટ',
      badgeBottom: 'નેત્ર ચિકિત્સા',
      kicker: 'અમારો પરિચય',
      heading: 'બેચરાજીમાં આધુનિક દ્રષ્ટિ સંભાળના અગ્રણી',
      para1Before: '',
      hospitalName: 'દીપ આઈ હોસ્પિટલ',
      para1After:
        'માં અમારું લક્ષ્ય સરળ છે: તમારી દ્રષ્ટિ અને આરામ. અમારા એવોર્ડ વિજેતા ગોલ્ડ મેડાલિસ્ટ આંખના સર્જનના માર્ગદર્શન હેઠળ અમે ગુજરાતમાં હજારો દર્દીઓની સફળ સારવાર કરી તેમને વધુ સારી દ્રષ્ટિ સાથે રોજિંદા જીવનમાં પાછા ફરવામાં મદદ કરી છે.',
      para2:
        'અમે અત્યંત સ્વચ્છ, જંતુમુક્ત અને સુઘડ હોસ્પિટલ વાતાવરણ જાળવવામાં ગર્વ અનુભવીએ છીએ. અમારા ક્લિનિકમાં અદ્યતન નિદાન ઉપકરણો અને આરામદાયક રિકવરી સુવિધાઓ છે, જે સંપૂર્ણ સુખદ તબીબી અનુભવ આપે છે.',
      credentials: [
        {
          title: 'ગોલ્ડ મેડાલિસ્ટ સર્જન',
          desc: 'અદ્યતન નેત્ર શસ્ત્રક્રિયામાં શ્રેષ્ઠતા માટે રાષ્ટ્રીય સ્તરે સન્માનિત.',
        },
        {
          title: 'સેવાભાવી અને કાળજીશીલ સ્ટાફ',
          desc: 'દર્દી-પ્રથમ સંભાળ અને સ્પષ્ટ પરામર્શ માટે જાણીતા.',
        },
        {
          title: 'વ્હીલચેર સુવિધા ઉપલબ્ધ',
          desc: 'દર્દીઓ માટે વ્હીલચેર સુવિધા, સુગમ પ્રવેશદ્વાર અને મુલાકાતીઓ માટે ખુલ્લા કાર પાર્કિંગની વ્યવસ્થા.',
        },
      ],
    },
    appointment: {
      kicker: 'સરળ ઓનલાઈન બુકિંગ',
      heading: 'તમારી આંખની તપાસનો સમય નક્કી કરો',
      subheading:
        'નીચેનું ફોર્મ ભરો અને અમારો સેવાભાવી સ્ટાફ તમારો સમય કન્ફર્મ કરવા 2 કલાકમાં તમારો સંપર્ક કરશે.',
      validationAlert: 'કૃપા કરીને નામ, ફોન નંબર અને તારીખ દાખલ કરો.',
      nameLabel: 'પૂરું નામ',
      namePlaceholder: 'તમારું નામ લખો',
      phoneLabel: 'ફોન નંબર',
      phonePlaceholder: 'તમારો મોબાઇલ નંબર લખો',
      emailLabel: 'ઈમેલ સરનામું',
      emailPlaceholder: 'name@example.com',
      dateLabel: 'પસંદગીની તારીખ',
      timeLabel: 'પસંદગીનો સમય',
      timeOptions: {
        morning: 'સવાર (9:00 AM - 12:00 PM)',
        afternoon: 'બપોર (12:00 PM - 3:00 PM)',
        evening: 'બપોર પછી (3:00 PM - 5:00 PM)',
      },
      timeLabels: {
        morning: 'સવાર',
        afternoon: 'બપોર',
        evening: 'બપોર પછી',
      },
      serviceLabel: 'જરૂરી સેવા પસંદ કરો',
      serviceOptions: {
        general: 'નિયમિત આંખની તપાસ',
        cataract: 'અત્યાધુનિક મોતિયાની સલાહ',
        prescription: 'ઓપ્ટિકલ અને ચશ્મા ફિટિંગ',
      },
      notesLabel: 'વધારાની નોંધ અથવા લક્ષણો (વૈકલ્પિક)',
      notesPlaceholder:
        'તમને અનુભવાતા કોઈપણ લક્ષણો અથવા દ્રષ્ટિ સંબંધિત સમસ્યાઓ વિશે જણાવો...',
      submitButton: 'એપોઇન્ટમેન્ટ સ્લોટ માટે વિનંતી કરો',
      successTitle: 'એપોઇન્ટમેન્ટ વિનંતી પ્રાપ્ત થઈ છે!',
      successBody1: 'આભાર, ',
      successBody2:
        '. દીપ આઈ હોસ્પિટલનો ક્લિનિકલ સ્ટાફ તમારો સ્લોટ કન્ફર્મ કરવા ટૂંક સમયમાં ',
      successBody3: ' પર સંપર્ક કરશે.',
      receiptService: 'પસંદ કરેલ સેવા:',
      receiptDate: 'પસંદગીની તારીખ:',
      receiptSession: 'પસંદગીનો સત્ર:',
      submitAnother: 'બીજી વિનંતી સબમિટ કરો',
    },
    charitable: {
      badge: 'ટ્રસ્ટ રજી નં. એફ/૧૯૮૩ / મહેસાણા',
      heading: 'સેવાભાવી નેત્ર ચિકિત્સા અને નેત્રમણી દાન',
      subheading:
        'આઈ કેર ચેરિટેબલ ટ્રસ્ટ દ્વારા સંચાલિત — જરૂરિયાતમંદ દર્દીઓને રાહતદરે તથા વિના મૂલ્યે આધુનિક આંખની સારવાર.',
      statsPeriod: 'તા. 01-11-2019 થી 31-03-2025 સુધીની સેવા સિદ્ધિઓ',
      stats: [
        {
          value: '2,000',
          label: 'રાહતદરે સફળ આંખના ઓપરેશન',
        },
        {
          value: '350',
          label: 'દાતાશ્રીઓના સહયોગથી BPL (0–20 સ્કોર) મફત ઓપરેશન',
        },
        {
          value: '275',
          label: 'દર્દીઓને ₹1,000 Extra રાહત સહાય',
        },
      ],
      programs: [
        {
          tag: 'દર શુક્રવારે • તદ્દન ફ્રી',
          title: 'કોઈપણ ફી વગર મફત આંખની તપાસ',
          desc: 'દર શુક્રવારે સવારે 9:00 થી સાંજે 5:00 દરમિયાન અત્યાધુનિક સાધનો દ્વારા આંખની તપાસ વિના મૂલ્યે — કોઈપણ જાતની ફી વગર કરવામાં આવે છે.',
        },
        {
          tag: 'દર રવિવારે',
          title: 'ટાંકા-પટ્ટી વગર ફેકો મોતિયા ઓપરેશન',
          desc: 'દર રવિવારે અત્યાધુનિક ફેકો મશીન દ્વારા ટાંકા, પટ્ટી અને ઇન્જેક્શન વગર રાહતદરે સોફ્ટ ફોલ્ડેબલ નેત્રમણી મૂકી આપવામાં આવે છે.',
        },
        {
          tag: 'રૂા. 1,000/- Extra રાહત',
          title: 'BPL, વિધવા બહેનો અને અપંગ દર્દીઓને ખાસ રાહત',
          desc: 'BPL લાભાર્થીઓ, વિધવા ત્યક્તા બહેનો તેમજ અપંગ / અશક્ત દર્દી નારાયણને આંખના કોઈપણ ઓપરેશન પર ₹1,000/- ની Extra રાહત આપવામાં આવે છે.',
        },
        {
          tag: 'દરરોજ સવારે 9:00 – સાંજે 5:00',
          title: 'દરરોજ રાહતદરે આધુનિક સારવાર',
          desc: 'દરરોજ સવારે 9:00 થી સાંજે 5:00 કલાક દરમિયાન અત્યાધુનિક સાધનો દ્વારા આંખની તપાસ અને સારવાર રાહતદરે કરવામાં આવે છે.',
        },
      ],
      donationTitle: 'અતિગરીબ દર્દીઓ માટે નેત્રમણી દાન કરો',
      donationDesc:
        '0–20 સ્કોર ધરાવતા અતિગરીબ BPL લાભાર્થીઓના મફત આંખના ઓપરેશન માટે આપના બાળક/સ્વજનના જન્મદિન, બાબરી, લગ્નની એનીવર્સરી કે પુણ્યતિથિ નિમિત્તે નેત્રમણી દાન આવકાર્ય છે.',
      taxBenefitBadge: 'આપનું દાન આવકવેરા કલમ 80G અંતર્ગત કર રાહત પાત્ર છે',
      bankTitle: 'નેત્રમણી દાન માટે બેંક વિગતો',
      bankFields: {
        bankNameLabel: 'બેંકનું નામ',
        bankNameValue: 'બેંક ઓફ બરોડા (Bank of Baroda)',
        branchLabel: 'શાખા',
        branchValue: 'ઈન્ડસ્ટ્રીયલ એસ્ટેટ - મહેસાણા',
        holderLabel: 'એકાઉન્ટ હોલ્ડર',
        holderValue: 'આઈ કેર ચેરિટેબલ ટ્રસ્ટ (Eye Care Charitable Trust)',
        accountLabel: 'એકાઉન્ટ નંબર',
        accountValue: '20060200001101',
        ifscLabel: 'IFSC CODE',
        ifscValue: 'BARB0INDMEH',
      },
      copyLabel: 'કોપી',
      copiedLabel: 'કોપી થયું',
      contactsTitle: 'સંપર્ક અધિકારીઓ',
      contactsSubtitle: 'તબીબી માર્ગદર્શન અથવા નેત્રમણી દાન માટે સીધો સંપર્ક કરો',
      contacts: [
        {
          name: 'ડૉ. વી. એમ. પટેલ (ચેરમેનશ્રી)',
          role: 'આઈ કેર ચેરિટેબલ ટ્રસ્ટ - મહેસાણા',
          phone: '98985 28899',
          tel: '09898528899',
        },
        {
          name: 'શ્રી આઈ. આર. દેસાઈ (હોસ્પિટલ ઈન્ચાર્જ)',
          role: 'દીપ આંખની હોસ્પિટલ - બેચરાજી',
          phone: '96386 12295',
          tel: '09638612295',
        },
      ],
    },
    contact: {
      kicker: 'અમને મળો',
      heading: 'સમય અને સ્થળની વિગતો',
      clinicName: 'દીપ આંખની હોસ્પિટલ',
      trustReg: 'ટ્રસ્ટ રજી નં. એફ/૧૯૮૩ / મહેસાણા',
      addressLabel: 'સરનામું',
      addressLine1: 'બ્લોક-બી / એસ-૨૧૩ થી ૨૧૮, શેઠ પ્રહલાદ બજાર, ઉમિયાવાડી સામે,',
      addressLine2: 'શંખલપુર રોડ, બેચરાજી, ગુજરાત 384415',
      plusCode: 'Google Plus કોડ: G23V+6J બેચરાજી, ગુજરાત',
      phoneLabel: 'ફોન કૉલ',
      phoneSubtext: 'શ્રી આઈ. આર. દેસાઈ (હોસ્પિટલ ઈન્ચાર્જ) • સવારે 9 થી સાંજે 5',
      wheelchairTitle: 'વ્હીલચેર સુવિધા',
      wheelchairSubtitle: 'દર્દીઓ માટે વ્હીલચેરની સુવિધા',
      parkingTitle: 'કાર પાર્કિંગ',
      parkingSubtitle: 'મુલાકાતીઓ માટે મફત ખુલ્લા પાર્કિંગની સુવિધા',
      directionsButton: 'Google Maps પર રસ્તો જુઓ',
      timingsTitle: 'ક્લિનિકનો સમય',
      timingsSubtitle: 'દરરોજ સવારે 9:00 થી સાંજે 5:00',
      fridayTag: 'ફ્રી તપાસ',
      sundayTag: 'મોતિયા ઓપરેશન',
      statusOpenNow: 'અત્યારે ખુલ્લું છે',
      statusOpensAt: 'સવારે 9:00 વાગ્યે ખુલશે',
      statusClosedNow: 'અત્યારે બંધ છે',
      statusClosedToday: 'આજે બંધ છે',
      todayBadge: 'આજે',
      closedLabel: 'બંધ',
      openHours: '9:00 AM - 5:00 PM',
      days: {
        Monday: 'સોમવાર',
        Tuesday: 'મંગળવાર',
        Wednesday: 'બુધવાર',
        Thursday: 'ગુરુવાર',
        Friday: 'શુક્રવાર',
        Saturday: 'શનિવાર',
        Sunday: 'રવિવાર',
      },
      holidayNote:
        '* દર શુક્રવારે મફત આંખ તપાસ (કોઈ ફી નહીં) અને દર રવિવારે રાહતદરે મોતિયાના ઓપરેશન. જાહેર રજાઓના દિવસે આવતા પહેલા ફોન કરીને ખાતરી કરો.',
    },
    footer: {
      description:
        'આઈ કેર ચેરિટેબલ ટ્રસ્ટ (રજી નં. એફ/૧૯૮૩ / મહેસાણા) દ્વારા સંચાલિત. બેચરાજીમાં રાહતદરે આંખની તપાસ, ટાંકા વગર મોતિયાની સારવાર અને ઓપ્ટિકલ સેવાઓ.',
      quickLinksTitle: 'ઝડપી લિંક્સ',
      links: {
        services: 'અમારી સેવાઓ',
        charitable: 'સેવાકીય કાર્યો અને દાન',
        quiz: 'દ્રષ્ટિ ક્વિઝ',
        reviews: 'દર્દીઓના અભિપ્રાયો',
        about: 'સર્જન પરિચય',
        contact: 'સમય અને સરનામું',
      },
      contactInfoTitle: 'સંપર્ક માહિતી',
      phoneConsultation: 'હોસ્પિટલ ઈન્ચાર્જ (શ્રી આઈ. આર. દેસાઈ)',
      clinicAddress: 'ક્લિનિક સરનામું',
      fullAddress:
        'બ્લોક-બી / એસ-૨૧૩ થી ૨૧૮, શેઠ પ્રહલાદ બજાર, ઉમિયાવાડી સામે, શંખલપુર રોડ, બેચરાજી, ગુજરાત 384415',
      newsletterTitle: 'ન્યૂઝલેટર',
      newsletterDesc:
        'અમારા સર્જન તરફથી દર મહિને આંખોની તંદુરસ્તી અને દ્રષ્ટિ સંભાળની ટિપ્સ મેળવો.',
      newsletterPlaceholder: 'તમારો ઈમેલ',
      newsletterSuccess: 'સફળતાપૂર્વક સબ્સ્ક્રાઇબ થઈ ગયું!',
      disclaimer:
        'અસ્વીકરણ: આ વેબસાઇટ પર આપવામાં આવેલ દ્રષ્ટિ સ્વ-મૂલ્યાંકન ક્વિઝ માત્ર શૈક્ષણિક અને પ્રાથમિક માર્ગદર્શન માટે છે. તે વ્યાવસાયિક તબીબી સલાહ, આંખની તપાસ કે નિદાનનો વિકલ્પ નથી. હંમેશા લાયકાત ધરાવતા નેત્ર ચિકિત્સકની સલાહ લો.',
      madeFor: 'માટે નિર્મિત:',
      hospitalName: 'દીપ આઈ હોસ્પિટલ',
      rights: 'દીપ આઈ હોસ્પિટલ. સર્વ હક્ક અનામત.',
    },
  },

  hi: {
    meta: {
      title: 'दीप आई हॉस्पिटल - बेचराजी में उन्नत मोतियाबिंद और नेत्र देखभाल क्लिनिक',
    },
    languageModal: {
      badge: 'दीप आई हॉस्पिटल में आपका स्वागत है',
      title: 'अपनी पसंदीदा भाषा चुनें',
      subtitle:
        'पूरी वेबसाइट देखने के लिए गुजराती, हिन्दी या अंग्रेज़ी चुनें। आप ऊपर बार से कभी भी भाषा बदल सकते हैं।',
      continueHint: 'आगे बढ़ने के लिए नीचे किसी भी भाषा पर क्लिक करें',
    },
    logo: {
      managedBy: 'आई केयर चैरिटेबल ट्रस्ट द्वारा संचालित',
      hospitalLine: 'दीप आई हॉस्पिटल, बेचराजी',
    },
    nav: {
      services: 'सेवाएं',
      quiz: 'दृष्टि क्विज़',
      reviews: 'समीक्षाएं',
      about: 'हमारे बारे में',
      contact: 'समय और पता',
      bookAppointment: 'अपॉइंटमेंट बुक करें',
      lightMode: 'लाइट मोड',
      darkMode: 'डार्क मोड',
      languageLabel: 'भाषा बदलें',
      toggleMenu: 'मेनू खोलें या बंद करें',
    },
    common: {
      scrollToTop: 'ऊपर जाएं',
    },
    hero: {
      ratingBadge: 'शीर्ष नेत्र देखभाल: 4.6 स्टार (Google समीक्षाएं)',
      titleLine1: 'स्पष्ट दृष्टि वापस पाएं,',
      titleLine2: 'जीवन को नया उजाला दें',
      descriptionBeforeName: 'बेचराजी स्थित ',
      hospitalName: 'दीप आई हॉस्पिटल',
      descriptionMiddle:
        ' में आपका स्वागत है। हमारा अत्याधुनिक केंद्र आधुनिक डायग्नोस्टिक तकनीक और हमारे पुरस्कार विजेता ',
      surgeonHighlight: 'गोल्ड मेडलिस्ट नेत्र सर्जन',
      descriptionAfter:
        ' की शल्य चिकित्सा विशेषज्ञता के साथ सटीक और आरामदायक नेत्र देखभाल प्रदान करता है।',
      bookAppointment: 'अपॉइंटमेंट बुक करें',
      exploreServices: 'सेवाएं देखें',
      benefitClean: 'स्वच्छ और सुव्यवस्थित क्लिनिक',
      benefitSurgeon: 'गोल्ड मेडलिस्ट सर्जन',
      benefitParking: 'मुफ़्त ओपन लॉट पार्किंग',
      imageAlt: 'दीप आई हॉस्पिटल क्लिनिक',
      galleryAlts: [
        'दीप आई हॉस्पिटल के प्रवेश द्वार पर श्री गणेश प्रतिमा',
        'दीप आई हॉस्पिटल में नेत्र जांच और परामर्श कक्ष',
        'दीप आई हॉस्पिटल में आधुनिक स्लिट-लैंप डायग्नोस्टिक उपकरण',
        'दीप आई हॉस्पिटल में सेमी-स्पेशल मरीज कक्ष',
        'दीप आई हॉस्पिटल में ऑप्टिकल विभाग और आई केयर रिसेप्शन डेस्क',
        'दीप आई हॉस्पिटल में नेत्र माइक्रो-सर्जरी प्रक्रिया',
        'दीप आई हॉस्पिटल ऑपरेशन थिएटर और अस्पताल बोर्ड',
        'दीप आई हॉस्पिटल में स्वच्छ जनरल महिला वार्ड',
      ],
      floatingReviewQuote:
        '"अनुभव बेहद सुखद रहा... अब मेरे दोस्त को आँखों की कोई समस्या नहीं है।"',
      floatingReviewAuthor: '— मेहुल चौधरी',
      goldBadgeTop: 'GOLD',
      goldBadgeBottom: 'मेडलिस्ट सर्जन',
    },
    stats: {
      items: [
        {
          value: '4.6 रेटिंग',
          label: '9+ Google समीक्षाएं',
        },
        {
          value: 'गोल्ड मेडलिस्ट',
          label: 'विशेषज्ञ नेत्र सर्जन',
        },
        {
          value: 'बेचराजी',
          label: 'ब्लॉक-बी / एस-213 से 218, सेठ प्रहलाद बाजार',
        },
        {
          value: 'सुगम प्रवेश',
          label: 'मरीजों के लिए व्हीलचेयर और ओपन लॉट पार्किंग',
        },
      ],
    },
    services: {
      badge: 'हमारी चिकित्सीय विशेषज्ञता',
      heading: 'विशेष नेत्र एवं दृष्टि देखभाल सेवाएं',
      subheading:
        'प्रक्रिया और उपचार विकल्पों की विस्तृत जानकारी के लिए नीचे किसी भी सेवा पर क्लिक करें।',
      viewDetails: 'चिकित्सीय विवरण देखें',
      modalTag: 'दीप आई हॉस्पिटल विशेषज्ञता',
      modalHighlightsTitle: 'मुख्य विशेषताएं और क्लिनिकल सुविधाएं:',
      modalClose: 'बंद करें',
      items: [
        {
          id: 'cataract',
          title: 'उन्नत मोतियाबिंद सर्जरी',
          description:
            'त्वरित और दर्द-रहित दृष्टि सुधार के लिए हमारे गोल्ड मेडलिस्ट सर्जन द्वारा माइक्रो-इंसिज़न फेकोइमल्सीफिकेशन सर्जरी।',
          ctaLabel: 'मोतियाबिंद जांच के लिए अपॉइंटमेंट लें',
          details: [
            'बिना टांके, बिना पट्टी, बिना इंजेक्शन दर्द-रहित फेको सर्जरी',
            'रियायती दरों पर सॉफ्ट फोल्डेबल इंट्राऑकुलर लेंस (IOLs)',
            'हर रविवार को विशेष मोतियाबिंद ऑपरेशन दिवस',
            '2019–2025 के दौरान रियायती दर पर 2,000+ सफल नेत्र ऑपरेशन',
          ],
        },
        {
          id: 'exams',
          title: 'संपूर्ण नेत्र जांच',
          description:
            'बच्चों और वयस्कों की विस्तृत दृष्टि जांच, ड्राई-आई मूल्यांकन और आँखों के आंतरिक भागों की संपूर्ण स्वास्थ्य जांच।',
          ctaLabel: 'नेत्र जांच के लिए अपॉइंटमेंट लें',
          details: [
            'हर शुक्रवार सुबह 9 से शाम 5 बजे तक बिल्कुल मुफ़्त नेत्र जांच (शून्य शुल्क)',
            'स्लिट-लैंप बायोमाइक्रोस्कोपी और आधुनिक डायग्नोस्टिक उपकरण',
            'कम्प्यूटराइज्ड रिफ्रैक्शन और ड्राई आई सिंड्रोम विश्लेषण',
            'मधुमेह और उच्च रक्तचाप से जुड़ी नेत्र जांच',
          ],
        },
        {
          id: 'optical',
          title: 'ऑप्टिकल सेवाएं',
          description:
            'आपकी दृष्टि आवश्यकताओं के अनुसार अस्पताल में ही प्रिस्क्रिप्शन चश्मे, फैशन फ्रेम और सटीक ऑप्टिकल लेंस की सुविधा।',
          ctaLabel: 'ऑप्टिकल सेवा के लिए अपॉइंटमेंट लें',
          details: [
            'एंटी-ग्लेयर, ब्लू-फिल्टर और प्रोग्रेसिव चश्मा लेंस की विस्तृत श्रृंखला',
            'सटीक प्रिस्क्रिप्शन सत्यापन और ऑप्टिकल फ्रेम फिटिंग',
            'चश्मे का सटीक संरेखण और फ्रेम एडजस्टमेंट',
            'बच्चों और वयस्कों के लिए टिकाऊ आईवियर संग्रह',
          ],
        },
      ],
    },
    quiz: {
      badge: 'इंटरैक्टिव टूल',
      heading: 'दृष्टि स्व-मूल्यांकन क्विज़',
      subheading:
        'यह जानने के लिए 4 सरल प्रश्नों के उत्तर दें कि क्या आपको पेशेवर नेत्र जांच करवानी चाहिए।',
      questionProgress: 'प्रश्न {current} / {total}',
      bookExam: 'क्लिनिकल जांच बुक करें',
      retakeQuiz: 'क्विज़ फिर से दें',
      questions: [
        {
          question: 'रात में या कम रोशनी में आपकी दृष्टि कैसी रहती है?',
          options: [
            { text: 'स्पष्ट और आरामदायक, कोई तेज चमक नहीं लगती', points: 1 },
            { text: 'हेडलाइट्स धुंधली दिखती हैं या उनके चारों ओर घेरे दिखते हैं', points: 2 },
            { text: 'बहुत कठिन है, मैं रात में वाहन चलाने से पूरी तरह बचता/बचती हूँ', points: 3 },
          ],
        },
        {
          question: 'क्या आपको धुंधलापन, दोहरा दिखना या रंग फीके दिखने का अनुभव होता है?',
          options: [
            { text: 'कभी नहीं, रंग चमकदार और विवरण स्पष्ट दिखते हैं', points: 1 },
            { text: 'कभी-कभी चीज़ें हल्की धुंधली या फीकी लगती हैं', points: 2 },
            { text: 'अक्सर अक्षर दोहरे दिखते हैं और रंगों का अंतर कम लगता है', points: 3 },
          ],
        },
        {
          question: 'क्या स्क्रीन के उपयोग के दौरान आँखों में सूखापन, जलन या सिरदर्द होता है?',
          options: [
            { text: 'शायद ही कभी या नहीं, मेरी आँखें ठीक रहती हैं', points: 1 },
            { text: 'लंबे कामकाजी दिन के बाद कभी-कभी होता है, फिर ठीक हो जाता है', points: 2 },
            { text: 'लगभग रोज़ होता है, इससे पढ़ने-लिखने और काम में परेशानी होती है', points: 3 },
          ],
        },
        {
          question: 'आपने पिछली बार पेशेवर संपूर्ण नेत्र जांच कब करवाई थी?',
          options: [
            { text: 'पिछले 12 महीनों के भीतर', points: 1 },
            { text: '1 से 2 साल पहले', points: 2 },
            { text: '2 साल से अधिक समय पहले (या कभी नहीं)', points: 3 },
          ],
        },
      ],
      results: {
        healthy: {
          title: 'स्वस्थ दृष्टि प्रोफ़ाइल',
          status: 'अच्छी स्थिति',
          message:
            'आपकी दृष्टि संबंधी आदतें स्वस्थ दृष्टि दर्शाती हैं! फिर भी, सर्वोत्तम नेत्र स्वास्थ्य बनाए रखने के लिए हर 1-2 साल में नियमित संपूर्ण नेत्र जांच कराने की सलाह दी जाती है।',
          action: 'अपनी आँखों को स्वस्थ रखने के लिए नियमित जांच का समय निर्धारित करें।',
        },
        mild: {
          title: 'आँखों में हल्का तनाव पाया गया',
          status: 'मध्यम चिंता',
          message:
            'आपके लक्षण कंप्यूटर विज़न स्ट्रेन या नंबर में हल्के बदलाव का संकेत देते हैं। विशेष रूप से यदि एक साल से अधिक समय हो गया है, तो आँखों की जांच करवाना बेहद आवश्यक है।',
          action: 'चश्मे के नंबर की जांच या ड्राई आई उपचार के लिए संपूर्ण स्क्रीनिंग बुक करें।',
        },
        priority: {
          title: 'चिकित्सीय मूल्यांकन की सलाह दी जाती है',
          status: 'प्राथमिकता जांच',
          message:
            'आपके उत्तर रोशनी के घेरे, कम रोशनी में कठिनाई या अधिक तनाव जैसे लक्षण दर्शाते हैं। ये मोतियाबिंद, दृष्टि दोष या ड्राई आई सिंड्रोम के शुरुआती संकेत हो सकते हैं।',
          action:
            'हम अपने गोल्ड मेडलिस्ट सर्जन से प्राथमिकता के आधार पर नेत्र परीक्षण कराने की अनुशंसा करते हैं।',
        },
      },
    },
    reviews: {
      badge: 'वास्तविक अनुभव',
      heading: 'मरीजों का विश्वास और स्नेह',
      verifiedRating: 'सत्यापित Google रेटिंग',
      satisfactionHeading: 'मरीज संतुष्टि रेटिंग',
      basedOn: '9 सत्यापित Google समीक्षाओं पर आधारित',
      writeReview: 'Google समीक्षा लिखें',
      prevAria: 'पिछली समीक्षा',
      nextAria: 'अगली समीक्षा',
      slideAriaPrefix: 'स्लाइड पर जाएं',
      items: [
        {
          author: 'मेहुल चौधरी',
          role: 'मरीज के मित्र',
          initial: 'M',
          bgColor: 'bg-blue-600',
          rating: 5,
          time: '1 साल पहले',
          text: 'कुछ महीने पहले मैं इस अस्पताल में गया था, यह बहुत ही साफ-सुथरा और स्वच्छ अस्पताल है। मैंने अपने सबसे करीबी दोस्त कुलदीप की आँख का ऑपरेशन कराया था। अनुभव बहुत ही सुखद रहा। अब कुलदीप की आँखों में कोई समस्या नहीं है। मैं और मेरा दोस्त दीप आई हॉस्पिटल के आभारी हैं 🙏',
        },
        {
          author: 'विष्णुभाई पटेल',
          role: 'मरीज',
          initial: 'V',
          bgColor: 'bg-purple-700',
          rating: 5,
          time: '1 साल पहले',
          text: 'बेचराजी के इस दीप आई हॉस्पिटल में गोल्ड मेडलिस्ट नेत्र सर्जन द्वारा बेहतरीन आँख का ऑपरेशन किया गया। यहाँ का कार्य और नेक स्टाफ बहुत अच्छा है।',
        },
        {
          author: 'फैज़ान पधियार',
          role: 'लोकल गाइड • 68 समीक्षाएं',
          initial: 'F',
          bgColor: 'bg-indigo-600',
          rating: 5,
          time: '8 महीने पहले',
          text: 'उत्कृष्ट सेवा और उच्च पेशेवर मानक। दीप आई हॉस्पिटल में बेहतरीन स्वच्छता, अत्याधुनिक जांच उपकरण और एक शानदार सर्जन हैं। बेचराजी के सर्वश्रेष्ठ नेत्र क्लिनिक के रूप में पूरी तरह अनुशंसित।',
        },
      ],
    },
    about: {
      imageAlt: 'गोल्ड मेडलिस्ट नेत्र सर्जन',
      badgeTop: 'गोल्ड मेडलिस्ट',
      badgeBottom: 'नेत्र विज्ञान',
      kicker: 'हम कौन हैं',
      heading: 'बेचराजी में उन्नत नेत्र देखभाल के अग्रणी',
      para1Before: '',
      hospitalName: 'दीप आई हॉस्पिटल',
      para1After:
        ' में हमारा लक्ष्य सरल है: आपकी दृष्टि और सुविधा। हमारे पुरस्कार विजेता गोल्ड मेडलिस्ट नेत्र सर्जन के मार्गदर्शन में हमने गुजरात में हजारों मरीजों का सफल उपचार किया है और बेहतर दृष्टि के साथ उन्हें उनके दैनिक जीवन में लौटाया है।',
      para2:
        'हमें अत्यंत स्वच्छ, रोगाणु-मुक्त और सुव्यवस्थित अस्पताल वातावरण बनाए रखने पर गर्व है। हमारे क्लिनिक में उन्नत जांच सुविधाएं और आरामदायक रिकवरी व्यवस्था है, जो पूर्णतः सुखद चिकित्सीय अनुभव प्रदान करती है।',
      credentials: [
        {
          title: 'गोल्ड मेडलिस्ट सर्जन',
          desc: 'उन्नत नेत्र शल्य चिकित्सा में उत्कृष्टता के लिए राष्ट्रीय स्तर पर सम्मानित।',
        },
        {
          title: 'नेक और संवेदनशील स्टाफ',
          desc: 'मरीज-प्रथम देखभाल और स्पष्ट परामर्श के लिए प्रसिद्ध।',
        },
        {
          title: 'व्हीलचेयर सुलभ सुविधा',
          desc: 'मरीजों के लिए व्हीलचेयर सुविधा, सुगम प्रवेश द्वार और क्लाइंट्स के लिए ओपन लॉट कार पार्किंग।',
        },
      ],
    },
    appointment: {
      kicker: 'आसान ऑनलाइन बुकिंग',
      heading: 'अपनी नेत्र जांच का समय निर्धारित करें',
      subheading:
        'नीचे दिया गया फॉर्म भरें, और हमारा नेक क्लिनिकल स्टाफ आपका समय सुनिश्चित करने के लिए 2 घंटे के भीतर आपसे संपर्क करेगा।',
      validationAlert: 'कृपया नाम, फोन नंबर और तारीख भरें।',
      nameLabel: 'पूरा नाम',
      namePlaceholder: 'अपना नाम लिखें',
      phoneLabel: 'फोन नंबर',
      phonePlaceholder: 'अपना मोबाइल नंबर लिखें',
      emailLabel: 'ईमेल पता',
      emailPlaceholder: 'name@example.com',
      dateLabel: 'पसंदीदा तारीख',
      timeLabel: 'पसंदीदा समय स्लॉट',
      timeOptions: {
        morning: 'सुबह (9:00 AM - 12:00 PM)',
        afternoon: 'दोपहर (12:00 PM - 3:00 PM)',
        evening: 'दोपहर बाद (3:00 PM - 5:00 PM)',
      },
      timeLabels: {
        morning: 'सुबह',
        afternoon: 'दोपहर',
        evening: 'दोपहर बाद',
      },
      serviceLabel: 'आवश्यक सेवा चुनें',
      serviceOptions: {
        general: 'नियमित नेत्र जांच',
        cataract: 'उन्नत मोतियाबिंद परामर्श',
        prescription: 'ऑप्टिकल एवं चश्मा फिटिंग',
      },
      notesLabel: 'अतिरिक्त नोट्स या लक्षण (वैकल्पिक)',
      notesPlaceholder:
        'अपनी किसी भी समस्या या दृष्टि संबंधी लक्षणों के बारे में बताएं...',
      submitButton: 'अपॉइंटमेंट स्लॉट का अनुरोध करें',
      successTitle: 'अपॉइंटमेंट अनुरोध प्राप्त हुआ!',
      successBody1: 'धन्यवाद, ',
      successBody2:
        '। दीप आई हॉस्पिटल का क्लिनिकल स्टाफ आपका स्लॉट कन्फर्म करने के लिए शीघ्र ही ',
      successBody3: ' पर संपर्क करेगा।',
      receiptService: 'चयनित सेवा:',
      receiptDate: 'पसंदीदा तारीख:',
      receiptSession: 'पसंदीदा सत्र:',
      submitAnother: 'नया अनुरोध सबमिट करें',
    },
    charitable: {
      badge: 'ट्रस्ट रजि. नं. एफ/1983 / मेहसाणा',
      heading: 'चैरिटेबल नेत्र सेवा और नेत्रमणि दान',
      subheading:
        'आई केयर चैरिटेबल ट्रस्ट द्वारा संचालित — रियायती दरों और मुफ़्त ऑपरेशन द्वारा ज़रूरतमंद मरीजों को आधुनिक नेत्र देखभाल।',
      statsPeriod: '01-11-2019 से 31-03-2025 तक की सेवा उपलब्धियाँ',
      stats: [
        {
          value: '2,000',
          label: 'रियायती दर पर सफल नेत्र ऑपरेशन',
        },
        {
          value: '350',
          label: 'दानदाताओं के सहयोग से BPL (0–20 स्कोर) मुफ़्त ऑपरेशन',
        },
        {
          value: '275',
          label: 'मरीजों को ₹1,000 Extra राहत सहायता',
        },
      ],
      programs: [
        {
          tag: 'हर शुक्रवार • बिल्कुल मुफ़्त',
          title: 'बिना किसी शुल्क के मुफ़्त नेत्र जांच',
          desc: 'हर शुक्रवार सुबह 9:00 से शाम 5:00 बजे तक आधुनिक उपकरणों द्वारा बिना किसी परामर्श शुल्क के बिल्कुल मुफ़्त नेत्र परीक्षण किया जाता है।',
        },
        {
          tag: 'हर रविवार',
          title: 'बिना टांके-पट्टी फेको मोतियाबिंद सर्जरी',
          desc: 'हर रविवार आधुनिक फेको मशीन से बिना टांके, बिना पट्टी व बिना इंजेक्शन के रियायती दर पर सॉफ्ट फोल्डेबल नेत्रमणि लेंस प्रत्यारोपण।',
        },
        {
          tag: '₹1,000/- Extra राहत',
          title: 'BPL, विधवा बहनों और दिव्यांग मरीजों के लिए सहायता',
          desc: 'BPL लाभार्थियों, विधवा/परित्यक्ता बहनों तथा दिव्यांग/अशक्त मरीजों को किसी भी नेत्र ऑपरेशन पर अस्पताल की ओर से ₹1,000/- की अतिरिक्त राहत।',
        },
        {
          tag: 'प्रतिदिन सुबह 9:00 – शाम 5:00',
          title: 'प्रतिदिन रियायती नेत्र सेवाएं',
          desc: 'प्रतिदिन सुबह 9:00 से शाम 5:00 बजे तक अत्याधुनिक उपकरणों द्वारा रियायती दरों पर नेत्र जांच एवं उपचार उपलब्ध है।',
        },
      ],
      donationTitle: 'अति-गरीब BPL मरीजों के मुफ़्त ऑपरेशन हेतु नेत्रमणि दान करें',
      donationDesc:
        '0–20 स्कोर वाले अति-गरीब BPL लाभार्थियों के मुफ़्त नेत्र ऑपरेशन के लिए अपने बच्चे या प्रियजन के जन्मदिन, मुंडन/बाबरी, विवाह वर्षगाँठ या पुण्यतिथि पर नेत्रमणि दान कर पुण्य लाभ लें।',
      taxBenefitBadge: 'आपका दान आयकर धारा 80G के अंतर्गत कर छूट के लिए पात्र है',
      bankTitle: 'नेत्रमणि दान हेतु बैंक विवरण',
      bankFields: {
        bankNameLabel: 'बैंक का नाम',
        bankNameValue: 'बैंक ऑफ बड़ौदा (Bank of Baroda)',
        branchLabel: 'शाखा',
        branchValue: 'इंडस्ट्रियल एस्टेट - मेहसाणा',
        holderLabel: 'खाता धारक',
        holderValue: 'आई केयर चैरिटेबल ट्रस्ट (Eye Care Charitable Trust)',
        accountLabel: 'खाता संख्या',
        accountValue: '20060200001101',
        ifscLabel: 'IFSC CODE',
        ifscValue: 'BARB0INDMEH',
      },
      copyLabel: 'कॉपी',
      copiedLabel: 'कॉपी हुआ',
      contactsTitle: 'संपर्क अधिकारी',
      contactsSubtitle: 'चिकित्सीय मार्गदर्शन या नेत्रमणि दान के लिए सीधा संपर्क करें',
      contacts: [
        {
          name: 'डॉ. वी. एम. पटेल (चेयरमैन)',
          role: 'आई केयर चैरिटेबल ट्रस्ट - मेहसाणा',
          phone: '98985 28899',
          tel: '09898528899',
        },
        {
          name: 'श्री आई. आर. देसाई (हॉस्पिटल इंचार्ज)',
          role: 'दीप आई हॉस्पिटल - बेचराजी',
          phone: '96386 12295',
          tel: '09638612295',
        },
      ],
    },
    contact: {
      kicker: 'हमसे मिलें',
      heading: 'समय और स्थान विवरण',
      clinicName: 'दीप आई हॉस्पिटल',
      trustReg: 'ट्रस्ट रजि. नं. एफ/1983 / मेहसाणा',
      addressLabel: 'पता',
      addressLine1: 'ब्लॉक-बी / एस-213 से 218, सेठ प्रहलाद बाजार, उमियावाडी के सामने,',
      addressLine2: 'शंखलपुर रोड, बेचराजी, गुजरात 384415',
      plusCode: 'Google Plus कोड: G23V+6J बेचराजी, गुजरात',
      phoneLabel: 'फोन कॉल',
      phoneSubtext: 'श्री आई. आर. देसाई (हॉस्पिटल इंचार्ज) • सुबह 9 से शाम 5 बजे',
      wheelchairTitle: 'व्हीलचेयर सुविधा',
      wheelchairSubtitle: 'मरीजों के लिए व्हीलचेयर की सुविधा',
      parkingTitle: 'कार पार्किंग',
      parkingSubtitle: 'क्लाइंट्स के लिए मुफ़्त ओपन लॉट पार्किंग',
      directionsButton: 'Google Maps पर दिशा-निर्देश प्राप्त करें',
      timingsTitle: 'क्लिनिक का समय',
      timingsSubtitle: 'प्रतिदिन सुबह 9:00 से शाम 5:00 बजे',
      fridayTag: 'मुफ़्त जांच',
      sundayTag: 'मोतियाबिंद ऑपरेशन',
      statusOpenNow: 'अभी खुला है',
      statusOpensAt: 'सुबह 9:00 बजे खुलेगा',
      statusClosedNow: 'अभी बंद है',
      statusClosedToday: 'आज बंद है',
      todayBadge: 'आज',
      closedLabel: 'बंद',
      openHours: '9:00 AM - 5:00 PM',
      days: {
        Monday: 'सोमवार',
        Tuesday: 'मंगलवार',
        Wednesday: 'बुधवार',
        Thursday: 'गुरुवार',
        Friday: 'शुक्रवार',
        Saturday: 'शनिवार',
        Sunday: 'रविवार',
      },
      holidayNote:
        '* हर शुक्रवार को मुफ़्त नेत्र जांच (शून्य शुल्क) और हर रविवार को रियायती दर पर मोतियाबिंद ऑपरेशन। सार्वजनिक अवकाश पर आने से पहले फोन करके पुष्टि करें।',
    },
    footer: {
      description:
        'आई केयर चैरिटेबल ट्रस्ट (रजि. नं. एफ/1983 / मेहसाणा) द्वारा संचालित। बेचराजी में रियायती नेत्र जांच, बिना टांके मोतियाबिंद सर्जरी और ऑप्टिकल सेवाएं।',
      quickLinksTitle: 'त्वरित लिंक',
      links: {
        services: 'हमारी सेवाएं',
        charitable: 'चैरिटेबल सेवा एवं दान',
        quiz: 'दृष्टि क्विज़',
        reviews: 'मरीज समीक्षाएं',
        about: 'सर्जन परिचय',
        contact: 'समय और पता',
      },
      contactInfoTitle: 'संपर्क जानकारी',
      phoneConsultation: 'हॉस्पिटल इंचार्ज (श्री आई. आर. देसाई)',
      clinicAddress: 'क्लिनिक पता',
      fullAddress:
        'ब्लॉक-बी / एस-213 से 218, सेठ प्रहलाद बाजार, उमियावाडी के सामने, शंखलपुर रोड, बेचराजी, गुजरात 384415',
      newsletterTitle: 'न्यूज़लेटर',
      newsletterDesc:
        'हमारे सर्जन से हर महीने आँखों के स्वास्थ्य और दृष्टि देखभाल के सुझाव प्राप्त करें।',
      newsletterPlaceholder: 'आपका ईमेल',
      newsletterSuccess: 'सफलतापूर्वक सब्सक्राइब हो गया!',
      disclaimer:
        'अस्वीकरण: इस वेबसाइट पर दिया गया दृष्टि स्व-मूल्यांकन क्विज़ केवल शैक्षिक और प्रारंभिक मार्गदर्शन के लिए है। यह पेशेवर चिकित्सीय सलाह, नेत्र परीक्षा या निदान का विकल्प नहीं है। सदैव योग्य नेत्र रोग विशेषज्ञ से परामर्श लें।',
      madeFor: 'के लिए निर्मित:',
      hospitalName: 'दीप आई हॉस्पिटल',
      rights: 'दीप आई हॉस्पिटल। सर्वाधिकार सुरक्षित।',
    },
  },
};

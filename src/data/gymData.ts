export interface MembershipPlan {
  id: string;
  name: string;
  subtitle: string;
  firstMonthPrice: string;
  renewalPrice: string;
  featured?: boolean;
  features: string[];
}

export interface TrainingProgram {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  image: string;
  imagePosition?: string;
  schedule: string;
  focus: string;
  equipment: string[];
  details: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  photo: string;
  certifications: string;
  bio: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Gym Interior'
    | 'Workout Equipment'
    | 'Weight Training'
    | 'Cardio Section'
    | 'Fitness Activities';
  caption: string;
  image: string;
  imagePosition?: string;
  spanWide?: boolean;
}

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Modern Equipment',
    description:
      'Calibrated Olympic barbells, power racks, competition benches, and commercial resistance machines inspected daily.',
  },
  {
    index: '02',
    title: 'Professional Trainers',
    description:
      'Certified strength, conditioning, and physique specialists actively coaching technique and progression on the floor.',
  },
  {
    index: '03',
    title: 'Friendly Environment',
    description:
      'A disciplined yet welcoming training community built to keep beginners comfortable and experienced lifters consistent.',
  },
  {
    index: '04',
    title: 'Personal Fitness Guidance',
    description:
      'Structured workout splits, form checks, and practical weekly targets tailored around your schedule and starting point.',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'student',
    name: 'STUDENT PLAN',
    subtitle: 'Built for college & school athletes',
    firstMonthPrice: '₹600',
    renewalPrice: '₹500',
    featured: false,
    features: [
      'Gym Access',
      'Basic Workout Guidance',
      'Full Free-Weights & Cardio Floor',
      'Initial Fitness Orientation',
    ],
  },
  {
    id: 'working-professional',
    name: 'WORKING PROFESSIONAL PLAN',
    subtitle: 'Flexible training before or after work',
    firstMonthPrice: '₹800',
    renewalPrice: '₹600',
    featured: false,
    features: [
      'Gym Access',
      'Workout Guidance',
      'Early Morning & Late Evening Slots',
      'Monthly Progress Check-In',
    ],
  },
  {
    id: 'premium',
    name: 'PREMIUM PLAN',
    subtitle: 'Complete coaching & priority access',
    firstMonthPrice: '₹2,400',
    renewalPrice: '₹1,800',
    featured: true,
    features: [
      'Premium Fitness Experience',
      'Personal Training Guidance',
      'Priority Support',
      'Custom Workout & Nutrition Split',
    ],
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'weight-training',
    index: '01',
    title: 'Weight Training',
    shortDesc:
      'Master compound lifts and targeted resistance work with calibrated plates, dumbbells, and cable stations.',
    image: '/src/assets/images/gym_weights_equipment_1797593334089.jpg',
    imagePosition: 'object-center',
    schedule: '4–5 Sessions / Week · 60 Min',
    focus: 'Progressive Overload & Joint Stability',
    equipment: ['Olympic Barbells', 'Dumbbell Rack (2.5–50 kg)', 'Dual Cable Towers'],
    details:
      'Our Weight Training track builds foundational movement patterns across squats, presses, rows, and accessory isolation work. Coaches guide proper tempo, breathing, and weekly load progression.',
  },
  {
    id: 'strength-training',
    index: '02',
    title: 'Strength Training',
    shortDesc:
      'Structured barbell cycles engineered to increase maximal force, posture resilience, and athletic power.',
    image: '/src/assets/images/hero_gym_interior_1797593333157.jpg',
    imagePosition: 'object-left',
    schedule: '3–4 Sessions / Week · 75 Min',
    focus: 'Power Racks & Compound Mastery',
    equipment: ['Competition Power Racks', 'Calibrated Plates', 'Deadlift Platforms'],
    details:
      'Focused on squat, bench press, deadlift, and overhead press mechanics. Designed with periodized rep ranges so you steadily add kilos to the bar safely.',
  },
  {
    id: 'cardio-training',
    index: '03',
    title: 'Cardio Training',
    shortDesc:
      'High-output endurance sessions combining curved treadmills, rowers, and conditioning intervals.',
    image: '/src/assets/images/gym_cardio_conditioning_1797593334596.jpg',
    imagePosition: 'object-center',
    schedule: '3–5 Sessions / Week · 45 Min',
    focus: 'VO2 Max & Stamina Conditioning',
    equipment: ['Curved Sprint Treadmills', 'Concept Rowers', 'Battle Ropes & Turf'],
    details:
      'Improve cardiovascular capacity and work-rate recovery using structured Zone 2 aerobic base blocks alongside high-intensity anaerobic intervals.',
  },
  {
    id: 'muscle-building',
    index: '04',
    title: 'Muscle Building',
    shortDesc:
      'Hypertrophy-driven training splits targeting balanced muscle symmetry, volume, and controlled execution.',
    image: '/src/assets/images/trainer_bodybuilding_coach_1797593333812.jpg',
    imagePosition: 'object-top',
    schedule: '5 Sessions / Week · 65 Min',
    focus: 'Hypertrophy Volume & Symmetry',
    equipment: ['Plate-Loaded Machines', 'Incline & Decline Benches', 'EZ-Curl & Specialty Bars'],
    details:
      'Push-pull-legs and upper-lower splits structured around mechanical tension, optimal weekly set volume, and mind-muscle connection.',
  },
  {
    id: 'weight-management',
    index: '05',
    title: 'Weight Management',
    shortDesc:
      'Sustainable fat-loss and metabolic conditioning paired with practical daily habit and nutrition guidance.',
    image: '/src/assets/images/trainer_athletic_coach_1797593334295.jpg',
    imagePosition: 'object-top',
    schedule: '4–5 Sessions / Week · 50 Min',
    focus: 'Body Recomposition & Energy Balance',
    equipment: ['Kettlebell Bays', 'Metabolic Circuits', 'Body Composition Scale'],
    details:
      'Combines full-body resistance circuits with brisk conditioning intervals to preserve lean muscle mass while steadily reducing body fat.',
  },
  {
    id: 'personal-training',
    index: '06',
    title: 'Personal Training',
    shortDesc:
      'Dedicated 1-on-1 coaching with individualized programming, real-time form correction, and accountability.',
    image: '/src/assets/images/trainer_strength_coach_1797593331316.jpg',
    imagePosition: 'object-top',
    schedule: 'Flexible Appointment Slots',
    focus: '1-on-1 Custom Coaching',
    equipment: ['Full Facility Priority Access', 'Mobility Assessment Tools', 'Progress Logs'],
    details:
      'Work directly with a senior SSS MUSCLE FACTORY coach who tracks every rep, adapts workouts to your recovery, and keeps you locked onto your target timeline.',
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'arjun-deshmukh',
    name: 'Arjun Deshmukh',
    specialization: 'Strength & Hypertrophy',
    experience: '9+ Years Experience',
    photo: '/src/assets/images/trainer_strength_coach_1797593331316.jpg',
    certifications: 'CSCS Certified · Powerlifting Coach',
    bio: 'Leads foundational barbell programming and progressive strength cycles for beginners and competitive lifters.',
  },
  {
    id: 'meera-krishnan',
    name: 'Meera Krishnan',
    specialization: 'Cardio & Weight Management',
    experience: '7+ Years Experience',
    photo: '/src/assets/images/trainer_athletic_coach_1797593334295.jpg',
    certifications: 'ACE Personal Trainer · Sports Nutrition',
    bio: 'Specializes in sustainable body recomposition, kettlebell conditioning, and high-energy metabolic circuits.',
  },
  {
    id: 'rohan-verma',
    name: 'Rohan Verma',
    specialization: 'Bodybuilding & Personal Training',
    experience: '11+ Years Experience',
    photo: '/src/assets/images/trainer_bodybuilding_coach_1797593333812.jpg',
    certifications: 'ISSA Master Trainer · Physique Specialist',
    bio: 'Focuses on precision hypertrophy splits, injury-safe biomechanics, and 1-on-1 physique transformation coaching.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-interior',
    title: 'Main Training Arena',
    category: 'Gym Interior',
    caption: '12,000 sq. ft. black-steel strength floor with Olympic lifting bays and natural perimeter light.',
    image: '/src/assets/images/hero_gym_interior_1797593333157.jpg',
    imagePosition: 'object-center',
    spanWide: true,
  },
  {
    id: 'gal-equipment',
    title: 'Calibrated Plates & Bars',
    category: 'Workout Equipment',
    caption: 'Competition-grade knurled steel barbells, bumper plates, and full matte dumbbell racks.',
    image: '/src/assets/images/gym_weights_equipment_1797593334089.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-cardio',
    title: 'Cardio & Conditioning Turf',
    category: 'Cardio Section',
    caption: 'Curved sprint treadmills, Concept rowers, and heavy battle ropes on high-grip turf.',
    image: '/src/assets/images/gym_cardio_conditioning_1797593334596.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-weights',
    title: 'Heavy Resistance Zone',
    category: 'Weight Training',
    caption: 'Dedicated heavy dumbbell and rack zone coached for strict posture and progressive overload.',
    image: '/src/assets/images/trainer_bodybuilding_coach_1797593333812.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-activities',
    title: 'Guided Conditioning & Mobility',
    category: 'Fitness Activities',
    caption: 'Functional kettlebell sessions and coached athletic circuits tailored to every fitness level.',
    image: '/src/assets/images/trainer_athletic_coach_1797593334295.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-coaching',
    title: '1-on-1 Coaching Floor',
    category: 'Fitness Activities',
    caption: 'Direct floor supervision ensuring safe technique, tempo control, and measurable weekly gains.',
    image: '/src/assets/images/trainer_strength_coach_1797593331316.jpg',
    imagePosition: 'object-top',
  },
];

export const CONTACT_INFO = {
  gymName: 'SSS MUSCLE FACTORY',
  phone: '+91 98405 72310',
  email: 'frontdesk@sssmusclefactory.in',
  address: 'No. 42, Velachery Main Road, Guindy Industrial Estate, Chennai — 600032',
  hours: [
    { days: 'Monday – Saturday', time: '5:30 AM – 10:30 PM' },
    { days: 'Sunday', time: '7:00 AM – 2:00 PM' },
  ],
};

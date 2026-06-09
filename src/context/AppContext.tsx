/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  MembershipPlan,
  ClassSession,
  Trainer,
  GalleryItem,
  BlogPost,
  WorkoutLog,
  PaymentRecord,
  Notification
} from '../types';

interface AppContextType {
  user: User | null;
  plans: MembershipPlan[];
  trainers: Trainer[];
  classes: ClassSession[];
  gallery: GalleryItem[];
  blogs: BlogPost[];
  workoutLogs: WorkoutLog[];
  payments: PaymentRecord[];
  notifications: Notification[];
  toasts: { id: string; message: string; type: 'success' | 'error' | 'info' }[];
  bookedClassIds: string[];
  
  // Auth Functions
  login: (email: string, password: string) => Promise<boolean>;
  registerUser: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  requestPasswordReset: (email: string) => Promise<boolean>;
  
  // Membership Functions
  purchaseMembership: (planId: string, billingCycle: 'monthly' | 'yearly', cardDetails?: any) => Promise<void>;
  cancelMembership: () => void;
  updateProfile: (updated: Partial<User>) => void;
  
  // Interactive Bookings  
  bookClass: (classId: string) => void;
  cancelBookedClass: (classId: string) => void;
  
  // System Functions
  addNotification: (title: string, message: string, type: 'success' | 'alert' | 'info') => void;
  clearNotification: (id: string) => void;
  markNotificationsAsRead: () => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

// --- MOCK CONSTANTS DATA ---
const INITIAL_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    name: 'Standard Access',
    priceMonthly: 59,
    priceYearly: 499,
    features: [
      'Access to state-of-the-art gym floor',
      'Locker room, dry sauna & premium showers',
      'Free high-speed secure Wi-Fi',
      '1 Complimentary physical evaluation',
      'Standard PrimeFit mobile app companion'
    ],
    popular: false,
    glowColor: 'zinc',
    btnGradient: 'bg-zinc-800 hover:bg-zinc-700 text-white',
    shortDesc: 'Perfect for dedicated self-starters seeking world-class training equipment.'
  },
  {
    id: 'pro',
    name: 'VIP Performance',
    priceMonthly: 99,
    priceYearly: 899,
    features: [
      'Everything in Standard Access',
      'Unlimited group fitness programming (CrossFit, Yoga, MMA)',
      '3 Guest passes per billing cycle',
      'Monthly body composition & health diagnostics',
      'Complimentary clean towel & fresh juice service',
      'Access to steam rooms & recovery labs'
    ],
    popular: true,
    glowColor: 'cyan',
    btnGradient: 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)]',
    badgeText: 'BEST VALUE',
    shortDesc: 'Unlock our premier training environments, recovery suites, and classes.'
  },
  {
    id: 'elite',
    name: 'Elite Executive',
    priceMonthly: 199,
    priceYearly: 1799,
    features: [
      'Everything in VIP Performance',
      'Unlimited 1-on-1 private coaching (2 sessions/week)',
      'Customized metabolic & genetics nutrition sequencing',
      '24/7 Concierge trainer and virtual health hotline',
      'Complimentary pre-workout & post-workout protein shakes',
      'VIP private parking & priority premium facilities access',
      'Access to hyperbaric oxygen chambers & cold plunges'
    ],
    popular: false,
    glowColor: 'purple',
    btnGradient: 'bg-gradient-to-r from-purple-500 to-fuchsia-600 hover:opacity-90 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]',
    badgeText: 'ULTIMATE LUXURY',
    shortDesc: 'The apex tier of physical transformation, private coaching, and advanced biohacking.'
  }
];

const INITIAL_TRAINERS: Trainer[] = [
  {
    id: 't1',
    name: 'Marcus Sterling',
    specialty: 'CrossFit Head Coach & Weightlifting',
    experience: '12 Years Experience',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&auto=format&fit=crop&q=80',
    instagram: '@marcus_primefit',
    rating: 4.9,
    bio: 'Marcus is a former collegiate athlete who specializes in explosiveness, compound lift mechanics, and high-intensity interval conditioning. Under his expert watch, you will build raw power.',
    certifications: ['CF-L4 Elite Coach', 'USA Weightlifting L2', 'NSCA Certified Strength & Conditioning Specialist']
  },
  {
    id: 't2',
    name: 'Sofia Chen',
    specialty: 'Yogic Science & Holistic Breathwork',
    experience: '10 Years Experience',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80',
    instagram: '@sofia_mindful',
    rating: 4.8,
    bio: 'Sofia trained in Mysore, India. She infuses classical Vinyasa methodology with cutting-edge physical mobility techniques and respiratory biohacking for high athletic efficiency.',
    certifications: ['RYT-500 Advanced Yoga Alliance', 'FMS Functional Movement Screen L2', 'Oxygen Advantage Breath Coach']
  },
  {
    id: 't3',
    name: 'Alex "Viper" Kovac',
    specialty: 'MMA, Kickboxing & Combat Conditioning',
    experience: '8 Years Experience',
    image: 'https://images.unsplash.com/photo-1549476464-37392f717541?w=600&auto=format&fit=crop&q=80',
    instagram: '@alex_viper_fighting',
    rating: 5.0,
    bio: 'An active lightweight kickboxing competitor. Alex brings champion grit to every combat training drill, focusing heavily on lightning agility, core power, and tactical metabolic resistance.',
    certifications: ['ISKA Kickboxing Black Belt', 'WAKO Certified Trainer', 'NASM Performance Enhancement Specialist']
  },
  {
    id: 't4',
    name: 'Natasha Romanoff',
    specialty: 'HIIT Cardio & Athletic Calisthenics',
    experience: '6 Years Experience',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    instagram: '@natasha_athletics',
    rating: 4.9,
    bio: 'Specializing in dynamic functional athletic movements. Natasha structures workouts that blend calisthenic spatial mastery, fat oxidation, and metabolic endurance protocols.',
    certifications: ['ACE Personal Trainer', 'TRX Suspension Master Coach', 'Fitter Faster Functional Specialist']
  },
  {
    id: 't5',
    name: 'Damon Vance',
    specialty: 'Hypertrophy & Advanced Nutrition Sequencing',
    experience: '15 Years Experience',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80',
    instagram: '@damon_v_physique',
    rating: 4.9,
    bio: 'Damon is an elite physique coach who applies biochemistry to human wellness. Under his precise macros curation, clients shed fat and build lean mass systematically.',
    certifications: ['B.S. Exercise Physiology', 'ISSN Sports Nutritionist', 'NASM Corrective Exercise Specialist']
  }
];

const INITIAL_CLASSES: ClassSession[] = [
  {
    id: 'c1',
    name: 'Metabolic CrossFit Arena',
    category: 'CrossFit',
    trainerId: 't1',
    trainerName: 'Marcus Sterling',
    duration: '45 min',
    difficulty: 'Advanced',
    caloriesBurned: 780,
    time: '07:30 AM',
    day: 'Monday',
    spotsTotal: 15,
    spotsLeft: 8,
    description: 'High cadence WOD (Workout of the Day) featuring thrusters, clean & jerks, gymnastics pullups, and row challenges inside our custom-engineered rig arena.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'c2',
    name: 'Powerlifting Mechanics 101',
    category: 'Strength',
    trainerId: 't5',
    trainerName: 'Damon Vance',
    duration: '60 min',
    difficulty: 'Intermediate',
    caloriesBurned: 520,
    time: '09:00 AM',
    day: 'Monday',
    spotsTotal: 10,
    spotsLeft: 3,
    description: 'Master the big three compound exercises: Squat, Bench Press, and Deadlift. Focuses on nervous system activation, bracing mechanics, and progressive overload.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'c3',
    name: 'MMA Striking & Guard Core',
    category: 'MMA',
    trainerId: 't3',
    trainerName: 'Alex "Viper" Kovac',
    duration: '50 min',
    difficulty: 'Advanced',
    caloriesBurned: 850,
    time: '06:00 PM',
    day: 'Tuesday',
    spotsTotal: 12,
    spotsLeft: 5,
    description: 'Integrates real professional striking mechanics, tactical shield work, head mobility slip patterns, and high-octane rotational core stabilization.',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'c4',
    name: 'Cosmic Vinyasa Flow',
    category: 'Yoga',
    trainerId: 't2',
    trainerName: 'Sofia Chen',
    duration: '60 min',
    difficulty: 'Beginner',
    caloriesBurned: 350,
    time: '08:00 AM',
    day: 'Wednesday',
    spotsTotal: 25,
    spotsLeft: 18,
    description: 'A deeply restorative fluid asana process designed to build extreme kinetic flexibility and respiratory control, set under our immersive dim neon cosmos ceiling.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'c5',
    name: 'Explosive Athletic Cardio Thrash',
    category: 'Cardio',
    trainerId: 't4',
    trainerName: 'Natasha Romanoff',
    duration: '40 min',
    difficulty: 'Intermediate',
    caloriesBurned: 690,
    time: '07:00 PM',
    day: 'Thursday',
    spotsTotal: 20,
    spotsLeft: 10,
    description: 'Calisthenics complexes, agility ladders, plyometric boxes, and resistance sprints geared specifically towards stripping subcutaneous global fat cells.',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'c6',
    name: 'Micronutrient & Keto Integration',
    category: 'Nutrition',
    trainerId: 't5',
    trainerName: 'Damon Vance',
    duration: '45 min',
    difficulty: 'Beginner',
    caloriesBurned: 150,
    time: '11:00 AM',
    day: 'Friday',
    spotsTotal: 30,
    spotsLeft: 22,
    description: 'Deconstruct cellular metabolic fuel models. Learn how to sequence carbohydrates for maximum training outputs and select recovery trace minerals.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'c7',
    name: 'Weekend Hero MMA Cage Drill',
    category: 'MMA',
    trainerId: 't3',
    trainerName: 'Alex "Viper" Kovac',
    duration: '60 min',
    difficulty: 'Advanced',
    caloriesBurned: 910,
    time: '10:00 AM',
    day: 'Saturday',
    spotsTotal: 10,
    spotsLeft: 2,
    description: 'Fast, relentless sparring intervals, submission setup drills, and ground-and-pound anaerobic lung burn for the ultimate weekend athlete.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80'
  }
];

const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    type: 'photo',
    category: 'facilities',
    url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&auto=format&fit=crop&q=80',
    title: 'The Cyber-Grid Coaching Zone'
  },
  {
    id: 'g2',
    type: 'photo',
    category: 'facilities',
    url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
    title: 'Elite Power Rack Platform'
  },
  {
    id: 'g3',
    type: 'photo',
    category: 'classes',
    url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&auto=format&fit=crop&q=80',
    title: 'Kinetic Agility and Speed Lab'
  },
  {
    id: 'g4',
    type: 'photo',
    category: 'community',
    url: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&auto=format&fit=crop&q=80',
    title: 'PrimeFit Executive Member Lounge'
  },
  {
    id: 'g5',
    type: 'transformation',
    category: 'transformations',
    beforeUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&auto=format&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&auto=format&fit=crop&q=80',
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&auto=format&fit=crop&q=80',
    title: 'Vikram Mehta (Fat Loss & Core Sculpting)',
    weeks: 12
  },
  {
    id: 'g6',
    type: 'transformation',
    category: 'transformations',
    beforeUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&auto=format&fit=crop&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&auto=format&fit=crop&q=80',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&auto=format&fit=crop&q=80',
    title: 'Clarissa Santos (Competition Strength & Lean Slicing)',
    weeks: 16
  },
  {
    id: 'g7',
    type: 'video',
    category: 'classes',
    url: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&auto=format&fit=crop&q=80',
    title: 'Immersive Neon Box Sprints Trailer'
  },
  {
    id: 'g8',
    type: 'photo',
    category: 'facilities',
    url: 'https://images.unsplash.com/photo-1594882645126-14020914d58d?w=800&auto=format&fit=crop&q=80',
    title: 'Deep Cryo and Recovery Chambers'
  }
];

const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Kinetic Split: Optimizing Muscle Hypertrophy Over 72-Hour Cycles',
    excerpt: 'Ditch the classic weekly bro split. New clinical endocrinology highlights the dominance of targeted high-frequency training models for maximum muscle recruitment.',
    content: 'For decades, recreational lift coaches preached the classic "Chest/Back/Legs" weekly rotation. However, biomechanics research confirms that natural protein synthesis in a prioritized muscle group peaks at 24 to 36 hours post-stimulation, falling completely flat soon after. By shifting to a high-frequency daily push-pull-legs sequence repeated twice in a 8-day cycle with structured tactical core rest, you maintain high system recovery while stimulating hypertrophy receptors twice as often, resulting in exponential strength and muscle density index increases.',
    category: 'Workout',
    date: 'May 28, 2026',
    readTime: '6 min read',
    author: 'Damon Vance',
    authorRole: 'Exercise Physiologist',
    authorAvatar: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=100&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'b2',
    title: 'Chronobiology & Breath: Maximizing ATP Outputs via Oxygen Vantage Protocols',
    excerpt: 'How timing your deep carbon dioxide tolerance drills boosts aerobic endurance up to 14.8% without introducing chemical supplements.',
    content: 'Athletic stamina relies entirely on how efficiently mitochondria process cellular ATP molecules. Interspersing simulated high-altitude hypoxic holdings with rhythmic deep respiratory breath transitions triggers natural erythropoietin releases, creating highly dense hemoglobin groupings. Sofia Chen explains the Mysore athletic system where early morning respiration transitions clear heavy static lactic acidity blocks before weighted training sessions, allowing elite members to surpass previous energy ceilings.',
    category: 'Mindset',
    date: 'May 24, 2026',
    readTime: '8 min read',
    author: 'Sofia Chen',
    authorRole: 'Respiratory Scientist',
    authorAvatar: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'b3',
    title: 'The Ketogenic Myth: Carb Cycling for Explosive Compound Lift Sessions',
    excerpt: 'An objective metabolic audit on how completely starved glycolytic states ruin raw force peaks and muscle density markers.',
    content: 'While zero-carbohydrate diets are exceptionally quick at flushing excessive extracellular body fluids, they are highly catastrophic for compound motor-unit recruitment. True athletic burst power requires stored muscle glycogen. By adopting a strict cyclical carbohydrates sequence—loading low-glycemic complexes exactly 4 hours prior with trace amino compounds, and cycling down back to dietary fats during active metabolic recovery periods—athletes preserve fat oxidation metrics without encountering standard low-carb training limits.',
    category: 'Nutrition',
    date: 'May 18, 2026',
    readTime: '5 min read',
    author: 'Damon Vance',
    authorRole: 'ISSN Nutritionist',
    authorAvatar: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=100&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&auto=format&fit=crop&q=80'
  }
];

const DEFAULT_USER: User = {
  id: 'user_prime_1',
  name: 'Adrian Sterling',
  email: 'ranshuman0001@gmail.com',
  role: 'member',
  membershipPlanId: 'pro',
  membershipBillingCycle: 'monthly',
  membershipStatus: 'active',
  membershipExpires: '2026-06-30',
  joinedDate: '2026-01-15',
  workoutGoal: 'Championship Conditioning & Hypertrophy',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  targetCalories: 2800,
  targetWorkouts: 4,
  weight: 84.5,
  height: 182
};

const INITIAL_WORKOUTS: WorkoutLog[] = [
  { id: 'w1', date: '2026-05-25', type: 'CrossFit Arena', duration: 45, calories: 780, intensity: 'High' },
  { id: 'w2', date: '2026-05-26', type: 'MMA Core', duration: 50, calories: 850, intensity: 'High' },
  { id: 'w3', date: '2026-05-28', type: 'Vinyasa Recovery', duration: 60, calories: 350, intensity: 'Low' },
  { id: 'w4', date: '2026-05-30', type: 'Powerlifting Heavy', duration: 60, calories: 520, intensity: 'High' },
  { id: 'w5', date: '2026-05-31', type: 'Box Agilities', duration: 40, calories: 690, intensity: 'Medium' }
];

const INITIAL_PAYMENTS: PaymentRecord[] = [
  { id: 'pay_01', planName: 'VIP Performance Plan (Monthly)', amount: 99, date: '2026-01-15', status: 'Paid', invoiceNumber: 'PF-2026-10492' },
  { id: 'pay_02', planName: 'VIP Performance Plan (Monthly)', amount: 99, date: '2026-02-15', status: 'Paid', invoiceNumber: 'PF-2026-11354' },
  { id: 'pay_03', planName: 'VIP Performance Plan (Monthly)', amount: 99, date: '2026-03-15', status: 'Paid', invoiceNumber: 'PF-2026-12948' },
  { id: 'pay_04', planName: 'VIP Performance Plan (Monthly)', amount: 99, date: '2026-04-15', status: 'Paid', invoiceNumber: 'PF-2026-14002' },
  { id: 'pay_05', planName: 'VIP Performance Plan (Monthly)', amount: 99, date: '2026-05-15', status: 'Paid', invoiceNumber: 'PF-2026-15940' }
];

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Powerlifting Class Booked', message: 'You have secured a spot for Powerlifting Mechanics with Damon Vance today at 09:00 AM.', time: '1 hour ago', read: false, type: 'success' },
  { id: 'n2', title: 'Upcoming Assessment Notification', message: 'Your monthly body diagnostics evaluation is available for booking in your training portal.', time: '2 days ago', read: true, type: 'info' },
  { id: 'n3', title: 'Apex Recovery Lab VIP Access', message: 'Hyperbaric oxygen chambers are now scheduled via the Elite executive tier.', time: '3 days ago', read: true, type: 'alert' }
];

// --- MAIN PROVIDER DEClARATION ---
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Sync state values with LocalStorage
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('primefit_user');
    if (saved === 'null') return null;
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [bookedClassIds, setBookedClassIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('primefit_booked_classes');
    return saved ? JSON.parse(saved) : ['c2']; // default has booked class c2
  });

  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>(() => {
    const saved = localStorage.getItem('primefit_workout_logs');
    return saved ? JSON.parse(saved) : INITIAL_WORKOUTS;
  });

  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    const saved = localStorage.getItem('primefit_payments');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('primefit_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [toasts, setToasts] = useState<{ id: string; message: string; type: 'success' | 'error' | 'info' }[]>([]);

  // Simple local storage synchronization effect
  useEffect(() => {
    localStorage.setItem('primefit_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('primefit_booked_classes', JSON.stringify(bookedClassIds));
  }, [bookedClassIds]);

  useEffect(() => {
    localStorage.setItem('primefit_workout_logs', JSON.stringify(workoutLogs));
  }, [workoutLogs]);

  useEffect(() => {
    localStorage.setItem('primefit_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('primefit_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Toast Mechanics
  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth Functions (Simulation)
  const login = async (email: string, password: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simple mock login validation: any credentials work for prototype, but let's make it look authentic (updates user)
        if (email.trim() && password.length >= 6) {
          const matchedUser: User = {
            ...DEFAULT_USER,
            email: email.toLowerCase(),
            name: email.split('@')[0].split('.').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')
          };
          setUser(matchedUser);
          showToast('Access granted. Welcome back to PrimeFit Club.', 'success');
          addNotification('Welcome Back!', 'Session initialized securely. Have an legendary training routine today!', 'success');
          resolve(true);
        } else {
          showToast('Invalid login credentials. Please try again.', 'error');
          resolve(false);
        }
      }, 800);
    });
  };

  const registerUser = async (name: string, email: string, password: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (name && email && password.length >= 6) {
          const registeredUser: User = {
            id: 'registered_' + Math.random().toString(36).substring(2, 9),
            name,
            email: email.toLowerCase(),
            role: 'member',
            membershipPlanId: null, // Guests who just registered start with no membership
            membershipBillingCycle: null,
            membershipStatus: 'inactive',
            membershipExpires: null,
            joinedDate: new Date().toISOString().split('T')[0],
            workoutGoal: 'Select Workout Goal',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
            targetCalories: 2500,
            targetWorkouts: 3,
            weight: 75,
            height: 175
          };
          setUser(registeredUser);
          showToast('Account registered successfully! Welcome aboard', 'success');
          addNotification('Welcome to PrimeFit Club!', 'Your initial registration is completed. Upgrade to standard/premium plan to reserve VIP training slots.', 'info');
          resolve(true);
        } else {
          showToast('Registration failed. Ensure parameters are valid.', 'error');
          resolve(false);
        }
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    setBookedClassIds([]);
    showToast('Securely logged out. Stay strong.', 'info');
  };

  const requestPasswordReset = async (email: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (email.includes('@')) {
          showToast(`Recovery security link transmitted to ${email}`, 'success');
          resolve(true);
        } else {
          showToast('Please enter a valid email address.', 'error');
          resolve(false);
        }
      }, 700);
    });
  };

  // Membership Actions
  const purchaseMembership = async (planId: string, billingCycle: 'monthly' | 'yearly', cardDetails?: any): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const matchedPlan = INITIAL_PLANS.find(p => p.id === planId);
        if (!matchedPlan) return;

        const purchaseAmount = billingCycle === 'monthly' ? matchedPlan.priceMonthly : matchedPlan.priceYearly;
        
        // Generate expiration (1 month or 1 year)
        const d = new Date();
        if (billingCycle === 'monthly') {
          d.setMonth(d.getMonth() + 1);
        } else {
          d.setFullYear(d.getFullYear() + 1);
        }
        const expiresStr = d.toISOString().split('T')[0];

        // Create new invoice payment history record
        const newInvoice: PaymentRecord = {
          id: 'pay_' + Math.random().toString(36).substring(2, 9),
          planName: `${matchedPlan.name} Plan (${billingCycle === 'monthly' ? 'Monthly' : 'Yearly'})`,
          amount: purchaseAmount,
          date: new Date().toISOString().split('T')[0],
          status: 'Paid',
          invoiceNumber: 'PF-2026-' + Math.floor(10000 + Math.random() * 90000)
        };

        // Update user metrics
        setUser(prev => {
          if (!prev) return null;
          return {
            ...prev,
            membershipPlanId: planId,
            membershipBillingCycle: billingCycle,
            membershipStatus: 'active',
            membershipExpires: expiresStr
          };
        });

        setPayments(prev => [newInvoice, ...prev]);
        addNotification(
          'Membership Purchased!',
          `You have successfully acquired the ${matchedPlan.name} (${billingCycle}) membership! Ready for checking in at training floors.`,
          'success'
        );
        showToast(`Welcome to ${matchedPlan.name}! Activation complete.`, 'success');
        resolve();
      }, 1000);
    });
  };

  const cancelMembership = () => {
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        membershipStatus: 'canceled',
        membershipExpires: 'End of active billing period'
      };
    });
    addNotification('Membership Canceled', 'Your membership renewal was locked. You still retain operational floor rights till the cycle finishes.', 'info');
    showToast('Renewals locked. Access expires soon.', 'info');
  };

  const updateProfile = (updated: Partial<User>) => {
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        ...updated
      };
    });
    showToast('Your PrimeFit biometric metrics are safely updated!', 'success');
  };

  // Interactive Bookings
  const bookClass = (classId: string) => {
    const classToBook = INITIAL_CLASSES.find(c => c.id === classId);
    if (!classToBook) return;

    if (bookedClassIds.includes(classId)) {
      showToast('You are already registered for this custom class sequence.', 'info');
      return;
    }

    if (classToBook.spotsLeft <= 0) {
      showToast('No vacancies remaining in this session.', 'error');
      return;
    }

    // Book it
    setBookedClassIds(prev => [...prev, classId]);
    showToast(`Secured reservation for ${classToBook.name}`, 'success');
    addNotification(
      'Reservation Confirmed',
      `You successfully reserved a spot in ${classToBook.name} scheduled for ${classToBook.day} at ${classToBook.time}.`,
      'success'
    );
  };

  const cancelBookedClass = (classId: string) => {
    const classToCancel = INITIAL_CLASSES.find(c => c.id === classId);
    if (!classToCancel) return;

    setBookedClassIds(prev => prev.filter(id => id !== classId));
    showToast(`Canceled reservation for ${classToCancel.name}`, 'info');
    addNotification(
      'Reservation Relinquished',
      `Your spot for ${classToCancel.name} has been recycled back to floor bookings.`,
      'info'
    );
  };

  // Notifications
  const addNotification = (title: string, message: string, type: 'success' | 'alert' | 'info') => {
    const newNotif: Notification = {
      id: 'notif_' + Math.random().toString(36).substring(2, 9),
      title,
      message,
      time: 'Just now',
      read: false,
      type
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        plans: INITIAL_PLANS,
        trainers: INITIAL_TRAINERS,
        classes: INITIAL_CLASSES,
        gallery: INITIAL_GALLERY,
        blogs: INITIAL_BLOGS,
        workoutLogs,
        payments,
        notifications,
        toasts,
        bookedClassIds,
        
        login,
        registerUser,
        logout,
        requestPasswordReset,
        
        purchaseMembership,
        cancelMembership,
        updateProfile,
        
        bookClass,
        cancelBookedClass,
        
        addNotification,
        clearNotification,
        markNotificationsAsRead,
        showToast,
        dismissToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

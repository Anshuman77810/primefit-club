/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'member' | 'guest';
  membershipPlanId: string | null; // 'basic' | 'pro' | 'elite' or null
  membershipBillingCycle: 'monthly' | 'yearly' | null;
  membershipStatus: 'active' | 'inactive' | 'expired' | 'canceled';
  membershipExpires: string | null;
  joinedDate: string;
  workoutGoal: string;
  avatar: string;
  targetCalories: number;
  targetWorkouts: number;
  weight: number; // kg
  height: number; // cm
}

export interface MembershipPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  popular: boolean;
  glowColor: string; // Tailwind glow border color or text color
  btnGradient: string;
  badgeText?: string;
  shortDesc: string;
}

export interface ClassSession {
  id: string;
  name: string;
  category: 'Strength' | 'CrossFit' | 'Yoga' | 'MMA' | 'Cardio' | 'Nutrition';
  trainerId: string;
  trainerName: string;
  duration: string; // e.g. "45 min"
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  caloriesBurned: number;
  time: string; // e.g. "08:00 AM"
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  spotsTotal: number;
  spotsLeft: number;
  description: string;
  image: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  image: string;
  instagram: string;
  rating: number;
  bio: string;
  certifications: string[];
}

export interface GalleryItem {
  id: string;
  type: 'photo' | 'video' | 'transformation';
  category: 'facilities' | 'classes' | 'community' | 'transformations';
  url: string;
  title: string;
  beforeUrl?: string; // For transformation
  afterUrl?: string;  // For transformation
  weeks?: number;     // For transformation (e.g. 12 weeks)
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Nutrition' | 'Workout' | 'Mindset' | 'Lifestyle';
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  image: string;
}

export interface WorkoutLog {
  id: string;
  date: string; // YYYY-MM-DD
  type: string; // e.g. "MMA", "Yoga"
  duration: number; // minutes
  calories: number;
  intensity: 'High' | 'Medium' | 'Low';
}

export interface PaymentRecord {
  id: string;
  planName: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Processing' | 'Failed';
  invoiceNumber: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'alert' | 'success' | 'info';
}

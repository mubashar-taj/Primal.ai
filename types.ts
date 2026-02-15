
export type Archetype = 'The Warlord' | 'The Monk' | 'The Executive' | 'The Nomad';

export interface UserProfile {
  name: string;
  gender: 'Male' | 'Female';
  age: number;
  height: number; // cm or inches, stored as number for BMI calc
  weight: number;
  bodyFat: 'Lean (<12%)' | 'Average (12-20%)' | 'High (>20%)';
  sleepHours: number;
  dietQuality: 'Processed' | 'Average' | 'Whole Foods' | 'Carnivore/Paleo';
  stressLevel: 'Low' | 'Moderate' | 'High' | 'Extreme';
  sunlight: 'Low (Indoor)' | 'Moderate' | 'High (Outdoor)';
  exerciseFrequency: number;
  exerciseStyle: 'Sedentary' | 'Cardio' | 'Hybrid' | 'Heavy Lifting';
  primaryGoal: 'Testosterone' | 'Focus' | 'Strength' | 'Esthetics';
  archetype: Archetype;
  weakness: string[]; // Changed to array for multiple selections
}

export interface Biomarkers {
  testosterone: number; // ng/dL
  freeTestosterone: number; // pg/mL
  cortisol: 'Low' | 'Optimal' | 'High' | 'Critical';
  dopamineBaseline: number; // 0-100
  metabolicAge: number;
}

export interface DietPlan {
  calories: number;
  proteinGrams: number;
  fatGrams: number;
  carbGrams: number;
  protocolName: string; // e.g. "Ketogenic Bulking"
  rationale: string; // Why this diet for this user?
  superfoods: string[]; // Foods specifically for their biomarkers
  forbidden: string[];
  sampleMeal: string;
}

export interface Meal {
  name: string;
  ingredients: string[];
  macros: { p: number, f: number, c: number, kcal: number };
  prepTime: string;
  instructions: string;
}

export interface DailyMealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snack: Meal;
  shoppingList: string[];
  estimatedCost: string;
  totalMacros: { p: number, f: number, c: number, kcal: number };
}

export interface PredictionPoint {
  day: number;
  currentPath: number;
  optimizedPath: number;
}

export interface AnalysisResult {
  score: number;
  rank: string;
  summary: string;
  technicalReport: string; 
  biomarkers: Biomarkers; 
  dietPlan: DietPlan; // New field
  prediction: PredictionPoint[]; 
  recommendations: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum ViewState {
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD',
  PROTOCOL = 'PROTOCOL',
  DIET = 'DIET',
  COACH = 'COACH',
  MEAL_PLANNER = 'MEAL_PLANNER',
  RECRUITMENT = 'RECRUITMENT',
  VISION = 'VISION',
  PROFILE = 'PROFILE'
}

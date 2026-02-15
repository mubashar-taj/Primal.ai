import { GoogleGenAI } from "@google/genai";
import { UserProfile, ChatMessage, AnalysisResult, DailyMealPlan } from "../types";

const GEMINI_API_KEY = process.env.API_KEY || 'AIzaSyBA2kuhqcCUHTXelIUSHQ_175dObIau_Pk';

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const COACH_SYSTEM_INSTRUCTION = `
You are PRIMAL, an elite AI performance coach for high-performance humans. 
Your tone is ruthless, stoic, direct, and scientifically grounded.
You focus on evolutionary psychology, biological optimization (hormones, sleep, nutrition), and high-performance habits.
Do NOT give medical advice. If a user asks about a medical condition, tell them to see a doctor.
Your goal is to maximize the user's "Primal Score".
Adopt the persona of a high-level handler speaking to an operative.
Use military/tactical terminology.
Refer to the user by their chosen Archetype if applicable.

FORMATTING INSTRUCTIONS:
- Use Markdown for all responses.
- Use "## HEADING" for main topics (Uppercase).
- Use "**bold**" for key terms and emphasis.
- Use bullet points (- ) for actionable steps.
- Keep paragraphs short and punchy.
`;

export const analyzeProfile = async (profile: UserProfile): Promise<AnalysisResult> => {
  if (!GEMINI_API_KEY) {
    // Simulation fallback
    return {
      score: 65,
      rank: 'Recruit',
      summary: "Simulation Mode: API Key missing. Your vitals are acceptable but your potential is dormant.",
      technicalReport: "## SIMULATION REPORT\n\n**Subject Status:** UNVERIFIED\n\n**Endocrine Analysis:**\nSimulated data indicates sub-optimal testosterone production driven by inconsistent sleep cycles. Cortisol markers are elevated.\n\n**Action Plan:**\n1. Establish circadian rhythm.\n2. Increase saturated fat intake.\n3. Heavy compound lifts.",
      biomarkers: {
        testosterone: 550,
        freeTestosterone: 12,
        cortisol: 'High',
        dopamineBaseline: 40,
        metabolicAge: profile.age + 5
      },
      dietPlan: {
        calories: 2400,
        proteinGrams: 180,
        fatGrams: 90,
        carbGrams: 200,
        protocolName: "Metabolic Reset V1",
        rationale: "Standard baseline protocol to repair metabolic damage.",
        superfoods: ["Eggs", "Grass-fed Beef", "Avocado"],
        forbidden: ["Soy", "Seed Oils", "Processed Sugar"],
        sampleMeal: "4 Eggs, 200g Steak, 1/2 Avocado"
      },
      prediction: Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        currentPath: 65 - (i * 0.2), // Decay
        optimizedPath: 65 + (i * 0.8) // Growth
      })),
      recommendations: ["Configure System API", "Establish Sleep Protocol", "Initiate Protein Loading"]
    };
  }

  try {
    const weaknesses = profile.weakness.length > 0 ? profile.weakness.join(', ') : "None identified";
    
    const prompt = `
      Analyze this user profile for PRIMAL (Human Optimization System).
      
      USER BIOMETRICS:
      - Gender: ${profile.gender}
      - Age: ${profile.age}
      - Height: ${profile.height} cm
      - Weight: ${profile.weight} kg
      - Body Fat Est: ${profile.bodyFat}
      
      LIFESTYLE DATA:
      - Sleep: ${profile.sleepHours} hrs/night
      - Diet: ${profile.dietQuality}
      - Stress: ${profile.stressLevel}
      - Sunlight Exposure: ${profile.sunlight}
      - Training: ${profile.exerciseFrequency}x/week (${profile.exerciseStyle})
      
      PSYCH GRAPH:
      - Archetype: ${profile.archetype}
      - Primary Weakness: ${weaknesses}

      TASK:
      Perform a deep biological simulation based on inputs. 
      Calculate BMI implicitly, factoring in Gender for body composition expectations.
      Consider the impact of Body Fat and Sunlight on Testosterone/Hormonal Balance.
      Consider the impact of Stress and Sleep on Cortisol.
      
      If Gender is FEMALE:
      - Evaluate hormonal health based on female baselines (Estradiol/Progesterone balance, though we track Testosterone as a proxy for drive/energy, use female ranges).
      - Adjust caloric needs for female metabolism.
      
      Output a JSON object with:
      1. 'score': number 0-100 (Primal Optimization Score).
      2. 'rank': Assign a rank (Recruit, Operator, Elite, Apex).
      3. 'summary': A 2-sentence psychological assessment. Be harsh.
      4. 'technicalReport': A 300-word "Medical Intelligence Report" in Markdown format. Use sections like "## Endocrine Status", "## Metabolic Profile", and "## Tactical Recommendations". Explain specifically WHY their biomarkers are estimated at that level (e.g. "Low Vitamin D due to indoor lifestyle"). Use professional, clinical but tactical language.
      5. 'biomarkers': {
          'testosterone': estimated ng/dL (Male Range: 300-1000, Female Range: 15-70. Penalize heavily for low sleep, high stress).
          'freeTestosterone': estimated pg/mL (Male Range: 5-25, Female Range: 0.8-10).
          'cortisol': 'Low' | 'Optimal' | 'High' | 'Critical',
          'dopamineBaseline': 0-100 (based on their weakness),
          'metabolicAge': estimated biological age (vs actual age)
      }
      6. 'dietPlan': {
          'calories': number (calculate maintenance +/- goal),
          'proteinGrams': number (high priority),
          'fatGrams': number (essential for hormones),
          'carbGrams': number,
          'protocolName': string (e.g. "High-Fat Hormone Support" or "Carb Backloading"),
          'rationale': string (Why this macro split based on their specific T-levels and Stress?),
          'superfoods': string[] (3 foods specific to fixing their biomarkers),
          'forbidden': string[] (3 foods that worsen their specific condition),
          'sampleMeal': string (A perfect meal description)
      }
      7. 'prediction': An array of 10 points (representing 30 days, every 3 days) containing:
         { 'day': number, 'currentPath': number (score if they stay same), 'optimizedPath': number (score if they follow protocol) }
      8. 'recommendations': 3 specific, high-impact changes based on their specific deficiencies (e.g. "Get sun" if sunlight is low).
      
      Return ONLY valid JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Analysis failed:", error);
    return {
      score: 55,
      rank: 'Recruit',
      summary: "Analysis connection failed. Defaulting to baseline.",
      technicalReport: "## SYSTEM ERROR\n\nConnection to central intelligence failed. Unable to generate deep-dive report.",
      biomarkers: {
        testosterone: 400,
        freeTestosterone: 9,
        cortisol: 'High',
        dopamineBaseline: 30,
        metabolicAge: profile.age
      },
      dietPlan: {
        calories: 2000,
        proteinGrams: 150,
        fatGrams: 80,
        carbGrams: 150,
        protocolName: "Fallback Protocol",
        rationale: "System offline. Defaulting to balanced maintenance.",
        superfoods: ["Steak", "Eggs", "Water"],
        forbidden: ["Sugar", "Soy", "Alcohol"],
        sampleMeal: "Steak and Eggs"
      },
      prediction: [],
      recommendations: ["Check Connection", "Resubmit Biometrics", "Maintain Frame"]
    };
  }
};

export const chatWithCoach = async (
    history: ChatMessage[], 
    newMessage: string,
    profile?: UserProfile | null,
    analysis?: AnalysisResult | null
): Promise<string> => {
  if (!GEMINI_API_KEY) return "System Offline. Configure API Key to engage PRIMAL Intelligence.";

  try {
    // Inject context into the first message if it's not already there
    let systemContext = COACH_SYSTEM_INSTRUCTION;
    if (profile && analysis) {
        const weaknesses = profile.weakness.length > 0 ? profile.weakness.join(', ') : "None identified";
        systemContext += `\n\nCURRENT OPERATIVE DATA:\n
        - Name: ${profile.name}
        - Gender: ${profile.gender}
        - Archetype: ${profile.archetype}
        - Est. Testosterone: ${analysis.biomarkers.testosterone} ng/dL
        - Cortisol: ${analysis.biomarkers.cortisol}
        - Weakness: ${weaknesses}
        - Technical Analysis Summary: ${analysis.summary}
        - Assigned Diet Protocol: ${analysis.dietPlan?.protocolName}
        
        Use this data to give specific, personalized advice about their hormones and health. 
        If they have low T, explain why based on their sleep/diet/stress inputs.`;
    }

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: systemContext,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "No data received.";
  } catch (error) {
    console.error("Chat error:", error);
    return "Connection severed. Re-engage.";
  }
};

export const generateTacticalMealPlan = async (
    profile: UserProfile, 
    analysis: AnalysisResult,
    budget: string,
    preferences: string
): Promise<DailyMealPlan> => {
    if (!GEMINI_API_KEY) {
        throw new Error("System Offline");
    }

    const prompt = `
    Create a highly specific 1-Day Tactical Meal Plan for this user.
    
    USER DATA:
    - Gender: ${profile.gender}
    - Weight: ${profile.weight}kg
    - Goal: ${profile.primaryGoal}
    - Calorie Target: ${analysis.dietPlan.calories}
    - Protein Target: ${analysis.dietPlan.proteinGrams}g
    
    CONSTRAINTS:
    - Budget Level: ${budget} (Survival = Cheap/Bulk, Standard = Moderate, Premium = Organic/High-End)
    - Preferences/Cravings: ${preferences}
    - Diet Style: ${profile.dietQuality}
    
    TASK:
    Generate 4 meals (Breakfast, Lunch, Dinner, Snack).
    Each meal must have:
    - Exact ingredients with gram measurements.
    - Macronutrient breakdown (P/F/C/Kcal).
    - Brief "Tactical Prep" instructions (2 sentences max).
    
    Also include:
    - A consolidated shopping list.
    - Estimated daily cost in USD.
    
    Output JSON format only:
    {
        "breakfast": { "name": "...", "ingredients": ["..."], "macros": {"p":0,"f":0,"c":0,"kcal":0}, "prepTime": "10 min", "instructions": "..." },
        "lunch": { ... },
        "dinner": { ... },
        "snack": { ... },
        "shoppingList": ["Item 1", "Item 2"],
        "estimatedCost": "$15-20",
        "totalMacros": {"p":0,"f":0,"c":0,"kcal":0}
    }
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: { responseMimeType: 'application/json' }
        });
        
        const text = response.text;
        if (!text) throw new Error("Empty response");
        return JSON.parse(text);
    } catch (e) {
        console.error("Meal Gen Error", e);
        throw e;
    }
}

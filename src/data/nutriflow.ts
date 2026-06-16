// NutriFlow AI — data layer

export const IMG = {
  hero: 'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781642008132_86f30746.png',
  food: [
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641900476_d8e66b12.png',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641888065_f6b6cfa8.png',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641881261_2f607237.jpg',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641893617_4031e043.png',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641931427_56337d47.jpg',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641886503_490ac998.jpg',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641885342_d85b5a67.jpg',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641889190_f4f0023b.jpg',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641897321_e343c12d.png',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641969039_76757614.png',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641953692_dfc6f650.jpg',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641959871_846d8d5c.png',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641954992_28bc1689.jpg',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641956064_6129ae51.jpg',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641957982_301a7981.jpg',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641964895_5fd01a96.png',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641974336_ed850595.png',
    'https://d64gsuwffb70l.cloudfront.net/6a31b21ee81278c950066f30_1781641960120_939ded19.jpg',
  ],
};

export type Macro = { p: number; c: number; f: number };
export type Meal = {
  id: string; name: string; type: string; img: string;
  kcal: number; macro: Macro; time: string; tags: string[];
};

export const GOALS = [
  { id: 'lose', label: 'Lose weight', emoji: '🍃', desc: 'Gentle, sustainable fat loss' },
  { id: 'muscle', label: 'Gain muscle', emoji: '💪', desc: 'High-protein, fueled training' },
  { id: 'maintain', label: 'Maintain weight', emoji: '⚖️', desc: 'Stay balanced & steady' },
  { id: 'healthier', label: 'Eat healthier', emoji: '🥗', desc: 'More whole, fresh foods' },
  { id: 'energy', label: 'Improve energy', emoji: '⚡', desc: 'Feel light & energized' },
];

export const DIETS = [
  { id: 'none', label: 'No restrictions', emoji: '🍽️' },
  { id: 'vegetarian', label: 'Vegetarian', emoji: '🥦' },
  { id: 'vegan', label: 'Vegan', emoji: '🌱' },
  { id: 'keto', label: 'Keto', emoji: '🥑' },
  { id: 'halal', label: 'Halal', emoji: '🌙' },
  { id: 'gf', label: 'Gluten-free', emoji: '🌾' },
];

export const ACTIVITY = ['Sedentary', 'Lightly active', 'Moderately active', 'Very active'];
export const COOKING = ['Beginner', 'Home cook', 'Confident', 'Pro'];

export const TODAY_MEALS: Meal[] = [
  { id: 'm1', name: 'Avocado Egg Toast', type: 'Breakfast', img: IMG.food[0], kcal: 380, macro: { p: 18, c: 32, f: 20 }, time: '8:00 AM', tags: ['High protein'] },
  { id: 'm2', name: 'Rainbow Buddha Bowl', type: 'Lunch', img: IMG.food[9], kcal: 520, macro: { p: 34, c: 48, f: 18 }, time: '12:30 PM', tags: ['Balanced'] },
  { id: 'm3', name: 'Grilled Salmon Plate', type: 'Dinner', img: IMG.food[10], kcal: 560, macro: { p: 42, c: 30, f: 26 }, time: '7:00 PM', tags: ['Omega-3'] },
  { id: 'm4', name: 'Greek Yogurt & Berries', type: 'Snack', img: IMG.food[2], kcal: 180, macro: { p: 16, c: 20, f: 4 }, time: '4:00 PM', tags: ['Snack'] },
];

const cats = ['Quick meals', 'High protein', 'Low calorie', 'Vegan'];
export const RECIPE_CATS = cats;

export const RECIPES: (Meal & { category: string; difficulty: string; mins: number; ingredients: string[]; steps: string[] })[] =
  IMG.food.map((img, i) => {
    const names = ['Avocado Toast', 'Protein Pancakes', 'Berry Yogurt Bowl', 'Quinoa Salad', 'Veggie Stir-fry',
      'Chicken Wrap', 'Salmon Bowl', 'Tofu Curry', 'Green Smoothie', 'Buddha Bowl', 'Power Plate', 'Mango Bowl',
      'Grilled Veg Plate', 'Lentil Soup', 'Egg Muffins', 'Sweet Potato Hash', 'Chickpea Bowl'];
    return {
      id: 'r' + i, name: names[i] || 'Healthy Plate', type: 'Recipe', img,
      kcal: 280 + ((i * 47) % 320), macro: { p: 12 + (i * 3) % 30, c: 20 + (i * 5) % 40, f: 6 + (i * 2) % 20 },
      time: '', tags: [cats[i % 4]], category: cats[i % 4],
      difficulty: ['Easy', 'Easy', 'Medium', 'Medium', 'Hard'][i % 5], mins: 10 + (i % 6) * 5,
      ingredients: ['Fresh greens', 'Olive oil', 'Lemon', 'Sea salt', 'Protein of choice', 'Whole grains'],
      steps: ['Prep all ingredients fresh.', 'Cook protein until tender.', 'Combine in a bowl and season.', 'Plate beautifully and enjoy mindfully.'],
    };
  });

export const GROCERY = [
  { aisle: 'Produce', items: ['Avocado', 'Baby spinach', 'Cherry tomatoes', 'Bananas', 'Mixed berries', 'Bell peppers'] },
  { aisle: 'Dairy', items: ['Greek yogurt', 'Eggs', 'Feta cheese', 'Almond milk'] },
  { aisle: 'Meat & Fish', items: ['Salmon fillet', 'Chicken breast', 'Firm tofu'] },
  { aisle: 'Pantry', items: ['Quinoa', 'Olive oil', 'Rolled oats', 'Chickpeas', 'Whole grain bread'] },
];

export const HABITS = [
  { id: 'water', label: 'Water', unit: 'glasses', goal: 8, done: 5, color: '#38BDF8', emoji: '💧' },
  { id: 'protein', label: 'Protein', unit: 'g', goal: 120, done: 84, color: '#22C55E', emoji: '🍗' },
  { id: 'steps', label: 'Movement', unit: 'min', goal: 60, done: 35, color: '#FB923C', emoji: '🏃' },
  { id: 'sleep', label: 'Sleep', unit: 'hrs', goal: 8, done: 7, color: '#A78BFA', emoji: '😴' },
];

export const WEIGHT_TREND = [78.5, 78.2, 77.9, 77.6, 77.8, 77.2, 76.9];
export const CALORIE_TREND = [1820, 1640, 1980, 1750, 1560, 1890, 1700];

export const BADGES = [
  { id: 'b1', name: '7-Day Streak', emoji: '🔥', earned: true },
  { id: 'b2', name: 'Hydration Hero', emoji: '💧', earned: true },
  { id: 'b3', name: 'Protein Pro', emoji: '💪', earned: true },
  { id: 'b4', name: 'Veggie Lover', emoji: '🥦', earned: false },
  { id: 'b5', name: 'Early Riser', emoji: '🌅', earned: false },
  { id: 'b6', name: 'Meal Master', emoji: '👨‍🍳', earned: false },
];

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

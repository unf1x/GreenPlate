const recipes = [
  {
    id: 'broccoli-cheddar-soup',
    title: 'Classic Broccoli Cheddar Soup',
    time: '35 min',
    durationMin: 35,
    servings: 4,
    category: 'soups',
    emoji: '🥦',
    level: 'Easy',
    calories: 390,
    protein: '14 g',
    tags: ['creamy', 'soup', 'dinner', 'comfort food'],
    color: 'linear-gradient(135deg, #dfb44f, #7aad45)',
    description: 'A rich and velvety soup with broccoli, sweet onion, and sharp cheddar.',
    ingredients: [['Vegetable or chicken broth', '3 cups'], ['Yellow onion', '1'], ['Carrot', '1'], ['Broccoli florets', '500 g'], ['Butter', '40 g'], ['Flour', '2 tbsp'], ['Milk', '400 ml'], ['Heavy cream', '150 ml'], ['Cheddar cheese', '220 g'], ['Garlic cloves', '2'], ['Nutmeg', 'Pinch'], ['Salt and pepper', 'To taste']],
    steps: [
      ['Prep the vegetables', 'Dice the onion and carrot finely. Cut the broccoli into small florets and mince the garlic separately so it stays fragrant.', '🔪', 'linear-gradient(135deg,#8ec857,#4a7b2d)'],
      ['Build the flavor base', 'Melt the butter in a deep pot and cook the onion and carrot for about 4 minutes until soft. Stir in the garlic for 30 seconds.', '🧈', 'linear-gradient(135deg,#efc35e,#b26d1e)'],
      ['Make the soup base', 'Whisk in the flour, then slowly pour in the broth. Add the broccoli and simmer for 12 to 15 minutes until tender.', '🥣', 'linear-gradient(135deg,#81c056,#568435)'],
      ['Finish the creamy texture', 'Add the milk and cream and heat gently without letting the soup boil hard. Blend part of the soup if you want a thicker texture.', '✨', 'linear-gradient(135deg,#f0c06b,#d3903a)'],
      ['Add cheese and serve', 'Remove from the heat, stir in the grated cheddar, then season with salt, pepper, and nutmeg. Serve with croutons or fresh herbs.', '🧀', 'linear-gradient(135deg,#f0b14f,#c76d1e)']
    ]
  },
  {
    id: 'spaghetti-bolognese',
    title: 'Spaghetti Bolognese',
    time: '1 h 20 min',
    durationMin: 80,
    servings: 4,
    category: 'hot',
    emoji: '🍝',
    level: 'Medium',
    calories: 620,
    protein: '32 g',
    tags: ['pasta', 'dinner', 'Italian'],
    color: 'linear-gradient(135deg, #a63d1c, #f0a23c)',
    description: 'Classic spaghetti with a slow-simmered meat sauce, tomatoes, vegetables, and parmesan.',
    ingredients: [['Ground beef', '450 g'], ['Spaghetti', '320 g'], ['Onion', '1'], ['Carrot', '1'], ['Celery stalk', '1'], ['Garlic cloves', '3'], ['Canned tomatoes', '400 g'], ['Tomato paste', '2 tbsp'], ['Dry red wine', '100 ml'], ['Olive oil', '2 tbsp'], ['Parmesan', '60 g'], ['Fresh basil', 'A few leaves']],
    steps: [
      ['Make the soffritto', 'Finely chop the onion, carrot, and celery. Cook them in olive oil for 6 to 7 minutes until soft and sweet.', '🥕', 'linear-gradient(135deg,#ea9d48,#8c4520)'],
      ['Brown the beef', 'Add the ground beef and break it apart with a spatula. Cook until browned, then stir in the garlic.', '🍳', 'linear-gradient(135deg,#e4aa3e,#9f4d19)'],
      ['Build the sauce', 'Add the tomato paste and wine and let the alcohol cook off for 2 minutes. Add the tomatoes and a splash of water.', '🍅', 'linear-gradient(135deg,#c55033,#7b2414)'],
      ['Simmer until rich', 'Lower the heat and simmer for 35 to 40 minutes until the sauce becomes deep, thick, and glossy. Season to taste.', '🥘', 'linear-gradient(135deg,#bc4f33,#7b2414)'],
      ['Cook pasta and serve', 'Boil the spaghetti until al dente, toss it with the sauce and a little pasta water, then top with parmesan and basil.', '🍽️', 'linear-gradient(135deg,#5cb34a,#2e6e2c)']
    ]
  },
  {
    id: 'lasagna',
    title: 'Lasagna with Beef Ragu and Bechamel',
    time: '1 h 30 min',
    durationMin: 90,
    servings: 6,
    category: 'hot',
    emoji: '🍲',
    level: 'Medium',
    calories: 710,
    protein: '34 g',
    tags: ['baked pasta', 'family dinner', 'Italian'],
    color: 'linear-gradient(135deg, #bb4e2d, #f3c15b)',
    description: 'Layers of pasta sheets, hearty meat ragu, creamy bechamel, and golden cheese.',
    ingredients: [['Lasagna sheets', '12'], ['Ground beef', '500 g'], ['Onion', '1'], ['Garlic cloves', '2'], ['Tomatoes', '500 g'], ['Tomato paste', '1 tbsp'], ['Butter', '60 g'], ['Flour', '60 g'], ['Milk', '700 ml'], ['Mozzarella', '220 g'], ['Parmesan', '80 g'], ['Oregano', '1 tsp']],
    steps: [
      ['Cook the ragu', 'Saute the onion and garlic, add the beef, and cook until browned. Stir in the tomatoes, paste, and oregano and simmer for 25 minutes.', '🍅', 'linear-gradient(135deg,#cd5a39,#8f2d19)'],
      ['Make the bechamel', 'Melt the butter, whisk in the flour, and cook for 1 minute. Slowly add the milk, stirring until smooth and thick.', '🥛', 'linear-gradient(135deg,#f0d289,#c89b43)'],
      ['Layer the lasagna', 'Spread a little ragu in the dish, then add lasagna sheets, bechamel, mozzarella, and repeat until the dish is full.', '🧱', 'linear-gradient(135deg,#d57b46,#8d4d26)'],
      ['Bake until golden', 'Top with parmesan and bake at 180°C for 35 to 40 minutes until the surface is bubbling and golden.', '🔥', 'linear-gradient(135deg,#dd8d39,#b54820)'],
      ['Let it rest', 'Leave the lasagna to rest for 10 minutes before slicing so the layers hold together neatly.', '🍽️', 'linear-gradient(135deg,#67b34d,#2f7c35)']
    ]
  },
  {
    id: 'grilled-chicken',
    title: 'Lemon Herb Grilled Chicken',
    time: '1 h 10 min',
    durationMin: 70,
    servings: 4,
    category: 'protein',
    emoji: '🍗',
    level: 'Easy',
    calories: 460,
    protein: '38 g',
    tags: ['high protein', 'grill', 'dinner'],
    color: 'linear-gradient(135deg, #d3882d, #7a4b20)',
    description: 'Juicy grilled chicken with lemon, garlic, paprika, and a caramelized crust.',
    ingredients: [['Boneless chicken thighs', '700 g'], ['Lemon', '1'], ['Garlic cloves', '3'], ['Olive oil', '3 tbsp'], ['Paprika', '1 tsp'], ['Dried thyme', '1 tsp'], ['Honey', '1 tbsp'], ['Salt and pepper', 'To taste'], ['Yogurt sauce', 'For serving']],
    steps: [
      ['Make the marinade', 'Mix olive oil, lemon juice, zest, honey, garlic, paprika, thyme, salt, and pepper.', '🍋', 'linear-gradient(135deg,#efc44e,#a76a24)'],
      ['Marinate the chicken', 'Coat the chicken well and leave it for at least 30 minutes. Overnight marinating gives even better flavor.', '🕒', 'linear-gradient(135deg,#9ecb54,#5f7f33)'],
      ['Grill or sear', 'Cook on a grill or grill pan for 5 to 6 minutes per side, then finish in the oven if needed until fully cooked.', '🔥', 'linear-gradient(135deg,#d88436,#8d4318)'],
      ['Rest the meat', 'Let the chicken rest for 5 minutes before serving so the juices settle.', '🍽️', 'linear-gradient(135deg,#69b44f,#2e7d32)'],
      ['Serve fresh', 'Serve with yogurt sauce, herbs, and a crisp cucumber salad.', '🥒', 'linear-gradient(135deg,#7ac35c,#4f8e38)']
    ]
  },
  {
    id: 'meatballs',
    title: 'Meatballs in Tomato Sauce',
    time: '40 min',
    durationMin: 40,
    servings: 4,
    category: 'hot',
    emoji: '🧆',
    level: 'Easy',
    calories: 520,
    protein: '27 g',
    tags: ['meat', 'tomato', 'quick dinner'],
    color: 'linear-gradient(135deg, #9b5a2e, #d7ab62)',
    description: 'Tender meatballs with garlic and herbs in a thick tomato sauce.',
    ingredients: [['Ground beef and pork mix', '500 g'], ['Egg', '1'], ['Breadcrumbs', '60 g'], ['Milk', '60 ml'], ['Onion', '1'], ['Garlic cloves', '2'], ['Parsley', 'Small bunch'], ['Tomato passata', '500 ml'], ['Olive oil', '2 tbsp'], ['Parmesan', '40 g']],
    steps: [
      ['Mix the meatball base', 'Combine the meat, egg, breadcrumbs, milk, half the onion, garlic, parsley, salt, and pepper.', '🥣', 'linear-gradient(135deg,#d2ad67,#8f5b2d)'],
      ['Shape the meatballs', 'Form small even meatballs with wet hands so they stay smooth and compact.', '🧆', 'linear-gradient(135deg,#c98959,#92472b)'],
      ['Brown them well', 'Sear the meatballs in olive oil until golden on the outside, then remove them from the pan.', '🔥', 'linear-gradient(135deg,#b96a3c,#7f311f)'],
      ['Cook the sauce', 'Saute the remaining onion, pour in the passata, and simmer for 8 to 10 minutes.', '🍅', 'linear-gradient(135deg,#d85a45,#8b2921)'],
      ['Finish together', 'Return the meatballs to the sauce and cook for another 10 minutes. Finish with parmesan and parsley.', '🍽️', 'linear-gradient(135deg,#66b24c,#32793a)']
    ]
  },
  {
    id: 'quinoa-salad',
    title: 'Quinoa Salad with Citrus Dressing',
    time: '25 min',
    durationMin: 25,
    servings: 3,
    category: 'salads',
    emoji: '🥗',
    level: 'Easy',
    calories: 320,
    protein: '10 g',
    tags: ['salad', 'healthy', 'lunch'],
    color: 'linear-gradient(135deg, #6ebd69, #f0b84e)',
    description: 'A fresh quinoa salad with cucumber, tomatoes, herbs, and a bright citrus dressing.',
    ingredients: [['Quinoa', '160 g'], ['Cucumber', '1'], ['Cherry tomatoes', '200 g'], ['Parsley', 'Small bunch'], ['Mint', 'Small bunch'], ['Orange', '1'], ['Lemon', '1/2'], ['Olive oil', '2 tbsp'], ['Feta', '100 g']],
    steps: [
      ['Cook the quinoa', 'Rinse the quinoa and cook it until fluffy. Let it cool slightly before assembling.', '🍚', 'linear-gradient(135deg,#e8d490,#c3a24b)'],
      ['Chop the vegetables', 'Dice the cucumber, halve the tomatoes, and chop the herbs finely.', '🔪', 'linear-gradient(135deg,#8ecc60,#4c8430)'],
      ['Whisk the dressing', 'Mix orange juice, lemon juice, olive oil, salt, and pepper into a bright citrus dressing.', '🍊', 'linear-gradient(135deg,#f0b85b,#c87520)'],
      ['Combine everything', 'Toss the quinoa with the vegetables, herbs, and dressing until evenly coated.', '🥗', 'linear-gradient(135deg,#77c25f,#4d8f39)'],
      ['Finish with feta', 'Top with crumbled feta and serve slightly chilled or at room temperature.', '🧀', 'linear-gradient(135deg,#f0d27c,#c89d43)']
    ]
  },
  {
    id: 'tomato-basil-soup',
    title: 'Tomato Basil Soup',
    time: '30 min',
    durationMin: 30,
    servings: 4,
    category: 'soups',
    emoji: '🍅',
    level: 'Easy',
    calories: 280,
    protein: '6 g',
    tags: ['soup', 'vegetarian', 'quick'],
    color: 'linear-gradient(135deg, #d9483b, #f39b5c)',
    description: 'A smooth tomato soup with onion, garlic, basil, and a touch of cream.',
    ingredients: [['Canned tomatoes', '800 g'], ['Onion', '1'], ['Garlic cloves', '3'], ['Vegetable broth', '2 cups'], ['Heavy cream', '120 ml'], ['Olive oil', '2 tbsp'], ['Fresh basil', 'Handful'], ['Salt and pepper', 'To taste']],
    steps: [
      ['Saute the aromatics', 'Cook the onion and garlic in olive oil until soft and fragrant.', '🧅', 'linear-gradient(135deg,#e1ac5e,#a96b27)'],
      ['Add tomatoes and broth', 'Pour in the tomatoes and broth and simmer for 15 minutes so the flavors come together.', '🍅', 'linear-gradient(135deg,#d85a45,#8b2921)'],
      ['Blend smooth', 'Blend the soup until silky and smooth, then return it to the pot.', '🌀', 'linear-gradient(135deg,#e18358,#b14a24)'],
      ['Add cream and basil', 'Stir in the cream and basil and heat gently for 2 minutes.', '🌿', 'linear-gradient(135deg,#7bc85a,#4d8a33)'],
      ['Serve warm', 'Serve with toast, grilled cheese, or extra basil on top.', '🍽️', 'linear-gradient(135deg,#67b34d,#307438)']
    ]
  },
  {
    id: 'greek-salad',
    title: 'Greek Salad',
    time: '15 min',
    durationMin: 15,
    servings: 2,
    category: 'salads',
    emoji: '🥒',
    level: 'Easy',
    calories: 250,
    protein: '7 g',
    tags: ['salad', 'quick', 'vegetables'],
    color: 'linear-gradient(135deg, #ef6a43, #9bcf60)',
    description: 'Fresh cucumber, tomatoes, feta, olives, and oregano in a classic Mediterranean salad.',
    ingredients: [['Cucumber', '1'], ['Tomatoes', '2'], ['Red onion', '1/2'], ['Feta', '120 g'], ['Olives', '80 g'], ['Olive oil', '2 tbsp'], ['Oregano', '1/2 tsp'], ['Lemon juice', '1 tbsp']],
    steps: [
      ['Slice the vegetables', 'Cut the cucumber and tomatoes into chunky pieces and slice the onion into thin half-moons.', '🔪', 'linear-gradient(135deg,#9cd269,#5a9135)'],
      ['Add feta and olives', 'Layer the feta cubes and olives on top of the vegetables.', '🧀', 'linear-gradient(135deg,#f0d27c,#c89d43)'],
      ['Mix the dressing', 'Whisk together olive oil, lemon juice, oregano, salt, and pepper in a small bowl.', '🥄', 'linear-gradient(135deg,#e6a85b,#9d6322)'],
      ['Dress and serve', 'Pour over the salad and toss gently just before serving.', '🍽️', 'linear-gradient(135deg,#65b64b,#2f7634)']
    ]
  },
  {
    id: 'banana-oat-pancakes',
    title: 'Banana Oat Pancakes',
    time: '20 min',
    durationMin: 20,
    servings: 2,
    category: 'quick',
    emoji: '🥞',
    level: 'Easy',
    calories: 360,
    protein: '13 g',
    tags: ['breakfast', 'pancakes', 'quick'],
    color: 'linear-gradient(135deg, #e0a85d, #c97338)',
    description: 'Soft and wholesome pancakes made with oats and banana, perfect for breakfast.',
    ingredients: [['Banana', '1 large'], ['Eggs', '2'], ['Rolled oats', '80 g'], ['Milk', '80 ml'], ['Baking powder', '1/2 tsp'], ['Cinnamon', '1/2 tsp'], ['Yogurt', 'For serving'], ['Berries', 'For serving']],
    steps: [
      ['Blend the batter', 'Blend the banana, eggs, oats, milk, cinnamon, and baking powder until smooth.', '🌀', 'linear-gradient(135deg,#e8b463,#a96f26)'],
      ['Let it rest', 'Leave the batter for 3 minutes so the oats can soften slightly.', '⏳', 'linear-gradient(135deg,#efcf79,#c69a42)'],
      ['Cook the pancakes', 'Spoon the batter onto a hot pan and cook for about 2 minutes on each side.', '🥞', 'linear-gradient(135deg,#d98d45,#a75224)'],
      ['Serve with toppings', 'Top with yogurt, berries, and extra banana slices.', '🍓', 'linear-gradient(135deg,#e26a57,#b53d37)']
    ]
  },
  {
    id: 'salmon-bowl',
    title: 'Salmon Rice Bowl',
    time: '30 min',
    durationMin: 30,
    servings: 2,
    category: 'protein',
    emoji: '🍣',
    level: 'Medium',
    calories: 540,
    protein: '31 g',
    tags: ['bowl', 'rice', 'fish', 'lunch'],
    color: 'linear-gradient(135deg, #f28f67, #6bbd8b)',
    description: 'A nourishing bowl with salmon, jasmine rice, avocado, cucumber, and a light soy glaze.',
    ingredients: [['Salmon fillet', '300 g'], ['Jasmine rice', '160 g'], ['Avocado', '1'], ['Cucumber', '1'], ['Edamame', '100 g'], ['Soy sauce', '2 tbsp'], ['Honey', '1 tsp'], ['Sesame oil', '1 tsp'], ['Sesame seeds', '1 tbsp']],
    steps: [
      ['Cook the rice', 'Cook the jasmine rice until tender and let it cool slightly.', '🍚', 'linear-gradient(135deg,#f0d68c,#c9a44b)'],
      ['Marinate the salmon', 'Mix soy sauce, honey, and sesame oil, then coat the salmon and leave it for 10 minutes.', '🐟', 'linear-gradient(135deg,#f39a72,#d36444)'],
      ['Cook the salmon', 'Pan-sear or bake the salmon at 190°C for 10 to 12 minutes until just cooked through.', '🔥', 'linear-gradient(135deg,#e98051,#ab4b20)'],
      ['Prep the toppings', 'Slice the avocado and cucumber and warm the edamame in hot water for 2 minutes.', '🥑', 'linear-gradient(135deg,#8dcc66,#5b9138)'],
      ['Assemble the bowl', 'Fill a bowl with rice, salmon, and vegetables, then finish with sesame seeds.', '🍽️', 'linear-gradient(135deg,#67b34d,#307438)']
    ]
  },
  {
    id: 'mushroom-risotto',
    title: 'Mushroom Risotto',
    time: '50 min',
    durationMin: 50,
    servings: 4,
    category: 'hot',
    emoji: '🍄',
    level: 'Medium',
    calories: 480,
    protein: '12 g',
    tags: ['risotto', 'mushrooms', 'dinner'],
    color: 'linear-gradient(135deg, #9f7b4f, #d1b07c)',
    description: 'Creamy risotto with mushrooms, white wine, parmesan, and a buttery finish.',
    ingredients: [['Arborio rice', '300 g'], ['Mushrooms', '350 g'], ['Shallots', '2'], ['Garlic cloves', '2'], ['White wine', '120 ml'], ['Vegetable broth', '1 l'], ['Parmesan', '70 g'], ['Butter', '40 g'], ['Olive oil', '2 tbsp'], ['Thyme', 'A few sprigs']],
    steps: [
      ['Brown the mushrooms', 'Cook the mushrooms separately until deeply golden to keep their texture and flavor.', '🍄', 'linear-gradient(135deg,#b7905b,#7d5c34)'],
      ['Start the base', 'Cook the shallots and garlic in oil until soft and translucent.', '🧄', 'linear-gradient(135deg,#e6c16e,#b38334)'],
      ['Toast the rice', 'Add the Arborio rice and stir for 1 to 2 minutes until the edges look slightly translucent.', '🍚', 'linear-gradient(135deg,#e6d394,#bda85b)'],
      ['Add liquid gradually', 'Pour in the wine first, then add hot broth a ladle at a time, stirring as each addition absorbs.', '🥄', 'linear-gradient(135deg,#d7b98a,#8f7049)'],
      ['Finish creamy', 'Once the rice is creamy and just al dente, stir in the mushrooms, butter, parmesan, and thyme.', '✨', 'linear-gradient(135deg,#8cc45c,#5c8d35)']
    ]
  },
  {
    id: 'chocolate-mousse',
    title: 'Chocolate Mousse',
    time: '20 min + chilling',
    durationMin: 20,
    servings: 4,
    category: 'desserts',
    emoji: '🍫',
    level: 'Easy',
    calories: 330,
    protein: '5 g',
    tags: ['dessert', 'chocolate', 'no bake'],
    color: 'linear-gradient(135deg, #5b463d, #b98b68)',
    description: 'An airy chocolate dessert with whipped cream and berries for serving.',
    ingredients: [['Dark chocolate', '180 g'], ['Heavy cream', '250 ml'], ['Powdered sugar', '2 tbsp'], ['Eggs', '2'], ['Salt', 'Pinch'], ['Berries', 'For serving']],
    steps: [
      ['Melt the chocolate', 'Gently melt the chocolate over a double boiler and let it cool slightly.', '🍫', 'linear-gradient(135deg,#7c5a4e,#523b33)'],
      ['Prepare the yolk base', 'Separate the eggs and whisk the yolks into the warm chocolate.', '🥄', 'linear-gradient(135deg,#c59e65,#8a6334)'],
      ['Whip the cream', 'Whip the cream with powdered sugar until soft peaks form.', '🥛', 'linear-gradient(135deg,#f1dca1,#cfab59)'],
      ['Whip the whites', 'Beat the egg whites with a pinch of salt until they hold firm peaks.', '☁️', 'linear-gradient(135deg,#e8e8e8,#c2c2c2)'],
      ['Fold and chill', 'Fold in the whipped cream first, then the whites, keeping the mixture light. Chill for at least 2 hours before serving.', '❄️', 'linear-gradient(135deg,#86afd0,#658fb7)']
    ]
  }
];

const categories = [
  { key: 'salads', label: 'Salads', subtitle: 'Fresh and light', emoji: '🥗', color: 'linear-gradient(135deg,#4ea751,#a7d874)' },
  { key: 'soups', label: 'Soups', subtitle: 'Warm and cozy', emoji: '🍜', color: 'linear-gradient(135deg,#e5b44d,#c86e26)' },
  { key: 'quick', label: 'Quick Meals', subtitle: '10 to 20 minutes', emoji: '⚡', color: 'linear-gradient(135deg,#dc5843,#f4b856)' },
  { key: 'hot', label: 'Main Courses', subtitle: 'Hearty dishes', emoji: '🍽️', color: 'linear-gradient(135deg,#5c5c72,#ceb9d9)' },
  { key: 'protein', label: 'High Protein', subtitle: 'Filling and balanced', emoji: '💪', color: 'linear-gradient(135deg,#5ba77f,#9ad7bc)' },
  { key: 'desserts', label: 'Desserts', subtitle: 'Sweet finish', emoji: '🍰', color: 'linear-gradient(135deg,#8f6b5e,#d4b6ab)' },
];

const profile = {
  name: 'Anna Kovaleva',
  initials: 'AK',
  role: 'Home cook • Saint Petersburg',
  goal: 'This week: 5 quick dinners, 2 healthy lunches, and 1 dessert for the weekend.',
  about: 'I love simple, beautiful, approachable food. My preference is seasonal ingredients, fast weekday meals, and more relaxed cooking on weekends.',
  preferences: ['Mediterranean food', 'Quick dinners', 'High-protein meals', 'Vegetable soups'],
  diet: ['No restrictions', 'More vegetables', 'Less sugar'],
  achievements: ['18 dishes cooked this month', '7 favorite recipes saved', 'Average cooking time — 29 minutes'],
  weeklyPlan: [
    ['Monday', 'Salmon Rice Bowl'],
    ['Tuesday', 'Meatballs in Tomato Sauce'],
    ['Wednesday', 'Quinoa Salad with Citrus Dressing'],
    ['Thursday', 'Lemon Herb Grilled Chicken'],
    ['Friday', 'Mushroom Risotto'],
    ['Saturday', 'Lasagna with Beef Ragu and Bechamel'],
    ['Sunday', 'Chocolate Mousse']
  ]
};

const state = {
  tab: 'overview',
  query: '',
  timeFilter: 'all',
  category: 'all',
  selectedRecipeId: 'broccoli-cheddar-soup',
  savedIds: loadJson('greenplate-saved', ['broccoli-cheddar-soup', 'quinoa-salad', 'salmon-bowl']),
  shoppingIds: loadJson('greenplate-shopping', ['broccoli-cheddar-soup', 'salmon-bowl'])
};

const view = document.getElementById('view');
const searchInput = document.getElementById('global-search');
const tabButtons = [...document.querySelectorAll('[data-tab]')];
const timeButtons = [...document.querySelectorAll('[data-time-filter]')];
const shortcutButtons = [...document.querySelectorAll('[data-tab-shortcut]')];
const userBadge = document.getElementById('user-badge');
const sidebarGoal = document.getElementById('sidebar-goal');
const randomRecipeButton = document.getElementById('random-recipe');
const brandButton = document.getElementById('brand-home');

userBadge.textContent = profile.initials;
sidebarGoal.innerHTML = `<h3>Week goal</h3><p>${profile.goal}</p>`;

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem('greenplate-saved', JSON.stringify(state.savedIds));
  localStorage.setItem('greenplate-shopping', JSON.stringify(state.shoppingIds));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isSaved(id) {
  return state.savedIds.includes(id);
}

function inShopping(id) {
  return state.shoppingIds.includes(id);
}

function findRecipe(id) {
  return recipes.find((recipe) => recipe.id === id);
}

function goToTab(tab) {
  state.tab = tab;
  render();
}

function filteredRecipes() {
  const q = state.query.trim().toLowerCase();
  return recipes.filter((recipe) => {
    const searchable = [recipe.title, recipe.description, recipe.category, recipe.tags.join(' '), recipe.ingredients.map(([name]) => name).join(' ')].join(' ').toLowerCase();
    const byQuery = !q || searchable.includes(q);
    const byTime = state.timeFilter === 'all' || recipe.durationMin <= Number(state.timeFilter);
    const byCategory = state.category === 'all' || recipe.category === state.category;
    return byQuery && byTime && byCategory;
  });
}

function getShoppingIngredients() {
  const map = new Map();
  state.shoppingIds
    .map(findRecipe)
    .filter(Boolean)
    .forEach((recipe) => {
      recipe.ingredients.forEach(([name, amount]) => {
        if (!map.has(name)) map.set(name, []);
        map.get(name).push(amount);
      });
    });
  return [...map.entries()].map(([name, amounts]) => [name, amounts.join(' + ')]);
}

function recipeCard(recipe) {
  return `
    <article class="recipe-card">
      <button class="card-fav ${isSaved(recipe.id) ? 'active' : ''}" data-toggle-save="${recipe.id}" title="Add to favorites">♥</button>
      <button class="recipe-card-main" data-recipe="${recipe.id}">
        <div class="recipe-cover" style="background:${recipe.color}">${recipe.emoji}</div>
        <div class="recipe-info">
          <div class="recipe-meta">
            <span class="recipe-time">${escapeHtml(recipe.time)}</span>
            <span>${escapeHtml(recipe.level)}</span>
          </div>
          <h4>${escapeHtml(recipe.title)}</h4>
          <p>${escapeHtml(recipe.description)}</p>
          <div class="tag-row">${recipe.tags.slice(0, 3).map(tag => `<span class="mini-tag">${escapeHtml(tag)}</span>`).join('')}</div>
        </div>
      </button>
    </article>
  `;
}

function listItem(recipe) {
  return `
    <article class="list-item-wrap">
      <button class="card-fav small ${isSaved(recipe.id) ? 'active' : ''}" data-toggle-save="${recipe.id}" title="Add to favorites">♥</button>
      <button class="list-item" data-recipe="${recipe.id}">
        <div class="list-thumb" style="background:${recipe.color}">${recipe.emoji}</div>
        <div>
          <div class="list-sub">
            <strong>${escapeHtml(recipe.title)}</strong>
            <span class="recipe-time">${escapeHtml(recipe.time)}</span>
          </div>
          <p>${escapeHtml(recipe.description)}</p>
          <div class="line-info">${escapeHtml(recipe.servings)} servings • ${escapeHtml(recipe.calories)} kcal • ${escapeHtml(recipe.protein)} protein</div>
        </div>
      </button>
    </article>
  `;
}

function categoryCard(category) {
  return `
    <button class="category-card" data-category="${category.key}">
      <div class="category-icon" style="background:${category.color}">${category.emoji}</div>
      <strong>${escapeHtml(category.label)}</strong>
      <span>${escapeHtml(category.subtitle)}</span>
    </button>
  `;
}

function statsCards() {
  const quickCount = recipes.filter(recipe => recipe.durationMin <= 30).length;
  const savedCount = state.savedIds.length;
  const shoppingCount = getShoppingIngredients().length;
  return `
    <div class="hero-stats">
      <div class="stat-card"><strong>${recipes.length}</strong><span>full recipes</span></div>
      <div class="stat-card"><strong>${quickCount}</strong><span>quick dishes</span></div>
      <div class="stat-card"><strong>${savedCount}</strong><span>saved items</span></div>
      <div class="stat-card"><strong>${shoppingCount}</strong><span>shopping items</span></div>
    </div>
  `;
}

function renderOverview() {
  const picks = filteredRecipes().slice(0, 6);
  const quick = recipes.filter(recipe => recipe.durationMin <= 30).slice(0, 4);
  const popular = ['broccoli-cheddar-soup', 'salmon-bowl', 'lasagna'].map(findRecipe).filter(Boolean);
  return `
    <div class="hero-grid">
      <section class="hero-banner">
        <div>
          <div class="pill active" style="display:inline-flex;align-items:center;"></div>
          <h2>Complete recipe application for desktop</h2>
          <p>Recipe catalog, fully filled recipe cards, step-by-step cooking instructions, favorites, shopping list, and a complete personal profile without placeholders.</p>
        </div>
        ${statsCards()}
      </section>

      <section class="panel">
        <div class="section-title">
          <div>
            <h3>Categories</h3>
            <p>Open the section you need in one click</p>
          </div>
        </div>
        <div class="category-row">${categories.map(categoryCard).join('')}</div>
      </section>
    </div>

    <section class="panel" style="margin-top:22px;">
      <div class="section-title">
        <div>
          <h2>Picked for you</h2>
          <p>Recipes based on your current search and filters</p>
        </div>
        <button class="ghost-btn" data-go-catalog>Open catalog</button>
      </div>
      <div class="recipe-grid">${picks.map(recipeCard).join('')}</div>
    </section>

    <section class="triple-grid" style="margin-top:22px;">
      <section class="panel">
        <div class="section-title"><div><h3>Quick meals</h3><p>When time is short</p></div></div>
        <div class="compact-list">${quick.map(listItem).join('')}</div>
      </section>
      <section class="panel">
        <div class="section-title"><div><h3>Popular dishes</h3><p>Most selected by users</p></div></div>
        <div class="compact-list">${popular.map(listItem).join('')}</div>
      </section>
      <section class="panel">
        <div class="section-title"><div><h3>Weekly plan</h3><p>Already filled in</p></div></div>
        <div class="week-plan">
          ${profile.weeklyPlan.map(([day, dish]) => `<div class="plan-row"><strong>${escapeHtml(day)}</strong><span>${escapeHtml(dish)}</span></div>`).join('')}
        </div>
      </section>
    </section>
  `;
}

function renderCatalog() {
  const data = filteredRecipes();
  const selected = data.find(item => item.id === state.selectedRecipeId) || data[0] || recipes[0];
  state.selectedRecipeId = selected.id;

  return `
    <div class="catalog-layout">
      <div class="catalog-left">
        <section class="panel">
          <div class="section-title">
            <div>
              <h2>Recipe catalog</h2>
              <p class="results-count">Found: ${data.length}</p>
            </div>
          </div>
          <div class="toolbar">
            <button class="category-pill ${state.category === 'all' ? 'active' : ''}" data-category-filter="all">All</button>
            ${categories.map(category => `<button class="category-pill ${state.category === category.key ? 'active' : ''}" data-category-filter="${category.key}">${escapeHtml(category.label)}</button>`).join('')}
          </div>
        </section>

        <section class="panel">
          <div class="compact-list">
            ${data.length ? data.map(listItem).join('') : '<div class="small-panel"><strong>No recipes found</strong><p>Try a different search, category, or time filter.</p></div>'}
          </div>
        </section>
      </div>

      <div class="catalog-right">
        <section class="panel detail-card">
          <div class="detail-hero" style="background:${selected.color}">
            <div>
              <div class="pill active" style="display:inline-flex;align-items:center;">${escapeHtml(selected.time)}</div>
              <h2 style="margin:14px 0 0;">${escapeHtml(selected.title)}</h2>
              <p style="margin:10px 0 0; max-width:480px; line-height:1.6;">${escapeHtml(selected.description)}</p>
              <div class="tag-row large">${selected.tags.map(tag => `<span class="mini-tag alt">${escapeHtml(tag)}</span>`).join('')}</div>
            </div>
            <div class="emoji">${selected.emoji}</div>
          </div>

          <div class="detail-meta detail-meta-4">
            <div class="meta-box"><span>Category</span><strong>${escapeHtml(categories.find(c => c.key === selected.category)?.label || selected.category)}</strong></div>
            <div class="meta-box"><span>Difficulty</span><strong>${escapeHtml(selected.level)}</strong></div>
            <div class="meta-box"><span>Calories</span><strong>${escapeHtml(selected.calories)} kcal</strong></div>
            <div class="meta-box"><span>Servings</span><strong>${escapeHtml(selected.servings)}</strong></div>
          </div>

          <div class="action-row">
            <button class="primary-btn" data-toggle-shopping="${selected.id}">${inShopping(selected.id) ? 'Remove from shopping' : 'Add to shopping'}</button>
            <button class="ghost-btn" data-toggle-save="${selected.id}">${isSaved(selected.id) ? 'Remove from favorites' : 'Save recipe'}</button>
          </div>

          <div>
            <h3>Ingredients</h3>
            <div class="ingredients-grid">
              ${selected.ingredients.map(([name, amount]) => `<div class="ingredient-row"><div>${escapeHtml(name)}</div><strong>${escapeHtml(amount)}</strong></div>`).join('')}
            </div>
          </div>

          <div>
            <h3>Step-by-step cooking</h3>
            <div class="steps-grid">
              ${selected.steps.map(([title, text, emoji, bg], index) => `
                <div class="step-card">
                  <div class="step-top">
                    <div>
                      <strong>Step ${index + 1}</strong>
                      <div style="margin-top:6px;">${escapeHtml(title)}</div>
                    </div>
                    <div class="step-thumb" style="background:${bg}">${emoji}</div>
                  </div>
                  <p>${escapeHtml(text)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}

function renderSaved() {
  const saved = state.savedIds.map(findRecipe).filter(Boolean);
  return `
    <div class="saved-layout">
      <section class="panel">
        <div class="section-title">
          <div>
            <h2>Favorite recipes</h2>
            <p>Saved in your browser using localStorage</p>
          </div>
          <div class="pill">${saved.length} recipes</div>
        </div>
        <div class="recipe-grid">${saved.length ? saved.map(recipeCard).join('') : '<div class="small-panel"><strong>No favorites yet</strong><p>Open the catalog and click the heart on any recipe you want to keep.</p></div>'}</div>
      </section>
    </div>
  `;
}

function renderShopping() {
  const selectedRecipes = state.shoppingIds.map(findRecipe).filter(Boolean);
  const ingredients = getShoppingIngredients();
  return `
    <div class="shopping-layout">
      <section class="panel">
        <div class="section-title">
          <div>
            <h2>Shopping list</h2>
            <p>Built automatically from the recipes you add to shopping</p>
          </div>
          <div class="pill">${ingredients.length} ingredients</div>
        </div>
        <div class="shopping-grid">
          <div class="shopping-box">
            <strong>Selected recipes</strong>
            <div class="shopping-recipes">
              ${selectedRecipes.length ? selectedRecipes.map(recipe => `<button class="shopping-recipe" data-recipe="${recipe.id}"><span>${recipe.emoji}</span><div><strong>${escapeHtml(recipe.title)}</strong><small>${escapeHtml(recipe.time)} • ${escapeHtml(recipe.servings)} servings</small></div></button>`).join('') : '<p class="empty-copy">Your list is empty. Add a recipe from the catalog with the “Add to shopping” button.</p>'}
            </div>
          </div>
          <div class="shopping-box">
            <strong>Combined ingredient list</strong>
            <ul>${ingredients.map(([name, amount]) => `<li>${escapeHtml(name)} — <strong>${escapeHtml(amount)}</strong></li>`).join('')}</ul>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderProfile() {
  return `
    <div class="profile-layout">
      <section class="panel profile-hero">
        <div class="profile-head">
          <div class="profile-avatar">${profile.initials}</div>
          <div>
            <h2>${escapeHtml(profile.name)}</h2>
            <p>${escapeHtml(profile.role)}</p>
          </div>
        </div>
        <p class="profile-about">${escapeHtml(profile.about)}</p>
      </section>

      <section class="panel">
        <div class="section-title"><div><h2>Cooking profile</h2><p>Complete user profile with filled content</p></div></div>
        <div class="profile-cards">
          <div class="small-panel"><strong>Week goal</strong><p>${escapeHtml(profile.goal)}</p></div>
          <div class="small-panel"><strong>Favorite styles</strong><p>${escapeHtml(profile.preferences.join(' • '))}</p></div>
          <div class="small-panel"><strong>Food preferences</strong><p>${escapeHtml(profile.diet.join(' • '))}</p></div>
          <div class="small-panel"><strong>Achievements</strong><p>${escapeHtml(profile.achievements.join(' • '))}</p></div>
        </div>
      </section>

      <section class="panel wide">
        <div class="section-title"><div><h3>Weekly meal plan</h3><p>Ready to use</p></div></div>
        <div class="week-plan grid">
          ${profile.weeklyPlan.map(([day, dish]) => `<div class="plan-card"><strong>${escapeHtml(day)}</strong><span>${escapeHtml(dish)}</span></div>`).join('')}
        </div>
      </section>
    </div>
  `;
}

function bindDynamicEvents() {
  document.querySelectorAll('[data-recipe]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedRecipeId = btn.dataset.recipe;
      state.tab = 'catalog';
      render();
    });
  });

  document.querySelectorAll('[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.category;
      state.tab = 'catalog';
      render();
    });
  });

  document.querySelectorAll('[data-category-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.categoryFilter;
      render();
    });
  });

  document.querySelectorAll('[data-toggle-save]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const id = btn.dataset.toggleSave;
      state.savedIds = isSaved(id) ? state.savedIds.filter(item => item !== id) : [...state.savedIds, id];
      render();
    });
  });

  document.querySelectorAll('[data-toggle-shopping]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleShopping;
      state.shoppingIds = inShopping(id) ? state.shoppingIds.filter(item => item !== id) : [...state.shoppingIds, id];
      render();
    });
  });

  const goCatalog = document.querySelector('[data-go-catalog]');
  if (goCatalog) {
    goCatalog.addEventListener('click', () => {
      state.tab = 'catalog';
      render();
    });
  }
}

function render() {
  document.querySelectorAll('[data-tab]').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === state.tab));
  document.querySelectorAll('[data-time-filter]').forEach((btn) => btn.classList.toggle('active', btn.dataset.timeFilter === state.timeFilter));
  searchInput.value = state.query;

  switch (state.tab) {
    case 'overview': view.innerHTML = renderOverview(); break;
    case 'catalog': view.innerHTML = renderCatalog(); break;
    case 'saved': view.innerHTML = renderSaved(); break;
    case 'shopping': view.innerHTML = renderShopping(); break;
    case 'profile': view.innerHTML = renderProfile(); break;
    default: view.innerHTML = renderOverview();
  }

  bindDynamicEvents();
  saveState();
}

tabButtons.forEach((btn) => btn.addEventListener('click', () => {
  goToTab(btn.dataset.tab);
}));

timeButtons.forEach((btn) => btn.addEventListener('click', () => {
  state.timeFilter = btn.dataset.timeFilter;
  render();
}));

shortcutButtons.forEach((btn) => btn.addEventListener('click', () => {
  goToTab(btn.dataset.tabShortcut);
}));

if (brandButton) {
  brandButton.addEventListener('click', () => {
    state.category = 'all';
    goToTab('overview');
  });
}

userBadge.addEventListener('click', () => {
  goToTab('profile');
});

randomRecipeButton.addEventListener('click', () => {
  const random = recipes[Math.floor(Math.random() * recipes.length)];
  state.selectedRecipeId = random.id;
  state.tab = 'catalog';
  render();
});

searchInput.addEventListener('input', (e) => {
  state.query = e.target.value;
  if (state.tab === 'overview') state.tab = 'catalog';
  render();
});

render();

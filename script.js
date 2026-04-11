const recipes = [
  {
    title: "Smoothie Formula",
    category: "breakfast",
    description: "A flexible base for a high-calorie, recovery-friendly smoothie with no seeds or crunchy add-ins.",
    ingredients: [
      "Greens like spinach or kale",
      "Soft fruit such as banana, mango, peach, avocado, or pineapple",
      "Optional fiber from dates or prunes",
      "Greek yogurt, protein powder, or nut butter",
      "Agave or maple syrup if needed"
    ],
    directions: "Blend until completely smooth. Keep the texture thin enough to sip gently without needing to chew."
  },
  {
    title: "Banana Oatmeal Protein Pancakes",
    category: "breakfast",
    description: "Soft pancakes that can be cut into tiny pieces and softened further with syrup or fruit puree.",
    ingredients: [
      "Rolled oats",
      "Banana",
      "Vanilla",
      "Baking powder",
      "Cinnamon",
      "Egg",
      "Cottage cheese"
    ],
    directions: "Blend or mash into batter, cook on low to medium-low, then serve in very small soft bites."
  },
  {
    title: "Protein Rich Smoothies",
    category: "breakfast",
    description: "Three easy combos built around calories and protein while staying gentle on the mouth.",
    ingredients: [
      "Banana + peanut butter + Greek yogurt + whole milk",
      "Mango + avocado + protein powder + oat milk",
      "Cooked taro + honey + coconut milk"
    ],
    directions: "Blend each variation until fully smooth with no chunks, seeds, or gritty texture."
  },
  {
    title: "Cheesy Scrambled Eggs",
    category: "breakfast",
    description: "Soft, creamy eggs that can be mashed even more before eating.",
    ingredients: [
      "Eggs",
      "Milk or half and half",
      "Shredded cheese",
      "Butter",
      "Salt and pepper"
    ],
    directions: "Cook low and slow, gently folding until soft. Add cheese at the end and mash if needed."
  },
  {
    title: "Crustless Quiche",
    category: "breakfast",
    description: "A soft baked egg dish that works well for meal prep.",
    ingredients: [
      "Eggs",
      "Milk",
      "Grated cheese",
      "Parmesan",
      "Optional soft meats or very soft vegetables"
    ],
    directions: "Whisk, pour into a dish, and bake until just set. Let cool slightly before serving."
  },
  {
    title: "Creamy Coconut Taro Mash",
    category: "breakfast",
    description: "A comforting, smooth mash with a soft sweet-savory finish.",
    ingredients: [
      "Cooked taro",
      "Full-fat coconut milk",
      "Honey or maple syrup",
      "Pinch of salt"
    ],
    directions: "Blend until silky and smooth, adding more liquid if needed for an easy-to-swallow texture."
  },
  {
    title: "Buffalo Chicken Dip",
    category: "lunch",
    description: "A rich, blended-style option for patients who want something savory and more filling.",
    ingredients: [
      "Cream cheese",
      "Very soft shredded chicken",
      "Buffalo sauce",
      "Blue cheese or ranch dressing",
      "Mozzarella"
    ],
    directions: "Warm until melted and very soft. For stricter no-chew stages, chop or blend the chicken even finer."
  },
  {
    title: "Tofu Scramble",
    category: "lunch",
    description: "Plant-based and easy to soften further with a splash of milk or cottage cheese.",
    ingredients: [
      "Silken or soft tofu",
      "Nutritional yeast",
      "Olive oil or butter",
      "Turmeric",
      "Garlic powder",
      "Milk"
    ],
    directions: "Warm gently and mash well. Blend briefly if an even softer texture is needed."
  },
  {
    title: "Soft Shakshuka",
    category: "lunch",
    description: "Soft eggs in a smooth tomato base for patients who want more flavor without crunch.",
    ingredients: [
      "Blended crushed tomatoes",
      "Olive oil",
      "Garlic",
      "Paprika",
      "Cumin",
      "Eggs"
    ],
    directions: "Simmer sauce until smooth, cook eggs until softly set, then mash gently into the sauce."
  },
  {
    title: "Soft Mac and Cheese",
    category: "lunch",
    description: "Classic comfort food made softer than usual and easy to spoon.",
    ingredients: [
      "Elbow macaroni cooked extra soft",
      "Whole milk",
      "Cheddar",
      "Butter",
      "Optional cream cheese"
    ],
    directions: "Cook pasta longer than usual, make a smooth cheese sauce, and blend the finished dish if needed."
  },
  {
    title: "Homemade Hummus",
    category: "snacks",
    description: "Smooth, savory, and easy to flavor different ways while keeping the texture gentle.",
    ingredients: [
      "Chickpeas",
      "Tahini",
      "Olive oil",
      "Garlic",
      "Cumin or paprika",
      "Lemon juice"
    ],
    directions: "Blend until very smooth, adding reserved chickpea liquid or water until fully creamy."
  },
  {
    title: "Avocado Egg Salad",
    category: "snacks",
    description: "A soft, protein-rich snack that also pairs well with mashed vegetables.",
    ingredients: [
      "Ripe avocado",
      "Hard boiled eggs",
      "Mayonnaise or Greek yogurt",
      "Dijon mustard",
      "Salt and pepper"
    ],
    directions: "Mash everything thoroughly until smooth and easy to swallow."
  },
  {
    title: "Broccoli Cheddar Soup",
    category: "dinner",
    description: "A blended soup that feels substantial without requiring chewing.",
    ingredients: [
      "Butter",
      "Onion",
      "Flour",
      "Half and half",
      "Chicken stock",
      "Broccoli",
      "Carrot",
      "Sharp cheddar"
    ],
    directions: "Simmer until vegetables are tender, then puree smooth before adding cheese."
  },
  {
    title: "Loaded Baked Potato Soup",
    category: "dinner",
    description: "A rich potato soup that keeps the loaded baked potato flavor while staying spoon-soft.",
    ingredients: [
      "Baked potatoes",
      "Bacon for flavoring only",
      "Flour",
      "Milk",
      "Cheddar",
      "Sour cream"
    ],
    directions: "Blend the potato mixture until smooth. Skip crunchy bacon topping during recovery."
  },
  {
    title: "Polenta Lasagna",
    category: "dinner",
    description: "A softer take on lasagna using polenta layers instead of standard noodles.",
    ingredients: [
      "Polenta rounds",
      "Spinach",
      "Very soft meat",
      "Egg",
      "Marinara",
      "Ricotta",
      "Parmesan",
      "Mozzarella"
    ],
    directions: "Layer, bake until soft and warm, then serve in gentle spoonable portions."
  },
  {
    title: "Soft Chicken Congee",
    category: "dinner",
    description: "A soothing rice porridge that works especially well in the first days of healing.",
    ingredients: [
      "White rice",
      "Chicken broth",
      "Very soft shredded chicken",
      "Ginger",
      "Shoyu",
      "Optional egg or coconut milk"
    ],
    directions: "Simmer low and long until the rice breaks down into a smooth porridge."
  },
  {
    title: "Slow Roasted Citrus Salmon",
    category: "dinner",
    description: "A soft protein option that can be mashed into potatoes or blended with broth.",
    ingredients: [
      "Boneless salmon fillet",
      "Olive oil",
      "Orange or lemon slice",
      "Water or broth",
      "Salt and pepper"
    ],
    directions: "Roast low and slow until the fish flakes easily, then mash very finely before serving."
  },
  {
    title: "Mashed Potatoes",
    category: "dinner",
    description: "Simple, familiar, and easy to enrich with cream, sour cream, or blended cottage cheese.",
    ingredients: [
      "Potatoes",
      "Milk or cream",
      "Butter",
      "Salt and pepper"
    ],
    directions: "Boil until very soft, then mash or whip until smooth and fluffy."
  }
];

const recipeGrid = document.getElementById('recipeGrid');
const chips = document.querySelectorAll('.chip');
const searchInput = document.getElementById('searchInput');

let activeFilter = 'all';

function recipeCard(recipe) {
  return `
    <article class="recipe-card" data-category="${recipe.category}">
      <div class="recipe-top">
        <h3>${recipe.title}</h3>
        <span class="badge">${recipe.category}</span>
      </div>
      <p>${recipe.description}</p>
      <h4>Ingredients</h4>
      <ul>${recipe.ingredients.map(item => `<li>${item}</li>`).join('')}</ul>
      <h4>Directions</h4>
      <p>${recipe.directions}</p>
    </article>
  `;
}

function renderRecipes() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = recipes.filter(recipe => {
    const matchesCategory = activeFilter === 'all' || recipe.category === activeFilter;
    const haystack = `${recipe.title} ${recipe.description} ${recipe.ingredients.join(' ')} ${recipe.directions}`.toLowerCase();
    const matchesSearch = haystack.includes(term);
    return matchesCategory && matchesSearch;
  });

  recipeGrid.innerHTML = filtered.length
    ? filtered.map(recipeCard).join('')
    : `<article class="recipe-card"><h3>No matches found</h3><p>Try another search word or switch back to a different meal category.</p></article>`;
}

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(btn => btn.classList.remove('active'));
    chip.classList.add('active');
    activeFilter = chip.dataset.filter;
    renderRecipes();
  });
});

searchInput.addEventListener('input', renderRecipes);
renderRecipes();

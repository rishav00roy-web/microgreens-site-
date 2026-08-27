/*
 * Single source of content, transcribed from infinitygreen.ca.
 *
 * The live site is a Webflow build sitting on the "Farmzi" landscaping template, so a
 * fair amount of its markup is still template filler: lorem ipsum testimonials, a
 * "Farmzi" team section, invented stat counters, and a Shop page selling gardening
 * tools. None of that is Infinity Greens copy, so it is not carried over here.
 * Everything below is the real business content.
 */

export const SITE = {
  name: "Infinity Greens & Produce",
  shortName: "Infinity Greens",
  tagline: "Nature's Power Packed in Tiny Leaves",
  description:
    "Discover Infinity Green, the pioneers in vertical farming. Explore our range of fresh, sustainable microgreens, grown with innovative technology to bring unmatched flavor and nutrition to your table. Join the green revolution today!",
  email: "info@infinitygreen.ca",
  phone: "+1 604-657-3748",
  phoneHref: "+16046573748",
  address: "14824 40 Avenue Surrey BC V3Z 1E7",
  shopUrl: "https://infinity-greens.localline.ca/shop",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "Twitter", href: "https://twitter.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Recipes", href: "/recipes" },
  { label: "Cooking With Infinity", href: "/cooking-infinity" },
  { label: "Contact", href: "/contact" },
];

export const HERO_SLIDES = [
  {
    eyebrow: "Revolutionizing Agriculture with Vertical Farming",
    heading: "Sustainable, Nutrient-Rich Microgreens Grown with Precision and Care",
    image: "/images/hero.jpg",
    alt: "Rows of microgreens growing under vertical farm lighting",
  },
  {
    eyebrow: "Where Innovation Meets Agriculture",
    heading: "Delivering Freshness and Quality with Every Leaf",
    image: "/images/microgreens.jpg",
    alt: "Trays of freshly grown microgreens",
  },
];

export const INTRO = {
  kicker: "Infinity Greens & Produce",
  paragraphs: [
    "At Infinity Green, we are not just embracing the future of farming; we are defining it. Our family-founded business, Infinity Greens & Produce Ltd, specializes in the cultivation of organic microgreens through state-of-the-art vertical farming. Known for their exceptional nutritional value and flavor, our diverse range of microgreens represents the pinnacle of sustainable agricultural practices.",
    "With a focus on minimizing our environmental footprint, we deliver fresh, high-quality produce right to your table. Experience the freshest, most delicious microgreens available and enjoy the superior taste and nutrition that comes with every leaf of our carefully grown produce.",
  ],
  /*
   * A landscape frame, deliberately. This image runs full bleed in a short band, and
   * farm-brush.jpg is a tall portrait (964x1446) -- dropped into a band that wide it
   * lost about 80% of the frame and cropped to a strip across the subject's torso.
   */
  image: "/images/microgreens.jpg",
  imageAlt: "Trays of freshly grown microgreens under vertical farm lighting",
};

export const ABOUT = {
  eyebrow: "About Us",
  heading: "Who We Are - The Heart of Infinity Green",
  body: "Infinity Green is more than just a vertical farm; we're a family-founded venture with a deep-rooted passion for sustainable agriculture. Born from a vision to transform the way we grow and consume food, our team is a dynamic blend of experienced agriculturists, innovative technologists, and environmentally conscious individuals. We are committed to bringing you the freshest, most nutritious microgreens, cultivating them with care and precision in our state-of-the-art vertical farming facilities. At Infinity Green, every tiny leaf is a symbol of our dedication to health, quality, and environmental stewardship.",
  quote:
    "In every tiny seed lies the promise of a greener future; in every leaf we grow, lies our commitment to that promise. At Infinity Green, we don't just grow microgreens; we cultivate hope for a healthier, more sustainable world.",
  quoteAttribution: "Jessie Aneja, Founder of Infinity Green",
  missionHeading: "Mission and vision",
  mission: [
    "At Infinity Green, our mission and vision are intertwined in our pursuit of an agricultural revolution. We are dedicated to transforming the landscape of agriculture with our sustainable, nutrient-rich microgreens, cultivated through advanced vertical farming techniques.",
    "Our goal is to lead the way in innovative and environmentally responsible farming, addressing the challenges of climate change, urbanization, and food scarcity. We envision a future where our methods become a global standard, bringing locally grown, organic microgreens to every table.",
    "Our commitment goes beyond farming; it's about educating and inspiring a movement towards a sustainable and healthy lifestyle. By integrating our mission of providing the healthiest produce with our vision of a greener, more sustainable world, we are not just cultivating crops, but nurturing a healthier, more resilient future for our planet and its inhabitants.",
  ],
};

export type Product = {
  slug: string;
  name: string;
  category: "Microgreens" | "Mix";
  /** What a blend is made of. Single greens leave this out. */
  blend?: string;
  image: string;
  packImage: string;
  description: string;
  nutrition: string;
  culinary: string;
  growing: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "broccoli",
    name: "Broccoli",
    category: "Microgreens",
    image: "/images/broccoli.jpg",
    packImage: "/images/broccoli-pack.jpg",
    description:
      "Our Broccoli microgreens are tender, mild, and packed with nutrients. These young greens are an excellent addition to a healthy diet, providing numerous health benefits.",
    nutrition:
      "Broccoli microgreens are rich in vitamins A, C, and K, as well as sulforaphane, a powerful compound with anti-inflammatory and cancer-fighting properties. They also contain significant amounts of fiber, iron, and calcium, promoting overall health and wellness.",
    culinary:
      "With their mild flavor, Broccoli microgreens can be added to a wide range of dishes. They are perfect for salads, sandwiches, and wraps. Use them to garnish soups, stews, and pasta dishes, or blend them into smoothies for a nutritional boost.",
    growing:
      "We grow our Broccoli microgreens using eco-friendly practices, ensuring they are free from synthetic pesticides and fertilizers. Our vertical farming system allows us to produce fresh, high-quality microgreens year-round.",
  },
  {
    slug: "pea-shoots",
    name: "Pea Shoots",
    category: "Microgreens",
    image: "/images/pea-shoots.jpg",
    packImage: "/images/pea-shoots-pack.jpg",
    description:
      "Our Pea Shoots are tender, vibrant, and bursting with a sweet, fresh flavor that enhances any dish. These delicate greens are not only visually appealing but also pack a powerful nutritional punch.",
    nutrition:
      "Pea Shoots are rich in vitamins A, C, and E, essential for maintaining healthy skin, boosting the immune system, and providing antioxidant properties. They also contain significant amounts of folate, iron, and fiber, which contribute to overall health and well-being.",
    culinary:
      "Pea Shoots are versatile and can be used in a variety of dishes. Add them to salads for a refreshing crunch, layer them in sandwiches for added texture and flavor, or use them as a vibrant garnish on soups and entrees. They also pair well with seafood, chicken, and vegetarian dishes.",
    growing:
      "At Infinity Greens & Produce, we grow our Pea Shoots using eco-friendly, organic practices. Our innovative vertical farming techniques ensure that our microgreens are cultivated in optimal conditions, free from synthetic pesticides and fertilizers.",
  },
  {
    slug: "garden-mix",
    name: "Garden Mix",
    category: "Mix",
    blend: "Sunflower Shoots, Pea Shoots, Red Radish",
    image: "/images/garden-mix.jpg",
    packImage: "/images/garden-mix-pack.jpg",
    description:
      "The Garden Mix is a delightful blend of Sunflower Shoots, Pea Shoots, and Red Radish. This mix offers a balanced combination of flavors and textures, making it a versatile addition to any meal.",
    nutrition:
      "Combining the nutritional benefits of Sunflower Shoots, Pea Shoots, and Red Radish, the Garden Mix is rich in vitamins, minerals, and antioxidants. This mix supports immune function, skin health, and overall wellness.",
    culinary:
      "Use the Garden Mix in salads, sandwiches, and wraps for a fresh, nutritious touch. It also makes a great garnish for soups and entrees, adding color and flavor to your dishes.",
    growing:
      "We grow our Garden Mix using sustainable, organic methods. Our vertical farming techniques ensure that our microgreens are cultivated in optimal conditions, free from synthetic pesticides and fertilizers.",
  },
  {
    slug: "mellow-mix",
    name: "Mellow Mix",
    category: "Mix",
    blend: "Broccoli Raab, Crimson Clover, Kohlrabi",
    image: "/images/mellow-mix.jpg",
    packImage: "/images/mellow-mix-pack.jpg",
    description:
      "The Mellow Mix is a soothing blend of Broccoli Raab, Crimson Clover, and Kohlrabi. This combination offers a mild, sweet flavor profile that is perfect for those who prefer a gentler taste in their meals.",
    nutrition:
      "Rich in vitamins A, C, and K, the Mellow Mix supports immune function, skin health, and bone health. It also contains significant amounts of fiber and antioxidants, promoting overall wellness.",
    culinary:
      "Add the Mellow Mix to salads, sandwiches, and wraps for a mild, sweet flavor. It is also perfect for garnishing soups, stews, and roasted dishes, adding both flavor and nutrition to your meals.",
    growing:
      "We cultivate our Mellow Mix using eco-friendly, organic practices. Our vertical farming system ensures that our microgreens are grown in optimal conditions, free from synthetic pesticides and fertilizers.",
  },
  {
    slug: "protein-mix",
    name: "Protein Mix",
    category: "Mix",
    blend: "Sunflower Shoots, Pea Shoots, Broccoli",
    image: "/images/protein-mix.jpg",
    packImage: "/images/protein-mix-pack.jpg",
    description:
      "Our Protein Mix combines Sunflower Shoots, Pea Shoots, and Broccoli, providing a powerhouse of protein, vitamins, and minerals. This mix is ideal for health-conscious individuals looking to boost their nutritional intake.",
    nutrition:
      "Rich in protein, essential fatty acids, and vitamins A, C, and K, the Protein Mix supports muscle growth, immune function, and overall health. It also contains significant amounts of fiber and antioxidants, promoting digestive health and reducing inflammation.",
    culinary:
      "Add the Protein Mix to smoothies, salads, and wraps for a nutritious boost. It is also perfect for garnishing soups and entrees, adding both flavor and nutrition to your meals.",
    growing:
      "We cultivate our Protein Mix using eco-friendly, organic practices. Our vertical farming system ensures that our microgreens are grown in optimal conditions, free from synthetic pesticides and fertilizers.",
  },
  {
    slug: "spicy-mix",
    name: "Spicy Mix",
    category: "Mix",
    blend: "Sunflower Shoots, Pea Shoots, Daikon Radish",
    image: "/images/spicy-mix.jpg",
    packImage: "/images/spicy-mix-pack.jpg",
    description:
      "For those who love a bit of heat, our Spicy Mix blends Sunflower Shoots, Pea Shoots, and Daikon Radish. This mix adds a spicy kick to your dishes while delivering essential nutrients.",
    nutrition:
      "Combining the nutritional benefits of Sunflower Shoots, Pea Shoots, and Daikon Radish, the Spicy Mix is rich in vitamins, minerals, and antioxidants. It supports immune function, skin health, and overall wellness.",
    culinary:
      "Use the Spicy Mix to add heat to salads, sandwiches, and wraps. It also makes a great garnish for soups, stews, and sushi, adding both flavor and nutrition to your dishes.",
    growing:
      "We grow our Spicy Mix using sustainable, organic methods. Our vertical farming techniques ensure that our microgreens are cultivated in optimal conditions, free from synthetic pesticides and fertilizers.",
  },
];

export const CERTIFICATIONS = [
  { src: "/images/cert-organic-canada.png", alt: "Canada Organic" },
  { src: "/images/cert-buybc.png", alt: "Buy BC" },
  { src: "/images/cert-pacs.png", alt: "Pacific Agricultural Certification Society" },
  { src: "/images/cert-bcpma.png", alt: "BC Produce Marketing Association" },
  { src: "/images/cert-bccohc.png", alt: "BC Council of Horticulture" },
  { src: "/images/cert-pgfs.png", alt: "PGFS" },
];

export type TeamMember = {
  slug: string;
  name: string;
  /** Only set where the live site states a real role. See the note below. */
  role?: string;
  initials: string;
};

/*
 * Names only, plus one role.
 *
 * The live site lists these three people with roles, joining dates and years of
 * experience, but that data is the Webflow template's: the roles are landscaping roles
 * ("Founder of Farmzi", "Garden Designer", "Senior Gardener"), the bios are lorem ipsum,
 * and the tenure figures contradict the joining dates (joined 2022, five years of
 * experience). The one role the site states about itself, on the About page, is that
 * Jessie Aneja founded Infinity Green. That is the only one carried over.
 *
 * Real roles, bios and portraits should replace this the moment the client supplies them.
 */
export const TEAM: TeamMember[] = [
  {
    slug: "jessie-aneja",
    name: "Jessie Aneja",
    role: "Founder",
    initials: "JA",
  },
  {
    slug: "shoshana-horsley",
    name: "Shoshana Horsley",
    initials: "SH",
  },
  {
    slug: "matthew-jackson",
    name: "Matthew Jackson",
    initials: "MJ",
  },
];

export type RecipeSection = { lead?: string; items: string[] };

export type Recipe = {
  slug: string;
  title: string;
  date: string;
  author: string;
  image: string;
  excerpt: string;
  ingredients: RecipeSection[];
  instructions: RecipeSection[];
  serving: string[];
};

export const RECIPES: Recipe[] = [
  {
    slug: "pesto-pizza",
    title: "Pizza with Pesto, Mozzarella, And Arugula Microgreens",
    date: "February 11, 2024",
    author: "Jessie Aneja",
    image: "/images/recipe-pesto-pizza.jpg",
    excerpt:
      "Transform your pizza experience with this delightful recipe! It allows flexibility in using Arugula microgreens, from a subtle garnish to a flavor-packed ingredient. Discover the crunch of fresh microgreens added post-baking, or enjoy them slightly wilted by adding during cooking.",
    ingredients: [
      {
        lead: "Pizza Dough:",
        items: ["1 lb store-bought or homemade pizza dough (room temperature)"],
      },
      {
        lead: "Pesto:",
        items: [
          "1 cup fresh basil leaves",
          "2 cloves garlic, peeled",
          "1/4 cup pine nuts",
          "1/2 cup extra-virgin olive oil",
          "1/2 cup grated Parmesan cheese",
          "Salt and pepper to taste",
        ],
      },
      {
        lead: "Toppings:",
        items: [
          "1 cup mozzarella cheese, shredded",
          "1/2 cup arugula microgreens",
          "Extra-virgin olive oil for drizzling",
          "Red pepper flakes (optional)",
          "Salt and pepper to taste",
        ],
      },
    ],
    instructions: [
      {
        lead: "Preheat Oven and Prepare Dough:",
        items: [
          "Preheat your oven to its highest setting, typically between 475°F to 500°F (245°C to 260°C). If you have a pizza stone, place it in the oven to heat as well.",
          "On a lightly floured surface, stretch or roll out your pizza dough into a 12-inch circle. Transfer to a piece of parchment paper for easy transfer to the oven.",
        ],
      },
      {
        lead: "Make the Pesto:",
        items: [
          "In a food processor, combine basil leaves, garlic, and pine nuts. Pulse until coarsely chopped.",
          "While the processor is running, slowly add the olive oil until fully incorporated and smooth.",
          "Add the Parmesan cheese, salt, and pepper. Pulse until combined. Adjust seasoning as needed.",
        ],
      },
      {
        lead: "Assemble the Pizza:",
        items: [
          "Spread a thin layer of pesto over the prepared pizza dough, leaving a small border around the edges.",
          "Evenly sprinkle the shredded mozzarella over the pesto.",
        ],
      },
      {
        lead: "Bake the Pizza:",
        items: [
          "Transfer the pizza (with the parchment paper) to the preheated oven or pizza stone. Bake for 10-12 minutes, or until the crust is golden and the cheese is bubbly.",
        ],
      },
      {
        lead: "Add Arugula Microgreens:",
        items: [
          "Once the pizza is baked, immediately top with a generous handful of arugula microgreens. The heat from the pizza will slightly wilt the greens, enhancing their flavor.",
        ],
      },
      {
        lead: "Final Touches:",
        items: [
          "Drizzle with a little extra virgin olive oil, and if desired, sprinkle with red pepper flakes, salt, and pepper to taste.",
          "Slice and serve immediately.",
        ],
      },
    ],
    serving: [
      "This Pizza with Pesto, Mozzarella, and Arugula Microgreens is perfect as a main dish accompanied by a side salad or as part of a larger Italian-inspired meal. Its vibrant flavors and fresh ingredients showcase the versatility and nutritional value of microgreens in everyday cooking.",
      "Enjoy crafting this delicious, gourmet-style pizza that brings a touch of Infinity Green's farm-fresh arugula microgreens to your table.",
    ],
  },
  {
    slug: "beef-burger-recipe",
    title: "Beef Burger with Microgreens, Mint Aioli, & Feta",
    date: "February 4, 2024",
    author: "Jessie Aneja",
    image: "/images/recipe-beef-burger.jpg",
    excerpt:
      "Indulge in a gourmet Beef Burger with Microgreens, Mint Aioli, & Feta, where juicy beef meets the fresh zest of mint and the tangy bite of feta, all crowned with crisp microgreens. This recipe transforms the classic burger into a sophisticated culinary delight, perfect for any dining occasion.",
    ingredients: [
      {
        lead: "Burger Patty:",
        items: [
          "1 lb (450g) ground beef (80/20 blend for juiciness)",
          "Salt and pepper to taste",
          "1 tablespoon Worcestershire sauce",
        ],
      },
      {
        lead: "Mint Aioli:",
        items: [
          "1/2 cup mayonnaise",
          "1 tablespoon fresh mint, finely chopped",
          "1 clove garlic, minced",
          "1 tablespoon lemon juice",
          "Salt and pepper to taste",
        ],
      },
      {
        lead: "Toppings:",
        items: [
          "1/4 cup feta cheese, crumbled",
          "1/2 cup mixed microgreens (such as radish, beet, and kale)",
          "4 burger buns, toasted",
          "Optional: Sliced tomato and red onion",
        ],
      },
    ],
    instructions: [
      {
        lead: "Prepare the Mint Aioli:",
        items: [
          "In a small bowl, combine mayonnaise, chopped mint, minced garlic, and lemon juice. Season with salt and pepper to taste. Mix well and set aside in the fridge to let the flavors meld.",
        ],
      },
      {
        lead: "Make the Burger Patties:",
        items: [
          "In a bowl, season the ground beef with salt, pepper, and Worcestershire sauce. Mix gently until just combined. Divide the mixture into four equal parts and form into patties.",
          "Preheat your grill or skillet over medium-high heat. Cook the patties for about 3-4 minutes on each side for medium doneness, or adjust according to your preference.",
        ],
      },
      {
        lead: "Assemble the Burgers:",
        items: [
          "Spread a generous amount of mint aioli on the bottom half of each toasted bun.",
          "Place the cooked beef patty on top of the aioli.",
          "Sprinkle crumbled feta cheese over the beef patty.",
          "Add a healthy handful of mixed microgreens on top of the feta.",
          "If using, add sliced tomato and red onion.",
          "Cap with the top half of the bun.",
        ],
      },
    ],
    serving: [
      "Serve this gourmet Beef Burger with a side of sweet potato fries or a fresh salad for a complete meal. The combination of juicy beef, refreshing mint aioli, sharp feta, and peppery microgreens creates a symphony of flavors and textures that elevate the classic burger experience.",
      "Enjoy crafting this delicious, gourmet burger that showcases the versatility and flavor enhancement of microgreens in traditional dishes.",
    ],
  },
];

/*
 * Counted from the recipe, never typed by hand. The alternative is a `steps: 6` field
 * that quietly goes stale the first time someone edits the instructions.
 */
export const countIngredients = (recipe: Recipe) =>
  recipe.ingredients.reduce((total, section) => total + section.items.length, 0);

export const countSteps = (recipe: Recipe) => recipe.instructions.length;

export const COOKING = {
  eyebrow: "Experience the Power of Collaboration",
  heading: "Cooking With Infinity: Showcase Your Culinary Talent",
  why: {
    heading: "Why Participate?",
    blocks: [
      {
        title: "Free Promotion",
        items: [
          "We'll film on-site and feature your restaurant's signature dish, highlighting the creativity behind your menu.",
          "Our social media channels and email newsletters will drive traffic to your segment, giving you valuable exposure.",
        ],
      },
      {
        title: "Celebrate Local",
        items: [
          "Show diners your commitment to supporting local producers, like Infinity Greens' zero-pesticide microgreens and other BuyBC products.",
          "Strengthen BC's culinary community and encourage customers to experience fresh, sustainable ingredients.",
        ],
      },
      {
        title: "Boost Your Brand",
        items: [
          "Leverage professionally edited videos to share on your own social media, website, and in-restaurant screens.",
          "Attract new diners and food enthusiasts keen to discover innovative, locally inspired cuisine.",
        ],
      },
      {
        title: "Special Menu Feature",
        items: [
          "We encourage you to run a limited-time special on the dish showcased in your episode, capturing the excitement right when the video goes live.",
        ],
      },
    ],
  },
  how: {
    heading: "How It Works",
    blocks: [
      {
        title: "Sign Up",
        items: [
          "Fill out our quick collaboration form to tell us about your restaurant, your special dish ideas, and how you'd like to incorporate our microgreens.",
        ],
      },
      {
        title: "Plan & Film",
        items: [
          "We'll coordinate a convenient filming date. Our light production crew (host + videographer) will visit your restaurant and capture the magic behind your dish.",
          "Strengthen BC's culinary community and encourage customers to experience fresh, sustainable ingredients.",
        ],
      },
      {
        title: "Share & Promote",
        items: [
          "Once edited, we'll release the episode on our YouTube channel, TikTok, and social media.",
          "You can also share the final video on your platforms, amplifying the reach.",
        ],
      },
      {
        title: "Engage Diners",
        items: [
          "Run a week-long special for the featured dish. Let your customers know they can watch “Cooking with Infinity” to see the behind-the-scenes story.",
        ],
      },
    ],
  },
  formHeading: "Chef Collaboration Sign Up Form",
};

export const CONTACT = {
  eyebrow: "Get in Touch with Infinity Green",
  heading:
    "Whether you're a customer, a business, or just someone interested in sustainable farming, we'd love to hear from you. Reach out to us with your queries, feedback, or just to say hello. At Infinity Green, every conversation is a step towards a greener future.",
};

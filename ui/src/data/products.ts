import moringaPowder from "@/assets/moringa-powder.jpg";
import moringaTea from "@/assets/moringa-tea.jpg";
import moringaCapsules from "@/assets/moringa-capsules.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  stock: number;
  featured: boolean;
  benefits: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Organic Moringa Powder",
    description:
      "Premium organic moringa leaf powder, carefully dried and ground to preserve maximum nutrients. Rich in vitamins, minerals, and antioxidants. Perfect for smoothies, teas, and cooking.",
    shortDescription: "Pure organic moringa leaf powder packed with nutrients",
    price: 24.99,
    originalPrice: 29.99,
    image: moringaPowder,
    category: "Powder",
    rating: 4.8,
    reviews: 156,
    inStock: true,
    stock: 50,
    featured: true,
    benefits: [
      "High in antioxidants",
      "Supports immune health",
      "Natural energy boost",
    ],
  },
  {
    id: "2",
    name: "Moringa Herbal Tea",
    description:
      "Soothing herbal tea blend featuring premium moringa leaves. Enjoy the natural earthy flavor with subtle notes of grass and mint. Caffeine-free and perfect for any time of day.",
    shortDescription: "Calming herbal tea with pure moringa leaves",
    price: 18.99,
    image: moringaTea,
    category: "Tea",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    stock: 75,
    featured: true,
    benefits: ["Caffeine-free", "Aids digestion", "Promotes relaxation"],
  },
  {
    id: "3",
    name: "Moringa Capsules (120 ct)",
    description:
      "Convenient moringa capsules for daily supplementation. Each capsule contains 500mg of pure organic moringa leaf powder. Easy to swallow and perfect for busy lifestyles.",
    shortDescription: "Daily wellness capsules with concentrated moringa",
    price: 34.99,
    originalPrice: 39.99,
    image: moringaCapsules,
    category: "Supplements",
    rating: 4.9,
    reviews: 234,
    inStock: true,
    stock: 30,
    featured: true,
    benefits: ["Easy daily dose", "Travel-friendly", "No taste"],
  },
  {
    id: "4",
    name: "Moringa Oil - Cold Pressed",
    description:
      "Pure cold-pressed moringa oil extracted from moringa seeds. Excellent for skin and hair care with its moisturizing and anti-aging properties.",
    shortDescription: "Premium cold-pressed moringa seed oil",
    price: 28.99,
    image: moringaPowder,
    category: "Oils",
    rating: 4.7,
    reviews: 67,
    inStock: true,
    stock: 40,
    featured: false,
    benefits: ["Moisturizes skin", "Strengthens hair", "Anti-aging properties"],
  },
  {
    id: "5",
    name: "Moringa + Turmeric Blend",
    description:
      "Powerful combination of moringa and turmeric for enhanced anti-inflammatory benefits. Perfect for golden milk lattes and wellness shots.",
    shortDescription: "Anti-inflammatory moringa and turmeric mix",
    price: 29.99,
    image: moringaPowder,
    category: "Powder",
    rating: 4.5,
    reviews: 45,
    inStock: true,
    stock: 25,
    featured: true,
    benefits: ["Anti-inflammatory", "Joint support", "Immune boost"],
  },
  {
    id: "6",
    name: "Moringa Detox Tea",
    description:
      "Cleansing tea blend with moringa, dandelion root, and ginger. Supports natural detoxification and digestive health.",
    shortDescription: "Cleansing herbal blend for detoxification",
    price: 21.99,
    image: moringaTea,
    category: "Tea",
    rating: 4.4,
    reviews: 78,
    inStock: true,
    stock: 35,
    featured: false,
    benefits: ["Supports detox", "Digestive aid", "Cleansing herbs"],
  },
  {
    id: "7",
    name: "Organic Turmeric Powder",
    description:
      "Premium organic turmeric root powder with high curcumin content. Known for its anti-inflammatory properties and vibrant golden color. Perfect for golden milk, curries, and wellness drinks.",
    shortDescription: "Pure organic turmeric powder with high curcumin",
    price: 22.99,
    originalPrice: 27.99,
    image: moringaPowder,
    category: "Powder",
    rating: 4.7,
    reviews: 142,
    inStock: true,
    stock: 60,
    featured: true,
    benefits: ["Anti-inflammatory", "High curcumin content", "Supports joint health"],
  },
  {
    id: "8",
    name: "Turmeric Capsules (90 ct)",
    description:
      "Convenient turmeric capsules with black pepper for enhanced absorption. Each capsule contains 500mg of organic turmeric extract with 95% curcuminoids. Easy daily supplementation.",
    shortDescription: "Turmeric capsules with enhanced absorption",
    price: 32.99,
    image: moringaCapsules,
    category: "Supplements",
    rating: 4.8,
    reviews: 198,
    inStock: true,
    stock: 45,
    featured: true,
    benefits: ["Enhanced absorption", "High curcumin content", "Joint support"],
  },
  {
    id: "9",
    name: "Golden Turmeric Tea",
    description:
      "Warming herbal tea blend featuring organic turmeric, ginger, cinnamon, and black pepper. Perfect for golden milk lattes or enjoyed as a soothing evening beverage.",
    shortDescription: "Warming turmeric and ginger tea blend",
    price: 19.99,
    image: moringaTea,
    category: "Tea",
    rating: 4.6,
    reviews: 112,
    inStock: true,
    stock: 55,
    featured: false,
    benefits: ["Anti-inflammatory", "Warming and soothing", "Digestive support"],
  },
  {
    id: "10",
    name: "Organic Ginger Powder",
    description:
      "Pure organic ginger root powder with potent digestive and anti-nausea properties. Adds a warm, spicy flavor to smoothies, teas, and culinary dishes.",
    shortDescription: "Pure organic ginger root powder",
    price: 20.99,
    image: moringaPowder,
    category: "Powder",
    rating: 4.5,
    reviews: 87,
    inStock: true,
    stock: 48,
    featured: false,
    benefits: ["Digestive support", "Nausea relief", "Warming properties"],
  },
  {
    id: "11",
    name: "Ginger & Lemon Tea",
    description:
      "Energizing tea blend combining fresh organic ginger with zesty lemon. Perfect for morning energy, digestive wellness, and immune support. Caffeine-free.",
    shortDescription: "Energizing ginger and lemon tea",
    price: 17.99,
    image: moringaTea,
    category: "Tea",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    stock: 65,
    featured: false,
    benefits: ["Digestive aid", "Immune support", "Natural energy"],
  },
  {
    id: "12",
    name: "Dandelion Root Tea",
    description:
      "Detoxifying herbal tea made from organic dandelion root. Supports liver health, natural detoxification, and digestive wellness. Earthy, slightly bitter flavor.",
    shortDescription: "Detoxifying dandelion root tea",
    price: 16.99,
    image: moringaTea,
    category: "Tea",
    rating: 4.4,
    reviews: 94,
    inStock: true,
    stock: 42,
    featured: false,
    benefits: ["Liver support", "Natural detox", "Digestive health"],
  },
  {
    id: "13",
    name: "Turmeric & Ginger Blend",
    description:
      "Powerful combination of organic turmeric and ginger powders. Perfect for anti-inflammatory support, digestive wellness, and immune health. Ideal for smoothies and wellness shots.",
    shortDescription: "Anti-inflammatory turmeric and ginger blend",
    price: 26.99,
    image: moringaPowder,
    category: "Powder",
    rating: 4.6,
    reviews: 73,
    inStock: true,
    stock: 30,
    featured: false,
    benefits: ["Anti-inflammatory", "Digestive support", "Immune boost"],
  },
  {
    id: "14",
    name: "Herbal Wellness Blend",
    description:
      "Comprehensive herbal powder blend featuring moringa, turmeric, ginger, and spirulina. A complete nutritional powerhouse for daily wellness support.",
    shortDescription: "Complete herbal wellness blend",
    price: 31.99,
    originalPrice: 36.99,
    image: moringaPowder,
    category: "Powder",
    rating: 4.8,
    reviews: 125,
    inStock: true,
    stock: 28,
    featured: true,
    benefits: ["Complete nutrition", "Multiple herbs", "Daily wellness"],
  },
  {
    id: "15",
    name: "Ginger Capsules (100 ct)",
    description:
      "Convenient ginger capsules for digestive support and nausea relief. Each capsule contains 550mg of organic ginger root extract. Perfect for travel and daily use.",
    shortDescription: "Ginger capsules for digestive wellness",
    price: 28.99,
    image: moringaCapsules,
    category: "Supplements",
    rating: 4.5,
    reviews: 68,
    inStock: true,
    stock: 38,
    featured: false,
    benefits: ["Digestive support", "Nausea relief", "Easy to take"],
  },
  {
    id: "16",
    name: "Turmeric Oil",
    description:
      "Pure organic turmeric essential oil extracted from fresh turmeric roots. Excellent for topical use, massage, and aromatherapy. Supports skin health and joint comfort.",
    shortDescription: "Pure organic turmeric essential oil",
    price: 35.99,
    image: moringaPowder,
    category: "Oils",
    rating: 4.6,
    reviews: 52,
    inStock: true,
    stock: 25,
    featured: false,
    benefits: ["Topical application", "Joint support", "Skin health"],
  },
  {
    id: "17",
    name: "Dandelion & Nettle Tea",
    description:
      "Cleansing herbal tea blend combining dandelion root and nettle leaf. Supports natural detoxification, kidney health, and overall wellness. Mild, earthy flavor.",
    shortDescription: "Cleansing dandelion and nettle tea",
    price: 18.99,
    image: moringaTea,
    category: "Tea",
    rating: 4.3,
    reviews: 61,
    inStock: true,
    stock: 40,
    featured: false,
    benefits: ["Detox support", "Kidney health", "Cleansing herbs"],
  },
  {
    id: "18",
    name: "Ginger & Turmeric Capsules (120 ct)",
    description:
      "Dual-action capsules combining ginger and turmeric for comprehensive wellness support. Supports digestion, inflammation management, and immune health in one convenient supplement.",
    shortDescription: "Ginger and turmeric dual-action capsules",
    price: 36.99,
    originalPrice: 41.99,
    image: moringaCapsules,
    category: "Supplements",
    rating: 4.7,
    reviews: 89,
    inStock: true,
    stock: 32,
    featured: false,
    benefits: ["Dual action", "Digestive & anti-inflammatory", "Immune support"],
  },
];

export const categories = ["All", "Powder", "Tea", "Supplements", "Oils"];

export const testimonials = [
  {
    id: "1",
    name: "Sarah Mitchell",
    role: "Health Enthusiast",
    content:
      "Luna Herb moringa powder has become an essential part of my morning routine. The quality is exceptional and I feel more energized throughout the day!",
    rating: 5,
    avatar: "SM",
  },
  {
    id: "2",
    name: "James Rodriguez",
    role: "Fitness Coach",
    content:
      "I recommendLuna Herb products to all my clients. The moringa capsules are convenient and the results speak for themselves.",
    rating: 5,
    avatar: "JR",
  },
  {
    id: "3",
    name: "Emily Chen",
    role: "Yoga Instructor",
    content:
      "The herbal tea collection is absolutely divine. Perfect for my post-practice relaxation. Truly a premium product.",
    rating: 5,
    avatar: "EC",
  },
  {
    id: "4",
    name: "Michael Thompson",
    role: "Wellness Blogger",
    content:
      "After trying many brands,Luna Herb stands out for its purity and effectiveness. Their commitment to quality is evident in every product.",
    rating: 5,
    avatar: "MT",
  },
];

export const faqs = [
  {
    question: 'What is Moringa and why is it called the "Miracle Tree"?',
    answer:
      'Moringa oleifera is a fast-growing tree native to South Asia. It\'s called the "Miracle Tree" because nearly every part of the plant is edible and packed with nutrients. It contains over 90 nutrients, 46 antioxidants, and all essential amino acids.',
  },
  {
    question: "How should I take Moringa powder?",
    answer:
      "You can add 1-2 teaspoons of moringa powder to smoothies, juices, yogurt, or water. Start with a smaller amount and gradually increase. It can also be used in cooking, added to soups, salads, or baked goods.",
  },
  {
    question: "What are the benefits of Turmeric?",
    answer:
      "Turmeric is renowned for its anti-inflammatory properties due to curcumin, its active compound. It supports joint health, cardiovascular function, and overall wellness. Our turmeric products are enhanced with black pepper for better absorption.",
  },
  {
    question: "How can Ginger help with digestion?",
    answer:
      "Ginger has been used for centuries to support digestive health. It can help reduce nausea, support healthy digestion, and soothe stomach discomfort. Our ginger products are perfect for daily digestive wellness or as needed for travel-related nausea.",
  },
  {
    question: "What is Dandelion root used for?",
    answer:
      "Dandelion root is a powerful detoxifying herb that supports liver health and natural detoxification processes. It's also known to support kidney function and digestive wellness. Our dandelion tea is perfect for a gentle daily detox routine.",
  },
  {
    question: "Can I combine different herbs together?",
    answer:
      "Absolutely! Many of our products are designed to work synergistically. For example, turmeric and ginger together provide enhanced anti-inflammatory and digestive benefits. We also offer pre-mixed blends like our Herbal Wellness Blend for comprehensive support.",
  },
  {
    question: "Are your products organic and sustainably sourced?",
    answer:
      "Yes! All Luna Herb products are certified organic and sourced from sustainable farms. We work directly with farmers who use traditional growing methods without pesticides or chemicals.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping takes 3-5 business days within the continental US. Express shipping (1-2 days) is available at checkout. International shipping typically takes 7-14 business days.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day satisfaction guarantee. If you're not completely happy with your purchase, contact us for a full refund or exchange. Products must be in original packaging.",
  },
];

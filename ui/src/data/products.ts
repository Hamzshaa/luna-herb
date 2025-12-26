import moringaPowder from "@/assets/moringa-powder.webp";
import moringaTea from "@/assets/moringa-tea.jpg";
import moringaLeaf from "@/assets/moringa-leaf.webp"
import moringaSeed from "@/assets/moringa-seed.jpg"
import blackOil from "@/assets/black-oil.webp"
import antigray from "@/assets/antigray.jpg"
import frankincense from "@/assets/frankincense.jpg"
import myrrh from "@/assets/myrrh.webp"
import sesame from "@/assets/sesame.jpg"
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
    name: "Organic Moringa Leaf",
    description:
      "Premium dried organic moringa leaves, harvested at peak potency. These whole leaves are perfect for brewing nutritious herbal tea or adding to soups and stews. Naturally rich in vitamins, minerals, and antioxidants.",
    shortDescription: "Whole organic moringa leaves for tea and nutrition",
    price: 15.99,
    image: moringaLeaf,
    category: "Leaves",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    stock: 100,
    featured: true,
    benefits: [
      "Rich in vitamins A, C, and E",
      "Natural energy booster",
      "Supports healthy metabolism",
    ],
  },
  {
    id: "2",
    name: "Organic Moringa Powder",
    description:
      "Our signature organic moringa powder is finely ground to ensure maximum nutrient absorption. This green superfood is a nutritional powerhouse, containing 90+ nutrients and 46 antioxidants. Perfect for smoothies, juices, and daily wellness shots.",
    shortDescription: "Nutrient-dense organic moringa leaf powder",
    price: 24.99,
    originalPrice: 29.99,
    image: moringaPowder,
    category: "Powder",
    rating: 4.9,
    reviews: 256,
    inStock: true,
    stock: 150,
    featured: true,
    benefits: [
      "Immune system support",
      "Potent antioxidant properties",
      "Natural detoxification",
    ],
  },
  {
    id: "3",
    name: "Moringa Seed Oil",
    description:
      "Cold-pressed from premium moringa seeds, this 'Behen Oil' is highly prized for its exceptional stability and moisturizing properties. Rich in behenic acid, it deeply hydrates skin and strengthens hair follicles for a natural, healthy glow.",
    shortDescription: "Pure cold-pressed oil for skin and hair health",
    price: 32.99,
    image: moringaSeed, // Reusing capsule image as a placeholder for oil bottle
    category: "Oils",
    rating: 4.7,
    reviews: 89,
    inStock: true,
    stock: 45,
    featured: true,
    benefits: [
      "Deep skin hydration",
      "Strengthens hair roots",
      "Anti-aging properties",
    ],
  },
  {
    id: "4",
    name: "Black Seed Oil",
    description:
      "Pure, cold-pressed Nigella Sativa oil, often called 'the cure for everything except death'. This potent oil is rich in thymoquinone and has been used for centuries to support respiratory health, immune function, and digestive wellness.",
    shortDescription: "Potent cold-pressed Nigella Sativa oil",
    price: 28.99,
    image: blackOil,
    category: "Oils",
    rating: 4.8,
    reviews: 167,
    inStock: true,
    stock: 60,
    featured: true,
    benefits: [
      "Supports immune system",
      "Respiratory health support",
      "Promotes healthy digestion",
    ],
  },
  {
    id: "5",
    name: "Frankincense Oil",
    description:
      "Majestic Frankincense oil known as the 'King of Oils'. This premium essential oil is revered for its ability to promote cellular health, support immunity, and provide a grounding, calming aroma for meditation and skin rejuvenation.",
    shortDescription: "Revered essential oil for skin and spirit",
    price: 45.99,
    image: frankincense,
    category: "Oils",
    rating: 4.9,
    reviews: 112,
    inStock: true,
    stock: 35,
    featured: true,
    benefits: [
      "Promotes cellular health",
      "Calming and grounding aroma",
      "Skin rejuvenation properties",
    ],
  },
  {
    id: "6",
    name: "Myrrh Oil",
    description:
      "Ancient Myrrh oil, prized since biblical times for its powerful healing properties. This viscous oil is an excellent antioxidant that supports healthy skin, oral health, and immune function with its unique warm, smoky aroma.",
    shortDescription: "Ancient healing oil with potent antioxidants",
    price: 38.99,
    image: myrrh,
    category: "Oils",
    rating: 4.7,
    reviews: 78,
    inStock: true,
    stock: 25,
    featured: false,
    benefits: [
      "Strong antioxidant support",
      "Promotes gum and oral health",
      "Soothes dry or cracked skin",
    ],
  },
  {
    id: "7",
    name: "Antigray Hair Oil",
    description:
      "A specialized blend of natural oils and herbal extracts designed to nourish hair follicles and support natural pigment production. Regular use helps strengthen hair, reduce breakage, and maintain your hair's natural vibrant color.",
    shortDescription: "Natural herbal blend to support hair color",
    price: 34.99,
    image: antigray,
    category: "Oils",
    rating: 4.6,
    reviews: 94,
    inStock: true,
    stock: 50,
    featured: true,
    benefits: [
      "Supports natural hair pigment",
      "Reduces hair breakage",
      "Nourishes hair follicles",
    ],
  },
  {
    id: "8",
    name: "Sesame Oil",
    description:
      "Pure, cold-pressed sesame oil, a staple in Ayurvedic practice known as the 'King of Oils' for massage. Rich in vitamin E and antioxidants, it's perfect for nourishing the skin, supporting oral health through oil pulling, and promoting overall wellness.",
    shortDescription: "Traditional Ayurvedic oil for skin and wellness",
    price: 19.99,
    image: sesame,
    category: "Oils",
    rating: 4.5,
    reviews: 63,
    inStock: true,
    stock: 80,
    featured: false,
    benefits: [
      "Excellent for massage",
      "Rich in Vitamin E",
      "Ideal for oil pulling",
    ],
  },
];

export const categories = ["All", "Leaves", "Powder", "Oils"];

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
      "I recommend Luna Herb products to all my clients. The Moringa Seed Oil is amazing for skin recovery and the quality is unmatched.",
    rating: 5,
    avatar: "JR",
  },
  {
    id: "3",
    name: "Emily Chen",
    role: "Yoga Instructor",
    content:
      "The Frankincense oil is absolutely divine. Perfect for my meditation practice and post-yoga relaxation. Truly a premium product.",
    rating: 5,
    avatar: "EC",
  },
  {
    id: "4",
    name: "Michael Thompson",
    role: "Wellness Blogger",
    content:
      "After trying many brands, Luna Herb stands out for its purity. Their Black Seed Oil is the most potent I've found on the market.",
    rating: 5,
    avatar: "MT",
  },
];

export const faqs = [
  {
    question: 'What is Moringa and why is it called the "Miracle Tree"?',
    answer:
      'Moringa oleifera is a fast-growing tree native to South Asia and Africa. It\'s called the "Miracle Tree" because nearly every part of the plant is edible and packed with nutrients. It contains over 90 nutrients, 46 antioxidants, and all essential amino acids.',
  },
  {
    question: "How should I use Moringa leaf vs powder?",
    answer:
      "Moringa leaf is best for brewing as a tea or adding to soups where you want the whole leaf texture. Moringa powder is more concentrated and versatile—perfect for mixing into smoothies, juices, or yogurt for a quick nutrient boost.",
  },
  {
    question: "What are the benefits of Black Seed Oil?",
    answer:
      "Black Seed Oil (Nigella Sativa) is known for its high thymoquinone content, which offers powerful antioxidant and anti-inflammatory benefits. It supports immune function, respiratory health, and digestive wellness.",
  },
  {
    question: "How do I use Frankincense and Myrrh oils?",
    answer:
      "Our Frankincense and Myrrh oils are premium quality. They can be used in aromatherapy, added to a carrier oil for skin application, or used in meditation practices. They are particularly effective for skin rejuvenation and oral health support.",
  },
  {
    question: "How does the Antigray hair oil work?",
    answer:
      "Our Antigray hair oil is a blend of traditional herbs and oils that nourish the scalp and hair follicles. It works by providing essential nutrients that support the hair's natural pigment production and overall hair health, helping to maintain your natural color.",
  },
  {
    question: "Are your oils cold-pressed?",
    answer:
      "Yes! Our Moringa, Black Seed, and Sesame oils are cold-pressed to ensure that all the delicate nutrients and beneficial compounds are preserved without the use of heat or chemicals.",
  },
  {
    question: "Are your products organic and sustainably sourced?",
    answer:
      "Yes! All Luna Herb products are certified organic and sourced from sustainable farms. We work directly with farmers who use traditional growing methods without pesticides or chemicals.",
  },
  {
    question: "What is oil pulling and which oil should I use?",
    answer:
      "Oil pulling is an ancient Ayurvedic practice for oral health. Sesame oil is the traditional choice for this practice. Simply swish a tablespoon of oil in your mouth for 10-20 minutes to help draw out impurities and support gum health.",
  },
];

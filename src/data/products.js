import carrotSoapImage from "./Sattori New/carrot.png";
import butterSoapImage from "./Sattori New/butter.png";
import mintSoapImage from "./Sattori New/mint.png";
import butterPeaSoapImage from "./Sattori New/butter pea.png";

export const products = [
  {
    id: 1,
    name: "Premium Carrot Soap",
    handle: "premium-carrot-soap",
    price: 65,
    category: "Bath & Body",
    description:
      "Gentle handmade soap infused with natural carrot extracts. Nourishes and softens skin with Kerala’s traditional care wisdom.",
    image: carrotSoapImage,
    ingredients: ["Carrot extract", "Coconut oil", "Vegetable glycerin", "Natural botanical blend"],
    skinType: "All skin types — gentle enough for daily use",
  },
  {
    id: 2,
    name: "Premium Butter Soap",
    handle: "premium-butter-soap",
    price: 65,
    category: "Bath & Body",
    description:
      "Rich, moisturizing soap made with natural butters. Perfect for everyday cleansing while keeping skin soft and hydrated.",
    image: butterSoapImage,
    ingredients: ["Shea butter", "Cocoa butter", "Coconut oil", "Vitamin E"],
    skinType: "Dry to normal skin",
  },
  {
    id: 3,
    name: "Camphor & Mint Soap",
    handle: "camphor-mint-soap",
    price: 65,
    category: "Bath & Body",
    description:
      "Refreshing handmade soap with cooling mint and camphor. Gently cleanses and leaves skin feeling fresh, calm and clean.",
    image: mintSoapImage,
    ingredients: ["Mint extract", "Camphor", "Coconut oil", "Natural botanical blend"],
    skinType: "All skin types — refreshing daily cleanse",
  },
  {
    id: 4,
    name: "Blue Pea Soap",
    handle: "blue-pea-soap",
    price: 65,
    category: "Bath & Body",
    description:
      "Rich, moisturizing soap made with natural butters. Perfect for everyday cleansing while keeping skin soft and hydrated.",
    image: butterPeaSoapImage,
    ingredients: ["Shea butter", "Cocoa butter", "Coconut oil", "Vitamin E"],
    skinType: "Dry to normal skin",
  },
];

export const collections = [
  {
    id: 1,
    name: "Bath & Body",
    handle: "bath-body",
    description: "Handmade natural soaps rooted in traditional Kerala care.",
  },
];

export const whySattori = [
  {
    icon: "🌴",
    title: "Kerala’s Traditional Wisdom",
    subtitle: "Rooted in Tradition",
    text: "Inspired by Kerala’s traditional beauty practices, herbs and time-tested natural care rituals.",
  },
  {
    icon: "💧",
    title: "For Changing Water & Weather",
    subtitle: "Wherever Life Takes You",
    text: "From Kerala to Bengaluru, Hyderabad, Mumbai and beyond — care designed to fit changing climates, water and routines.",
  },
  {
    icon: "🌿",
    title: "Nature-Inspired Care",
    subtitle: "Rooted in Traditional Care",
    text: "Inspired by familiar botanical ingredients and traditional Indian beauty rituals, thoughtfully brought into everyday products.",
  },
  {
    icon: "❤️",
    title: "Tradition for Everyone",
    subtitle: "From Kerala, For India",
    text: "Bringing the wisdom of Kerala’s natural care traditions into simple, everyday products for everyone.",
  },
];
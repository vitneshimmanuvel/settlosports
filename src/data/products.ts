// Original imports
import productShoes1 from '@/assets/product-shoes-1.jpg';
import productShoes2 from '@/assets/product-shoes-2.jpg';
import productJersey1 from '@/assets/product-jersey-1.jpg';
import productBall1 from '@/assets/product-ball-1.jpg';
import productShorts1 from '@/assets/product-shorts-1.jpg';
import productBasketball from '@/assets/product-basketball.jpg';
import productLeggings from '@/assets/product-leggings.jpg';
import productKidsShoes from '@/assets/product-kids-shoes.jpg';

// Mens products
import productMensBasketballShoes from '@/assets/product-mens-basketball-shoes.jpg';
import productMensTennisShoes from '@/assets/product-mens-tennis-shoes.jpg';
import productMensSoccerCleats from '@/assets/product-mens-soccer-cleats.jpg';
import productMensCompression from '@/assets/product-mens-compression.jpg';
import productMensSweatpants from '@/assets/product-mens-sweatpants.jpg';
import productMensJacket from '@/assets/product-mens-jacket.jpg';
import productMensTank from '@/assets/product-mens-tank.jpg';
import productMensGymShorts from '@/assets/product-mens-gym-shorts.jpg';
import productMensCap from '@/assets/product-mens-cap.jpg';
import productMensVest from '@/assets/product-mens-vest.jpg';
import productMensBackpack from '@/assets/product-mens-backpack.jpg';
import productMensSwim from '@/assets/product-mens-swim.jpg';

// Womens products
import productWomensRunningShoes from '@/assets/product-womens-running-shoes.jpg';
import productWomensYogaPants from '@/assets/product-womens-yoga-pants.jpg';
import productWomensSportsBra from '@/assets/product-womens-sports-bra.jpg';
import productWomensTennisSkirt from '@/assets/product-womens-tennis-skirt.jpg';
import productWomensTank from '@/assets/product-womens-tank.jpg';
import productWomensTrainingShoes from '@/assets/product-womens-training-shoes.jpg';
import productWomensHoodie from '@/assets/product-womens-hoodie.jpg';
import productWomensShorts from '@/assets/product-womens-shorts.jpg';
import productWomensCrossTraining from '@/assets/product-womens-cross-training.jpg';
import productWomensYogaMat from '@/assets/product-womens-yoga-mat.jpg';
import productWomensWindbreaker from '@/assets/product-womens-windbreaker.jpg';
import productWomensWaterBottle from '@/assets/product-womens-water-bottle.jpg';

// Kids products
import productKidsSneakers from '@/assets/product-kids-sneakers.jpg';
import productKidsTshirt from '@/assets/product-kids-tshirt.jpg';
import productKidsShorts from '@/assets/product-kids-shorts.jpg';
import productKidsBasketball from '@/assets/product-kids-basketball.jpg';
import productKidsJacket from '@/assets/product-kids-jacket.jpg';
import productKidsGoggles from '@/assets/product-kids-goggles.jpg';
import productKidsBackpack from '@/assets/product-kids-backpack.jpg';
import productKidsCap from '@/assets/product-kids-cap.jpg';
import productKidsJumpRope from '@/assets/product-kids-jump-rope.jpg';
import productKidsTennisShoes from '@/assets/product-kids-tennis-shoes.jpg';
import productKidsJersey from '@/assets/product-kids-jersey.jpg';
import productKidsRunningShoes from '@/assets/product-kids-running-shoes.jpg';

import { Product } from '@/contexts/CartContext';

export const products: Product[] = [
  // MENS PRODUCTS (14 total)
  {
    id: 1,
    name: 'Pro Runner X1',
    price: 129.99,
    image: productShoes1,
    category: 'mens',
  },
  {
    id: 2,
    name: 'Classic Training Shoes',
    price: 89.99,
    image: productShoes2,
    category: 'mens',
  },
  {
    id: 3,
    name: 'Performance Jersey',
    price: 49.99,
    image: productJersey1,
    category: 'mens',
  },
  {
    id: 5,
    name: 'Athletic Shorts',
    price: 39.99,
    image: productShorts1,
    category: 'mens',
  },
  {
    id: 6,
    name: 'Premium Basketball',
    price: 34.99,
    image: productBasketball,
    category: 'mens',
  },
  {
    id: 9,
    name: 'Basketball Hi-Tops',
    price: 139.99,
    image: productMensBasketballShoes,
    category: 'mens',
  },
  {
    id: 10,
    name: 'Tennis Court Shoes',
    price: 99.99,
    image: productMensTennisShoes,
    category: 'mens',
  },
  {
    id: 11,
    name: 'Soccer Cleats Pro',
    price: 119.99,
    image: productMensSoccerCleats,
    category: 'mens',
  },
  {
    id: 12,
    name: 'Compression Shirt',
    price: 54.99,
    image: productMensCompression,
    category: 'mens',
  },
  {
    id: 13,
    name: 'Jogger Sweatpants',
    price: 59.99,
    image: productMensSweatpants,
    category: 'mens',
  },
  {
    id: 14,
    name: 'Track Jacket',
    price: 79.99,
    image: productMensJacket,
    category: 'mens',
  },
  {
    id: 15,
    name: 'Performance Tank Top',
    price: 34.99,
    image: productMensTank,
    category: 'mens',
  },
  {
    id: 16,
    name: 'Gym Training Shorts',
    price: 44.99,
    image: productMensGymShorts,
    category: 'mens',
  },
  {
    id: 17,
    name: 'Sports Cap',
    price: 24.99,
    image: productMensCap,
    category: 'mens',
  },
  {
    id: 18,
    name: 'Running Vest',
    price: 39.99,
    image: productMensVest,
    category: 'mens',
  },
  {
    id: 19,
    name: 'Sport Backpack',
    price: 69.99,
    image: productMensBackpack,
    category: 'mens',
  },
  {
    id: 20,
    name: 'Swimming Trunks',
    price: 44.99,
    image: productMensSwim,
    category: 'mens',
  },

  // WOMENS PRODUCTS (13 total)
  {
    id: 7,
    name: 'Performance Leggings',
    price: 64.99,
    image: productLeggings,
    category: 'womens',
  },
  {
    id: 21,
    name: 'Pink Running Shoes',
    price: 114.99,
    image: productWomensRunningShoes,
    category: 'womens',
  },
  {
    id: 22,
    name: 'Yoga Pants',
    price: 69.99,
    image: productWomensYogaPants,
    category: 'womens',
  },
  {
    id: 23,
    name: 'Sports Bra',
    price: 39.99,
    image: productWomensSportsBra,
    category: 'womens',
  },
  {
    id: 24,
    name: 'Tennis Skirt',
    price: 54.99,
    image: productWomensTennisSkirt,
    category: 'womens',
  },
  {
    id: 25,
    name: 'Athletic Tank Top',
    price: 32.99,
    image: productWomensTank,
    category: 'womens',
  },
  {
    id: 26,
    name: 'Training Shoes',
    price: 104.99,
    image: productWomensTrainingShoes,
    category: 'womens',
  },
  {
    id: 27,
    name: 'Workout Hoodie',
    price: 74.99,
    image: productWomensHoodie,
    category: 'womens',
  },
  {
    id: 28,
    name: 'Athletic Shorts',
    price: 42.99,
    image: productWomensShorts,
    category: 'womens',
  },
  {
    id: 29,
    name: 'Cross-Training Shoes',
    price: 109.99,
    image: productWomensCrossTraining,
    category: 'womens',
  },
  {
    id: 30,
    name: 'Premium Yoga Mat',
    price: 49.99,
    image: productWomensYogaMat,
    category: 'womens',
  },
  {
    id: 31,
    name: 'Windbreaker Jacket',
    price: 84.99,
    image: productWomensWindbreaker,
    category: 'womens',
  },
  {
    id: 32,
    name: 'Sports Water Bottle',
    price: 19.99,
    image: productWomensWaterBottle,
    category: 'womens',
  },

  // KIDS PRODUCTS (13 total)
  {
    id: 4,
    name: 'Kids Soccer Ball',
    price: 24.99,
    image: productBall1,
    category: 'kids',
  },
  {
    id: 8,
    name: 'Kids Training Shoes',
    price: 69.99,
    image: productKidsShoes,
    category: 'kids',
  },
  {
    id: 33,
    name: 'Youth Sneakers',
    price: 59.99,
    image: productKidsSneakers,
    category: 'kids',
  },
  {
    id: 34,
    name: 'Kids Athletic T-Shirt',
    price: 22.99,
    image: productKidsTshirt,
    category: 'kids',
  },
  {
    id: 35,
    name: 'Youth Sports Shorts',
    price: 29.99,
    image: productKidsShorts,
    category: 'kids',
  },
  {
    id: 36,
    name: 'Youth Basketball',
    price: 29.99,
    image: productKidsBasketball,
    category: 'kids',
  },
  {
    id: 37,
    name: 'Kids Track Jacket',
    price: 49.99,
    image: productKidsJacket,
    category: 'kids',
  },
  {
    id: 38,
    name: 'Swimming Goggles',
    price: 14.99,
    image: productKidsGoggles,
    category: 'kids',
  },
  {
    id: 39,
    name: 'Kids Sports Backpack',
    price: 39.99,
    image: productKidsBackpack,
    category: 'kids',
  },
  {
    id: 40,
    name: 'Youth Baseball Cap',
    price: 19.99,
    image: productKidsCap,
    category: 'kids',
  },
  {
    id: 41,
    name: 'Jump Rope',
    price: 12.99,
    image: productKidsJumpRope,
    category: 'kids',
  },
  {
    id: 42,
    name: 'Kids Tennis Shoes',
    price: 54.99,
    image: productKidsTennisShoes,
    category: 'kids',
  },
  {
    id: 43,
    name: 'Youth Team Jersey',
    price: 34.99,
    image: productKidsJersey,
    category: 'kids',
  },
  {
    id: 44,
    name: 'Kids Running Shoes',
    price: 64.99,
    image: productKidsRunningShoes,
    category: 'kids',
  },
];

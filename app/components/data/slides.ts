// data/slides.ts
import { StaticImageData } from 'next/image';
import product1 from '../../../public/bac-removebg-preview.png'; // Assuming you have images in the public folder

interface Slide {
  id: number;
  title: string;
  description: string;
  image: StaticImageData;
}

export const slides: Slide[] = [
  {
    id: 1,
    title: "The Ultimate Wireless Headphones",
    description: "Experience crystal-clear audio with noise-cancelling technology and a sleek, modern design.",
    image: product1,
  },
  {
    id: 2,
    title: "Smartwatch with Health Tracking",
    description: "Monitor your fitness goals and stay connected with a long-lasting battery and advanced sensors.",
    image: product1, // Replace with your second product image
  },
  {
    id: 3,
    title: "Ergonomic Mechanical Keyboard",
    description: "Built for speed and comfort, featuring customizable RGB lighting and tactile keys.",
    image: product1, // Replace with your third product image
  },
];
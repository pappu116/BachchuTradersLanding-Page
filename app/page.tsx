// import CtaSection from "./components/CtaSection/CtaSection";
// import HeroSection from "./components/heroSection/HeroSection";
// import NavBar from "./components/NavBar/NavBar";


// export default function Home() {
//   return (
//     <>
//       <h1 className="p-5">
//         {/* <NavBar/>
//         <HeroSection/>
//         <CtaSection/> */}
//       </h1>
//     </>
//   );
// }

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@radix-ui/react-accordion";
import { Separator } from "@radix-ui/react-separator";
import { Leaf, Phone, Mail, MapPin,  } from "lucide-react";
import Logo from "../public/bac-removebg-preview.png"
import Image from "next/image";
import Banner from "../public/bac.jpg"
import HeroSection from "./components/HeroSection";
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-black/40 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-green-500 to-yellow-400 grid place-items-center shadow" >
              {/* <Leaf className="h-5 w-5 text-black" /> */}
              <Image src={Logo} alt="logo" />
            </div>
            <div className="leading-tight">
              <div className="text-xl font-semibold tracking-tight">Bachchu Traders</div>
              <div className="text-[11px] text-white/70 italic font-[cursive] -mt-0.5">One solution For fields and foundations</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

     
       <HeroSection/>
      {/* About / Features */}
      <section id="about" className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-8"> আমাদের কে<span className="text-green-400"> বেছে নেবেন কেন</span>?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-zinc-900/60 rounded-2xl">
          <h6 className="text-center pb-2">দ্রুত কার্যকর</h6><hr className="pt-5"/>
         <li>আমাদের কিটনাশক দ্রুত কাজ করে এবং মুহূর্তের মধ্যে পোকামাকড় নষ্ট করে।</li>
         <li>ব্যবহারকারী তাড়াতাড়ি ফলাফল পাবে, বাড়ির বা ফসলের নিরাপত্তা নিশ্চিত হবে।</li>
          </div>
          <div className="p-6 bg-zinc-900/60 rounded-2xl">
          <h6 className="text-center pb-2">নিরাপদ ও পরিবেশবান্ধব</h6><hr className="pt-5"/>
         <li>প্রোডাক্টটি মানুষ, পোষা প্রাণী ও পরিবেশের জন্য নিরাপদ।</li>
         <li>ক্রেতা বিশ্বাস করবে এটি ব্যবহার করে তাদের পরিবেশ বা পরিবারের ক্ষতি হবে না।</li>
          </div>
          <div className="p-6 bg-zinc-900/60 rounded-2xl">
          <h6 className="text-center pb-2">দীর্ঘস্থায়ী সুরক্ষা</h6><hr className="pt-5"/>
         <li>কবার ব্যবহার করলে দীর্ঘ সময় পর্যন্ত পোকামাকড় ফিরে আসে না।</li>
         <li>এটি ক্রেতার জন্য সুবিধাজনক এবং খরচ সাশ্রয়ী কারণ বারবার ব্যবহার করতে হয় না।</li>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 bg-zinc-950/60 border-y border-zinc-800 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Our <span className="text-yellow-400">Services</span></h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-zinc-900/60 rounded-2xl">
          <h6 className="text-center pb-2">পোকামাকড় নিয়ন্ত্রণ</h6><hr className="pt-5"/>
         <li>আমাদের পোকামাকড় নিয়ন্ত্রণ সেবা দ্রুত এবং কার্যকর।</li>
         <li>ফসলের ক্ষতি রোধ করে এবং নিরাপদ ফসল নিশ্চিত করে।</li>
          </div>
          <div className="p-6 bg-zinc-900/60 rounded-2xl">
          <h6 className="text-center pb-2">ফসল সুরক্ষা পরামর্শ</h6><hr className="pt-5"/>
         <li>কৃষকদের ফসল রক্ষা করার জন্য বিশেষজ্ঞ পরামর্শ প্রদান করা হয়।</li>
         <li>সঠিক পদ্ধতি অনুসরণ করলে ফসলের ক্ষতি কমে এবং উৎপাদন বৃদ্ধি পায়।</li>
          </div>
          <div className="p-6 bg-zinc-900/60 rounded-2xl">
          <h6 className="text-center pb-2">পরিবেশবান্ধব কিটনাশক সরবরাহ</h6><hr className="pt-5"/>
         <li>আমাদের কিটনাশক মানুষের, পশুপাখির এবং পরিবেশের জন্য নিরাপদ।</li>
         <li>ক্রেতারা বিশ্বাস করতে পারে এটি ব্যবহার করে ক্ষতি হবে না এবং দীর্ঘমেয়াদী সুরক্ষা দেয়।</li>
         </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-zinc-950/60 border-y border-zinc-800 max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">FAQ</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="q1">
            <AccordionTrigger className="p-4 bg-zinc-900/60 rounded-md mb-2 w-full text-left">Question 1?</AccordionTrigger>
            <AccordionContent className="p-4 bg-zinc-800/40 rounded-md mb-2">Answer to question 1.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="q2">
            <AccordionTrigger className="p-4 bg-zinc-900/60 rounded-md mb-2 w-full text-left">Question 2?</AccordionTrigger>
            <AccordionContent className="p-4 bg-zinc-800/40 rounded-md mb-2">Answer to question 2.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Contact Us</h2>
          <p className="text-white/80 mb-4">Send us a message and we’ll get back to you shortly.</p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-green-400"/> +880 1XXX-XXXXXX</div>
            <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-yellow-400"/> hello@example.com</div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-green-400"/> Dhaka, Bangladesh</div>
          </div>
        </div>
        <div className="bg-zinc-900/60 p-6 rounded-2xl">
          <input type="text" placeholder="Your Name" className="w-full mb-3 p-2 bg-black/50 border border-zinc-800 rounded-md"/>
          <input type="email" placeholder="Email" className="w-full mb-3 p-2 bg-black/50 border border-zinc-800 rounded-md"/>
          <textarea placeholder="Message" className="w-full mb-3 p-2 bg-black/50 border border-zinc-800 rounded-md min-h-[100px]"/>
          <button className="w-full rounded-2xl bg-green-600 hover:bg-green-500 py-2">Send Message</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-10 max-w-7xl mx-auto px-4 text-sm text-white/60">
        © {new Date().getFullYear()} Your Brand. All rights reserved.
      </footer>
    </div>
  );
}

import React from 'react'
import { Leaf, Phone, Mail, MapPin,  } from "lucide-react";
const Contact = () => {
  return (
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
  )
}

export default Contact
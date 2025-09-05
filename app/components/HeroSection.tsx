import Image from "next/image";
import Banner from "../../public/bac.jpg"
import { motion } from "framer-motion";
const HeroSection = () => {
  return (
      <section className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">চীপ<span className="text-green-400 pl-5">বস</span> </h1>
          <p className="mt-4 text-white/80 max-w-xl">Describe what you do in one concise sentence. Highlight your value.</p>
          <div className="mt-6 flex gap-3">
            <a href="#services" className="rounded-2xl bg-yellow-400 text-black px-4 py-2 hover:bg-yellow-300">Get Started</a>
            <a href="#contact" className="rounded-2xl border border-zinc-700 px-4 py-2 hover:bg-zinc-800">Contact Us</a>
          </div>
        </motion.div>
        <motion.div className="bg-zinc-900/60 h-64 rounded-3xl shadow-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} >
        <Image src={Banner} alt="Banner" className="bg-zinc-900/60 h-64 rounded-3xl shadow-2xl" />
        </motion.div>
      </section>
  )
}

export default HeroSection
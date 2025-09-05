import React from 'react'

const Service = () => {
  return (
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
  )
}

export default Service
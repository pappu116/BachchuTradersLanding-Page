import React from 'react'

const About = () => {
  return (
    <>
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
    </>
  )
}

export default About
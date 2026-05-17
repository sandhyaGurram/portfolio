import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-slate-950">
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          
          <p className="text-sky-400 font-medium mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Sandhya <br />
            <span className="text-sky-400">
              Gurram
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-slate-300 mb-6">
            Shopify & Frontend Developer
          </h2>

          <p className="text-slate-400 text-lg leading-relaxed max-w-xl mb-8">
            I build responsive Shopify stores, modern ecommerce experiences,
            and scalable frontend applications using React JS and Shopify Liquid.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 mb-10">
            
            <button className="bg-sky-500 hover:bg-sky-400 transition px-8 py-4 rounded-xl font-semibold">
              View Projects
            </button>

            <a
  href="/Resume.pdf"
  download
  className="border border-slate-700 hover:border-sky-400 hover:text-sky-400 transition px-8 py-4 rounded-xl font-semibold"
>
  Download Resume
</a>

          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-6 text-2xl text-slate-400">
            
            <a href="https://github.com/sandhyaGurram">
              <FaGithub className="hover:text-sky-400 transition cursor-pointer" />
            </a>

            <a href="#">
              <FaLinkedin className="hover:text-sky-400 transition cursor-pointer" />
            </a>

            <a href="#">
              <FaEnvelope className="hover:text-sky-400 transition cursor-pointer" />
            </a>

          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <div className="relative">
            
            {/* GLOW EFFECT */}
            <div className="absolute inset-0 bg-sky-500 blur-3xl opacity-20 rounded-full"></div>

            {/* IMAGE CARD */}
            <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
              
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
                alt="profile"
                className="w-full h-full object-cover"
              />

            </div>
          </div>

        </motion.div>

      </div>

    </section>
  )
}

export default Hero
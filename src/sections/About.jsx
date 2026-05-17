import { motion } from "framer-motion"

function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 bg-slate-900"
    >
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sky-400 font-medium mb-4">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Passionate About Building
            <span className="text-sky-400">
              {" "}Modern Ecommerce Experiences
            </span>
          </h2>
        </motion.div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              I'm a Shopify and Frontend Developer with 2+ years of experience
              building responsive ecommerce stores, Shopify customizations,
              and scalable web applications.
            </p>

            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              I specialize in Shopify Liquid, React JS, JavaScript,
              and performance optimization with a strong focus on UI/UX,
              responsive design, and conversion-focused development.
            </p>

            <p className="text-slate-400 text-lg leading-relaxed">
              Currently working on modern Shopify experiences,
              reusable frontend components, and scalable ecommerce solutions.
            </p>

          </motion.div>

          {/* RIGHT CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >

            <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 hover:border-sky-400 transition">
              <h3 className="text-5xl font-bold text-sky-400 mb-2">
                2+
              </h3>

              <p className="text-slate-300">
                Years Experience
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 hover:border-sky-400 transition">
              <h3 className="text-5xl font-bold text-sky-400 mb-2">
                10+
              </h3>

              <p className="text-slate-300">
                Technologies
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 hover:border-sky-400 transition">
              <h3 className="text-5xl font-bold text-sky-400 mb-2">
                5+
              </h3>

              <p className="text-slate-300">
                Ecommerce Projects
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 hover:border-sky-400 transition">
              <h3 className="text-5xl font-bold text-sky-400 mb-2">
                100%
              </h3>

              <p className="text-slate-300">
                Responsive Design
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default About
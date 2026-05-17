import { motion } from "framer-motion"
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa"

function Contact() {
  return (
    <section
      id="contact"
      className="py-28 px-6 bg-slate-900"
    >
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-sky-400 font-medium mb-4">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Let's Work Together
          </h2>

        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-start">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <h3 className="text-3xl font-bold mb-6">
              Get In Touch
            </h3>

            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              I'm open to Shopify development,
              frontend development,
              freelance projects,
              and exciting ecommerce opportunities.
            </p>

            {/* CONTACT INFO */}
            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-sky-400 text-2xl" />

                <span className="text-slate-300">
                  gurramsandhya1205@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaGithub className="text-sky-400 text-2xl" />

                <a
                  href="#"
                  className="text-slate-300 hover:text-sky-400 transition"
                >
                  GitHub Profile
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaLinkedin className="text-sky-400 text-2xl" />

                <a
                  href="#"
                  className="text-slate-300 hover:text-sky-400 transition"
                >
                  LinkedIn Profile
                </a>
              </div>

            </div>

          </motion.div>

          {/* RIGHT SIDE FORM */}
          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-slate-950 border border-slate-800 rounded-3xl p-8"
          >

            <div className="mb-6">
              <label className="block mb-3 text-sm text-slate-400">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-slate-900 border border-slate-700 focus:border-sky-400 outline-none rounded-xl px-5 py-4"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-3 text-sm text-slate-400">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-slate-900 border border-slate-700 focus:border-sky-400 outline-none rounded-xl px-5 py-4"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-3 text-sm text-slate-400">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full bg-slate-900 border border-slate-700 focus:border-sky-400 outline-none rounded-xl px-5 py-4 resize-none"
              ></textarea>
            </div>

            <button
              className="w-full bg-sky-500 hover:bg-sky-400 transition py-4 rounded-xl font-semibold"
            >
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  )
}

export default Contact
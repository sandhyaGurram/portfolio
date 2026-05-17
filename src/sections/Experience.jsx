import { motion } from "framer-motion"
import experience from "../data/experience"

function Experience() {
  return (
    <section
      id="experience"
      className="py-28 px-6 bg-slate-950"
    >
      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >

          <p className="text-sky-400 font-medium mb-4">
            Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            My Professional Journey
          </h2>

        </motion.div>

        {/* TIMELINE */}
        <div className="relative border-l border-slate-700 ml-4">

          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-16 ml-10 relative"
            >

              {/* DOT */}
              <div className="absolute -left-[52px] top-2 w-5 h-5 bg-sky-400 rounded-full border-4 border-slate-950"></div>

              {/* CARD */}
              <div className="bg-slate-900 border border-slate-800 hover:border-sky-400 transition rounded-3xl p-8">

                <span className="text-sky-400 text-sm font-medium">
                  {item.duration}
                </span>

                <h3 className="text-2xl font-bold mt-3 mb-2">
                  {item.role}
                </h3>

                <h4 className="text-slate-300 mb-6">
                  {item.company}
                </h4>

                <ul className="space-y-3 text-slate-400">

                  {item.description.map((point, i) => (
                    <li
                      key={i}
                      className="flex gap-3"
                    >
                      <span className="text-sky-400">
                        •
                      </span>

                      <span>
                        {point}
                      </span>
                    </li>
                  ))}

                </ul>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Experience
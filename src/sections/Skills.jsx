import { motion } from "framer-motion"
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaShopify,
  FaNodeJs,
} from "react-icons/fa"

import {
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si"

const skills = [
  {
    icon: <FaHtml5 />,
    name: "HTML5",
  },
  {
    icon: <FaCss3Alt />,
    name: "CSS3",
  },
  {
    icon: <FaJs />,
    name: "JavaScript",
  },
  {
    icon: <FaReact />,
    name: "React JS",
  },
  {
    icon: <FaShopify />,
    name: "Shopify",
  },
  {
    icon: <FaNodeJs />,
    name: "Node JS",
  },
  {
    icon: <SiMongodb />,
    name: "MongoDB",
  },
  {
    icon: <SiTailwindcss />,
    name: "Tailwind",
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="py-28 px-6 bg-slate-950"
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
            Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Technologies I Work With
          </h2>
        </motion.div>

        {/* SKILL CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-900 border border-slate-800 hover:border-sky-400 transition rounded-3xl p-10 flex flex-col items-center justify-center"
            >

              <div className="text-5xl text-sky-400 mb-4">
                {skill.icon}
              </div>

              <h3 className="text-lg font-semibold">
                {skill.name}
              </h3>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Skills
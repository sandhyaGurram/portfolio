import { motion } from "framer-motion"
import { FaGithub } from "react-icons/fa"
import { FiExternalLink } from "react-icons/fi"

function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl hover:border-sky-400 transition"
    >

      {/* IMAGE */}
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-[250px] object-cover hover:scale-110 transition duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="p-8">

        <h3 className="text-2xl font-bold mb-4">
          {project.title}
        </h3>

        <p className="text-slate-400 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* TECH STACK */}
        <div className="flex flex-wrap gap-3 mb-8">

          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="bg-slate-800 text-sky-400 px-4 py-2 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}

        </div>

        {/* BUTTONS */}
        <div className="flex gap-4">

          <a
            href={project.live}
            target="_blank"
            className="flex items-center gap-2 bg-sky-500 hover:bg-sky-400 transition px-6 py-3 rounded-xl font-semibold"
          >
            Live Demo
            <FiExternalLink />
          </a>

          <a
            href={project.github}
            target="_blank"
            className="flex items-center gap-2 border border-slate-700 hover:border-sky-400 hover:text-sky-400 transition px-6 py-3 rounded-xl font-semibold"
          >
            GitHub
            <FaGithub />
          </a>

        </div>

      </div>

    </motion.div>
  )
}

export default ProjectCard
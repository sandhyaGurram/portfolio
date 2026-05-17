function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-2xl font-bold text-sky-400">
          Sandhya.dev
        </h1>

        <ul className="hidden md:flex gap-8 text-sm font-medium">

  <li>
    <a
      href="#home"
      className="hover:text-sky-400 transition"
    >
      Home
    </a>
  </li>

  <li>
    <a
      href="#about"
      className="hover:text-sky-400 transition"
    >
      About
    </a>
  </li>

  <li>
    <a
      href="#skills"
      className="hover:text-sky-400 transition"
    >
      Skills
    </a>
  </li>

  <li>
    <a
      href="#projects"
      className="hover:text-sky-400 transition"
    >
      Projects
    </a>
  </li>

  <li>
    <a
      href="#contact"
      className="hover:text-sky-400 transition"
    >
      Contact
    </a>
  </li>
  <li>
  <a
    href="#experience"
    className="hover:text-sky-400 transition duration-300"
  >
    Experience
  </a>
</li>
<li>
  <a
    href="#contact"
    className="hover:text-sky-400 transition duration-300"
  >
    Contact
  </a>
</li>
</ul>
      </div>
    </nav>
  )
}

export default Navbar
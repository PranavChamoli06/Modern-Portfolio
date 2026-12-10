
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ExternalLink,
  Github,
  X,
  Layers3,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

const projects = [
  {
    id: 1,
    title: "HRMS",
    category: ["java-core", "full-stack"],
    shortDesc: "Booking and Management System",
    image: "/projects/hrms.png",
    tags: ["Java", "Spring Boot", "MySQL", "JWT", "REST API", "React"],
    githubUrl: "https://github.com/PranavChamoli06/Full-Stack-HRMS",
    demoUrl: null,
    details: {
      description:
        "A full-stack hotel reservation management system for managing rooms, customers, reservations, and hotel operations through a centralized web application.",
      features: [
        "Room and reservation management",
        "JWT-based authentication",
        "REST API integration",
        "Customer management",
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "MySQL",
        "JWT",
        "React",
        "REST API",
      ],
    },
  },
  {
    id: 2,
    title: "Expense Tracker",
    category: ["full-stack"],
    shortDesc: "Personal Finance Management",
    image: "/projects/expense-tracker.png",
    tags: ["JavaScript", "Node.js", "React.js", "Express.js", "CSS3"],
    githubUrl: "https://github.com/PranavChamoli06/expense-tracker",
    demoUrl: null,
    details: {
      description:
        "A full-stack personal finance application for tracking income and expenses through a simple, responsive, and easy-to-use interface.",
      features: [
        "Income and expense tracking",
        "Transaction management",
        "Dynamic financial calculations",
        "Responsive user interface",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "Node.js",
        "Express.js",
        "CSS3",
      ],
    },
  },
  {
    id: 3,
    title: "Hinglish Compiler",
    category: ["python"],
    shortDesc: "Custom Language Compiler",
    image: "/projects/hinglish-compiler.png",
    tags: ["Python", "Tkinter", "Graphviz"],
    githubUrl: "https://github.com/PranavChamoli06/Hinglish-Compiler",
    demoUrl: null,
    details: {
      description:
        "A custom compiler project that explores language processing concepts using a Hinglish-inspired programming syntax.",
      features: [
        "Custom language syntax",
        "Lexical and syntax analysis",
        "Parse tree generation",
        "Graphviz visualization",
      ],
      technologies: ["Python", "Tkinter", "Graphviz"],
    },
  },
  {
    id: 4,
    title: "Face Recognition",
    category: ["python"],
    shortDesc: "Real-time Computer Vision",
    image: "/projects/face-recognition.jpeg",
    tags: ["Python", "OpenCV", "Mediapipe"],
    githubUrl:
      "https://github.com/PranavChamoli06/Real-Time-Face-Recognition",
    demoUrl: null,
    details: {
      description:
        "A real-time computer vision application that detects and processes faces through a live camera feed.",
      features: [
        "Real-time face detection",
        "Live webcam processing",
        "Facial landmark detection",
        "Real-time visual feedback",
      ],
      technologies: ["Python", "OpenCV", "MediaPipe"],
    },
  },
  {
    id: 5,
    title: "Quiz Application",
    category: ["java-core"],
    shortDesc: "Desktop GUI",
    image: "/projects/quiz-application.png",
    tags: ["Java"],
    githubUrl:
      "https://github.com/PranavChamoli06/QUIZ-APPLICATION",
    demoUrl: null,
    details: {
      description:
        "A Java desktop quiz application with an interactive graphical interface for answering questions and calculating quiz scores.",
      features: [
        "Multiple-choice questions",
        "Interactive quiz interface",
        "Question navigation",
        "Automatic score calculation",
      ],
      technologies: ["Java", "Swing", "AWT"],
    },
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "java-core", label: "Java" },
  { id: "python", label: "Python" },
  { id: "full-stack", label: "Full Stack" },
];

const AUTOPLAY_DURATION = 5000;

export const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeProject, setActiveProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) =>
          project.category.includes(activeCategory)
        );

  const currentProject = filteredProjects[activeIndex];

  // AUTOMATIC PROJECT SLIDESHOW

  useEffect(() => {
    if (
      isPaused ||
      activeProject ||
      shouldReduceMotion ||
      filteredProjects.length <= 1
    ) {
      return;
    }

    const interval = setInterval(() => {
      setActiveIndex((current) =>
        (current + 1) % filteredProjects.length
      );
    }, AUTOPLAY_DURATION);

    return () => clearInterval(interval);
  }, [
    isPaused,
    activeProject,
    shouldReduceMotion,
    filteredProjects.length,
    activeCategory,
  ]);

  // CATEGORY FILTERS

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setActiveIndex(0);
    setIsPaused(false);
  };

  // MANUAL NAVIGATION

  const goToProject = (index) => {
    setActiveIndex(index);
    setIsPaused(true);
  };

  const goToNext = () => {
    setActiveIndex(
      (current) => (current + 1) % filteredProjects.length
    );
    setIsPaused(true);
  };

  const goToPrevious = () => {
    setActiveIndex(
      (current) =>
        (current - 1 + filteredProjects.length) %
        filteredProjects.length
    );
    setIsPaused(true);
  };

  const toggleAutoplay = () => {
    setIsPaused((current) => !current);
  };

  // PROJECT MODAL

  const openProject = (project) => {
    setActiveProject(project);
    setIsPaused(true);
  };

  const closeProject = () => {
    setActiveProject(null);
  };

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // LOCK BACKGROUND SCROLL WHILE MODAL IS OPEN

  useEffect(() => {
    if (!activeProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="
        relative isolate overflow-hidden
        bg-transparent text-[#F5F5F7]
        py-28 md:py-36 px-5
      "
    >
      {/* AMBIENT BACKGROUND LIGHTING */}

      <div
        className="
          pointer-events-none absolute
          -top-20 left-[10%]
          h-96 w-96 rounded-full
          bg-blue-600/[0.13] blur-[130px]
        "
      />

      <div
        className="
          pointer-events-none absolute
          top-[40%] right-[-10%]
          h-96 w-96 rounded-full
          bg-indigo-500/[0.10] blur-[140px]
        "
      />

      <div
        className="
          pointer-events-none absolute
          bottom-0 left-[35%]
          h-80 w-80 rounded-full
          bg-cyan-500/[0.07] blur-[120px]
        "
      />

      <div className="container relative z-10 mx-auto max-w-6xl">

        {/* SECTION HEADING */}

        <motion.div
          className="text-center mb-16"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span
            className="
              text-sm font-medium
              tracking-[0.25em] uppercase
              text-[#0071E3]
            "
          >
            Selected Work
          </span>

          <h2
            className="
              mt-5 text-4xl md:text-6xl lg:text-7xl
              font-semibold tracking-tight
            "
          >
            My <span className="text-[#0071E3]">Projects.</span>
          </h2>

          <p
            className="
              mt-6 max-w-2xl mx-auto
              text-lg md:text-xl
              text-white/50 leading-relaxed
            "
          >
            A collection of applications and ideas
            I've brought to life through code.
          </p>
        </motion.div>

        {/* CATEGORY FILTERS */}

        <motion.div
          className="
            flex flex-wrap justify-center
            gap-3 mb-12
          "
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
          }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCategoryChange(category.id)}
              aria-pressed={activeCategory === category.id}
              className={`
                px-5 py-2.5
                rounded-full
                text-sm font-medium
                border
                transition-all duration-300

                ${
                  activeCategory === category.id
                    ? "bg-[#0071E3] text-white border-blue-400/40 shadow-[0_5px_20px_rgba(0,113,227,0.25)]"
                    : "bg-[#0D111A] text-white/65 border-white/[0.10] hover:bg-[#111827] hover:border-blue-300/40 hover:text-white"
                }
              `}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* HORIZONTAL PROJECT SHOWCASE */}

        <div className="relative">

          <AnimatePresence mode="wait">
            {currentProject && (
              <motion.article
                key={currentProject.id}
                initial={{
                  opacity: 0,
                  x: shouldReduceMotion ? 0 : 45,
                  filter: shouldReduceMotion
                    ? "blur(0px)"
                    : "blur(8px)",
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  x: shouldReduceMotion ? 0 : -35,
                  filter: "blur(6px)",
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  group relative isolate
                  overflow-hidden
                  rounded-[28px]
                  border border-white/[0.10]
                  bg-[#0D111A]
                  shadow-[0_20px_65px_rgba(0,0,0,0.40)]
                "
              >
                {/* SUBTLE BLUE ACCENTS */}

                <div
                  className="
                    pointer-events-none absolute
                    -right-32 -top-32
                    h-96 w-96 rounded-full
                    bg-blue-500/[0.08]
                    blur-[110px]
                    transition-all duration-700
                    group-hover:bg-blue-500/[0.13]
                  "
                />

                <div
                  className="
                    pointer-events-none absolute
                    -bottom-32 -left-20
                    h-80 w-80 rounded-full
                    bg-indigo-500/[0.06]
                    blur-[100px]
                  "
                />

                <div
                  className="
                    relative z-10
                    grid grid-cols-1
                    lg:grid-cols-[1.1fr_0.9fr]
                    min-h-[440px] md:min-h-[500px]
                  "
                >
                  {/* PROJECT IMAGE */}

                  <button
                    type="button"
                    onClick={() => openProject(currentProject)}
                    aria-label={`View details for ${currentProject.title}`}
                    className="
                      relative overflow-hidden
                      min-h-[250px] md:min-h-[380px]
                      lg:min-h-[500px]
                      bg-[#080808]
                      text-left
                    "
                  >
                    <img
                      src={currentProject.image}
                      alt={currentProject.title}
                      className="
                        absolute inset-0
                        w-full h-full
                        object-cover
                        transition-transform duration-1000
                        group-hover:scale-[1.035]
                      "
                    />

                    <div
                      className="
                        absolute inset-0
                        bg-gradient-to-t
                        from-black/65 via-black/10 to-transparent
                        lg:bg-gradient-to-r
                        lg:from-transparent
                        lg:via-transparent
                        lg:to-[#0D111A]/60
                      "
                    />

                    <span
                      className="
                        absolute bottom-6 left-6
                        inline-flex items-center gap-2
                        px-4 py-2
                        rounded-full
                        bg-[#0D111A]
                        border border-white/[0.15]
                        text-white/90 text-xs
                        tracking-wide
                      "
                    >
                      <span className="w-2 h-2 rounded-full bg-[#2997FF]" />
                      Featured Project
                    </span>
                  </button>

                  {/* PROJECT INFORMATION */}

                  <div
                    className="
                      relative z-10
                      flex flex-col justify-center
                      p-7 md:p-10 lg:p-12
                    "
                  >
                    <span
                      className="
                        text-xs uppercase
                        tracking-[0.22em]
                        text-[#2997FF]
                        font-medium mb-5
                      "
                    >
                      Project {String(activeIndex + 1).padStart(2, "0")}
                      {" "} / {String(filteredProjects.length).padStart(2, "0")}
                    </span>

                    <h3
                      className="
                        text-3xl md:text-4xl
                        lg:text-5xl
                        font-semibold
                        tracking-tight
                        leading-tight
                        text-white
                      "
                    >
                      {currentProject.title}
                    </h3>

                    <p
                      className="
                        mt-4 text-base md:text-lg
                        text-white/50
                      "
                    >
                      {currentProject.shortDesc}
                    </p>

                    <p
                      className="
                        mt-7 text-sm md:text-base
                        leading-8 text-white/65
                      "
                    >
                      {currentProject.details.description}
                    </p>

                    {/* TECHNOLOGY TAGS */}

                    <div className="flex flex-wrap gap-2 mt-7">
                      {currentProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="
                            px-3 py-1.5
                            rounded-full
                            bg-[#171D29]
                            border border-white/[0.10]
                            text-xs text-white/70
                          "
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* PROJECT ACTIONS */}

                    <div className="flex flex-wrap gap-3 mt-9">
                      <button
                        type="button"
                        onClick={() => openProject(currentProject)}
                        className="
                          inline-flex items-center gap-2
                          px-5 py-3 rounded-full
                          bg-[#0071E3]
                          border border-blue-400/30
                          text-white text-sm font-medium
                          shadow-[0_5px_20px_rgba(0,113,227,0.25)]
                          hover:shadow-[0_8px_25px_rgba(0,113,227,0.4)]
                          hover:-translate-y-0.5
                          transition-all duration-300
                        "
                      >
                        Explore Project
                        <ArrowRight size={16} />
                      </button>

                      <a
                        href={currentProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-2
                          px-5 py-3 rounded-full
                          bg-[#171D29]
                          border border-white/[0.12]
                          text-white/85 text-sm font-medium
                          hover:bg-[#202938]
                          hover:border-blue-300/40
                          transition-all duration-300
                        "
                      >
                        <Github size={16} />
                        View Code
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        {/* SUBTLE APPLE-STYLE CAROUSEL CONTROLS */}

        <div className="flex items-center justify-center gap-3 mt-8">

          {/* PREVIOUS */}

          <button
            type="button"
            onClick={goToPrevious}
            disabled={filteredProjects.length <= 1}
            aria-label="Previous project"
            className="
              w-9 h-9 shrink-0
              flex items-center justify-center
              rounded-full
              bg-[#0D111A]
              border border-white/[0.10]
              text-white/50
              hover:bg-[#171D29]
              hover:border-white/[0.20]
              hover:text-white/90
              transition-all duration-300
              disabled:opacity-25
            "
          >
            <ChevronLeft size={16} />
          </button>

          {/* MINIMAL PROGRESS INDICATORS */}

          <div
            className="
              flex items-center justify-center
              gap-3 px-6 h-10
              rounded-full
              bg-[#0D111A]
              border border-white/[0.10]
            "
          >
            {filteredProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => goToProject(index)}
                aria-label={`Go to project ${index + 1}: ${project.title}`}
                aria-current={
                  activeIndex === index ? "true" : undefined
                }
                className="
                  relative
                  flex items-center justify-center
                  w-2.5 h-2.5
                  rounded-full
                  transition-all duration-300
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-[#2997FF]
                "
              >
                <span
                  className={`
                    absolute inset-0 rounded-full
                    transition-all duration-300
                    ${
                      activeIndex === index
                        ? "bg-[#2997FF] shadow-[0_0_8px_rgba(41,151,255,0.35)]"
                        : "bg-white/25 hover:bg-white/60"
                    }
                  `}
                />
              </button>
            ))}
          </div>

          {/* PLAY / PAUSE */}

          <button
            type="button"
            onClick={toggleAutoplay}
            aria-label={
              isPaused ? "Play slideshow" : "Pause slideshow"
            }
            title={isPaused ? "Play slideshow" : "Pause slideshow"}
            className="
              w-10 h-10 shrink-0
              flex items-center justify-center
              rounded-full
              bg-[#0D111A]
              border border-white/[0.10]
              text-white/55
              hover:bg-[#171D29]
              hover:border-white/[0.20]
              hover:text-white/90
              transition-all duration-300
            "
          >
            {isPaused ? (
              <Play size={15} fill="currentColor" />
            ) : (
              <Pause size={15} fill="currentColor" />
            )}
          </button>

          {/* NEXT */}

          <button
            type="button"
            onClick={goToNext}
            disabled={filteredProjects.length <= 1}
            aria-label="Next project"
            className="
              w-9 h-9 shrink-0
              flex items-center justify-center
              rounded-full
              bg-[#0D111A]
              border border-white/[0.10]
              text-white/50
              hover:bg-[#171D29]
              hover:border-white/[0.20]
              hover:text-white/90
              transition-all duration-300
              disabled:opacity-25
            "
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* GITHUB CTA */}

        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
          }}
        >
          <p className="text-white/45 text-sm mb-5">
            Want to explore more of my work?
          </p>

          <a
            href="https://github.com/PranavChamoli06"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-3
              px-7 py-3.5 rounded-full
              bg-[#0071E3]
              border border-blue-400/30
              text-white font-medium
              shadow-[0_8px_30px_rgba(0,113,227,0.22)]
              hover:shadow-[0_12px_35px_rgba(0,113,227,0.35)]
              hover:scale-[1.03]
              transition-all duration-300
            "
          >
            Check My GitHub
            <ArrowRight size={17} />
          </a>
        </motion.div>

        {/* CLOSING STATEMENT CAPSULE */}

        <div className="mt-20 flex justify-center">
          <div
            className="
              inline-flex items-center justify-center
              gap-3 rounded-full
              border border-white/[0.10]
              bg-[#0D111A]
              px-6 py-4
              shadow-[0_8px_25px_rgba(0,0,0,0.20)]
            "
          >
            <span
              className="
                h-2.5 w-2.5 shrink-0 rounded-full
                bg-[#2997FF]
                shadow-[0_0_14px_rgba(41,151,255,0.85)]
              "
            />

            <p
              className="
                text-xs md:text-sm font-medium
                tracking-wide text-white/65
              "
            >
              Turning ideas into projects, one line at a time.
            </p>
          </div>
        </div>
      </div>

      {/* PROJECT DETAIL MODAL */}

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed inset-0 z-[10000]
              bg-black/90
              flex items-center justify-center
              p-3 md:p-8
            "
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeProject();
              }
            }}
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.96,
                y: shouldReduceMotion ? 0 : 20,
              }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.96,
                y: shouldReduceMotion ? 0 : 15,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
              }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="
                relative isolate
                w-full max-w-5xl
                max-h-[90vh]
                overflow-hidden
                rounded-[28px]
                border border-white/[0.12]
                bg-[#0D111A]
                shadow-[0_30px_100px_rgba(0,0,0,0.75)]
              "
            >
              {/* MODAL AMBIENT LIGHT */}

              <div
                className="
                  pointer-events-none absolute
                  -top-40 right-[-5%]
                  h-96 w-96 rounded-full
                  bg-blue-500/[0.08]
                  blur-[110px]
                "
              />

              {/* CLOSE BUTTON */}

              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project details"
                className="
                  absolute top-4 right-4 z-30
                  w-10 h-10
                  flex items-center justify-center
                  rounded-full
                  bg-[#171D29]
                  border border-white/[0.12]
                  text-white
                  hover:bg-[#10213A]
                  hover:border-blue-300/40
                  transition-all duration-300
                "
              >
                <X size={19} />
              </button>

              {/* MODAL SCROLL AREA */}

              <div
                className="
                  relative z-10
                  max-h-[90vh]
                  overflow-y-auto scrollbar-hide
                "
              >
                <div
                  className="
                    grid grid-cols-1
                    md:grid-cols-[42%_58%]
                  "
                >
                  {/* PROJECT IMAGE */}

                  <div
                    className="
                      relative
                      min-h-[250px] md:min-h-[600px]
                      bg-[#080808]
                      flex items-center justify-center
                      overflow-hidden
                    "
                  >
                    <img
                      src={activeProject.image}
                      alt=""
                      className="
                        absolute inset-0
                        w-full h-full
                        object-cover
                        blur-2xl scale-110
                        opacity-20
                      "
                    />

                    <div className="absolute inset-0 bg-black/50" />

                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      className="
                        relative z-10
                        w-full h-full
                        max-h-[350px] md:max-h-[600px]
                        object-contain
                        p-5 md:p-8
                      "
                    />

                    <div
                      className="
                        absolute inset-x-0 bottom-0
                        z-20 p-6
                        bg-gradient-to-t
                        from-black/90 to-transparent
                      "
                    >
                      <p
                        className="
                          text-xs uppercase
                          tracking-widest
                          text-white/50 mb-2
                        "
                      >
                        Featured Project
                      </p>

                      <h3
                        className="
                          text-xl md:text-2xl
                          font-semibold text-white
                        "
                      >
                        {activeProject.title}
                      </h3>
                    </div>
                  </div>

                  {/* PROJECT DETAILS */}

                  <div className="relative p-6 md:p-10">
                    <div className="mb-7">
                      <div
                        className="
                          flex items-center gap-2
                          text-[#2997FF] mb-4
                        "
                      >
                        <Layers3 size={17} />

                        <span
                          className="
                            text-xs uppercase
                            tracking-[0.2em]
                            font-medium
                          "
                        >
                          Project Overview
                        </span>
                      </div>

                      <h2
                        id="project-modal-title"
                        className="
                          text-2xl md:text-4xl
                          font-semibold tracking-tight
                          text-white
                        "
                      >
                        {activeProject.title}
                      </h2>
                    </div>

                    {/* DESCRIPTION */}

                    <div className="mb-8">
                      <p
                        className="
                          text-white/60
                          text-sm md:text-base
                          leading-8
                        "
                      >
                        {activeProject.details.description}
                      </p>
                    </div>

                    {/* TECHNOLOGIES */}

                    <div className="mb-8">
                      <h3
                        className="
                          text-lg font-semibold
                          mb-4 text-white
                        "
                      >
                        Technologies
                      </h3>

                      <div className="flex flex-wrap gap-2">
                        {activeProject.details.technologies.map(
                          (tech) => (
                            <span
                              key={tech}
                              className="
                                px-3 py-2
                                rounded-full
                                bg-[#10213A]
                                border border-blue-300/20
                                text-[#80BDFF]
                                text-sm
                              "
                            >
                              {tech}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    {/* FEATURES */}

                    <div className="mb-9">
                      <h3
                        className="
                          text-lg font-semibold
                          mb-4 text-white
                        "
                      >
                        Key Features
                      </h3>

                      <div className="space-y-3">
                        {activeProject.details.features.map(
                          (feature) => (
                            <div
                              key={feature}
                              className="
                                flex items-start gap-3
                                text-sm text-white/60
                              "
                            >
                              <span
                                className="
                                  text-[#2997FF]
                                  text-lg leading-5
                                "
                              >
                                •
                              </span>

                              <span>{feature}</span>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* MODAL ACTIONS */}

                    <div
                      className="
                        flex flex-wrap gap-3
                        pt-5
                        border-t border-white/[0.12]
                      "
                    >
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-2
                          px-5 py-3 rounded-full
                          bg-[#0071E3]
                          border border-blue-400/30
                          text-white text-sm font-medium
                          shadow-[0_5px_20px_rgba(0,113,227,0.20)]
                          hover:shadow-[0_8px_25px_rgba(0,113,227,0.35)]
                          transition-all duration-300
                        "
                      >
                        <Github size={17} />
                        View Code
                      </a>

                      {activeProject.demoUrl && (
                        <a
                          href={activeProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            inline-flex items-center gap-2
                            px-5 py-3 rounded-full
                            bg-[#10213A]
                            border border-blue-400/20
                            text-[#70B7FF]
                            text-sm font-medium
                            hover:bg-[#142D4C]
                            hover:border-blue-300/40
                            transition-all duration-300
                          "
                        >
                          <ExternalLink size={17} />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACTIVE PROJECT PROGRESS ANIMATION */}

      <style>
        {`
          @keyframes projectProgress {
            from {
              transform: scaleX(0);
            }
            to {
              transform: scaleX(1);
            }
          }
        `}
      </style>
    </section>
  );
};

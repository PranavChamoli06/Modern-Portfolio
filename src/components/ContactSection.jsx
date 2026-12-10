
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  Github,
  Linkedin,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "pranavchamoli6@gmail.com",
    href: "mailto:pranavchamoli6@gmail.com",
    action: "Send me an email",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-6398050457",
    href: "tel:+916398050457",
    action: "Give me a call",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Dehradun, Uttarakhand, India",
    href: null,
    action: "Based in India",
  },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/PranavChamoli06",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pranav-chamoli-08a335269/",
    icon: Linkedin,
  },
];

export const ContactSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
      filter: shouldReduceMotion ? "blur(0px)" : "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="contact"
      className="
        relative isolate overflow-hidden
        bg-black px-6 py-28 md:py-36
        text-[#F5F5F7]
      "
    >
      {/* AMBIENT BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="
          absolute -left-40 top-10
          h-[420px] w-[420px]
          rounded-full
          bg-blue-500/[0.09]
          blur-[150px]
        " />

        <div className="
          absolute -right-40 bottom-0
          h-[450px] w-[450px]
          rounded-full
          bg-indigo-500/[0.09]
          blur-[160px]
        " />

        <div className="
          absolute left-1/2 top-1/2
          h-[500px] w-[700px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-blue-500/[0.025]
          blur-[160px]
        " />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* SECTION HEADING */}

        <motion.div
          className="mb-20 text-center"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 30,
            filter: shouldReduceMotion ? "blur(0px)" : "blur(8px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0.2 : 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="
            mb-6 text-sm font-medium
            uppercase tracking-[0.3em]
            text-[#2997FF]
          ">
            Contact
          </p>

          <h2 className="
            text-4xl font-semibold
            leading-[1.12] tracking-tight
            text-[#F5F5F7]
            sm:text-5xl md:text-7xl
          ">
            Let's build something

            <span className="
              mt-2 block text-white/40
            ">
              meaningful together.
            </span>
          </h2>

          <p className="
            mx-auto mt-7 max-w-xl
            text-base leading-relaxed
            text-white/50 md:text-lg
          ">
            Have an opportunity, a project idea, or simply want to connect?
            I'm always open to meaningful conversations and new possibilities.
          </p>
        </motion.div>

        {/* CONTACT CARDS */}

        <motion.div
          className="
            grid grid-cols-1 items-stretch
            gap-5 md:grid-cols-3
          "
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                variants={itemVariants}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -7,
                        transition: { duration: 0.3 },
                      }
                }
                className="
                  group relative
                  flex min-h-[280px] flex-col
                  overflow-hidden
                  rounded-[30px]
                  border border-white/[0.10]
                  bg-[#0D111A]
                  p-8
                  shadow-[0_15px_40px_rgba(0,0,0,0.30)]
                  transition-all duration-500
                  hover:border-blue-400/35
                  hover:bg-[#111827]
                  hover:shadow-[0_20px_60px_rgba(0,113,227,0.10)]
                  sm:p-9
                "
              >
                {/* SUBTLE BLUE ACCENT */}

                <div className="
                  pointer-events-none absolute
                  -right-20 -top-20
                  h-52 w-52 rounded-full
                  bg-blue-500/[0.07]
                  blur-[75px]
                  transition-all duration-700
                  group-hover:bg-blue-400/[0.14]
                " />

                {/* SOLID ICON CONTAINER */}

                <div className="
                  relative flex h-14 w-14
                  items-center justify-center
                  rounded-2xl
                  border border-blue-400/20
                  bg-[#10213A]
                  transition-all duration-500
                  group-hover:border-blue-400/40
                  group-hover:bg-[#142D4C]
                ">
                  <Icon className="
                    h-6 w-6 text-[#2997FF]
                    transition-transform duration-500
                    group-hover:scale-110
                  " />
                </div>

                {/* CARD CONTENT */}

                <div className="relative mt-auto pt-10">

                  <p className="
                    mb-3 text-sm font-medium
                    tracking-wide text-white/45
                  ">
                    {item.label}
                  </p>

                  <p className="
                    break-words
                    text-lg font-semibold
                    leading-snug text-[#F5F5F7]
                    sm:text-xl
                  ">
                    {item.value}
                  </p>

                  <div className="mt-7">

                    {item.href ? (
                      <a
                        href={item.href}
                        aria-label={`${item.action}: ${item.value}`}
                        className="
                          inline-flex items-center gap-2
                          text-sm font-medium
                          text-[#2997FF]
                          transition-all duration-300
                          hover:gap-3
                          hover:text-[#64B5FF]
                        "
                      >
                        {item.action}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="
                        text-sm font-medium text-white/35
                      ">
                        {item.action}
                      </span>
                    )}

                  </div>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* BOTTOM CALL TO ACTION */}

        <motion.div
          className="
            mt-20 flex flex-col
            items-center text-center
          "
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0.2 : 0.8,
            delay: shouldReduceMotion ? 0 : 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="
            mb-6 text-sm text-white/45
          ">
            Have something in mind?
          </p>

          {/* PRIMARY CONTACT BUTTON */}

          <a
            href="mailto:pranavchamoli6@gmail.com"
            className="
              group inline-flex items-center gap-3
              rounded-full
              bg-[#0071E3]
              px-8 py-4
              text-sm font-semibold text-white
              shadow-[0_8px_35px_rgba(0,113,227,0.22)]
              transition-all duration-300
              hover:-translate-y-1
              hover:bg-[#1684F5]
              hover:shadow-[0_12px_40px_rgba(0,113,227,0.35)]
              active:scale-[0.97]
            "
          >
            Let's talk

            <ArrowUpRight className="
              h-4 w-4
              transition-transform duration-300
              group-hover:translate-x-0.5
              group-hover:-translate-y-0.5
            " />
          </a>

          {/* SOCIAL LINKS */}

          <div className="
            mt-12 flex items-center gap-4
          ">
            <span className="
              mr-2 text-xs font-medium
              uppercase tracking-[0.2em]
              text-white/30
            ">
              Find me on
            </span>

            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="
                    flex h-11 w-11
                    items-center justify-center
                    rounded-full
                    border border-white/[0.10]
                    bg-[#0D111A]
                    text-white/55
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-blue-400/35
                    hover:bg-[#10213A]
                    hover:text-[#2997FF]
                  "
                >
                  <Icon size={19} strokeWidth={1.8} />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* CLOSING STATEMENT CAPSULE */}

        <div className="mt-20 flex justify-center">

          <div className="
            inline-flex items-center justify-center
            gap-3
            rounded-full
            border border-white/[0.10]
            bg-[#0D111A]
            px-6 py-4
            shadow-[0_8px_25px_rgba(0,0,0,0.20)]
          ">

            <span className="
              h-2.5 w-2.5 shrink-0
              rounded-full
              bg-[#2997FF]
              shadow-[0_0_14px_rgba(41,151,255,0.85)]
            " />

            <p className="
              text-xs md:text-sm
              font-medium tracking-wide
              text-white/65
            ">
              Always open to meaningful connections.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

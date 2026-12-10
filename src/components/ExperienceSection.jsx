
import {
  Briefcase,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

const experiences = [
  {
    company: "Panacea Infosec Private Limited",
    role: "Intern – Consulting",
    duration: "Jan 2026 – May 2026",
    description:
      "Gained exposure to cybersecurity consulting, compliance processes, and audit-related workflows. Observed and understood project-based consulting practices in a professional corporate environment.",
    skills: [
      "ISO Compliance",
      "Audit Documentation",
      "Risk Assessment",
    ],
  },
];

export const ExperienceSection = () => {
  return (
    <section
      id="experience"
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
          -top-20 left-[15%]
          h-96 w-96 rounded-full
          bg-blue-600/[0.13] blur-[130px]
        "
      />

      <div
        className="
          pointer-events-none absolute
          top-[45%] right-[-10%]
          h-96 w-96 rounded-full
          bg-indigo-500/[0.10] blur-[140px]
        "
      />

      <div
        className="
          pointer-events-none absolute
          bottom-0 left-[30%]
          h-80 w-80 rounded-full
          bg-cyan-500/[0.07] blur-[120px]
        "
      />

      <div className="
        container relative z-10
        mx-auto max-w-6xl
      ">

        {/* SECTION HEADING */}

        <div className="text-center mb-20">

          <span className="
            text-sm font-medium
            tracking-[0.25em] uppercase
            text-[#0071E3]
          ">
            Professional Journey
          </span>

          <h2 className="
            mt-5
            text-4xl md:text-6xl lg:text-7xl
            font-semibold tracking-tight
          ">
            My{" "}
            <span className="text-[#0071E3]">
              Experience.
            </span>
          </h2>

          <p className="
            mt-6 max-w-2xl mx-auto
            text-lg md:text-xl
            text-white/50 leading-relaxed
          ">
            Learning, contributing, and growing through
            real-world professional experiences.
          </p>

        </div>

        {/* EXPERIENCE TIMELINE */}

        <div className="relative max-w-4xl mx-auto">

          {/* TIMELINE LINE */}

          <div className="
            absolute
            left-[21px] md:left-[27px]
            top-8 bottom-8
            w-px
            bg-gradient-to-b
            from-[#2997FF]/80
            via-blue-400/20
            to-transparent
          " />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-16 md:pl-20"
            >

              {/* SOLID TIMELINE ICON */}

              <div className="
                absolute left-0 top-7 z-20
                flex items-center justify-center
                w-11 h-11 md:w-14 md:h-14
                rounded-full
                border border-blue-400/25
                bg-[#10213A]
                shadow-[0_8px_25px_rgba(0,0,0,0.35),0_0_20px_rgba(0,113,227,0.12)]
              ">
                <Briefcase className="
                  w-5 h-5 md:w-6 md:h-6
                  text-[#2997FF]
                " />
              </div>

              {/* SOLID EXPERIENCE CARD */}

              <article className="
                group relative
                overflow-hidden
                p-6 md:p-10
                rounded-[28px]
                border border-white/[0.10]
                bg-[#0D111A]
                shadow-[0_18px_45px_rgba(0,0,0,0.30)]
                transition-all duration-500
                hover:-translate-y-1
                hover:border-blue-400/35
                hover:bg-[#111827]
                hover:shadow-[0_24px_55px_rgba(0,0,0,0.40),0_0_30px_rgba(0,113,227,0.08)]
              ">

                {/* SUBTLE BLUE ACCENT */}

                <div className="
                  pointer-events-none absolute
                  -right-24 -top-24
                  h-72 w-72 rounded-full
                  bg-blue-500/[0.08]
                  blur-[100px]
                  transition-all duration-700
                  group-hover:scale-125
                  group-hover:bg-blue-500/[0.14]
                " />

                <div className="relative z-10">

                  {/* CARD HEADER */}

                  <div className="
                    flex flex-col
                    md:flex-row
                    md:items-start
                    md:justify-between
                    gap-6 mb-8
                  ">

                    <div>

                      <div className="
                        flex items-center gap-2 mb-5
                      ">

                        <ShieldCheck className="
                          w-4 h-4 text-[#2997FF]
                        " />

                        <span className="
                          text-xs uppercase
                          tracking-[0.2em]
                          text-[#2997FF]
                          font-medium
                        ">
                          Professional Experience
                        </span>

                      </div>

                      <h3 className="
                        text-2xl md:text-3xl
                        font-semibold tracking-tight
                        text-white
                      ">
                        {exp.role}
                      </h3>

                      <p className="
                        mt-3 text-base md:text-lg
                        text-white/60
                      ">
                        {exp.company}
                      </p>

                    </div>

                    {/* SOLID DATE BADGE */}

                    <div className="
                      inline-flex items-center gap-2
                      self-start
                      px-4 py-2.5
                      rounded-full
                      border border-white/[0.10]
                      bg-[#171D29]
                      text-sm text-white/75
                      whitespace-nowrap
                    ">

                      <CalendarDays className="
                        w-4 h-4 text-[#2997FF]
                      " />

                      {exp.duration}

                    </div>

                  </div>

                  {/* DIVIDER */}

                  <div className="
                    h-px mb-8
                    bg-white/[0.10]
                  " />

                  {/* EXPERIENCE OVERVIEW */}

                  <div>

                    <h4 className="
                      text-sm font-semibold
                      text-white/85 mb-3
                    ">
                      Overview
                    </h4>

                    <p className="
                      text-sm md:text-base
                      leading-8 text-white/60
                    ">
                      {exp.description}
                    </p>

                  </div>

                  {/* AREAS OF EXPOSURE */}

                  <div className="mt-9">

                    <h4 className="
                      text-sm font-semibold
                      text-white/85 mb-4
                    ">
                      Areas of Exposure
                    </h4>

                    <div className="flex flex-wrap gap-3">

                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="
                            px-4 py-2.5
                            rounded-full
                            border border-blue-400/20
                            bg-[#10213A]
                            text-sm text-[#80BDFF]
                            transition-all duration-300
                            hover:bg-[#142D4C]
                            hover:border-blue-400/40
                            hover:text-white
                          "
                        >
                          {skill}
                        </span>
                      ))}

                    </div>

                  </div>

                </div>

              </article>

            </div>
          ))}

        </div>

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
              font-medium
              tracking-wide
              text-white/65
            ">
              Every experience is an opportunity to grow.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

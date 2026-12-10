import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const ticking = useRef(false);

  // Enable smooth scrolling while preserving the previous setting.
  useEffect(() => {
    const previousScrollBehavior =
      document.documentElement.style.scrollBehavior;

    document.documentElement.style.scrollBehavior = "smooth";

    return () => {
      document.documentElement.style.scrollBehavior =
        previousScrollBehavior;
    };
  }, []);

  // Active section detection
  useEffect(() => {
    const updateActiveSection = () => {
      const activationPoint = window.innerHeight * 0.38;
      let currentSection = "hero";

      navItems.forEach((item) => {
        const section = document.querySelector(item.href);

        if (!section) return;

        if (section.getBoundingClientRect().top <= activationPoint) {
          currentSection = item.href.slice(1);
        }
      });

      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection
      );

      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateActiveSection);
        ticking.current = true;
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* DESKTOP NAVIGATION */}
      <nav
        aria-label="Main navigation"
        className="
          fixed left-0 right-0 top-0 z-[9999]
          hidden sm:flex
          h-14
          items-center justify-center
          bg-black
          border-b border-white/[0.08]
          px-6
        "
      >
        <div className="flex items-center justify-center gap-8 lg:gap-12">
          {navItems.map((item) => {
            const isActive =
              activeSection === item.href.slice(1);

            return (
              <a
                key={item.name}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`
                  relative
                  py-2
                  text-[13px] lg:text-sm
                  font-medium
                  whitespace-nowrap
                  transition-colors duration-300
                  ${
                    isActive
                      ? "text-[#2997FF]"
                      : "text-white/65 hover:text-white"
                  }
                `}
              >
                {item.name}

                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#2997FF]"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <div
        className="
          fixed right-4 z-[9999]
          sm:hidden
        "
        style={{
          top: "calc(16px + env(safe-area-inset-top))",
        }}
      >
        {/* MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsMobileOpen((previous) => !previous)}
          aria-label={
            isMobileOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={isMobileOpen}
          className="
            relative z-20
            flex h-10 w-10
            items-center justify-center
            bg-transparent
            text-white
            transition-transform duration-200
            active:scale-90
          "
        >
          {isMobileOpen ? (
            <X size={25} strokeWidth={1.6} />
          ) : (
            <Menu size={25} strokeWidth={1.6} />
          )}
        </button>

        {/* MOBILE MENU */}
        <div
          className={`
            absolute right-0 top-12
            w-48
            bg-[#111111]
            border border-white/[0.12]
            rounded-xl
            p-2
            shadow-[0_12px_35px_rgba(0,0,0,0.5)]
            transition-all duration-250
            ${
              isMobileOpen
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-2 opacity-0"
            }
          `}
          aria-hidden={!isMobileOpen}
        >
          <div className="flex flex-col">
            {navItems.map((item) => {
              const isActive =
                activeSection === item.href.slice(1);

              return (
                <a
                  key={item.name}
                  href={item.href}
                  tabIndex={isMobileOpen ? 0 : -1}
                  aria-current={isActive ? "location" : undefined}
                  onClick={closeMobileMenu}
                  className={`
                    flex items-center justify-between
                    rounded-lg
                    px-4 py-3
                    text-sm font-medium
                    transition-colors duration-200
                    ${
                      isActive
                        ? "text-[#2997FF]"
                        : "text-white/75 hover:text-white hover:bg-white/[0.06]"
                    }
                  `}
                >
                  {item.name}

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2997FF]" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};
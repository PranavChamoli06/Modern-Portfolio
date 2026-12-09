
import {
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

export const Footer = () => {
  const socialLinks = [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pranav-chamoli-08a335269/",
      icon: Linkedin,
    },
    {
      label: "GitHub",
      href: "https://github.com/PranavChamoli06",
      icon: Github,
    },
    {
      label: "Email",
      href: "mailto:pranavchamoli6@gmail.com",
      icon: Mail,
    },
  ];

  return (
    <footer className="border-t border-black/[0.06] bg-transparent px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6">

        {/* BRAND */}

        <a
          href="#hero"
          className="text-xl font-semibold tracking-tight text-[#FFFFFF]"
        >
          Pranav<span className="text-[#0071E3]">.</span>
        </a>

        {/* SOCIAL LINKS */}

        <div className="flex items-center gap-5">
          {socialLinks.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Email" ? undefined : "_blank"}
                rel={item.label === "Email" ? undefined : "noopener noreferrer"}
                aria-label={item.label}
                title={item.label}
                className="
                  text-[#86868B]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:text-[#0071E3]
                "
              >
                <Icon size={20} strokeWidth={1.8} />
              </a>
            );
          })}
        </div>

        {/* COPYRIGHT */}

        <p className="text-center text-xs text-[#86868B]">
          © {new Date().getFullYear()} Pranav Chamoli. All rights reserved.
        </p>

      </div>
    </footer>
  );
};
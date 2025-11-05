import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";

export default function Contact() {
  const socialLinks = [
    {
      name: "Email",
      href: "mailto:john.doe@example.com",
      icon: FaEnvelope,
      color: "hover:bg-red-500",
    },
    {
      name: "GitHub",
      href: "https://github.com",
      icon: FaGithub,
      color: "hover:bg-gray-800",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: FaLinkedin,
      color: "hover:bg-blue-600",
    },
    {
      name: "Twitter",
      href: "https://twitter.com",
      icon: FaTwitter,
      color: "hover:bg-blue-400",
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-white dark:bg-gray-800">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          Get In Touch
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          Have a project in mind? Let's work together to bring your ideas to
          life.
        </p>
        <div className="flex gap-6 justify-center items-center flex-wrap">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 ${link.color} hover:text-white transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl`}
                aria-label={link.name}
              >
                <Icon className="w-7 h-7" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

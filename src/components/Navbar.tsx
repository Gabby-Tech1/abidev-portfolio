import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Toolkit", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Journey", href: "#education" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Abi Afful, home">
          <span className="wordmark-mark">A</span>
          <span>abi<span className="wordmark-dot">.</span></span>
        </a>
        <div className={`nav-links${open ? " is-open" : ""}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>
            Say hello <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  );
};

export default Navbar;

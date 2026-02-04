// src/components/Navbar.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.jpeg";

/**
 * DUA Hearing Foundation — Navbar (tabs + dropdowns)
 * Brand theme: Blue (#1a66ab) / Red (#d62828) / White
 */

const EQUAL_WIDTH_TABS = false;
const TAB_WIDTH = "w-[132px]";

/* ---------------------------
   IA (top-level)
---------------------------- */
const navItems = [
  { to: "/about", label: "About" },
  { to: "/research", label: "Research", hasDropdown: true },
  { to: "/resources", label: "Hearing", hasDropdown: true },
  { to: "/news", label: "News", hasDropdown: true },
  { to: "/how-to-help", label: "How to Help", hasDropdown: true },
];

/* ---------------------------
   Submenus
---------------------------- */
const researchLinks = [
  { to: "/research", label: "Research Overview" },
  { to: "/research/hearing-restoration", label: "Hearing Restoration" },
  { to: "/research/grants", label: "Research Grants" },
];

const hearingLinks = [
  { to: "/hearing-loss", label: "Hearing Loss" },
  { to: "/hearing-aids", label: "Hearing Aids (Overview)" },
  { to: "/hearing-aids/faq", label: "Hearing Aids FAQ" },
  { to: "/hearing-aids/brands", label: "Hearing Aid Brands" },
  { to: "/hearing-aids/otc", label: "Over‑the‑Counter Aids" },
  { to: "/services", label: "Services" },
  { to: "/audiologist", label: "Meet the Audiologist" },
  { to: "/appointment", label: "Book Appointment" },
  { to: "/contact", label: "Contact" },
];

const newsLinks = [
  { to: "/blog/social-isolation", label: "Social Isolation" },
  { to: "/blog/balance-hearing", label: "Balance & Hearing" },
  { to: "/blog/prevent-hearing-loss", label: "Prevent Hearing Loss" },
  { to: "/blog/tinnitus-memory", label: "Tinnitus & Memory" },
];

const helpLinks = [
  { to: "/donate", label: "Donate" },
  { to: "/subscribe", label: "Subscribe" },
  { to: "/contact", label: "Contact" },
];

/* ---------------------------
   Motion helpers
---------------------------- */
const dropMotion = {
  initial: { opacity: 0, y: 6, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 6, scale: 0.98 },
  transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
};

const itemStagger = {
  initial: { opacity: 0, x: 8 },
  animate: (i = 1) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.04 * i, duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ---------------------------
   Component
---------------------------- */
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // "research" | "hearing" | "news" | "help" | null
  const [hoveredKey, setHoveredKey] = useState(null);
  const dropdownTimeoutRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

  const activeParents = useMemo(() => {
    const p = location.pathname;
    return {
      research: p.startsWith("/research"),
      hearing:
        p.startsWith("/resources") ||
        p.startsWith("/hearing") ||
        p.startsWith("/services") ||
        p.startsWith("/audiologist") ||
        p.startsWith("/appointment") ||
        p.startsWith("/contact"),
      news: p.startsWith("/blog") || p.startsWith("/news"),
      help: p.startsWith("/how-to-help") || p.startsWith("/donate") || p.startsWith("/subscribe"),
    };
  }, [location.pathname]);

  const tabGeometry =
    `relative inline-flex items-center justify-center h-11 px-3 rounded-lg border border-white/10 ` +
    `${EQUAL_WIDTH_TABS ? TAB_WIDTH : ""}`;

  const baseLink = `${tabGeometry} text-sm font-medium transition-colors focus-visible:outline-none focus-ring`;
  const idleLink = "text-white/85 hover:text-white hover:bg-white/10";
  const activeLink = "text-white bg-white/[0.06]";

  const Underline = () => (
    <motion.span
      layoutId="nav-underline"
      className="pointer-events-none absolute left-2 right-2 bottom-0 h-[2px] rounded-full"
      style={{
        background: "linear-gradient(90deg, var(--brand-primary), var(--brand-accent))",
      }}
      transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.2 }}
    />
  );

  const handleEnter = (name) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setOpenDropdown(name);
  };
  const handleLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => setOpenDropdown(null), 120);
  };
  const toggleDropdownClick = (e, name) => {
    e.preventDefault();
    setOpenDropdown((v) => (v === name ? null : name));
  };

  const closeMobile = () => setIsMobileMenuOpen(false);

  const getSubmenu = (topLabel) => {
    const key = topLabel.toLowerCase();
    if (key === "research") return researchLinks;
    if (key === "hearing") return hearingLinks;
    if (key === "news") return newsLinks;
    if (key === "how to help") return helpLinks;
    return [];
  };

  const parentKeyFor = (label) => {
    const k = label.toLowerCase();
    if (k === "research") return "research";
    if (k === "hearing") return "hearing";
    if (k === "news") return "news";
    if (k === "how to help") return "help";
    return null;
  };

  return (
    <header className="w-full fixed top-0 left-0 z-50">
      {/* Soft background glow — brand blue & red */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          height: 120,
          background:
            "radial-gradient(1200px 140px at 10% 0%, rgba(214,40,40,0.18) 0%, transparent 70%), radial-gradient(1200px 140px at 90% 0%, rgba(26,102,171,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* Glass header */}
      <div className="border-b border-white/10 bg-slate-950/65 backdrop-blur supports-[backdrop-filter]:bg-slate-950/55">
        <div className="container-padded">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-3 shrink-0" onClick={() => setOpenDropdown(null)}>
              <img
                src={logo}
                alt="DUA Hearing Foundation logo"
                className="block h-10 w-auto object-contain shrink-0 rounded-md ring-1 ring-white/10 bg-transparent"
                loading="eager"
                decoding="async"
                width={160}
                height={40}
              />
              <div className="leading-tight">
                <span className="block text-lg md:text-xl font-extrabold text-white tracking-tight">
                  DUA Hearing Foundation
                </span>
                <span className="block text-xs sm:text-sm text-slate-300">
                  Research. Education. Prevention.
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-3">
              <nav className="relative flex items-center gap-2">
                {navItems.map((item) => {
                  if (item.hasDropdown) {
                    const parentKey = parentKeyFor(item.label);
                    const isOpen = openDropdown === parentKey;
                    const isActive = activeParents[parentKey];
                    const links = getSubmenu(item.label);
                    const dropdownId = `${parentKey}-menu`;

                    return (
                      <div
                        key={item.to}
                        className="relative"
                        onMouseEnter={() => handleEnter(parentKey)}
                        onMouseLeave={handleLeave}
                        onFocus={() => handleEnter(parentKey)}
                        onBlur={handleLeave}
                      >
                        <NavLink
                          to={item.to}
                          className={`${baseLink} ${isActive ? activeLink : idleLink} flex items-center gap-1`}
                          aria-haspopup="menu"
                          aria-expanded={isOpen}
                          aria-controls={dropdownId}
                          onMouseEnter={() => setHoveredKey(item.to)}
                          onMouseLeave={() => setHoveredKey(null)}
                          onClick={(e) => toggleDropdownClick(e, parentKey)}
                        >
                          <span className="truncate text-center">{item.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                          <AnimatePresence>
                            {(hoveredKey === item.to || isActive) && <Underline />}
                          </AnimatePresence>
                        </NavLink>

                        {/* Dropdown */}
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              {...dropMotion}
                              id={dropdownId}
                              role="menu"
                              className="absolute top-full left-0 mt-2 min-w-[280px] rounded-xl border border-white/10 bg-slate-950/95 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] z-[60] overflow-hidden"
                            >
                              <div className="h-[2px] w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />
                              <div className="p-2">
                                {links.map((link, idx) => (
                                  <motion.div
                                    key={link.to}
                                    custom={idx + 1}
                                    variants={itemStagger}
                                    initial="initial"
                                    animate="animate"
                                  >
                                    <Link
                                      to={link.to}
                                      className="block px-4 py-3 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
                                      onClick={() => setOpenDropdown(null)}
                                    >
                                      {link.label}
                                    </Link>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  // Simple tab
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `${baseLink} ${isActive ? activeLink : idleLink}`
                      }
                      onMouseEnter={() => setHoveredKey(item.to)}
                      onMouseLeave={() => setHoveredKey(null)}
                    >
                      <span className="truncate text-center">{item.label}</span>
                      <AnimatePresence>
                        {(hoveredKey === item.to || location.pathname.startsWith(item.to)) && (
                          <Underline />
                        )}
                      </AnimatePresence>
                    </NavLink>
                  );
                })}
              </nav>

              {/* Right CTAs — consistent with theme */}
              <div className="flex items-center gap-2 ml-1">
                <NavLink to="/subscribe" className="btn-outline-brand focus-ring">
                  Subscribe
                </NavLink>

                <NavLink
                  to="/donate"
                  className="btn-accent focus-ring"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-accent) 100%)",
                    boxShadow:
                      "0 6px 24px -6px rgba(26,102,171,0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
                  }}
                >
                  Donate
                </NavLink>
              </div>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 text-white/90 hover:text-white rounded-md hover:bg-white/10 transition"
              aria-label="Toggle navigation"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Drawer + Overlay */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <>
                <motion.div
                  className="fixed inset-0 bg-black/50 backdrop-blur-[1px] z-40"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                />
                <motion.aside
                  className="fixed right-0 top-0 bottom-0 w-[88%] max-w-sm bg-slate-950/95 border-l border-white/10 z-50"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="h-20 flex items-center justify-between px-4 border-b border-white/10">
                    <Link to="/" onClick={closeMobile} className="flex items-center gap-2">
                      <img
                        src={logo}
                        alt="DUA Hearing Foundation logo"
                        className="block h-9 w-auto object-contain shrink-0 rounded-md ring-1 ring-white/10"
                        loading="eager"
                        decoding="async"
                        width={144}
                        height={36}
                      />
                      <span className="font-bold text-white">DUA Hearing Foundation</span>
                    </Link>
                    <button
                      onClick={closeMobile}
                      className="p-2 text-white/90 hover:text-white rounded-md hover:bg-white/10 transition"
                      aria-label="Close menu"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <nav className="px-3 py-4 overflow-y-auto">
                    <MobileItem to="/about" label="About" onClick={closeMobile} index={1} />

                    <MobileCollapsible title="Research" index={2}>
                      {researchLinks.map((l, idx) => (
                        <MobileSubItem key={l.to} to={l.to} label={l.label} onClick={closeMobile} index={idx + 1} />
                      ))}
                    </MobileCollapsible>

                    <MobileCollapsible title="Hearing" index={3}>
                      {hearingLinks.map((l, idx) => (
                        <MobileSubItem key={l.to} to={l.to} label={l.label} onClick={closeMobile} index={idx + 1} />
                      ))}
                    </MobileCollapsible>

                    <MobileCollapsible title="News" index={4}>
                      {newsLinks.map((l, idx) => (
                        <MobileSubItem key={l.to} to={l.to} label={l.label} onClick={closeMobile} index={idx + 1} />
                      ))}
                    </MobileCollapsible>

                    <MobileCollapsible title="How to Help" index={5}>
                      {helpLinks.map((l, idx) => (
                        <MobileSubItem key={l.to} to={l.to} label={l.label} onClick={closeMobile} index={idx + 1} />
                      ))}
                    </MobileCollapsible>

                    {/* Actions */}
                    <motion.div
                      className="mt-5 grid gap-2"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.18 } }}
                    >
                      <Link to="/donate" onClick={closeMobile} className="btn-accent focus-ring justify-center">
                        Donate
                      </Link>

                      <Link to="/subscribe" onClick={closeMobile} className="btn-outline-brand focus-ring justify-center">
                        Subscribe
                      </Link>
                    </motion.div>
                  </nav>
                </motion.aside>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------
   Mobile helpers
---------------------------- */
function MobileItem({ to, label, onClick, index }) {
  return (
    <motion.div custom={index} variants={itemStagger} initial="initial" animate="animate">
      <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
          `block px-3 py-3 rounded-lg ${
            isActive ? "text-white bg-white/10" : "text-white/85 hover:text-white hover:bg-white/10"
          }`
        }
      >
        {label}
      </NavLink>
    </motion.div>
  );
}

function MobileSubItem({ to, label, onClick, index }) {
  return (
    <motion.div custom={index} variants={itemStagger} initial="initial" animate="animate">
      <Link
        to={to}
        onClick={onClick}
        className="block px-3 py-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10"
      >
        {label}
      </Link>
    </motion.div>
  );
}

function MobileCollapsible({ title, children, index }) {
  return (
    <motion.details
      className="group"
      custom={index}
      variants={itemStagger}
      initial="initial"
      animate="animate"
    >
      <summary className="px-3 py-3 rounded-lg text-white/85 hover:text-white hover:bg-white/10 cursor-pointer list-none flex items-center justify-between">
        <span>{title}</span>
        <ChevronDown className="w-4 h-4 transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="ml-1 mt-1 space-y-1">{children}</div>
    </motion.details>
  );
}
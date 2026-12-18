"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { whatsappUrl } from "@/data/products";

type Theme = "light" | "dark";
const themeChangeEvent = "zoi-theme-change";

function getThemeSnapshot(): Theme {
  const savedTheme = window.localStorage.getItem("zoi-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribeToTheme(onChange: () => void) {
  const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", onChange);
  window.addEventListener(themeChangeEvent, onChange);
  colorScheme.addEventListener("change", onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
    colorScheme.removeEventListener("change", onChange);
  };
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

const links = [
  { label: "Manfaat", href: "#manfaat" },
  { label: "Kandungan", href: "#kandungan" },
  { label: "Katalog Paket", href: "#katalog" },
  { label: "Cara Penyajian", href: "#penyajian" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("zoi-theme", nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(new Event(themeChangeEvent));
  };

  return (
    <header className="site-header">
      <div className="announcement">
        <span>Ritual hangat dari bahan pilihan, untuk menemani harimu.</span>
      </div>
      <nav className="navbar" aria-label="Navigasi utama">
        <a
          href="#beranda"
          className="brand navbar-brand"
          aria-label="Zoi — beranda"
          onClick={() => setMenuOpen(false)}
        >
          <strong>zoi</strong>
        </a>
        <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="mobile-contact" href={whatsappUrl} target="_blank" rel="noreferrer">
            Tanya via WhatsApp
          </a>
        </div>
        <div className="nav-actions">
          <button
            aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            aria-pressed={theme === "dark"}
            className="theme-toggle"
            onClick={toggleTheme}
            title={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            type="button"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="button button-dark nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
            Tanya via WhatsApp
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  );
}

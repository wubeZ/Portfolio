"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { BiMenuAltRight } from "react-icons/bi";
import { useActiveSection } from "../hooks/useActiveSection";
import { useClickOutside } from "../hooks/useClickOutside";
import ShortcutHint from "./ShortcutHint";
import ThemeToggle from "../theme/ThemeToggle";
import { BOOKING_URL } from "@/lib/socials";

const menuItems = [
  { id: "projects", label: "Work" },
  { id: "reviews", label: "Reviews" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
const sectionIds = menuItems.map((item) => item.id);

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const activeSection = useActiveSection(sectionIds);

  const closeMenu = useCallback(() => setOpenMenu(false), []);
  useClickOutside(wrapperRef, closeMenu);

  useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openMenu, closeMenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div
        ref={wrapperRef}
        className="container-page flex h-16 items-center justify-between"
      >
        <Link
          href="/#main"
          className="-my-2 py-2.5 text-base font-semibold tracking-[-0.01em] transition-colors hover:text-muted"
        >
          Wubshet Zeleke
        </Link>

        <div className="flex items-center gap-1 sm:gap-3">
          <nav aria-label="Main" className="order-last sm:order-none sm:mr-5">
            <ul className="hidden items-center gap-7 text-[0.9375rem] md:gap-10 text-muted sm:flex">
              {menuItems.map(({ id, label }) => {
                const current = activeSection === id;
                return (
                  <li key={id}>
                    <Link
                      href={`/#${id}`}
                      aria-current={current ? "location" : undefined}
                      className={`relative py-2 transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:rounded-full after:bg-accent after:transition-transform ${
                        current
                          ? "text-ink after:scale-x-100"
                          : "hover:text-ink after:scale-x-0"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => setOpenMenu((open) => !open)}
              aria-expanded={openMenu}
              aria-controls="mobile-menu"
              aria-label={openMenu ? "Close menu" : "Open menu"}
              className="hit-area -mr-2 p-2 text-2xl text-ink sm:hidden"
            >
              {openMenu ? <AiOutlineClose /> : <BiMenuAltRight />}
            </button>

            {openMenu && (
              <div
                aria-hidden
                onClick={closeMenu}
                className="absolute inset-x-0 top-16 h-dvh bg-canvas/70 backdrop-blur-sm sm:hidden"
              />
            )}
            {openMenu && (
              <ul
                id="mobile-menu"
                className="absolute inset-x-0 top-16 flex flex-col border-b border-line bg-canvas px-6 py-2 sm:hidden"
              >
                {menuItems.map(({ id, label }) => (
                  <li key={id}>
                    <Link
                      href={`/#${id}`}
                      onClick={closeMenu}
                      aria-current={
                        activeSection === id ? "location" : undefined
                      }
                      className={`block py-3 text-lg ${
                        activeSection === id ? "text-accent" : "text-ink"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </nav>
          <ShortcutHint />
          <ThemeToggle />
          {/* The main action stays one click away. Hidden below 360px, where it
              doesn't fit next to the name; the hero's button is just below. */}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hit-area ml-1 hidden whitespace-nowrap rounded-md bg-ink px-3 py-1.5 text-sm font-semibold text-canvas transition-colors hover:bg-ink/85 min-[360px]:inline-block sm:ml-0"
          >
            Book a call
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

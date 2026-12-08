
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowRight, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { site } from "../../../../data";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const pathname = usePathname();
  const { site: brand, nav } = site.header;

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenSubmenu(null);
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenSubmenu(null);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white shadow-sm">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label={`${brand.siteName} home`} className="flex shrink-0 items-center">
          <Image src={brand.logo.light} alt={`${brand.siteName} - ${brand.tagline}`} width={455} height={117} className="h-10 w-auto object-contain sm:h-11" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => {
            const active = isActive(item.href);

            return (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative flex items-center gap-2 py-7 text-base font-semibold transition-colors ${active ? "text-orange-500" : "text-[#173c69] hover:text-orange-500"}`}
                >
                  {item.label}
                  {item.children && <FiChevronDown aria-hidden="true" size={14} />}
                  <span className={`absolute bottom-4 left-0 h-0.5 rounded-full bg-orange-500 transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
                </Link>

                {item.children && (
                  <div className="invisible absolute left-0 top-full min-w-56 -translate-y-1 rounded-xl border border-slate-100 bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    {item.children.map((child) => {
                      const childActive = isActive(child.href);

                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          aria-current={childActive ? "page" : undefined}
                          className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${childActive ? "bg-orange-50 text-orange-600" : "text-slate-700 hover:bg-orange-50 hover:text-orange-600"}`}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <Link
          href={brand.ctaButton.href}
          className="hidden items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600 lg:inline-flex"
        >
          {brand.ctaButton.label}
          <FiArrowRight aria-hidden="true" />
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-[#173c69] transition hover:border-orange-300 hover:text-orange-600 lg:hidden"
        >
          {menuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
        </button>
      </div>

      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 bg-slate-950/45 transition-opacity duration-300 lg:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`}
        onClick={closeMenu}
      >
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          inert={!menuOpen}
          className={`absolute inset-y-0 left-0 flex w-[min(21rem,86vw)] flex-col overflow-y-auto bg-white px-6 pb-8 pt-5 shadow-2xl transition-transform duration-300 ease-out ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mb-0 flex  items-center justify-between">
            <Link href="/" onClick={closeMenu} aria-label={`${brand.siteName} home`}>
              <Image src={brand.logo.light} alt={`${brand.siteName} - ${brand.tagline}`} width={455} height={117} className="h-10 w-auto object-contain" />
            </Link>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[#173c69]"
            >
              <FiX size={21} />
            </button>
          </div>

          <div className="flex flex-col">
            {nav.map((item) => {
              const active = isActive(item.href);
              const submenuOpen = openSubmenu === item.href;

              return (
                <div key={item.href} className="border-b border-slate-100">
                  <div className="flex min-h-14 items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`flex flex-1 items-center self-stretch text-lg font-semibold transition-colors ${active ? "text-orange-500" : "text-[#173c69] hover:text-orange-500"}`}
                    >
                      {item.label}
                    </Link>

                    {item.children && (
                      <button
                        type="button"
                        aria-label={`${submenuOpen ? "Close" : "Open"} ${item.label} submenu`}
                        aria-expanded={submenuOpen}
                        onClick={() => setOpenSubmenu(submenuOpen ? null : item.href)}
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors ${active ? "text-orange-500" : "text-[#173c69] hover:bg-orange-50 hover:text-orange-500"}`}
                      >
                        <FiChevronDown size={19} className={`transition-transform duration-300 ${submenuOpen ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>

                  {item.children && (
                    <div className={`grid transition-all duration-300 ease-in-out ${submenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div className="grid gap-1 pb-4 pl-4">
                          {item.children.map((child) => {
                            const childActive = isActive(child.href);

                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={closeMenu}
                                aria-current={childActive ? "page" : undefined}
                                className={`rounded-md py-2 text-base transition-colors ${childActive ? "font-semibold text-orange-600" : "text-slate-600 hover:text-orange-600"}`}
                              >
                                {child.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <Link
            href={brand.ctaButton.href}
            onClick={closeMenu}
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange-500 px-5 text-base font-bold text-white transition-colors hover:bg-orange-600"
          >
            {brand.ctaButton.label}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

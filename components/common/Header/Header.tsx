"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Clock, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import type { HeaderData, NavItem } from "@/types/section";

const isActive = (pathname: string, url: string) => (url === "/" ? pathname === "/" : pathname === url || pathname.startsWith(`${url}/`));


const makeItemActive = (pathname: string, navigation: NavItem[]) => {
  const direct = navigation.some((i) => i.url !== "/" && isActive(pathname, i.url));
  return (item: NavItem) =>
    isActive(pathname, item.url) || (!direct && !!item.children?.some((c) => c.url !== "/" && isActive(pathname, c.url)));
};

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const isItemActive = makeItemActive(pathname, data.navigation);
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes (state reset during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const solid = scrolled || !isHome;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Utility bar */}
        <div className={`hidden overflow-hidden bg-wine-deep text-white/70 transition-all duration-500 lg:block ${scrolled ? "max-h-0" : "max-h-10"}`}>
          <div className="container-site flex h-10 items-center justify-between text-xs">
            <p className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {data.topBar.notice}
            </p>
            <div className="flex items-center gap-6">
              <a href={`tel:${data.topBar.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-gold-light">
                <Phone className="h-3.5 w-3.5" /> {data.topBar.phone}
              </a>
              <a href={`mailto:${data.topBar.email}`} className="flex items-center gap-2 hover:text-gold-light">
                <Mail className="h-3.5 w-3.5" /> {data.topBar.email}
              </a>
              <span className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" /> {data.topBar.hours}
              </span>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className={`transition-all duration-500 ${solid ? "bg-wine/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md" : "bg-transparent"}`}>
          <div className={`container-site flex items-center justify-between gap-6 transition-all duration-500 ${scrolled ? "h-[72px]" : "h-[72px] lg:h-[84px]"}`}>
            <Link href="/" aria-label="LexJustishome" className="relative shrink-0 left-[-2%]">
              <Image src={data.logo} alt={data.logoAlt} width={2170} height={823} priority className="h-11 w-auto lg:h-18" />
            </Link>

            <nav aria-label="Main" className="hidden h-full items-center xl:flex">
              <ul className="flex h-full items-center gap-1">
                {data.navigation.map((item) => {
                  const active = isItemActive(item);
                  const hasChildren = !!item.children?.length;
                  const open = openMenu === item.label;
                  return (
                    <li
                      key={item.label}
                      className={`h-full ${item.mega ? "" : "relative"}`}
                      onMouseEnter={() => hasChildren && setOpenMenu(item.label)}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <div className="flex h-full items-center">
                        <Link
                          href={item.url}
                          aria-current={isActive(pathname, item.url) && pathname === item.url ? "page" : undefined}
                          className={`relative flex h-full items-center px-3 text-[0.9rem] font-medium transition-colors ${active ? "text-gold-light" : "text-white/85 hover:text-white"}`}
                        >
                          {item.label}
                          <span className={`absolute inset-x-3 bottom-5 h-px origin-left bg-gold transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`} />
                        </Link>
                        {hasChildren && (
                          <button
                            type="button"
                            aria-label={`Toggle ${item.label} menu`}
                            aria-expanded={open}
                            onClick={() => setOpenMenu(open ? null : item.label)}
                            className="-ml-2 p-1 text-white/70 hover:text-white"
                          >
                            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                          </button>
                        )}
                      </div>

                      <AnimatePresence>
                        {hasChildren && open && (
                          <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className={item.mega ? "absolute inset-x-0 top-full" : "absolute top-full left-0 w-80"}
                          >
                            {item.mega ? (
                              <div className="container-site">
                                <div className="grid grid-cols-[1fr_320px] overflow-hidden bg-cream shadow-2xl">
                                  <ul className="grid grid-cols-3 gap-1 p-6">
                                    {item.children!.map((child) => (
                                      <li key={child.url}>
                                        <Link
                                          href={child.url}
                                          className={`group flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-white ${isActive(pathname, child.url) && child.url !== item.url ? "bg-white text-gold" : "text-wine"}`}
                                        >
                                          <span className="flex h-9 w-9 items-center justify-center border border-wine/10 text-gold transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-white">
                                            <Icon name={child.icon ?? "Scale"} className="h-4 w-4" />
                                          </span>
                                          <span className="text-sm font-medium">{child.label}</span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                  {item.feature && (
                                    <Link href={item.feature.link.url} className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden p-7 text-white">
                                      <Image src={item.feature.image} alt="" fill sizes="320px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                      <span className="absolute inset-0 bg-gradient-to-t from-wine via-wine/60 to-transparent" />
                                      <span className="relative font-serif text-2xl leading-tight">{item.feature.title}</span>
                                      <span className="relative mt-2 text-sm text-white/75">{item.feature.text}</span>
                                      <span className="relative mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-light">
                                        {item.feature.link.label} <ArrowUpRight className="h-4 w-4" />
                                      </span>
                                    </Link>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <ul className="border-t-2 border-gold bg-cream p-3 shadow-2xl">
                                {item.children!.map((child) => (
                                  <li key={child.url + child.label}>
                                    <Link href={child.url} className={`group flex gap-4 p-3 transition-colors hover:bg-white ${pathname === child.url ? "bg-white" : ""}`}>
                                      <Icon name={child.icon ?? "Scale"} className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                                      <span>
                                        <span className={`block text-sm font-semibold ${pathname === child.url ? "text-gold" : "text-wine"}`}>{child.label}</span>
                                        {child.description && <span className="mt-0.5 block text-xs text-muted">{child.description}</span>}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <Link href={data.cta.url} className="group hidden items-center gap-2 bg-gold px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gold-dark sm:inline-flex">
                {data.cta.label}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <button type="button" onClick={() => setMobileOpen(true)} aria-label={data.menuLabel} aria-expanded={mobileOpen} className="flex h-11 w-11 items-center justify-center border border-white/25 text-white xl:hidden">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer so inner pages start below the fixed header */}
      {!isHome && <div aria-hidden="true" className="h-[72px] bg-wine lg:h-[124px]" />}

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="fixed inset-0 z-[60] bg-wine-deep/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-xl flex-col overflow-y-auto bg-wine text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <Image src={data.logo} alt={data.logoAlt} width={2170} height={723} className="h-16 left-[-4%] relative w-auto" />
                <button type="button" onClick={() => setMobileOpen(false)} aria-label={data.closeLabel} className="flex h-11 w-11 items-center justify-center border border-white/20">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 px-6 py-6">
                <ul className="divide-y divide-white/10">
                  {data.navigation.map((item, i) => {
                    const active = isItemActive(item);
                    const expanded = mobileSub === item.label;
                    return (
                      <motion.li key={item.label} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                        <div className="flex items-center justify-between">
                          <Link href={item.url} className={`block py-4 font-serif text-lg ${active ? "text-gold-light italic" : "text-white"}`}>
                            {item.label}
                          </Link>
                          {item.children && (
                            <button type="button" aria-label={`Expand ${item.label}`} aria-expanded={expanded} onClick={() => setMobileSub(expanded ? null : item.label)} className="flex h-10 w-10 items-center justify-center text-white/70">
                              <ChevronDown className={`h-5 w-5 transition-transform ${expanded ? "rotate-180" : ""}`} />
                            </button>
                          )}
                        </div>
                        <AnimatePresence initial={false}>
                          {item.children && expanded && (
                            <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                              {item.children.map((child) => (
                                <li key={child.url + child.label}>
                                  <Link href={child.url} className={`flex items-center gap-3 py-2.5 pl-2 text-base ${pathname === child.url ? "text-gold-light" : "text-white/70"}`}>
                                    <Icon name={child.icon ?? "Scale"} className="h-4 w-4 text-gold" />
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                              <li className="h-3" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>
              <div className="border-t border-white/10 px-6 py-8">
                <p className="eyebrow">{data.mobileContactTitle}</p>
                <a href={`tel:${data.topBar.phone.replace(/[^+\d]/g, "")}`} className="mt-4 block font-serif text-2xl">
                  {data.topBar.phone}
                </a>
                <a href={`mailto:${data.topBar.email}`} className="mt-1 block text-sm text-white/60">
                  {data.topBar.email}
                </a>
                <Link href={data.cta.url} className="mt-6 flex items-center justify-center gap-2 bg-gold px-6 py-4 text-sm font-semibold">
                  {data.cta.label} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

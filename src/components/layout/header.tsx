"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon, Instagram, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { instagramLink, phoneLink } from "@/lib/utils";
import { getLogoUrl } from "@/lib/cloudinary-assets";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/gallery", label: "Gallery" },
  { href: "/locate-us", label: "Locate Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [logo, setLogo] = useState(getLogoUrl());
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    fetch("/api/public/settings").then((r) => r.json()).then((d) => { if (d.logoUrl) setLogo(d.logoUrl); });
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-sky-600 shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src={logo} alt="Education Hub Chhattisgarh" width={52} height={52} className="rounded-lg bg-white p-0.5 object-contain" unoptimized />
          <div className="hidden sm:block text-white">
            <div className="font-bold text-lg leading-tight">Education Hub Chhattisgarh</div>
            <div className="text-xs text-sky-100">Your Gateway to Academic Success</div>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="px-3 py-2 text-white hover:bg-sky-700 rounded-lg text-sm font-medium transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <a href={instagramLink()} target="_blank" rel="noopener noreferrer" className="p-2 text-white hover:bg-sky-700 rounded-lg"><Instagram size={20} /></a>
          <a href={phoneLink()} className="p-2 text-white hover:bg-sky-700 rounded-lg"><Phone size={20} /></a>
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="p-2 text-white hover:bg-sky-700 rounded-lg">
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link href="/apply"><Button size="sm" className="bg-white text-sky-700 hover:bg-sky-50">Apply Now</Button></Link>
        </div>
        <button className="lg:hidden text-white" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="lg:hidden bg-sky-700 px-4 pb-4">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block py-2 text-white hover:text-sky-200">{item.label}</Link>
          ))}
          <Link href="/apply" onClick={() => setOpen(false)} className="block mt-2"><Button className="w-full bg-white text-sky-700">Apply Now</Button></Link>
        </div>
      )}
    </header>
  );
}

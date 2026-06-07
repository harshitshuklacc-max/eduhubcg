import Link from "next/link";
import Image from "next/image";
import { Instagram, Phone, MapPin } from "lucide-react";
import { instagramLink, phoneLink, WHATSAPP, INSTAGRAM } from "@/lib/utils";
import { getLogoUrl } from "@/lib/cloudinary-assets";

export function Footer() {
  return (
    <footer className="gradient-sky text-white">
      <div className="container mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src={getLogoUrl()} alt="Logo" width={56} height={56} className="rounded-lg bg-white p-0.5 object-contain" unoptimized />
            <div>
              <div className="font-bold text-lg">Education Hub Chhattisgarh</div>
              <div className="text-sky-100 text-sm">Your Gateway to Academic Success</div>
            </div>
          </div>
          <p className="text-sky-100 text-sm">Premier coaching institute across Bilaspur, Korba & Janjgir for academic excellence.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <div className="space-y-2 text-sm text-sky-100">
            {["/", "/about", "/courses", "/gallery", "/locate-us", "/contact", "/apply"].map((href) => (
              <Link key={href} href={href} className="block hover:text-white capitalize">{href === "/" ? "Home" : href.slice(1).replace("-", " ")}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <div className="space-y-2 text-sm text-sky-100">
            <a href={phoneLink()} className="flex items-center gap-2 hover:text-white"><Phone size={16} /> +91 {WHATSAPP}</a>
            <a href={instagramLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white"><Instagram size={16} /> @{INSTAGRAM}</a>
            <p className="flex items-center gap-2"><MapPin size={16} /> Chhattisgarh, India</p>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-4">Branches</h4>
          <ul className="text-sm text-sky-100 space-y-1">
            <li>Mangla Chowk, Bilaspur</li>
            <li>Sarkanda, Bilaspur</li>
            <li>Janjgir</li>
            <li>Korba</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-sky-500 text-center py-4 text-sm text-sky-100">
        © {new Date().getFullYear()} Education Hub Chhattisgarh. All rights reserved.
      </div>
    </footer>
  );
}

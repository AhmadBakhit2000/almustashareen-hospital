import Image from "next/image";
import { Phone, Globe } from "lucide-react";
import { content, HOSPITAL_INFO } from "../data";

type Lang = "ar" | "en";
type ContentData = (typeof content)["ar"];

interface HeaderProps {
  t: ContentData;
  lang: Lang;
  onToggleLang: () => void;
}

export default function Header({ t, lang, onToggleLang }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-2">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <Image
            src="/logo.png"
            alt="Logo"
            width={48}
            height={48}
            priority
            className="w-12 h-12 rounded-xl object-contain bg-white border border-slate-100 p-1 shrink-0"
          />
          <div>
            <h1 className="font-bold text-base md:text-lg text-(--primary-dark) leading-tight">
              {t.hospitalName}
            </h1>
            <p className="text-xs text-slate-500">{t.subTitle}</p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <a href="#departments" className="hover:text-(--primary) transition">
            {t.nav.departments}
          </a>
          <a href="#booking" className="hover:text-(--primary) transition">
            {t.nav.booking}
          </a>
          <a href="#contact" className="hover:text-(--primary) transition">
            {t.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs md:text-sm font-bold px-3 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
          >
            <Globe className="w-4 h-4 text-(--primary)" />
            <span>{lang === "ar" ? "EN" : "عربي"}</span>
          </button>
          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
            className="bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-bold px-3.5 py-2 rounded-lg flex items-center gap-1.5 shadow-sm"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">{t.nav.emergency}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

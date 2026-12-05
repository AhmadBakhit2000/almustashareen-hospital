import { Calendar, PhoneCall } from "lucide-react";
import { content, HOSPITAL_INFO } from "../data";

type ContentData = (typeof content)["ar"];

interface HeroSectionProps {
  t: ContentData;
}

export default function HeroSection({ t }: HeroSectionProps) {
  return (
    <section className="bg-linear-to-b from-sky-50 to-white py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <span className="inline-block bg-sky-100 text-(--primary-dark) text-xs md:text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
          {t.hero.badge}
        </span>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
          {t.hero.title}
        </h1>

        <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
          {t.hero.desc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#booking"
            className="w-full sm:w-auto bg-(--primary) hover:bg-(--primary-dark) text-white font-semibold px-8 py-4 rounded-xl shadow-md transition flex items-center justify-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            <span>{t.hero.ctaPrimary}</span>
          </a>
          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
            className="w-full sm:w-auto bg-white hover:bg-red-50 text-red-600 border-2 border-red-200 font-semibold px-8 py-4 rounded-xl transition flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-5 h-5" />
            <span>{t.hero.ctaSecondary}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

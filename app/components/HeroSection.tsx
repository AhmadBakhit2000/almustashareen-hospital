import Image from "next/image";
import {
  Calendar,
  PhoneCall,
  Clock,
  Award,
  Microscope,
  BedDouble,
} from "lucide-react";
import { content } from "../data";

type ContentData = (typeof content)["ar"];

interface HeroSectionProps {
  t: ContentData;
}

export default function HeroSection({ t }: HeroSectionProps) {
  const featureIcons = [
    <Clock key="clock" className="w-5 h-5 text-(--primary)" />,
    <Award key="award" className="w-5 h-5 text-(--primary)" />,
    <Microscope key="lab" className="w-5 h-5 text-(--primary)" />,
    <BedDouble key="vip" className="w-5 h-5 text-(--primary)" />,
  ];

  return (
    <section className="bg-linear-to-b from-sky-50 via-white to-slate-50 py-14 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* القسم النصي */}
          <div className="text-center md:text-start">
            <span className="inline-block bg-sky-100 text-(--primary-dark) text-xs md:text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              {t.hero.badge}
            </span>

            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-5">
              {t.hero.title}
            </h1>

            <p className="text-slate-600 text-base md:text-lg mb-8 leading-relaxed">
              {t.hero.desc}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <a
                href="#booking"
                className="w-full sm:w-auto bg-(--primary) hover:bg-(--primary-dark) text-white font-semibold px-7 py-3.5 rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                <span>{t.hero.ctaPrimary}</span>
              </a>
              <a
                href="#departments"
                className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold px-7 py-3.5 rounded-xl transition flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-5 h-5 text-(--primary)" />
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>
          </div>

          {/* صورة مبنى المستشفى */}
          <div className="relative">
            <div className="relative h-75 md:h-100 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-200">
              <Image
                src="/hospital.png"
                alt={t.hospitalName}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

                {/* شريط المميزات */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {t.features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3 shadow-xs hover:border-sky-300 transition"
            >
              <div className="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center shrink-0">
                {featureIcons[idx]}
              </div>
              <div className="min-w-0">
                <h2 className="font-bold text-slate-900 text-sm truncate">
                  {feat.title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 truncate">
                  {feat.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

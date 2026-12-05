import Image from "next/image";
import { Clock, Stethoscope, Activity, BedDouble } from "lucide-react";
import { content } from "../data";

type ContentData = (typeof content)["ar"];

export default function HeroSection({ t }: { t: ContentData }) {
  const featureIcons = [Clock, Stethoscope, Activity, BedDouble];

  return (
    <>
      <section className="bg-linear-to-b from-sky-50 to-white py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6 text-center md:text-start">
            <span className="inline-block bg-white border border-sky-100 text-(--primary) text-xs md:text-sm font-bold px-4 py-1.5 rounded-full shadow-xs">
              {t.hero.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-(--primary-dark) leading-snug">
              {t.hero.title}
            </h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              {t.hero.desc}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
              <a
                href="#booking"
                className="bg-(--primary) hover:bg-(--primary-dark) text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#departments"
                className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-bold px-8 py-3.5 rounded-xl transition"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="relative">
            <Image
              src="/hospital1.png"
              alt="مبنى مستشفى الاستشاريين التخصصي بالدويم"
              width={800}
              height={600}
              priority
              className="w-full h-72 md:h-96 object-cover rounded-2xl shadow-lg border-4 border-white"
            />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 -mt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          {featureIcons.map((Icon, i) => (
            <div key={i} className="flex items-center gap-3">
              <Icon className="w-8 h-8 text-(--primary) shrink-0" />
              <div>
                <p className="font-bold text-slate-900 text-sm md:text-base">
                  {t.features[i].title}
                </p>
                <p className="text-xs text-slate-500">{t.features[i].sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

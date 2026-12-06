import {
  Phone,
  Calendar,
  MapPin,
  MessageCircle,
  HeartPulse,
  Clock,
} from "lucide-react";
import { content, HOSPITAL_INFO } from "../data";

type Lang = "ar" | "en";
type ContentData = (typeof content)["ar"];

interface FooterAndMobileBarProps {
  t: ContentData;
  lang: Lang;
}

export default function FooterAndMobileBar({
  t,
  lang,
}: FooterAndMobileBarProps) {
  const cleanWhatsapp = HOSPITAL_INFO.whatsapp.replace(/\D/g, "");
  const whatsappUrl = `https://whatsapp.com${cleanWhatsapp}`;


  return (
    <>
      <footer
        id="contact"
        className="bg-(--primary-dark) text-white/90 pt-14 pb-8 px-4 text-sm mt-auto"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/15 text-start">
            {/* العمود الأول: عن المستشفى والموقع */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-white">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <HeartPulse className="w-5 h-5 text-sky-300" />
                </div>
                <div>
                  <h4 className="font-bold text-base leading-tight">
                    {t.hospitalName}
                  </h4>
                  <span className="text-xs text-sky-200">{t.subTitle}</span>
                </div>
              </div>

              <p className="text-white/75 text-xs leading-relaxed">
                {t.hero.desc}
              </p>

              <div className="flex items-center gap-2 text-xs text-sky-200 pt-1">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{t.booking.location}</span>
              </div>
            </div>

            {/* العمود الثاني: روابط سريعة وساعات العمل */}
            <div className="space-y-3">
              <h4 className="font-bold text-white text-base">
                {lang === "ar" ? "روابط سريعة" : "Quick Links"}
              </h4>

              <ul className="space-y-2.5 text-xs text-white/80">
                <li>
                  <a
                    href="#departments"
                    className="hover:text-white hover:underline transition"
                  >
                    {t.nav.departments}
                  </a>
                </li>
                <li>
                  <a
                    href="#booking"
                    className="hover:text-white hover:underline transition"
                  >
                    {t.nav.booking}
                  </a>
                </li>
                <li className="flex items-center gap-2 text-sky-200 pt-2">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === "ar"
                      ? "الطوارئ والمعمل: 24 ساعة طوال الأسبوع"
                      : "Emergency & Lab: Open 24/7"}
                  </span>
                </li>
              </ul>
            </div>

            {/* العمود الثالث: أرقام التواصل وواتساب */}
            <div className="space-y-3">
              <h4 className="font-bold text-white text-base">
                {t.nav.contact}
              </h4>

              <div className="space-y-2.5 text-xs">
                <a
                  href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                  className="flex items-center justify-between bg-white/10 hover:bg-white/15 px-3.5 py-2.5 rounded-lg transition"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-red-400 shrink-0" />
                    <span>
                      {lang === "ar" ? "طوارئ 24 ساعة" : "24/7 Emergency"}
                    </span>
                  </span>
                  <strong dir="ltr" className="text-white">
                    {HOSPITAL_INFO.emergencyPhone}
                  </strong>
                </a>

                <a
                  href={`tel:${HOSPITAL_INFO.secondaryPhone}`}
                  className="flex items-center justify-between bg-white/10 hover:bg-white/15 px-3.5 py-2.5 rounded-lg transition"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-sky-300 shrink-0" />
                    <span>{lang === "ar" ? "الاستقبال" : "Reception"}</span>
                  </span>
                  <strong dir="ltr" className="text-white">
                    {HOSPITAL_INFO.secondaryPhone}
                  </strong>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-(--secondary) hover:opacity-90 text-white font-bold px-3.5 py-2.5 rounded-lg transition mt-1"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === "ar"
                      ? "مراسلة الاستقبال عبر واتساب"
                      : "Chat via WhatsApp"}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* شريط حقوق النشر */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/70">
            <p>© 2026 {t.footer}</p>
            <p className="text-sky-200/80">{t.booking.motto}</p>
          </div>
        </div>
      </footer>

      {/* شريط الإجراءات السريعة للهواتف */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 p-2.5 grid grid-cols-2 gap-2 z-50">
        <a
          href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
          className="bg-red-600 text-white font-bold text-sm py-2.5 rounded-lg flex items-center justify-center gap-1.5"
        >
          <Phone className="w-4 h-4" />
          <span>{t.mobileBar.emergency}</span>
        </a>
        <a
          href="#booking"
          className="bg-(--primary) text-white font-bold text-sm py-2.5 rounded-lg flex items-center justify-center gap-1.5"
        >
          <Calendar className="w-4 h-4" />
          <span>{t.mobileBar.book}</span>
        </a>
      </div>
    </>
  );
}

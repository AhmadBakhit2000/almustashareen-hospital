import { Phone, Calendar, MapPin, MessageCircle } from "lucide-react";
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
  const whatsappUrl = `https://wa.me${cleanWhatsapp}`;

  return (
    <>
      <footer
        id="contact"
        className="bg-(--primary-dark) text-white/90 py-12 px-4 text-sm mt-auto"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-white/15 text-start">
            <div>
              <h4 className="font-bold text-white text-base mb-2">
                {t.hospitalName}
              </h4>
              <p className="text-white/75 text-xs leading-relaxed">
                {t.hero.desc}
              </p>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-bold text-white text-base mb-2">
                {t.nav.contact}
              </h4>
              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Phone className="w-4 h-4 text-red-400 shrink-0" />
                <span>
                  {lang === "ar" ? "طوارئ 24 ساعة: " : "24/7 Emergency: "}
                  <strong dir="ltr">{HOSPITAL_INFO.emergencyPhone}</strong>
                </span>
              </a>

              <a
                href={`tel:${HOSPITAL_INFO.secondaryPhone}`}
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Phone className="w-4 h-4 text-sky-300 shrink-0" />
                <span>
                  {lang === "ar" ? "الاستقبال: " : "Reception: "}
                  <strong dir="ltr">{HOSPITAL_INFO.secondaryPhone}</strong>
                </span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition"
              >
                <MessageCircle className="w-4 h-4 text-(--secondary) shrink-0" />
                <span>
                  {lang === "ar"
                    ? "تواصل مباشر عبر واتساب"
                    : "Direct WhatsApp Chat"}
                </span>
              </a>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-white text-base mb-2">
                {lang === "ar" ? "الموقع" : "Location"}
              </h4>
              <div className="flex items-start gap-2 text-white/80">
                <MapPin className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                <span>{t.booking.location}</span>
              </div>
              <p className="text-xs text-white/70">{t.booking.motto}</p>
            </div>
          </div>

          <p className="text-center text-white/70 text-xs pt-6">
            © 2026 {t.footer}
          </p>
        </div>
      </footer>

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

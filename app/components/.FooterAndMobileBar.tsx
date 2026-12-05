import { Phone, Calendar } from "lucide-react";
import { content, HOSPITAL_INFO } from "../data";

type ContentData = (typeof content)["ar"];

export default function FooterAndMobileBar({ t }: { t: ContentData }) {
  return (
    <>
      <footer
        id="contact"
        className="bg-(--primary-dark) text-white/80 text-center py-8 px-4 text-sm mt-auto"
      >
        <p>© 2026 {t.footer}</p>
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

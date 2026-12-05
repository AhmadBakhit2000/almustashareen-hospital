import { UserCheck } from "lucide-react";
import { content } from "../data";

type Lang = "ar" | "en";
type ContentData = (typeof content)["ar"];

interface DepartmentsSectionProps {
  t: ContentData;
  lang: Lang;
  onSelectDoctor: (index: number) => void;
}

export default function DepartmentsSection({
  t,
  lang,
  onSelectDoctor,
}: DepartmentsSectionProps) {
  return (
    <section id="departments" className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h3 className="text-2xl md:text-3xl font-bold text-(--primary-dark)">
          {t.departmentsSection.title}
        </h3>
        <p className="text-slate-500 mt-2">{t.departmentsSection.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {t.departmentsSection.list.map((dept, index) => {
          const isEmergencyCard = index === t.departmentsSection.list.length - 1;
          return (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <h4 className="font-bold text-lg text-(--primary) mb-2">
                  {dept.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {dept.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <UserCheck className="w-5 h-5 text-(--secondary) shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-slate-800">{dept.doctor}</p>
                    <p className="text-xs text-slate-500">{dept.role}</p>
                    <p className="text-[11px] text-(--primary) font-semibold mt-0.5">
                      {dept.scheduleText}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDoctor(index)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer shrink-0 ${
                    isEmergencyCard
                      ? "bg-red-50 hover:bg-red-600 text-red-600 hover:text-white"
                      : "bg-sky-50 hover:bg-(--primary) text-(--primary) hover:text-white"
                  }`}
                >
                  {isEmergencyCard
                    ? lang === "ar"
                      ? "اتصل الآن"
                      : "Call Now"
                    : lang === "ar"
                    ? "احجز"
                    : "Book"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

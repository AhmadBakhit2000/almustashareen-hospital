"use client";

import { useState, useEffect } from "react";
import { MapPin, Phone, ShieldCheck, Clock, ExternalLink, Calendar } from "lucide-react";
import { content, HOSPITAL_INFO } from "../data";

type Lang = "ar" | "en";
type ContentData = (typeof content)["ar"];

interface BookingSectionProps {
  t: ContentData;
  lang: Lang;
  bookableClinics: ContentData["departmentsSection"]["list"];
  selectedDeptIndex: number;
  setSelectedDeptIndex: (idx: number) => void;
}

function getSudanNow(): Date {
  const nowStr = new Date().toLocaleString("en-US", { timeZone: "Africa/Khartoum" });
  return new Date(nowStr);
}

export default function BookingSection({
  t,
  lang,
  bookableClinics,
  selectedDeptIndex,
  setSelectedDeptIndex,
}: BookingSectionProps) {
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [shift, setShift] = useState<"morning" | "evening">("morning");
  const [visitType, setVisitType] = useState<"new" | "followup">("new");
  const [errorMsg, setErrorMsg] = useState("");
  const [bookingRef, setBookingRef] = useState("");
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");
  const [availableDates, setAvailableDates] = useState<{ label: string; isToday: boolean }[]>([]);
  const [isMorningPassed, setIsMorningPassed] = useState(false);

  const currentClinic = bookableClinics[selectedDeptIndex] || bookableClinics[0];

  useEffect(() => {
    const timer = setTimeout(() => {
      const sudanNow = getSudanNow();
      const currentHour = sudanNow.getHours();

      const morningOver = currentHour >= 13;
      const eveningOver = currentHour >= 20;

      const allowedDays: number[] = currentClinic.workDays || [];
      const generated: { label: string; isToday: boolean }[] = [];
      const startOffset = eveningOver ? 1 : 0;

      for (let offset = startOffset; offset < 14 && generated.length < 5; offset++) {
        const d = new Date(sudanNow);
        d.setDate(d.getDate() + offset);
        if (allowedDays.includes(d.getDay())) {
          generated.push({
            label: d.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
              weekday: "long",
              day: "numeric",
              month: "long",
            }),
            isToday: offset === 0,
          });
        }
      }

      setAvailableDates(generated);
      setIsMorningPassed(morningOver);
      setSelectedDateIndex(0);

      if (generated[0]?.isToday && morningOver) {
        setShift("evening");
      } else {
        setShift("morning");
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [lang, currentClinic.workDays]);

  const safeDateIndex = selectedDateIndex < availableDates.length ? selectedDateIndex : 0;
  const isSelectedDateToday = availableDates[safeDateIndex]?.isToday ?? false;
  const effectiveShift = isSelectedDateToday && isMorningPassed ? "evening" : shift;

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (patientName.trim().split(/\s+/).length < 3) {
      setErrorMsg(
        lang === "ar"
          ? "يرجى إدخال اسم المريض ثلاثياً على الأقل."
          : "Please enter at least a 3-part full name."
      );
      return;
    }

    const rawPhone = patientPhone.trim();
    if (!/^(0?[19]\d{8})$/.test(rawPhone)) {
      setErrorMsg(
        lang === "ar"
          ? "يرجى إدخال رقم هاتف سوداني صحيح (مثال: 0912345678)."
          : "Please enter a valid Sudanese phone number."
      );
      return;
    }

    const fullPhone = `+249${rawPhone.replace(/^0+/, "")}`;
    const refCode = `${Date.now().toString().slice(-4)}${Math.floor(10 + Math.random() * 90)}`;
    const chosenDateText = availableDates[safeDateIndex]?.label || "";
    const shiftText =
      lang === "ar"
        ? effectiveShift === "morning"
          ? "الفترة الصباحية"
          : "الفترة المسائية"
        : effectiveShift === "morning"
        ? "Morning Shift"
        : "Evening Shift";
    const visitTypeText =
      lang === "ar"
        ? visitType === "new"
          ? "حجز جديد"
          : "متابعة"
        : visitType === "new"
        ? "New Visit"
        : "Follow-up";

    const message =
      lang === "ar"
        ? `السلام عليكم مستشفى الاستشاريين بالدويم، أرغب في حجز موعد:\n- رقم الطلب المبدئي: #${refCode}\n- نوع الحجز: ${visitTypeText}\n- الاسم: ${patientName.trim()}\n- الهاتف: ${fullPhone}\n- العيادة: ${currentClinic.title} (${currentClinic.doctor})\n- التاريخ: ${chosenDateText}\n- الفترة: ${shiftText}`
        : `Hello Consultants Specialist Hospital, booking request:\n- Draft Ref: #${refCode}\n- Visit Type: ${visitTypeText}\n- Name: ${patientName.trim()}\n- Phone: ${fullPhone}\n- Clinic: ${currentClinic.title} (${currentClinic.doctor})\n- Date: ${chosenDateText}\n- Shift: ${shiftText}`;

    const cleanPhone = HOSPITAL_INFO.whatsapp.replace(/\D/g, "");
    const url = new URL("https://whatsapp.com");
    url.searchParams.set("phone", cleanPhone);
    url.searchParams.set("text", message);
    const whatsappUrl = url.toString();

    setLastWhatsappUrl(whatsappUrl);
    setBookingRef(refCode);

    // تفريغ الحقول بعد الإرسال
    setPatientName("");
    setPatientPhone("");
    setVisitType("new");

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };
  return (
    <section id="booking" className="bg-slate-100 py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden grid md:grid-cols-5">
        <div className="md:col-span-2 bg-(--primary-dark) text-white p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-3">{t.booking.sideTitle}</h3>
            <p className="text-white/90 text-sm leading-relaxed">{t.booking.sideDesc}</p>
          </div>
          <div className="space-y-3 mt-8 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{t.booking.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0" />
              <span dir="ltr">
                {HOSPITAL_INFO.emergencyPhone} / {HOSPITAL_INFO.secondaryPhone}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{t.booking.motto}</span>
            </div>
          </div>
        </div>

        <form suppressHydrationWarning onSubmit={handleWhatsAppBooking} className="md:col-span-3 p-8 space-y-4">
          {errorMsg && (
            <p className="text-red-600 bg-red-50 border border-red-200 text-xs font-bold p-3 rounded-lg">
              {errorMsg}
            </p>
          )}

          {bookingRef && (
            <div className="bg-amber-50 border border-amber-300 text-amber-900 p-3.5 rounded-xl flex items-start gap-2.5 text-xs">
              <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-sm">
                  {lang === "ar"
                    ? `رقم الطلب المبدئي: #${bookingRef} (في انتظار الإرسال)`
                    : `Draft Request: #${bookingRef} (Pending Send)`}
                </p>
                <p className="text-amber-800 leading-relaxed">
                  {lang === "ar"
                    ? "لا يُعتمد هذا الحجز إلا بعد الضغط على زر (إرسال) داخل تطبيق واتساب."
                    : "This booking is not confirmed until you send the message in WhatsApp."}
                </p>
                {lastWhatsappUrl && (
                  <a
                    href={lastWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold underline text-amber-950 pt-1"
                  >
                    <span>{lang === "ar" ? "الانتقال إلى واتساب لإرسال الرسالة" : "Go to WhatsApp to send"}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {lang === "ar" ? "نوع الحجز" : "Booking Type"}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setVisitType("new")}
                className={`py-2.5 px-3 rounded-lg text-sm font-bold border transition cursor-pointer ${
                  visitType === "new"
                    ? "bg-(--primary) text-white border-(--primary)"
                    : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
                }`}
              >
                {lang === "ar" ? "حجز جديد" : "New Visit"}
              </button>
              <button
                type="button"
                onClick={() => setVisitType("followup")}
                className={`py-2.5 px-3 rounded-lg text-sm font-bold border transition cursor-pointer ${
                  visitType === "followup"
                    ? "bg-(--primary) text-white border-(--primary)"
                    : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
                }`}
              >
                {lang === "ar" ? "متابعة" : "Follow-up"}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">{t.booking.nameLabel}</label>
            <input
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder={t.booking.namePlaceholder}
              className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">{t.booking.phoneLabel}</label>
            <div
              dir="ltr"
              className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white focus-within:border-(--primary)"
            >
              <span className="bg-slate-100 text-slate-700 font-bold text-sm px-3.5 py-2.5 border-r border-slate-300 select-none">
                +249
              </span>
              <input
                type="tel"
                required
                maxLength={10}
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value.replace(/\D/g, ""))}
                placeholder={t.booking.phonePlaceholder}
                className={`w-full px-3.5 py-2.5 text-sm focus:outline-none ${
                  lang === "ar" ? "placeholder:text-right" : "placeholder:text-left"
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">{t.booking.deptLabel}</label>
            <select
              value={selectedDeptIndex}
              onChange={(e) => {
                setSelectedDeptIndex(Number(e.target.value));
                setSelectedDateIndex(0);
              }}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white"
            >
              {bookableClinics.map((d, i) => (
                <option key={i} value={i}>
                  {d.title} - {d.doctor}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">{t.booking.dateLabel}</label>
              <select
                value={safeDateIndex}
                onChange={(e) => setSelectedDateIndex(Number(e.target.value))}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white"
              >
                {availableDates.map((item, index) => (
                  <option key={index} value={index}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {lang === "ar" ? "الفترة المناسبة" : "Preferred Shift"}
              </label>
              <select
                value={effectiveShift}
                onChange={(e) => setShift(e.target.value as "morning" | "evening")}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white"
              >
                <option value="morning" disabled={isSelectedDateToday && isMorningPassed}>
                  {lang === "ar"
                    ? `الفترة الصباحية ${isSelectedDateToday && isMorningPassed ? "(انتهت اليوم)" : ""}`
                    : `Morning Shift ${isSelectedDateToday && isMorningPassed ? "(Passed)" : ""}`}
                </option>
                <option value="evening">{lang === "ar" ? "الفترة المسائية" : "Evening Shift"}</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-(--secondary) hover:opacity-90 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-5 h-5" />
            <span>{t.booking.submitBtn}</span>
          </button>
        </form>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Clock,
  Calendar,
  Stethoscope,
  ShieldCheck,
  Activity,
  BedDouble,
  Globe,
  UserCheck,
  CheckCircle2,
} from "lucide-react";
import { content, HOSPITAL_INFO } from "./data";

export default function Home() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const t = content[lang];

  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [selectedDeptIndex, setSelectedDeptIndex] = useState(0);
  const [dayOffset, setDayOffset] = useState(0);
  const [shift, setShift] = useState<"morning" | "evening">("morning");
  const [visitType, setVisitType] = useState<"new" | "followup">("new");
  const [datesList, setDatesList] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [bookingRef, setBookingRef] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      const generated = [0, 1, 2, 3, 4, 5, 6].map((offset) => {
        const d = new Date();
        d.setDate(d.getDate() + offset);
        return d.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
          weekday: "long",
          day: "numeric",
          month: "long",
        });
      });
      setDatesList(generated);
    }, 0);
    return () => clearTimeout(timer);
  }, [lang]);

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setBookingRef("");

    const nameParts = patientName.trim().split(/\s+/);
    if (nameParts.length < 3) {
      setErrorMsg(
        lang === "ar"
          ? "يرجى إدخال اسم المريض ثلاثياً على الأقل (مثال: أحمد محمد علي)."
          : "Please enter at least a 3-part full name."
      );
      return;
    }

    const rawPhone = patientPhone.trim();
    if (!/^(0\d{9}|\d{9})$/.test(rawPhone)) {
      setErrorMsg(
        lang === "ar"
          ? "يرجى إدخال رقم هاتف صحيح مكون من 10 أرقام (مثال: 0912345678)."
          : "Please enter a valid 10-digit phone number (e.g. 0912345678)."
      );
      return;
    }

    const phoneWithoutZero = rawPhone.replace(/^0+/, "");
    const fullPhone = `+249${phoneWithoutZero}`;
    const refCode = `${Date.now().toString().slice(-4)}${Math.floor(Math.random() * 10)}`;

    const deptName = t.departmentsSection.list[selectedDeptIndex].title;
    const chosenDateText = datesList[dayOffset] || "";
    const shiftText =
      lang === "ar"
        ? shift === "morning"
          ? "الفترة الصباحية"
          : "الفترة المسائية"
        : shift === "morning"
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
        ? `السلام عليكم مستشفى الاستشاريين بالدويم، أرغب في حجز موعد:\n- رقم الحجز: #${refCode}\n- نوع الحجز: ${visitTypeText}\n- الاسم: ${patientName.trim()}\n- الهاتف: ${fullPhone}\n- العيادة: ${deptName}\n- التاريخ: ${chosenDateText}\n- الفترة: ${shiftText}`
        : `Hello Consultants Specialist Hospital, booking request:\n- Booking Ref: #${refCode}\n- Visit Type: ${visitTypeText}\n- Name: ${patientName.trim()}\n- Phone: ${fullPhone}\n- Clinic: ${deptName}\n- Date: ${chosenDateText}\n- Shift: ${shiftText}`;

    const baseUrl = ["https://", "wa.me/", HOSPITAL_INFO.whatsapp, "?text="].join("");
    window.open(baseUrl + encodeURIComponent(message), "_blank");

    setBookingRef(refCode);
    setPatientName("");
    setPatientPhone("");
    setDayOffset(0);
    setShift("morning");
    setVisitType("new");
  };

  const handleSelectDoctor = (index: number) => {
    setSelectedDeptIndex(index);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div dir={t.dir} className="min-h-screen flex flex-col pb-16 md:pb-0">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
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
          </div>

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
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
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
          {[Clock, Stethoscope, Activity, BedDouble].map((Icon, i) => (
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

      <section id="departments" className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-(--primary-dark)">
            {t.departmentsSection.title}
          </h3>
          <p className="text-slate-500 mt-2">{t.departmentsSection.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {t.departmentsSection.list.map((dept, index) => (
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
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectDoctor(index)}
                  className="bg-sky-50 hover:bg-(--primary) text-(--primary) hover:text-white text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer shrink-0"
                >
                  {lang === "ar" ? "احجز" : "Book"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="booking" className="bg-slate-100 py-16 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden grid md:grid-cols-5">
          <div className="md:col-span-2 bg-(--primary-dark) text-white p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-3">{t.booking.sideTitle}</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                {t.booking.sideDesc}
              </p>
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

          <form
            suppressHydrationWarning
            onSubmit={handleWhatsAppBooking}
            className="md:col-span-3 p-8 space-y-4"
          >
            {errorMsg && (
              <p className="text-red-600 bg-red-50 border border-red-200 text-xs font-bold p-3 rounded-lg">
                {errorMsg}
              </p>
            )}

            {bookingRef && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl flex items-start gap-2.5 text-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">
                    {lang === "ar"
                      ? `تم تجهيز طلب الحجز بنجاح (#${bookingRef})`
                      : `Booking Request Prepared (#${bookingRef})`}
                  </p>
                  <p className="mt-0.5 text-emerald-700">
                    {lang === "ar"
                      ? "يرجى إتمام الإرسال في نافذة واتساب والاحتفاظ برقم الحجز لإبرازه عند الاستقبال."
                      : "Please send the message in WhatsApp and keep your reference number for reception."}
                  </p>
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
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.booking.nameLabel}
              </label>
              <input
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder={
                  lang === "ar"
                    ? "أدخل اسم المريض ثلاثياً"
                    : "Enter patient full name"
                }
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.booking.phoneLabel}
              </label>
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
                  onChange={(e) =>
                    setPatientPhone(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder={
                    lang === "ar"
                      ? "أدخل رقمك كاملاً (مثال: 0912345678)"
                      : "Enter full number (e.g. 0912345678)"
                  }
                  className={`w-full px-3.5 py-2.5 text-sm focus:outline-none ${
                    lang === "ar"
                      ? "placeholder:text-right"
                      : "placeholder:text-left"
                  }`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {t.booking.deptLabel}
              </label>
              <select
                value={selectedDeptIndex}
                onChange={(e) => setSelectedDeptIndex(Number(e.target.value))}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white"
              >
                {t.departmentsSection.list.map((d, i) => (
                  <option key={i} value={i}>
                    {d.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {lang === "ar" ? "اليوم والتاريخ" : "Day & Date"}
                </label>
                <select
                  value={dayOffset}
                  onChange={(e) => setDayOffset(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white"
                >
                  {datesList.length === 0 ? (
                    <option value={0}>
                      {lang === "ar" ? "جاري تحميل التواريخ..." : "Loading..."}
                    </option>
                  ) : (
                    datesList.map((dateText, index) => (
                      <option key={index} value={index}>
                        {dateText}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {lang === "ar" ? "الفترة المناسبة" : "Preferred Shift"}
                </label>
                <select
                  value={shift}
                  onChange={(e) =>
                    setShift(e.target.value as "morning" | "evening")
                  }
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white"
                >
                  <option value="morning">
                    {lang === "ar" ? "الفترة الصباحية" : "Morning Shift"}
                  </option>
                  <option value="evening">
                    {lang === "ar" ? "الفترة المسائية" : "Evening Shift"}
                  </option>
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
    </div>
  );
}

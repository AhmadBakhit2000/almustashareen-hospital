"use client";

import { useState, useEffect } from "react";
import { content, HOSPITAL_INFO } from "./data";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import DepartmentsSection from "./components/DepartmentsSection";
import BookingSection from "./components/BookingSection";
import FooterAndMobileBar from "./components/FooterAndMobileBar";

type Lang = "ar" | "en";

export default function Home() {
  const [lang, setLang] = useState<Lang>("ar");
  const [selectedDeptIndex, setSelectedDeptIndex] = useState(0);

  const t = content[lang];
  const bookableClinics = t.departmentsSection.list.slice(0, -1);

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
    document.title = t.hospitalName;
  }, [lang, t.dir, t.hospitalName]);

  const handleSelectDoctor = (index: number) => {
    if (index === t.departmentsSection.list.length - 1) {
      window.location.href = `tel:${HOSPITAL_INFO.emergencyPhone}`;
      return;
    }
    setSelectedDeptIndex(index);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div dir={t.dir} className="min-h-screen flex flex-col pb-16 md:pb-0">
      <Header
        t={t}
        lang={lang}
        onToggleLang={() => setLang(lang === "ar" ? "en" : "ar")}
      />

      <main className="flex-1">
        <HeroSection t={t} />

        <DepartmentsSection
          t={t}
          lang={lang}
          onSelectDoctor={handleSelectDoctor}
        />

        <BookingSection
          t={t}
          lang={lang}
          bookableClinics={bookableClinics}
          selectedDeptIndex={selectedDeptIndex}
          setSelectedDeptIndex={setSelectedDeptIndex}
        />
      </main>

      <FooterAndMobileBar t={t} lang={lang} />
    </div>
  );
}

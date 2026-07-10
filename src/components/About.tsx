import React from "react";
import { useApp } from "./AppContext";
import { Landmark, Compass, Award, Shield, Users, BookOpen, ExternalLink } from "lucide-react";

export const About: React.FC = () => {
  const { t, language } = useApp();
  const isRtl = language === "ar";

  // Institute details
  const stats = [
    { label_en: "Established", label_ar: "سنة التأسيس", value: "1997", icon: Landmark },
    { label_en: "Location", label_ar: "الموقع الجغرافي", value: isRtl ? "إمبابة، الجيزة" : "Embaba Airfield, Giza", icon: Compass },
    { label_en: "Accredited", label_ar: "الاعتماد الأكاديمي", value: isRtl ? "وزارة التعليم العالي" : "Supreme Council of Egypt", icon: Award },
    { label_en: "Departments", label_ar: "الأقسام الأكاديمية", value: "6 Subdivisions", icon: BookOpen }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-center shadow-xl sm:px-12 sm:py-16">
        {/* Subtle decorative grid/aviation background simulation with CSS */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
            {/* Custom Aviation Logo Vector representation */}
            <svg className="h-10 w-10 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t("aboutTitle")}
          </h1>
          <p className="text-blue-200 text-sm sm:text-base font-semibold tracking-wide">
            {isRtl 
              ? "التميز في هندسة الطيران وتكنولوجيا الفضاء والاتصالات" 
              : "Excellence in Aeronautical Engineering & Space Technology"}
          </p>
        </div>
      </div>

      {/* Grid Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center space-x-4 space-x-reverse">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tight">
                  {isRtl ? stat.label_ar : stat.label_en}
                </p>
                <p className="text-lg font-bold text-slate-800 dark:text-white mt-0.5">
                  {stat.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Body */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Description & Divisions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white border-b pb-3 border-slate-100 dark:border-slate-700">
              {isRtl ? "نظرة عامة على الصرح الأكاديمي" : "Academic Landmark Overview"}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
              {t("aboutText1")}
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
              {t("aboutText2")}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {isRtl ? "الأقسام العلمية التخصصية بالمعهد" : "Specialized Scientific Departments"}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-slate-100 dark:border-slate-750 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl space-y-1">
                <p className="font-bold text-slate-800 dark:text-white text-sm">
                  {isRtl ? "هندسة الطيران (Aero)" : "Aeronautical Engineering"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  {isRtl 
                    ? "يركز على صيانة الطائرات، هياكل ومحركات الطائرات النفاثة، والملاحة الجوية وتصميمات الأجنحة والديناميكا الهوائية." 
                    : "Focused on airframes, propulsion, jet engine thermodynamics, gas turbines, and structural safety audits."}
                </p>
              </div>

              <div className="p-4 border border-slate-100 dark:border-slate-750 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl space-y-1">
                <p className="font-bold text-slate-800 dark:text-white text-sm">
                  {isRtl ? "إلكترونيات الطيران (Avionics)" : "Avionics & Embedded Control"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  {isRtl 
                    ? "يتناول أنظمة التحكم الإلكتروني، الرادارات، الصندوق الأسود، أنظمة الاتصالات الرقمية، وبرمجة الأنظمة المدمجة بالطائرة." 
                    : "Deals with flight radar guidance, cockpit instrumentation, communication networks, CAN bus, and microcontroller designs."}
                </p>
              </div>

              <div className="p-4 border border-slate-100 dark:border-slate-750 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl space-y-1">
                <p className="font-bold text-slate-800 dark:text-white text-sm">
                  {isRtl ? "إدارة عمليات الطيران (Operations)" : "Aviation Operations Management"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  {isRtl 
                    ? "يغطي سلامة المطارات الجوية، تخطيط الممرات الملاحية، وإدارة شركات الطيران وإجراءات السلامة العالمية ICAO." 
                    : "Covers safety management systems (SMS), human factors error reduction, airline dispatching, and ICAO auditing."}
                </p>
              </div>

              <div className="p-4 border border-slate-100 dark:border-slate-750 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl space-y-1">
                <p className="font-bold text-slate-800 dark:text-white text-sm">
                  {isRtl ? "هندسة الحاسبات والنظم (Computers)" : "Computer & Systems Engineering"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  {isRtl 
                    ? "يغطي هندسة البرمجيات، النظم المدمجة، الذكاء الاصطناعي لتطبيقات الملاحة والتحكم الذاتي بالطائرات دون طيار." 
                    : "Covers flight simulation models, drone self-control algorithms, telemetry software interfaces, and server development."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Location Card & Official Seal */}
        <div className="space-y-6">
          {/* Institute Seal Badge */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-center space-y-4">
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-slate-50 dark:bg-slate-900 border-4 border-blue-600 shadow-md">
              <div className="text-center p-2 flex flex-col items-center">
                <svg className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" />
                </svg>
                <span className="text-[9px] font-bold text-slate-800 dark:text-white mt-1">IAET</span>
                <span className="text-[6px] font-bold text-slate-400">EST. 1997</span>
              </div>
            </div>
            
            <div className="space-y-1">
              <h4 className="font-bold text-slate-800 dark:text-white text-sm">
                {isRtl ? "شعار المعهد المعتمد" : "IAET Certified Seal"}
              </h4>
              <p className="text-xs text-slate-400">
                {isRtl ? "مطار إمبابة الحربي والجوي، جيزة، مصر" : "Embaba Airfield Hangar Campus, Giza"}
              </p>
            </div>
          </div>

          {/* Contact details */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-4 text-xs font-semibold">
            <h4 className="font-bold text-sm text-slate-950 dark:text-white">
              {isRtl ? "تفاصيل الاتصال والاعتماد" : "Accreditation & Contact"}
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-2.5 space-x-reverse text-slate-600 dark:text-slate-300">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></span>
                <span>{t("instituteAddress")}</span>
              </div>

              <div className="flex items-start space-x-2.5 space-x-reverse text-slate-600 dark:text-slate-300">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></span>
                <span>{t("accreditation")}</span>
              </div>

              <div className="flex items-start space-x-2.5 space-x-reverse text-slate-600 dark:text-slate-300">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></span>
                <span>{isRtl ? "الهاتف: 02-3311987" : "Phone: +20-2-3311987"}</span>
              </div>

              <div className="flex items-start space-x-2.5 space-x-reverse text-slate-600 dark:text-slate-300">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></span>
                <span>{isRtl ? "البريد الإلكتروني للقبول والتسجيل: info@iaet.edu.eg" : "Email Admissions: info@iaet.edu.eg"}</span>
              </div>
            </div>

            <a 
              href="http://www.iaet.edu.eg" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-4 flex items-center justify-center space-x-1 w-full py-2 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-blue-600 dark:text-blue-400 rounded-xl transition-colors border border-slate-100 dark:border-slate-600"
            >
              <span>{isRtl ? "زيارة الموقع الإلكتروني الرسمي" : "Visit Official Website"}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

      </div>

    </div>
  );
};

import React, { useState } from "react";
import { useApp } from "./AppContext";
import { Shield, Key, Mail, Award, Sparkles, User, HelpCircle, Lock, Layout, ArrowLeftRight } from "lucide-react";
import { IAETLogo, AppLogo } from "./Logos";

export const Login: React.FC = () => {
  const { t, language, setCurrentUser } = useApp();
  const [activeTab, setActiveTab] = useState<"instant" | "custom">("instant");
  
  // Custom Registration State (Tab 1: Instant portal setup)
  const [customName, setCustomName] = useState("");
  const [customRole, setCustomRole] = useState("Super Admin");
  const [customDept, setCustomDept] = useState("Human Resources");
  const [customPassword, setCustomPassword] = useState("");
  
  // Classic Credentials State (Tab 2)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isRtl = language === "ar";

  // Handles dynamic registration & login
  const handleInstantLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    const finalName = customName.trim();
    if (!finalName) {
      setError(isRtl ? "يرجى إدخال اسم الموظف" : "Please enter the employee name");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isCustom: true,
          name: finalName,
          role: customRole,
          department: customDept,
          password: customPassword || "password123"
        })
      });

      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
      } else {
        const errData = await res.json();
        setError(errData.error || "Login failed");
      }
    } catch (err) {
      setError(isRtl ? "فشل الاتصال بالخادم. يرجى مراجعة تشغيل التطبيق." : "Server connection failure.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handles traditional email lookup
  const handleClassicLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError(isRtl ? "يرجى تعبئة جميع الحقول المطلوبة" : "Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password })
      });

      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
      } else {
        setError(isRtl ? "البريد الإلكتروني غير صحيح أو المستخدم غير مسجل" : "Invalid login credentials");
      }
    } catch (err) {
      setError(isRtl ? "فشل الاتصال بالخادم. يرجى مراجعة تشغيل التطبيق." : "Server connection failure.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 transition-colors duration-200 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700/80 relative overflow-hidden">
        
        {/* Aesthetic background mesh decorations */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none"></div>

        {/* Dual Logo branding top header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="p-1 bg-slate-50 dark:bg-slate-750 rounded-xl shadow-xs">
              <IAETLogo size={52} />
            </div>
            <div className="h-10 w-[1.5px] bg-slate-200 dark:bg-slate-700"></div>
            <div className="p-1 bg-slate-50 dark:bg-slate-750 rounded-xl shadow-xs">
              <AppLogo size={46} />
            </div>
          </div>
          
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {isRtl ? "مساعد التوظيف الذكي بالذكاء الاصطناعي" : "AI HR Recruitment Assistant"}
          </h2>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-bold max-w-sm">
            {isRtl ? "معهد هندسة وتكنولوجيا الطيران - إمبابة" : "Institute of Aviation Engineering and Technology - Embaba"}
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 rounded-xl text-xs font-bold leading-relaxed text-right">
            {error}
          </div>
        )}

        {/* Customized Identity Tab Selectors */}
        <div className="grid grid-cols-2 gap-1.5 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl border border-slate-150 dark:border-slate-750">
          <button
            type="button"
            onClick={() => { setActiveTab("instant"); setError(""); }}
            className={`py-2 px-3 text-xs font-black rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === "instant"
                ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{isRtl ? "بوابة الدخول السريع" : "Instant Access Portal"}</span>
          </button>
          
          <button
            type="button"
            onClick={() => { setActiveTab("custom"); setError(""); }}
            className={`py-2 px-3 text-xs font-black rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === "custom"
                ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{isRtl ? "تسجيل دخول كلاسيكي" : "Traditional Email"}</span>
          </button>
        </div>

        {/* TAB 1: INSTANT ONE-CLICK ACCESS WITH DYNAMIC CUSTOM IDENTITY */}
        {activeTab === "instant" && (
          <form onSubmit={handleInstantLogin} className="space-y-4 pt-1">
            <div className="p-3 bg-blue-50/40 dark:bg-slate-900/40 border border-blue-100/30 dark:border-slate-750 rounded-xl text-[11px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
              {isRtl ? (
                <span>
                  ✨ <strong>الدخول السريع بضغطة زر:</strong> حدد اسمك ودورك الوظيفي وسيقوم النظام بتسجيلك فوراً في قاعدة البيانات وبدء جلسة آمنة مع تفعيل سجل الرقابة للأدمن.
                </span>
              ) : (
                <span>
                  ✨ <strong>Instant Dynamic Access:</strong> Define your name and custom HR role. The system registers your identity dynamically for statistics and security tracking.
                </span>
              )}
            </div>

            <div className="space-y-3.5">
              {/* Custom User Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isRtl ? "اسم الموظف بالكامل" : "Employee Full Name"} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isRtl ? "left-3" : "right-3"} flex items-center pointer-events-none text-slate-400`}>
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder={isRtl ? "مثال: م. أحمد سليمان" : "e.g. Eng. Ahmed Soliman"}
                    className="block w-full px-4 py-2.5 border border-slate-200 dark:border-slate-650 rounded-xl bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                  />
                </div>
              </div>

              {/* Dynamic Role selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isRtl ? "الدور الأمني والصلاحيات" : "Assigned System Role"} <span className="text-red-500">*</span>
                </label>
                <select
                  value={customRole}
                  onChange={(e) => setCustomRole(e.target.value)}
                  className="block w-full px-4 py-2.5 border border-slate-200 dark:border-slate-650 rounded-xl bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold cursor-pointer"
                >
                  <option value="Super Admin">{isRtl ? "Super Admin (مدير النظام والرقابة والأمان)" : "Super Admin (Full System Control)"}</option>
                  <option value="HR Manager">{isRtl ? "HR Manager (مدير الموارد البشرية والتعيين)" : "HR Manager (Recruitment Board)"}</option>
                  <option value="HR Employee">{isRtl ? "HR Employee (موظف فحص ومطابقة)" : "HR Employee (Screening Board)"}</option>
                </select>
              </div>

              {/* Department */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isRtl ? "القسم الأكاديمي أو الإداري" : "Academic or Admin Department"}
                </label>
                <input
                  type="text"
                  value={customDept}
                  onChange={(e) => setCustomDept(e.target.value)}
                  placeholder={isRtl ? "مثال: إدارة الموارد البشرية" : "e.g. Human Resources Dept"}
                  className="block w-full px-4 py-2.5 border border-slate-200 dark:border-slate-650 rounded-xl bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                />
              </div>

              {/* Custom password setup */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isRtl ? "تعيين كلمة مرور اختيارية" : "Set Custom Password (Optional)"}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isRtl ? "left-3" : "right-3"} flex items-center pointer-events-none text-slate-400`}>
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    value={customPassword}
                    onChange={(e) => setCustomPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full px-4 py-2.5 border border-slate-200 dark:border-slate-650 rounded-xl bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-3 flex items-center justify-center py-3 px-4 border border-transparent text-xs font-black rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all cursor-pointer shadow-md shadow-blue-500/10"
            >
              {isSubmitting ? (isRtl ? "جاري تفعيل الهوية والدخول..." : "Verifying Identity...") : (isRtl ? "دخول فوري معتمد بضغطة واحدة" : "Instant Single-Click verified Entrance")}
            </button>
          </form>
        )}

        {/* TAB 2: CLASSIC SIGN IN WITH REGISTERED CREDENTIALS */}
        {activeTab === "custom" && (
          <form onSubmit={handleClassicLogin} className="space-y-4 pt-1">
            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isRtl ? "البريد الإلكتروني للشركة" : "HR Corporate Email"}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isRtl ? "left-3" : "right-3"} flex items-center pointer-events-none text-slate-400`}>
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@iaet.edu.eg"
                    className="block w-full px-4 py-2.5 border border-slate-200 dark:border-slate-650 rounded-xl bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isRtl ? "كلمة المرور" : "Secure Password"}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isRtl ? "left-3" : "right-3"} flex items-center pointer-events-none text-slate-400`}>
                    <Key className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full px-4 py-2.5 border border-slate-200 dark:border-slate-650 rounded-xl bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-3 flex justify-center py-3 px-4 border border-transparent text-xs font-black rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all cursor-pointer shadow-md shadow-blue-500/10"
            >
              {isSubmitting ? (isRtl ? "جاري المصادقة..." : "Authenticating...") : (isRtl ? "تسجيل الدخول" : "Sign In")}
            </button>
          </form>
        )}

        {/* Footer info branding */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-700/80 flex flex-col items-center gap-1.5 text-center text-[10px] text-slate-400 dark:text-slate-500 font-bold select-none">
          <div className="flex items-center gap-1">
            <Award className="h-3.5 w-3.5 text-slate-400" />
            <span>{isRtl ? "الاعتماد والأكاديمية • وزارة التعليم العالي" : "Accreditation & Quality Board • Ministry of Higher Education"}</span>
          </div>
          <span>{isRtl ? "إشراف سلطة الطيران المدني المصري" : "Egypt Civil Aviation Authority Oversight"}</span>
        </div>

      </div>
    </div>
  );
};

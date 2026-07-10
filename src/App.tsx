import React from "react";
import { AppProvider, useApp } from "./components/AppContext";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { Jobs } from "./components/Jobs";
import { Candidates } from "./components/Candidates";
import { Reports } from "./components/Reports";
import { Settings } from "./components/Settings";
import { About } from "./components/About";
import { IAETLogo, AppLogo } from "./components/Logos";

import { 
  LayoutDashboard, Briefcase, Users, FileText, Settings as SettingsIcon, 
  HelpCircle, Globe, Sun, Moon, LogOut, Award, Menu, X, ShieldAlert 
} from "lucide-react";

const AppShell: React.FC = () => {
  const { 
    t, language, setLanguage, theme, toggleTheme, currentUser, setCurrentUser, 
    activeTab, setActiveTab, isLoading 
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  if (!currentUser) {
    return <Login />;
  }

  const isRtl = language === "ar";

  // Sidebar navigation options
  const navItems = [
    { id: "dashboard", label: t("dashboard"), icon: LayoutDashboard },
    { id: "jobs", label: t("jobs"), icon: Briefcase },
    { id: "candidates", label: t("candidates"), icon: Users },
    { id: "reports", label: t("reports"), icon: FileText },
    { id: "settings", label: t("settings"), icon: SettingsIcon },
    { id: "about", label: t("about"), icon: HelpCircle }
  ];

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const activeNavItem = navItems.find(item => item.id === activeTab);

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-200">
      
      {/* Sidebar - Desktop Layout */}
      <aside className={`hidden lg:flex flex-col w-64 bg-white dark:bg-slate-800 border-r border-slate-100 dark:border-slate-700/80 shrink-0 select-none ${isRtl ? "lg:border-l lg:border-r-0" : ""}`}>
        {/* Branding header */}
        <div className="h-16 px-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <IAETLogo size={34} className="shrink-0" />
            <div className="h-6 w-[1.5px] bg-slate-200 dark:bg-slate-700"></div>
            <AppLogo size={28} className="shrink-0" />
            <div className="overflow-hidden">
              <p className="font-black text-xs text-slate-900 dark:text-white leading-tight">
                IAET AI HR
              </p>
              <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">
                Recruitment Hub
              </p>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3.5 space-x-reverse px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive 
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/10" 
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50/60 dark:hover:bg-slate-700/30"
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer: logged in user info */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-700 space-y-3 bg-slate-50/50 dark:bg-slate-850/50">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="h-9 w-9 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs">
              {currentUser.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate leading-none">
                {currentUser.name}
              </p>
              <p className="text-[10px] text-slate-400 font-semibold truncate mt-1">
                {currentUser.role}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 hover:text-red-600 dark:hover:bg-slate-600 text-slate-700 dark:text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 space-x-reverse cursor-pointer border border-slate-200/50 dark:border-slate-650"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{isRtl ? "خروج آمن" : "Sign Out"}</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Header toolbar */}
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700/80 px-4 sm:px-6 flex items-center justify-between select-none print:hidden">
          
          <div className="flex items-center space-x-3.5 space-x-reverse">
            {/* Mobile menu trigger */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center space-x-2 space-x-reverse">
              {activeNavItem && <activeNavItem.icon className="h-5 w-5 text-blue-600 hidden sm:inline" />}
              <span>{activeNavItem ? activeNavItem.label : ""}</span>
            </h2>
          </div>

          {/* Interactive tools */}
          <div className="flex items-center space-x-3.5 space-x-reverse">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors"
              title="Toggle Theme"
            >
              {theme === "dark" ? <Sun className="h-4.5 w-4.5 text-yellow-500" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="flex items-center space-x-1.5 space-x-reverse px-3 py-2 bg-slate-50 dark:bg-slate-700/50 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors border border-slate-150 dark:border-slate-650"
            >
              <Globe className="h-4 w-4" />
              <span>{language === "en" ? "العربية" : "English"}</span>
            </button>

            {/* Mobile profile quick initials */}
            <div className="lg:hidden h-8 w-8 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs">
              {currentUser.name[0]}
            </div>

          </div>
        </header>

        {/* Active view window container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto print:p-0 print:overflow-visible">
          {isLoading ? (
            <div className="h-full flex flex-col items-center justify-center space-y-3">
              <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{isRtl ? "جاري مزامنة قاعدة البيانات..." : "Loading Cloud System Data..."}</p>
            </div>
          ) : (
            <div className="h-full max-w-7xl mx-auto">
              {activeTab === "dashboard" && <Dashboard />}
              {activeTab === "jobs" && <Jobs />}
              {activeTab === "candidates" && <Candidates />}
              {activeTab === "reports" && <Reports />}
              {activeTab === "settings" && <Settings />}
              {activeTab === "about" && <About />}
            </div>
          )}
        </main>

        {/* Global Footer branding of the Institute */}
        <footer className="h-12 border-t border-slate-100 dark:border-slate-750 bg-white dark:bg-slate-800/40 text-center flex items-center justify-center text-[10px] text-slate-400 dark:text-slate-500 font-semibold select-none px-4 space-x-2 space-x-reverse print:hidden">
          <Award className="h-4 w-4 text-slate-400" />
          <span>{isRtl ? "معهد هندسة وتكنولوجيا الطيران - جيزة، مصر (تأسس 1997) • معتمد من وزارة التعليم العالي" : "Institute of Aviation Engineering & Technology - Giza (Est. 1997) • Accredited Higher Education Board"}</span>
        </footer>

      </div>

      {/* Slide-out Navigation Drawer for Mobile/Tablet Screens */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div 
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/60 transition-opacity"
          ></div>

          {/* Drawer content */}
          <aside className={`relative w-64 max-w-xs bg-white dark:bg-slate-800 flex flex-col h-full shadow-2xl p-4 space-y-6 ${isRtl ? "mr-0 ml-auto" : "ml-0 mr-auto"}`}>
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
              <div className="flex items-center space-x-1.5 space-x-reverse">
                <IAETLogo size={24} />
                <AppLogo size={20} />
                <span className="font-extrabold text-[11px] text-slate-900 dark:text-white">IAET AI HR</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-slate-400 p-1">
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center space-x-3.5 space-x-reverse px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive 
                        ? "bg-blue-600 text-white" 
                        : "text-slate-500 hover:text-slate-800 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-slate-100 dark:border-slate-700 pt-4 text-center space-y-3">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{currentUser.name}</p>
              <button
                onClick={handleLogout}
                className="w-full py-2 bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 space-x-reverse"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{isRtl ? "خروج" : "Sign Out"}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

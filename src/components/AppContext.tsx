import React, { createContext, useContext, useState, useEffect } from "react";
import { translations, Language } from "../data/translations";
import { User, UserRole, Job, Candidate, MatchAnalysis, AuditLog, AdminSettings } from "../types";

interface AppContextType {
  language: Language;
  t: any;
  setLanguage: (lang: Language) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Data State
  jobs: Job[];
  candidates: Candidate[];
  analyses: MatchAnalysis[];
  auditLogs: AuditLog[];
  settings: AdminSettings;
  isLoading: boolean;
  
  // Actions
  refreshData: () => Promise<void>;
  createJob: (job: Omit<Job, "id" | "createdAt">) => Promise<Job | null>;
  updateJob: (id: string, job: Partial<Job>) => Promise<boolean>;
  deleteJob: (id: string) => Promise<boolean>;
  deleteCandidate: (id: string) => Promise<boolean>;
  parseJobAI: (text: string, fileDataUrl: string | null) => Promise<Partial<Job>>;
  parseCandidateAI: (text: string, fileDataUrl: string | null) => Promise<Partial<Candidate>>;
  runMatchAnalysisAI: (jobId: string, candidateId: string) => Promise<MatchAnalysis | null>;
  saveAnalysisNotes: (analysisId: string, notes: string) => Promise<boolean>;
  saveAdminThresholds: (accept: number, review: number) => Promise<boolean>;
  restoreSystemBackup: (backupData: any) => Promise<boolean>;
  addManualAuditLog: (action: string, details: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Lang preference
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("iaet_lang");
    return (saved === "ar" || saved === "en") ? saved : "en";
  });

  // Theme preference
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("iaet_theme");
    return saved === "dark" ? "dark" : "light";
  });

  // Session
  const [currentUser, setCurrentUserState] = useState<User | null>(() => {
    const saved = localStorage.getItem("iaet_user");
    return saved ? JSON.parse(saved) : null;
  });

  // Active view tab
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  // Core records
  const [jobs, setJobs] = useState<Job[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [analyses, setAnalyses] = useState<MatchAnalysis[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [settings, setSettings] = useState<AdminSettings>({
    acceptThreshold: 80,
    reviewThreshold: 60,
    departments: [],
    supportedLanguages: ["Arabic", "English"],
    reportTemplates: [],
    allowBackup: true
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Set Language
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("iaet_lang", lang);
  };

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("iaet_theme", next);
      return next;
    });
  };

  // Sync RTL/LTR and Dark/Light html classes
  useEffect(() => {
    const dir = translations[language].dir;
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [language, theme]);

  // Set Session User
  const setCurrentUser = (user: User | null) => {
    setCurrentUserState(user);
    if (user) {
      localStorage.setItem("iaet_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("iaet_user");
    }
  };

  // Fetch all records from backend
  const refreshData = async () => {
    setIsLoading(true);
    try {
      // Parallel fetches for speed
      const [jobsRes, candRes, analRes, logsRes, setRes] = await Promise.all([
        fetch("/api/jobs"),
        fetch("/api/candidates"),
        fetch("/api/analyses"),
        fetch("/api/audit-logs"),
        fetch("/api/settings")
      ]);

      if (jobsRes.ok) setJobs(await jobsRes.json());
      if (candRes.ok) setCandidates(await candRes.json());
      if (analRes.ok) setAnalyses(await analRes.json());
      if (logsRes.ok) setAuditLogs(await logsRes.json());
      if (setRes.ok) setSettings(await setRes.json());

    } catch (error) {
      console.error("Failed to fetch full-stack database, running in-memory fallback:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch initial data on mount
  useEffect(() => {
    refreshData();
  }, []);

  // API wrappers

  const createJob = async (job: Omit<Job, "id" | "createdAt">): Promise<Job | null> => {
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...job, createdBy: currentUser?.id })
      });
      if (res.ok) {
        const added: Job = await res.json();
        setJobs(prev => [added, ...prev]);
        refreshData();
        return added;
      }
    } catch (err) {
      console.error("Error creating job:", err);
    }
    return null;
  };

  const updateJob = async (id: string, job: Partial<Job>): Promise<boolean> => {
    try {
      const res = await fetch(`/api/jobs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...job, updatedBy: currentUser?.id })
      });
      if (res.ok) {
        refreshData();
        return true;
      }
    } catch (err) {
      console.error("Error updating job:", err);
    }
    return false;
  };

  const deleteJob = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/jobs/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setJobs(prev => prev.filter(j => j.id !== id));
        refreshData();
        return true;
      }
    } catch (err) {
      console.error("Error deleting job:", err);
    }
    return false;
  };

  const deleteCandidate = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/candidates/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setCandidates(prev => prev.filter(c => c.id !== id));
        setAnalyses(prev => prev.filter(a => a.candidateId !== id));
        refreshData();
        return true;
      }
    } catch (err) {
      console.error("Error deleting candidate:", err);
    }
    return false;
  };

  const parseJobAI = async (text: string, fileDataUrl: string | null): Promise<Partial<Job>> => {
    try {
      const res = await fetch("/api/ai/parse-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, fileDataUrl, userId: currentUser?.id })
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.error("Error parsing job with AI:", err);
    }
    return {};
  };

  const parseCandidateAI = async (text: string, fileDataUrl: string | null): Promise<Partial<Candidate>> => {
    try {
      const res = await fetch("/api/ai/parse-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, fileDataUrl })
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.error("Error parsing candidate CV with AI:", err);
    }
    return {};
  };

  const runMatchAnalysisAI = async (jobId: string, candidateId: string): Promise<MatchAnalysis | null> => {
    try {
      const job = jobs.find(j => j.id === jobId);
      const candidate = candidates.find(c => c.id === candidateId);
      if (!job || !candidate) return null;

      const res = await fetch("/api/ai/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job, candidate, userId: currentUser?.id })
      });

      if (res.ok) {
        const analysisData = await res.json();
        const completedAnalysis = {
          ...analysisData,
          id: `anal-${Date.now()}`,
          jobId,
          candidateId,
          createdAt: new Date().toISOString()
        };

        // Post this completed analysis to backend database
        const saveRes = await fetch("/api/analyses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(completedAnalysis)
        });

        if (saveRes.ok) {
          refreshData();
          return completedAnalysis;
        }
      }
    } catch (err) {
      console.error("Error running semantic matching analysis:", err);
    }
    return null;
  };

  const saveAnalysisNotes = async (analysisId: string, notes: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/analyses/${analysisId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recruiterNotes: notes })
      });
      if (res.ok) {
        refreshData();
        return true;
      }
    } catch (err) {
      console.error("Error saving notes:", err);
    }
    return false;
  };

  const saveAdminThresholds = async (accept: number, review: number): Promise<boolean> => {
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          acceptThreshold: accept, 
          reviewThreshold: review,
          updatedBy: currentUser?.id 
        })
      });
      if (res.ok) {
        refreshData();
        return true;
      }
    } catch (err) {
      console.error("Error updating thresholds:", err);
    }
    return false;
  };

  const restoreSystemBackup = async (backupData: any): Promise<boolean> => {
    try {
      const res = await fetch("/api/db-state/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(backupData)
      });
      if (res.ok) {
        refreshData();
        return true;
      }
    } catch (err) {
      console.error("Error restoring system database:", err);
    }
    return false;
  };

  const addManualAuditLog = async (action: string, details: string) => {
    // In a real application, audit logs are saved server-side during actions. This manually forces sync.
    await refreshData();
  };

  // Shorthand for translation helper
  const t = (key: string) => {
    const translationSet = translations[language] as any;
    return translationSet[key] || key;
  };

  return (
    <AppContext.Provider value={{
      language,
      t,
      setLanguage,
      theme,
      toggleTheme,
      currentUser,
      setCurrentUser,
      activeTab,
      setActiveTab,
      jobs,
      candidates,
      analyses,
      auditLogs,
      settings,
      isLoading,
      refreshData,
      createJob,
      updateJob,
      deleteJob,
      deleteCandidate,
      parseJobAI,
      parseCandidateAI,
      runMatchAnalysisAI,
      saveAnalysisNotes,
      saveAdminThresholds,
      restoreSystemBackup,
      addManualAuditLog
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

import React from "react";
import { useApp } from "./AppContext";
import { Briefcase, Users, CheckCircle, AlertTriangle, XCircle, TrendingUp, Calendar, Clock, ArrowRight } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { DecisionStatus } from "../types";

export const Dashboard: React.FC = () => {
  const { t, language, jobs, candidates, analyses, auditLogs, setActiveTab } = useApp();
  const isRtl = language === "ar";

  // Calculate stats
  const totalJobsCount = jobs.length;
  const totalApplicantsCount = candidates.length;
  
  // Analyses count
  const acceptedCount = analyses.filter(a => a.decision === DecisionStatus.ACCEPTED).length;
  const reviewCount = analyses.filter(a => a.decision === DecisionStatus.MANUAL_REVIEW).length;
  const rejectedCount = analyses.filter(a => a.decision === DecisionStatus.REJECTED).length;
  const pendingReviewCount = totalApplicantsCount - (acceptedCount + reviewCount + rejectedCount);

  const avgMatchScore = analyses.length > 0
    ? Math.round(analyses.reduce((sum, a) => sum + a.overallMatchScore, 0) / analyses.length)
    : 0;

  // KPIs
  const kpis = [
    { 
      label: t("totalJobs"), 
      value: totalJobsCount, 
      color: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400", 
      icon: Briefcase,
      desc: isRtl ? "الوظائف المتاحة حالياً" : "Active career positions" 
    },
    { 
      label: t("totalApplicants"), 
      value: totalApplicantsCount, 
      color: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400", 
      icon: Users,
      desc: isRtl ? "السير الذاتية المسجلة" : "Sourced applicant profiles"
    },
    { 
      label: t("accepted"), 
      value: acceptedCount, 
      color: "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400", 
      icon: CheckCircle,
      desc: isRtl ? "تجاوزوا حد القبول" : "Match score >= threshold"
    },
    { 
      label: t("pendingReview"), 
      value: reviewCount + pendingReviewCount, 
      color: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400", 
      icon: AlertTriangle,
      desc: isRtl ? "بحاجة لمراجعة بشرية" : "Profiles pending audit"
    },
    { 
      label: t("rejected"), 
      value: rejectedCount, 
      color: "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400", 
      icon: XCircle,
      desc: isRtl ? "لم يستوفوا المؤهلات" : "Low compatibility match"
    },
    { 
      label: t("avgMatchScore"), 
      value: `${avgMatchScore}%`, 
      color: "bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400", 
      icon: TrendingUp,
      desc: isRtl ? "لمجمل عمليات المطابقة" : "Across all parsed CVs"
    }
  ];

  // Recharts Chart Data
  const decisionData = [
    { name: t("accepted"), value: acceptedCount, color: "#10B981" },
    { name: t("pendingReview"), value: reviewCount, color: "#F59E0B" },
    { name: t("rejected"), value: rejectedCount, color: "#EF4444" }
  ].filter(d => d.value > 0);

  // If empty, preload mock chart values
  const finalDecisionData = decisionData.length > 0 
    ? decisionData 
    : [
        { name: t("accepted"), value: 4, color: "#10B981" },
        { name: t("pendingReview"), value: 2, color: "#F59E0B" },
        { name: t("rejected"), value: 1, color: "#EF4444" }
      ];

  // Departments Chart Data
  const deptMap: { [key: string]: number } = {};
  jobs.forEach(j => {
    deptMap[j.department] = (deptMap[j.department] || 0) + 1;
  });
  const deptData = Object.keys(deptMap).map(key => ({
    name: key,
    jobs: deptMap[key]
  }));

  const finalDeptData = deptData.length > 0
    ? deptData
    : [
        { name: isRtl ? "هندسة الطيران" : "Aero Eng.", jobs: 3 },
        { name: isRtl ? "الإلكترونيات" : "Avionics", jobs: 2 },
        { name: isRtl ? "العمليات" : "Operations", jobs: 1 }
      ];

  const COLORS = ["#10B981", "#F59E0B", "#EF4444", "#3B82F6", "#8B5CF6"];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t("welcome")}, {isRtl ? "لجنة الاختيار بالمعهد" : "IAET Selection Board"}!
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isRtl 
              ? "مساعدك الذكي بالذكاء الاصطناعي مهيأ لمطابقة السير الذاتية لمهندسي وأخصائيي الطيران." 
              : "Your intelligent HR copilot is optimized for evaluating aerospace engineers, pilots, and academic researchers."}
          </p>
        </div>
        
        {/* Quick action trigger to candidates upload */}
        <button 
          onClick={() => setActiveTab("candidates")}
          className="flex items-center justify-center space-x-2 space-x-reverse px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-colors cursor-pointer shadow-md shadow-blue-500/10"
        >
          <Users className="h-4 w-4" />
          <span>{t("uploadCV")}</span>
          <ArrowRight className={`h-4 w-4 transform ${isRtl ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* KPI Responsive Grid */}
      {/* Switch between 4 columns on desktop, 2 on tablet, 1 on mobile browser */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {kpi.value}
                </span>
                <div className={`p-2.5 rounded-xl ${kpi.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-3">
                {kpi.label}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">
                {kpi.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Visual Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Pie Chart: Status Breakdown */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4 lg:col-span-1">
          <h3 className="text-base font-bold text-slate-900 dark:text-white border-b pb-3 border-slate-100 dark:border-slate-700">
            {isRtl ? "توزيع القرارات المبدئية للمتقدمين" : "Initial Screening Distribution"}
          </h3>
          <div className="h-[240px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={finalDecisionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {finalDecisionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: "12px", 
                    border: "none", 
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    fontSize: "12px"
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2">
            {finalDecisionData.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-center space-x-1.5 space-x-reverse">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="text-slate-500 dark:text-slate-400 font-semibold">{item.name}</span>
                </div>
                <p className="font-extrabold text-slate-800 dark:text-white text-sm">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart: Jobs per Department */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4 lg:col-span-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white border-b pb-3 border-slate-100 dark:border-slate-700">
            {isRtl ? "المراكز الشاغرة حسب الأقسام العلمية" : "Job Openings by Scientific Department"}
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={finalDeptData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: "#94A3B8", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fill: "#94A3B8", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  cursor={{ fill: "rgba(148, 163, 184, 0.05)", radius: 8 }}
                  contentStyle={{ 
                    borderRadius: "12px", 
                    border: "none", 
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    fontSize: "12px"
                  }} 
                />
                <Bar dataKey="jobs" fill="#2563EB" radius={[8, 8, 0, 0]} barSize={36}>
                  {finalDeptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Lists Section: Recent Jobs & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Latest Candidates / Uploads */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-4 border-slate-100 dark:border-slate-700">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t("latestCVs")}
            </h3>
            <button 
              onClick={() => setActiveTab("candidates")} 
              className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center space-x-1 space-x-reverse cursor-pointer hover:underline"
            >
              <span>{t("viewAll")}</span>
              <ArrowRight className={`h-3 w-3 transform ${isRtl ? "rotate-180" : ""}`} />
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {candidates.slice(0, 4).map((cand) => {
              const analysis = analyses.find(a => a.candidateId === cand.id);
              return (
                <div key={cand.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-800 dark:text-white hover:text-blue-600 cursor-pointer" onClick={() => setActiveTab("candidates")}>
                      {cand.name}
                    </p>
                    <p className="text-[11px] text-slate-400 font-medium">
                      {cand.university} • {cand.experienceYears} {isRtl ? "سنوات خبرة" : "years experience"}
                    </p>
                  </div>
                  
                  {/* Matching score or upload state */}
                  {analysis ? (
                    <div className="flex items-center space-x-2.5 space-x-reverse">
                      <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                        analysis.decision === DecisionStatus.ACCEPTED 
                          ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                          : analysis.decision === DecisionStatus.MANUAL_REVIEW
                          ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-400"
                          : "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                      }`}>
                        {analysis.overallMatchScore}% Match
                      </span>
                    </div>
                  ) : (
                    <span className="text-[10px] bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400 px-2.5 py-1 rounded-full font-bold">
                      {isRtl ? "غير محلل" : "Unanalyzed"}
                    </span>
                  )}
                </div>
              );
            })}
            
            {candidates.length === 0 && (
              <div className="py-8 text-center text-slate-400 dark:text-slate-500 text-xs font-semibold">
                {isRtl ? "لا توجد سير ذاتية مرفوعة حالياً." : "No uploaded resumes in the database yet."}
              </div>
            )}
          </div>
        </div>

        {/* Recent System Activity Log */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-4 border-slate-100 dark:border-slate-700">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t("recentActivity")}
            </h3>
            <button 
              onClick={() => setActiveTab("reports")} 
              className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center space-x-1 space-x-reverse cursor-pointer hover:underline"
            >
              <span>{t("viewAll")}</span>
              <ArrowRight className={`h-3 w-3 transform ${isRtl ? "rotate-180" : ""}`} />
            </button>
          </div>

          <div className="relative pl-4 pr-4 border-l-2 border-slate-100 dark:border-slate-700 ml-2 space-y-6">
            {auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-blue-600 ring-4 ring-white dark:ring-slate-800"></div>
                
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-extrabold text-slate-800 dark:text-white">
                      {log.action}
                    </p>
                    <span className="text-[9px] text-slate-400 font-bold flex items-center">
                      <Clock className="h-2.5 w-2.5 mr-1 ml-1" />
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                    {log.details}
                  </p>
                  <p className="text-[9px] text-slate-400 font-bold">
                    By {log.userName} ({log.userRole})
                  </p>
                </div>
              </div>
            ))}
            
            {auditLogs.length === 0 && (
              <div className="py-8 text-center text-slate-400 dark:text-slate-500 text-xs font-semibold pl-0 pr-0">
                {isRtl ? "لا توجد سجلات عمليات مؤرشفة." : "No action logs recorded yet."}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

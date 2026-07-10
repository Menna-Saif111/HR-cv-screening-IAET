import React, { useState } from "react";
import { useApp } from "./AppContext";
import { 
  FileText, Download, ShieldCheck, Printer, Search, Calendar, Landmark, 
  TrendingUp, Award, HelpCircle, CheckSquare, ListFilter, Cpu 
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Cell } from "recharts";
import { DecisionStatus } from "../types";

export const Reports: React.FC = () => {
  const { t, language, candidates, analyses, auditLogs, jobs } = useApp();
  const isRtl = language === "ar";

  const [activeReportTab, setActiveReportTab] = useState<"analytics" | "audits">("analytics");
  const [logSearchQuery, setLogSearchQuery] = useState("");
  const [logActionFilter, setLogActionFilter] = useState("All");

  // Calculate stats
  // 1. University contributor ratio
  const uniMap: { [key: string]: number } = {};
  candidates.forEach(c => {
    if (c.university) {
      uniMap[c.university] = (uniMap[c.university] || 0) + 1;
    }
  });
  const uniChartData = Object.keys(uniMap).map(key => ({
    name: key.length > 18 ? key.substring(0, 15) + "..." : key,
    candidates: uniMap[key]
  })).sort((a,b) => b.candidates - a.candidates).slice(0, 5);

  // 2. Average score by department
  const deptScores: { [key: string]: { total: number, count: number } } = {};
  analyses.forEach(a => {
    const jobObj = jobs.find(j => j.id === a.jobId);
    if (jobObj) {
      if (!deptScores[jobObj.department]) {
        deptScores[jobObj.department] = { total: 0, count: 0 };
      }
      deptScores[jobObj.department].total += a.overallMatchScore;
      deptScores[jobObj.department].count += 1;
    }
  });
  const deptScoreChartData = Object.keys(deptScores).map(key => ({
    name: key.length > 18 ? key.substring(0, 15) + "..." : key,
    averageScore: Math.round(deptScores[key].total / deptScores[key].count)
  }));

  // CSV Exporter Helper
  const downloadCSV = () => {
    const headers = [
      isRtl ? "اسم المتقدم" : "Candidate Name",
      isRtl ? "البريد الإلكتروني" : "Email",
      isRtl ? "الجامعة" : "University",
      isRtl ? "سنوات الخبرة" : "Years Experience",
      isRtl ? "المنصب المستهدف" : "Target Job",
      isRtl ? "نسبة المطابقة" : "Overall Match Score",
      isRtl ? "قرار الفرز" : "Screening Decision",
      isRtl ? "تاريخ التقييم" : "Evaluation Date"
    ];

    const rows = analyses.map(a => {
      const cand = candidates.find(c => c.id === a.candidateId);
      const job = jobs.find(j => j.id === a.jobId);
      return [
        cand?.name || "N/A",
        cand?.email || "N/A",
        cand?.university || "N/A",
        cand?.experienceYears || 0,
        job?.title || "N/A",
        `${a.overallMatchScore}%`,
        a.decision,
        new Date(a.createdAt).toLocaleDateString()
      ];
    });

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(","), ...rows.map(e => e.map(val => `"${val}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `IAET_Recruitment_Report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF Export using native window printing with tailored CSS
  const printReportPDF = () => {
    window.print();
  };

  // Audit Log Filters
  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.details.toLowerCase().includes(logSearchQuery.toLowerCase()) || 
                          log.userName.toLowerCase().includes(logSearchQuery.toLowerCase()) ||
                          log.action.toLowerCase().includes(logSearchQuery.toLowerCase());
    const matchesAction = logActionFilter === "All" || log.action === logActionFilter;
    return matchesSearch && matchesAction;
  });

  const uniqueActions = ["Login", "Create Job", "Edit Job", "Delete Job", "Upload CV", "Delete Candidate", "AI Parse Job", "AI Matching Engine", "Update Settings", "Edit Analysis"];

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

  return (
    <div className="space-y-8 animate-fade-in print:bg-white print:p-8">
      
      {/* Print-Only Academic Banner */}
      <div className="hidden print:flex items-center justify-between border-b-2 border-blue-600 pb-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Institute of Aviation Engineering and Technology</h1>
          <p className="text-xs text-slate-500">Embaba Airfield Campus, Giza • HR Recruitment Selection Board Dossier</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-slate-700">DATE: {new Date().toLocaleDateString()}</p>
          <p className="text-[10px] text-slate-400">DOCUMENT ID: IAET-RECRUIT-{Date.now().toString().substring(5)}</p>
        </div>
      </div>

      {/* Main Tabs switcher */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1 print:hidden">
        <div className="flex space-x-6 space-x-reverse text-sm font-bold">
          <button
            onClick={() => setActiveReportTab("analytics")}
            className={`pb-3 border-b-2 transition-colors cursor-pointer ${
              activeReportTab === "analytics" 
                ? "border-blue-600 text-blue-600 dark:text-blue-400" 
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            {isRtl ? "مؤشرات التحليلات الذكية" : "AI Intelligence Analytics"}
          </button>
          
          <button
            onClick={() => setActiveReportTab("audits")}
            className={`pb-3 border-b-2 transition-colors cursor-pointer ${
              activeReportTab === "audits" 
                ? "border-blue-600 text-blue-600 dark:text-blue-400" 
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            {isRtl ? "سجل الرقابة والأمان (Audit)" : "Security & Audit Logs"}
          </button>
        </div>

        {/* Exporters buttons group */}
        {activeReportTab === "analytics" && (
          <div className="flex items-center space-x-2 space-x-reverse pb-1.5">
            <button
              onClick={downloadCSV}
              className="p-2 bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg border border-slate-200 dark:border-slate-600 text-xs font-bold hover:bg-slate-100 transition-colors cursor-pointer flex items-center space-x-1 space-x-reverse"
              title={isRtl ? "تحميل كملف إكسيل" : "Download Excel/CSV Dossier"}
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">{isRtl ? "تصدير Excel/CSV" : "Export Excel/CSV"}</span>
            </button>

            <button
              onClick={printReportPDF}
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1 space-x-reverse shadow-xs shadow-blue-500/10"
              title={isRtl ? "طباعة Dossier PDF" : "Print Dossier PDF"}
            >
              <Printer className="h-4 w-4" />
              <span className="hidden sm:inline">{isRtl ? "تصدير تقرير PDF" : "Print PDF Dossier"}</span>
            </button>
          </div>
        )}
      </div>

      {/* TAB CONTENT: ANALYTICS */}
      {activeReportTab === "analytics" && (
        <div className="space-y-8">
          
          {/* Charts grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:grid-cols-1">
            
            {/* 1. Universities contribution bar */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center border-b pb-3 border-slate-100 dark:border-slate-700">
                <Landmark className="h-4 w-4 mr-1.5 ml-1.5 text-blue-600" />
                {isRtl ? "أكثر الجامعات المصرية توريداً للسير الذاتية" : "Top Sourced Egyptian Universities Ratio"}
              </h3>

              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={uniChartData.length > 0 ? uniChartData : [
                    { name: "Cairo Univ", candidates: 5 },
                    { name: "Ain Shams", candidates: 3 },
                    { name: "IAET Graduates", candidates: 2 }
                  ]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fill: "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "12px" }} />
                    <Bar dataKey="candidates" fill="#3B82F6" radius={[6, 6, 0, 0]} barSize={28}>
                      {uniChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 2. Avg score by Department bar */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center border-b pb-3 border-slate-100 dark:border-slate-700">
                <TrendingUp className="h-4 w-4 mr-1.5 ml-1.5 text-green-600" />
                {isRtl ? "متوسط نسبة مطابقة المتقدمين حسب القسم" : "Average Matching Score by Scientific Branch"}
              </h3>

              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deptScoreChartData.length > 0 ? deptScoreChartData : [
                    { name: "Aeronautical", averageScore: 84 },
                    { name: "Avionics", averageScore: 78 },
                    { name: "Operations", averageScore: 68 }
                  ]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fill: "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "12px" }} />
                    <Bar dataKey="averageScore" fill="#10B981" radius={[6, 6, 0, 0]} barSize={28}>
                      {deptScoreChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[(index + 1) % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Dossier Table listing all matched files */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {isRtl ? "سجل تقارير الفرز والتقييم التفصيلية" : "Historical AI Matching & Dossier Records"}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-500 dark:text-slate-400 font-semibold border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-850 text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700">
                    <th className="p-3 text-right text-slate-700 dark:text-slate-200 font-bold">{isRtl ? "الاسم" : "Candidate"}</th>
                    <th className="p-3">{isRtl ? "الجامعة" : "University"}</th>
                    <th className="p-3">{isRtl ? "المنصب المستهدف" : "Target Position"}</th>
                    <th className="p-3 text-center">{isRtl ? "نقاط المطابقة" : "Match Score"}</th>
                    <th className="p-3 text-center">{isRtl ? "تاريخ الفرز" : "Evaluation Date"}</th>
                    <th className="p-3 text-center">{isRtl ? "القرار المبدئي" : "Decision Badge"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {analyses.map((a) => {
                    const cand = candidates.find(c => c.id === a.candidateId);
                    const job = jobs.find(j => j.id === a.jobId);
                    return (
                      <tr key={a.id} className="hover:bg-slate-50/30 dark:hover:bg-slate-750/30">
                        <td className="p-3 font-bold text-slate-800 dark:text-white text-right">{cand?.name || "N/A"}</td>
                        <td className="p-3">{cand?.university || "N/A"}</td>
                        <td className="p-3">{job?.title || "N/A"}</td>
                        <td className="p-3 text-center font-extrabold text-blue-600 dark:text-blue-400">{a.overallMatchScore}%</td>
                        <td className="p-3 text-center">{new Date(a.createdAt).toLocaleDateString()}</td>
                        <td className="p-3 text-center">
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                            a.decision === DecisionStatus.ACCEPTED 
                              ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                              : a.decision === DecisionStatus.MANUAL_REVIEW
                              ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-400"
                              : "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                          }`}>
                            {a.decision}
                          </span>
                        </td>
                      </tr>
                    );
                  })}

                  {analyses.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-400 dark:text-slate-500">
                        {isRtl ? "لا توجد تقارير مطابقة مسجلة حالياً." : "No semantic match records exist in the database yet."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT: SECURITY AUDITS */}
      {activeReportTab === "audits" && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6 space-y-6">
          
          {/* Header instructions for HR auditing */}
          <div className="flex items-start space-x-3 space-x-reverse bg-blue-50/30 dark:bg-slate-900/50 p-4 rounded-xl border border-blue-100/30 dark:border-slate-750">
            <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                {isRtl ? "نظام الرقابة وسجل العمليات المعياري" : "Compliant Security & Audit Log Ledger"}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal mt-0.5">
                {isRtl 
                  ? "يتم هنا أرشفة وتوثيق مجمل حركات الموظفين بالمعهد، التعديلات الشاغرة، عمليات الفرز الدلالية، والولوج للنظام مع تتبع الأجهزة وعناوين IP للامتثال."
                  : "All structural database interactions, user authentication bounds, and automated Gemini matching API triggers are logged here. Includes precise role tracing and operator IP addresses."}
              </p>
            </div>
          </div>

          {/* Search bar & filter inside ledger */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder={isRtl ? "ابحث بالعملية، الموظف، أو التفاصيل..." : "Search audits by operator, action, details..."}
                value={logSearchQuery}
                onChange={(e) => setLogSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xl"
              />
            </div>

            <select
              value={logActionFilter}
              onChange={(e) => setLogActionFilter(e.target.value)}
              className="px-4 py-2 border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xl cursor-pointer"
            >
              <option value="All">{isRtl ? "كل العمليات" : "All Actions"}</option>
              {uniqueActions.map((act, i) => (
                <option key={i} value={act}>{act}</option>
              ))}
            </select>
          </div>

          {/* Audit Logs Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-500 dark:text-slate-400 font-semibold border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-850 text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700">
                  <th className="p-3 text-right text-slate-750 dark:text-slate-200 font-bold">{isRtl ? "الوقت والتاريخ" : "Timestamp"}</th>
                  <th className="p-3">{isRtl ? "العملية المنفذة" : "Action"}</th>
                  <th className="p-3">{isRtl ? "بواسطة الموظف" : "Operator Name"}</th>
                  <th className="p-3">{isRtl ? "الدور الأمني" : "RBAC Role"}</th>
                  <th className="p-3">{isRtl ? "تفاصيل التغيير" : "Transaction Details"}</th>
                  <th className="p-3 text-center">{isRtl ? "عنوان IP" : "IP Address"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/20 dark:hover:bg-slate-750/20">
                    <td className="p-3 text-right text-slate-400 font-bold whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="p-3 font-bold text-slate-800 dark:text-white whitespace-nowrap">
                      {log.action}
                    </td>
                    <td className="p-3 whitespace-nowrap">{log.userName}</td>
                    <td className="p-3 whitespace-nowrap">
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                        log.userRole === "Super Admin" 
                          ? "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400"
                          : log.userRole === "HR Manager"
                          ? "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400"
                          : "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                      }`}>
                        {log.userRole}
                      </span>
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300 leading-relaxed min-w-[220px]">
                      {log.details}
                    </td>
                    <td className="p-3 text-center font-mono text-slate-400 whitespace-nowrap">
                      {log.ipAddress}
                    </td>
                  </tr>
                ))}

                {filteredLogs.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400 dark:text-slate-500">
                      {isRtl ? "لم يتم العثور على سجلات مطابقة لمعايير التصفية." : "No audit trail records found matching search limits."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      )}

    </div>
  );
};

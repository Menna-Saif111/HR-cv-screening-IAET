import React, { useState } from "react";
import { useApp } from "./AppContext";
import { 
  Users, Upload, Search, Briefcase, ChevronRight, CheckCircle, AlertTriangle, XCircle, 
  TrendingUp, Award, BookOpen, Brain, Terminal, ShieldAlert, Zap, Clock, RefreshCw, FileText 
} from "lucide-react";
import { DecisionStatus } from "../types";

export const Candidates: React.FC = () => {
  const { 
    t, language, candidates, jobs, analyses, runMatchAnalysisAI, 
    deleteCandidate, saveAnalysisNotes, parseCandidateAI, refreshData, createJob
  } = useApp();
  
  const isRtl = language === "ar";

  // Selection states
  const [selectedCandId, setSelectedCandId] = useState<string | null>(candidates[0]?.id || null);
  const [targetPositionText, setTargetPositionText] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");

  // Initialize targetPositionText when jobs load
  React.useEffect(() => {
    if (jobs.length > 0 && !targetPositionText) {
      setTargetPositionText(jobs[0].title);
    }
  }, [jobs, targetPositionText]);

  const getOrCreateJobByTitle = async (titleText: string): Promise<string | null> => {
    const cleanTitle = titleText.trim();
    if (!cleanTitle) return null;
    
    // Check if there is an existing job with this title (case insensitive)
    const existingJob = jobs.find(j => j.title.toLowerCase() === cleanTitle.toLowerCase());
    if (existingJob) {
      return existingJob.id;
    }
    
    // Otherwise, create a new job on the fly with clean defaults
    const newJobPayload = {
      title: cleanTitle,
      department: "Aviation Systems Branch",
      employmentType: "Full-time" as const,
      requiredExperience: 2,
      education: "Bachelor's or Master's Degree",
      requiredSkills: [cleanTitle, "Aviation Systems", "Aeronautical Support", "Quality Standards"],
      technicalSkills: ["MATLAB", "Engineering Standards"],
      softSkills: ["Teamwork", "Problem Solving"],
      languages: ["English", "Arabic"],
      certificates: ["Syndicate Membership"],
      location: "Embaba Airfield Campus, Giza",
      priority: "Medium" as const,
      description: `Custom-created career position for ${cleanTitle} matching.`,
      responsibilities: ["Fulfill academic or technical support functions", "Maintain quality benchmarks"],
      requirements: ["Sufficient knowledge in the specialized field"],
      status: "Active" as any
    };
    
    const createdJob = await createJob(newJobPayload);
    return createdJob ? createdJob.id : null;
  };
  
  // Upload and parsing states
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadText, setUploadText] = useState("");
  const [uploadFileBase64, setUploadFileBase64] = useState<string | null>(null);
  const [uploadFileName, setUploadFileName] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [isParsingAI, setIsParsingAI] = useState(false);
  const [isMatchingAI, setIsMatchingAI] = useState(false);

  // Recruiter Notes state
  const [recruiterNotes, setRecruiterNotes] = useState("");
  const [isSavingNotes, setIsSavingNotes] = useState(false);

  // Active candidate and their analysis
  const activeCandidate = candidates.find(c => c.id === selectedCandId);
  const activeAnalysis = activeCandidate 
    ? analyses.find(a => a.candidateId === activeCandidate.id)
    : null;

  // Initialize Recruiter Notes on candidate select
  React.useEffect(() => {
    if (activeAnalysis) {
      setRecruiterNotes(activeAnalysis.recruiterNotes || "");
    } else {
      setRecruiterNotes("");
    }
  }, [selectedCandId, activeAnalysis]);

  // Handle Drag-and-Drop file
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadFileBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Run AI Parse + Match
  const handleUploadAndAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetPositionText.trim()) {
      alert(isRtl ? "يرجى كتابة المسمى الوظيفي المستهدف أولاً" : "Please type the target career position first");
      return;
    }
    if (!candidateName && !uploadFileBase64 && !uploadText) {
      alert(isRtl ? "يرجى توفير اسم المتقدم أو ملف السيرة الذاتية" : "Please provide candidate name or a resume file/text");
      return;
    }

    setIsParsingAI(true);
    try {
      // 1. AI CV Parser
      let parsedCV: any = {};
      if (uploadFileBase64 || uploadText) {
        parsedCV = await parseCandidateAI(uploadText, uploadFileBase64);
      }

      // Merge with manual fields
      const finalCandidatePayload = {
        name: candidateName || parsedCV.name || "Eng. New Applicant",
        email: parsedCV.email || "applicant@outlook.com",
        phone: parsedCV.phone || "+20-100-112233",
        university: parsedCV.university || "Faculty of Engineering",
        department: parsedCV.department || "Aviation Systems Branch",
        graduationYear: parsedCV.graduationYear || "2022",
        experienceYears: Number(parsedCV.experienceYears || 2),
        skills: parsedCV.skills?.length ? parsedCV.skills : ["Aviation", "MATLAB", "Aircraft systems"],
        certificates: parsedCV.certificates?.length ? parsedCV.certificates : [],
        languages: parsedCV.languages?.length ? parsedCV.languages : ["Arabic", "English"],
        summary: parsedCV.summary || "Imported resume profile",
        education: parsedCV.education || "Bachelor's Degree",
        workExperience: parsedCV.workExperience || [],
        projects: parsedCV.projects || []
      };

      // 2. Post Candidate to DB
      const candRes = await fetch("/api/candidates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalCandidatePayload)
      });

      if (candRes.ok) {
        const createdCand = await candRes.json();
        setSelectedCandId(createdCand.id);
        setShowUploadModal(false);
        
        // 3. Resolve Job and Trigger Deep Matching Engine
        setIsMatchingAI(true);
        const resolvedJobId = await getOrCreateJobByTitle(targetPositionText);
        if (resolvedJobId) {
          await runMatchAnalysisAI(resolvedJobId, createdCand.id);
          alert(isRtl ? "تم رفع السير الذاتية ومطابقتها بالذكاء الاصطناعي بنجاح!" : "Resume uploaded and matched via Gemini engine successfully!");
        } else {
          alert(isRtl ? "فشل إنشاء أو تحديد الوظيفة المستهدفة" : "Failed to find or create the target career position");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Error occurred during AI processing. Please verify credentials.");
    } finally {
      setIsParsingAI(false);
      setIsMatchingAI(false);
      setCandidateName("");
      setUploadText("");
      setUploadFileBase64(null);
      setUploadFileName("");
      refreshData();
    }
  };

  const saveNotes = async () => {
    if (!activeAnalysis) return;
    setIsSavingNotes(true);
    try {
      await saveAnalysisNotes(activeAnalysis.id, recruiterNotes);
      alert(isRtl ? "تم حفظ ملاحظات المقابلين بنجاح" : "Recruiter notes updated successfully");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSavingNotes(false);
    }
  };

  const triggerRematch = async () => {
    if (!activeCandidate || !targetPositionText.trim()) return;
    setIsMatchingAI(true);
    try {
      const resolvedJobId = await getOrCreateJobByTitle(targetPositionText);
      if (resolvedJobId) {
        await runMatchAnalysisAI(resolvedJobId, activeCandidate.id);
        alert(isRtl ? "أعيد تشغيل المطابقة بنجاح" : "Gemini semantic analysis executed successfully");
      } else {
        alert(isRtl ? "فشل تحديد أو إنشاء الوظيفة المستهدفة" : "Failed to resolve target career position");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsMatchingAI(false);
    }
  };

  // Filter candidates list
  const filteredCandidates = candidates.filter(cand => {
    return cand.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
           cand.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
           cand.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm gap-4">
        
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder={isRtl ? "ابحث عن متقدم، جامعة، أو مهارة..." : "Search candidates, universities, skills..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center justify-center space-x-2 space-x-reverse px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-colors cursor-pointer shadow-md shadow-blue-500/10"
        >
          <Upload className="h-4 w-4" />
          <span>{t("uploadCV")}</span>
        </button>
      </div>

      {/* Two Column Layout on Desktop, stack on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Candidates Roster List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 dark:bg-slate-850 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
                <Users className="h-4.5 w-4.5 mr-1.5 ml-1.5 text-blue-600" />
                {isRtl ? "قائمة المتقدمين المسجلين" : "Applicant Profiles Directory"}
                <span className="ml-auto mr-auto px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-extrabold">
                  {filteredCandidates.length}
                </span>
              </h3>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-700 max-h-[64vh] overflow-y-auto">
              {filteredCandidates.map((cand) => {
                const isSelected = selectedCandId === cand.id;
                const analysis = analyses.find(a => a.candidateId === cand.id);
                
                return (
                  <div
                    key={cand.id}
                    onClick={() => setSelectedCandId(cand.id)}
                    className={`p-4 hover:bg-slate-50/50 dark:hover:bg-slate-750/50 transition-colors cursor-pointer ${
                      isSelected ? "bg-blue-50/50 dark:bg-slate-750 border-l-4 border-blue-600" : ""
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-800 dark:text-white">
                          {cand.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                          {cand.university} • {cand.experienceYears} {isRtl ? "سنوات خبرة" : "yrs exp"}
                        </p>
                      </div>

                      {analysis ? (
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          analysis.decision === DecisionStatus.ACCEPTED 
                            ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                            : analysis.decision === DecisionStatus.MANUAL_REVIEW
                            ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-400"
                            : "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                        }`}>
                          {analysis.overallMatchScore}%
                        </span>
                      ) : (
                        <span className="text-[9px] bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400 px-2 py-0.5 rounded font-bold">
                          {isRtl ? "غير محلل" : "Pending AI"}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {filteredCandidates.length === 0 && (
                <div className="py-16 text-center text-slate-400 dark:text-slate-500 text-xs font-semibold">
                  {isRtl ? "لا يوجد متقدمين مسجلين" : "No candidates found in directory"}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Deep AI analysis workspace */}
        <div className="lg:col-span-2 space-y-6">
          {activeCandidate ? (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden p-6 space-y-6">
              
              {/* Profile Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-6 border-slate-100 dark:border-slate-700 gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {activeCandidate.name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {activeCandidate.email} • {activeCandidate.phone} • {isRtl ? "تخرج" : "Class of"} {activeCandidate.graduationYear}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {activeCandidate.education} • {activeCandidate.university}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      if (confirm(isRtl ? "هل أنت متأكد من حذف هذا المتقدم وكل تحليلاته؟" : "Delete candidate profile and all matching reports permanently?")) {
                        deleteCandidate(activeCandidate.id);
                        setSelectedCandId(candidates[1]?.id || null);
                      }
                    }}
                    className="px-3.5 py-1.5 border border-red-100 dark:border-red-950/40 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    {isRtl ? "حذف الملف" : "Remove"}
                  </button>

                  <button
                    onClick={triggerRematch}
                    disabled={isMatchingAI}
                    className="px-4 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-700 dark:hover:bg-slate-600 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5 space-x-reverse cursor-pointer border border-slate-100 dark:border-slate-600"
                  >
                    <RefreshCw className={`h-3 w-3 ${isMatchingAI ? "animate-spin" : ""}`} />
                    <span>{isMatchingAI ? (isRtl ? "جاري التحليل..." : "Analyzing...") : (isRtl ? "إعادة مطابقة" : "Match Resume")}</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Job Selection Workspace */}
              {!activeAnalysis && (
                <div className="p-6 border border-dashed border-blue-200 dark:border-slate-600 bg-blue-50/20 dark:bg-slate-800/20 rounded-2xl space-y-4 text-center">
                  <Brain className="h-10 w-10 text-blue-500 mx-auto animate-pulse" />
                  <div className="max-w-md mx-auto space-y-1">
                    <h4 className="font-bold text-slate-800 dark:text-white text-sm">
                      {isRtl ? "مقارنة الملف بالمعايير الشاغرة" : "Align Profile against Job Standard"}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                      {isRtl 
                        ? "اكتب منصب المعهد المستهدف أدناه لتشغيل محرك المطابقة الدلالي وقراءة المهارات المفقودة."
                        : "Type any target IAET career position below to run the semantic parser and calculate candidate suitability."}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-lg mx-auto pt-2">
                    <input
                      type="text"
                      value={targetPositionText}
                      onChange={(e) => setTargetPositionText(e.target.value)}
                      placeholder={isRtl ? "اكتب المنصب الوظيفي المستهدف..." : "Type target career position..."}
                      className="px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl text-xs bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-full font-bold"
                    />

                    <button
                      onClick={triggerRematch}
                      className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-md w-full sm:w-auto shrink-0"
                    >
                      {isRtl ? "تشغيل مطابقة الذكاء الاصطناعي" : "Calculate Match"}
                    </button>
                  </div>
                </div>
              )}

              {/* ACTIVE ANALYSIS PANELS */}
              {activeAnalysis && (
                <div className="space-y-8 animate-fade-in">
                  
                  {/* Scores Metrics Banner */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-700">
                    
                    {/* Overall radial match */}
                    <div className="flex flex-col items-center justify-center text-center p-3 border-r md:border-r border-slate-100 dark:border-slate-700 space-y-2">
                      <div className="relative flex items-center justify-center h-20 w-20">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="40" cy="40" r="34" stroke="rgba(148, 163, 184, 0.15)" strokeWidth="6" fill="transparent" />
                          <circle cx="40" cy="40" r="34" stroke="#2563EB" strokeWidth="6" fill="transparent" 
                            strokeDasharray={2 * Math.PI * 34}
                            strokeDashoffset={2 * Math.PI * 34 * (1 - activeAnalysis.overallMatchScore / 100)}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute text-base font-extrabold text-slate-900 dark:text-white">
                          {activeAnalysis.overallMatchScore}%
                        </span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{t("overallMatchScore")}</p>
                    </div>

                    {/* Category scores */}
                    <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
                      <div className="space-y-0.5 text-center sm:text-left">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">{isRtl ? "ملاءمة المهارات" : "Skill Alignment"}</p>
                        <p className="text-base font-extrabold text-slate-800 dark:text-white">{activeAnalysis.skillMatchScore}%</p>
                      </div>

                      <div className="space-y-0.5 text-center sm:text-left">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">{isRtl ? "ملاءمة الخبرة" : "Experience Fit"}</p>
                        <p className="text-base font-extrabold text-slate-800 dark:text-white">{activeAnalysis.experienceMatchScore}%</p>
                      </div>

                      <div className="space-y-0.5 text-center sm:text-left">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">{isRtl ? "الاعتمادات والشهادات" : "Credentials"}</p>
                        <p className="text-base font-extrabold text-slate-800 dark:text-white">{activeAnalysis.certificationMatchScore}%</p>
                      </div>

                      {/* Decision status badge */}
                      <div className="flex flex-col items-center justify-center p-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                        <span className={`text-[9px] font-bold uppercase tracking-wide ${
                          activeAnalysis.decision === DecisionStatus.ACCEPTED 
                            ? "text-green-600"
                            : activeAnalysis.decision === DecisionStatus.MANUAL_REVIEW
                            ? "text-yellow-600"
                            : "text-red-600"
                        }`}>
                          {t("decision")}
                        </span>
                        <span className={`text-xs font-extrabold mt-0.5 px-2.5 py-0.5 rounded ${
                          activeAnalysis.decision === DecisionStatus.ACCEPTED 
                            ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                            : activeAnalysis.decision === DecisionStatus.MANUAL_REVIEW
                            ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-400"
                            : "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                        }`}>
                          {activeAnalysis.decision}
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Skills Alignment Matrix */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
                      <Zap className="h-4 w-4 mr-1.5 ml-1.5 text-yellow-500" />
                      {isRtl ? "مصفوفة مطابقة المهارات الدقيقة" : "Detailed Skill Alignment Matrix"}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Matched Skills list */}
                      <div className="p-4 border border-green-100 dark:border-green-950/30 bg-green-50/10 dark:bg-green-950/10 rounded-xl space-y-3">
                        <p className="text-xs font-bold text-green-700 dark:text-green-400 flex items-center">
                          <CheckCircle className="h-4 w-4 mr-1 ml-1" />
                          {isRtl ? "المهارات المتطابقة والموجودة" : "Matched Core Skills"}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeAnalysis.matchedSkills?.map((skill, i) => (
                            <span key={i} className="text-[10px] font-bold bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2.5 py-1 rounded">
                              {skill}
                            </span>
                          ))}
                          {!activeAnalysis.matchedSkills?.length && (
                            <span className="text-xs text-slate-400 font-medium">{isRtl ? "لم يتم الكشف عن مهارات متطابقة دقيقة" : "No exact matching skills found"}</span>
                          )}
                        </div>
                      </div>

                      {/* Missing Skills list */}
                      <div className="p-4 border border-red-100 dark:border-red-950/30 bg-red-50/10 dark:bg-red-950/10 rounded-xl space-y-3">
                        <p className="text-xs font-bold text-red-700 dark:text-red-400 flex items-center">
                          <XCircle className="h-4 w-4 mr-1 ml-1" />
                          {isRtl ? "المهارات المفقودة أو فجوات المعرفة" : "Identified Skill Gaps"}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeAnalysis.missingSkills?.map((skill, i) => (
                            <span key={i} className="text-[10px] font-bold bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-2.5 py-1 rounded">
                              {skill}
                            </span>
                          ))}
                          {!activeAnalysis.missingSkills?.length && (
                            <span className="text-xs text-green-600 font-bold">✓ {isRtl ? "لا توجد فجوات مهارية!" : "All required skills met!"}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Comparison Side-by-Side Card */}
                  <div className="bg-slate-50/50 dark:bg-slate-850 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
                      <FileText className="h-4.5 w-4.5 mr-1.5 ml-1.5 text-blue-600" />
                      {isRtl ? "مقارنة السيرة الذاتية بمتطلبات المعهد" : "Institute Standard vs. Candidate Comparison"}
                    </h3>

                    <div className="divide-y divide-slate-100 dark:divide-slate-700 text-xs font-semibold">
                      {/* Experience Comparison */}
                      <div className="grid grid-cols-1 md:grid-cols-3 py-3 gap-2">
                        <span className="text-slate-400">{isRtl ? "سنوات الخبرة المهنية" : "Work Experience Years"}</span>
                        <span className="md:col-span-2 text-slate-800 dark:text-white">
                          {activeAnalysis.experienceAnalysis?.yearsComparison || `Candidate: ${activeCandidate.experienceYears} years.`}
                        </span>
                      </div>

                      {/* Education Comparison */}
                      <div className="grid grid-cols-1 md:grid-cols-3 py-3 gap-2">
                        <span className="text-slate-400">{isRtl ? "المؤهل الدراسي" : "Education Degree"}</span>
                        <span className="md:col-span-2 text-slate-800 dark:text-white">
                          {activeAnalysis.educationMatch?.degree} ({activeAnalysis.educationMatch?.major})
                        </span>
                      </div>

                      {/* Certifications Comparison */}
                      <div className="grid grid-cols-1 md:grid-cols-3 py-3 gap-2">
                        <span className="text-slate-400">{isRtl ? "الشهادات والاعتمادات" : "Certificates / Syndicate"}</span>
                        <span className="md:col-span-2 text-slate-800 dark:text-white">
                          {activeAnalysis.certificationsCompare || (activeCandidate.certificates?.length ? activeCandidate.certificates.join(", ") : "None listed")}
                        </span>
                      </div>

                      {/* Aviation Industry Alignment */}
                      <div className="grid grid-cols-1 md:grid-cols-3 py-3 gap-2">
                        <span className="text-slate-400">{isRtl ? "مواءمة صناعة الطيران" : "Aviation Alignment"}</span>
                        <span className="md:col-span-2 text-slate-800 dark:text-white">
                          {activeAnalysis.experienceAnalysis?.industryComparison}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* SWOT SWOT Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Strengths */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{isRtl ? "أبرز نقاط القوة" : "Key Strengths"}</p>
                      <ul className="space-y-1.5">
                        {activeAnalysis.strengths?.map((str, idx) => (
                          <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-2 space-x-reverse leading-normal">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></span>
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Weaknesses / Risks */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{isRtl ? "الفجوات والتحفظات" : "Weaknesses / Gaps"}</p>
                      <ul className="space-y-1.5">
                        {activeAnalysis.weaknesses?.map((weak, idx) => (
                          <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-2 space-x-reverse leading-normal">
                            <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1.5 flex-shrink-0"></span>
                            <span>{weak}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Generated Interview Questions */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
                      <Brain className="h-4.5 w-4.5 mr-1.5 ml-1.5 text-blue-500" />
                      {isRtl ? "الأسئلة المقترحة لمقابلة التعيين الأكاديمية" : "Custom AI-Generated Interview Guidelines"}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Technical Interview Qs */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-850/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-2">
                        <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                          {isRtl ? "المحور التقني التخصصي" : "Technical & Avionics Axis"}
                        </p>
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-decimal pl-4 pr-4 leading-normal">
                          {activeAnalysis.interviewQuestions?.technical?.slice(0, 2).map((q, i) => (
                            <li key={i}>{q}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Scenario / Leadership Qs */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-850/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-2">
                        <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                          {isRtl ? "المحور السلوكي والقيادي" : "Scenario & Classroom Leadership"}
                        </p>
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-decimal pl-4 pr-4 leading-normal">
                          {activeAnalysis.interviewQuestions?.behavioral?.slice(0, 2).map((q, i) => (
                            <li key={i}>{q}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Suggested Onboarding Roadmap & Career targets */}
                  <div className="p-5 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 dark:from-slate-900/40 dark:to-slate-850/40 rounded-2xl border border-blue-100/30 dark:border-slate-700 space-y-4">
                    <h3 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider flex items-center">
                      <Terminal className="h-4 w-4 mr-1.5 ml-1.5" />
                      {isRtl ? "خارطة الطريق الموصى بها للترقي الأكاديمي" : "Academic Development & Onboarding Roadmap"}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
                      <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-xs space-y-1 border border-slate-100 dark:border-slate-750">
                        <p className="text-slate-400 text-[10px] uppercase">{isRtl ? "السنة الأولى (الدمج الأكاديمي)" : "Year 1 (Onboarding)"}</p>
                        <p className="text-slate-700 dark:text-slate-200 leading-normal">{activeAnalysis.careerRoadmap?.[0] || "Accustom EASA Part syllabus"}</p>
                      </div>

                      <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-xs space-y-1 border border-slate-100 dark:border-slate-750">
                        <p className="text-slate-400 text-[10px] uppercase">{isRtl ? "السنة الثالثة (التمكين والاعتماد)" : "Year 3 (Certification)"}</p>
                        <p className="text-slate-700 dark:text-slate-200 leading-normal">{activeAnalysis.careerRoadmap?.[1] || "Obtain higher engineering accreditation"}</p>
                      </div>

                      <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-xs space-y-1 border border-slate-100 dark:border-slate-750">
                        <p className="text-slate-400 text-[10px] uppercase">{isRtl ? "السنة الخامسة (الريادة البحثية)" : "Year 5 (Leadership)"}</p>
                        <p className="text-slate-700 dark:text-slate-200 leading-normal">{activeAnalysis.careerRoadmap?.[2] || "Co-publish aerospace research"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Recruiter Notes Section & Form Persistence */}
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-700 space-y-3">
                    <label className="text-xs font-bold text-slate-750 dark:text-slate-300 block">
                      {isRtl ? "ملاحظات لجنة التقييم والمقابلات" : "Evaluation Panel & Recruiter Notes"}
                    </label>
                    <textarea
                      value={recruiterNotes}
                      onChange={(e) => setRecruiterNotes(e.target.value)}
                      placeholder={isRtl ? "اكتب هنا التقييم المبدئي، ملاحظات الأداء والمقابلة الشفهية..." : "Enter initial screening notes, communication skills, syndicate check, or salary feedback..."}
                      rows={3}
                      className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={isSavingNotes}
                        onClick={saveNotes}
                        className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-md shadow-blue-500/10 disabled:opacity-50"
                      >
                        {isSavingNotes ? (isRtl ? "جاري الحفظ..." : "Saving...") : (isRtl ? "حفظ ملاحظات التقييم" : "Save Recruiter Notes")}
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-16 text-center text-slate-400 dark:text-slate-500 font-bold text-sm">
              {isRtl ? "يرجى تحديد متقدم من القائمة لعرض تقرير التقييم الدلالي." : "Please select an applicant from directory roster to load their semantic evaluation dashboard."}
            </div>
          )}
        </div>

      </div>

      {/* CV Drag-and-Drop Parser Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col">
            
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-850 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <h3 className="text-md font-bold text-slate-900 dark:text-white flex items-center">
                <Upload className="h-4.5 w-4.5 mr-1.5 ml-1.5 text-blue-600" />
                {isRtl ? "رفع وتحليل السيرة الذاتية عبر الذكاء الاصطناعي" : "Sourcing Portal: AI Resume Uploader & Parser"}
              </h3>
              <button onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold p-1 cursor-pointer">
                ✕
              </button>
            </div>

            <form onSubmit={handleUploadAndAnalyze} className="p-6 space-y-5">
              {/* Target Position Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {isRtl ? "المنصب المستهدف للتقييم بالمعهد" : "Target Career Position *"}
                </label>
                <input
                  type="text"
                  required
                  value={targetPositionText}
                  onChange={(e) => setTargetPositionText(e.target.value)}
                  placeholder={isRtl ? "مثال: مدرس هندسة الطيران، معيد نظم التحكم" : "e.g. Avionics Lecturer, Aerospace Structures Professor"}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl text-sm bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                />
              </div>

              {/* Applicant Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {isRtl ? "اسم المتقدم (اختياري، يملأ تلقائياً)" : "Candidate Full Name (Optional - AI extracts if empty)"}
                </label>
                <input
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder="e.g. Eng. Tarek Soliman"
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl text-sm bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Paste raw resume text */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {isRtl ? "الصق نص السيرة الذاتية هنا" : "Paste Raw CV Text / Portfolio"}
                </label>
                <textarea
                  value={uploadText}
                  onChange={(e) => setUploadText(e.target.value)}
                  placeholder={isRtl ? "الصق محتوى السيرة الذاتية مباشرة هنا..." : "Paste summary, research papers, previous EASA courses, or certifications..."}
                  rows={3}
                  className="w-full p-4 border border-slate-200 dark:border-slate-600 rounded-xl text-sm bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* OR Upload file (supports OCR via image, txt, pdf) */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {isRtl ? "أو ارفع ملف السيرة الذاتية (يدعم التعرف الضوئي OCR على الصور)" : "Or Upload Resume File (Supports Image OCR & PDF)"}
                </label>
                
                <div className="border-2 border-dashed border-slate-200 dark:border-slate-600 rounded-2xl flex flex-col items-center justify-center p-6 text-center bg-slate-50 dark:bg-slate-750 hover:bg-slate-100/50 cursor-pointer relative">
                  <input
                    type="file"
                    accept=".pdf,.docx,.txt,.png,.jpg,.jpeg"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <Upload className="h-8 w-8 text-slate-400 mb-2" />
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {uploadFileName || (isRtl ? "اسحب الملف هنا أو انقر للتصفح" : "Drag and drop your resume file here or click to browse")}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">Supports PDF, DOCX, TXT, PNG, JPG up to 10MB</p>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 space-x-reverse pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-5 py-2.5 bg-slate-100 dark:bg-slate-750 hover:bg-slate-200 text-slate-700 dark:text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  {t("cancel")}
                </button>
                <button
                  type="submit"
                  disabled={isParsingAI || isMatchingAI}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-md shadow-blue-500/15"
                >
                  {isParsingAI || isMatchingAI ? (isRtl ? "جاري المعالجة والمطابقة..." : "Sourcing & Parsing...") : (isRtl ? "بدء التحليل الدلالي والمطابقة" : "Import & Analyze Resume")}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

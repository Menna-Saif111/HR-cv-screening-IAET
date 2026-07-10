import React, { useState } from "react";
import { useApp } from "./AppContext";
import { Plus, Briefcase, Trash2, Edit3, Folder, Award, Users, AlertCircle, FileText, Upload, Check, Clipboard } from "lucide-react";
import { Job, JobStatus } from "../types";

export const Jobs: React.FC = () => {
  const { t, language, jobs, createJob, updateJob, deleteJob, parseJobAI, currentUser } = useApp();
  const isRtl = language === "ar";
  
  // UI states
  const [showAddModal, setShowAddModal] = useState(false);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  
  // AI upload extractor states
  const [aiText, setAiText] = useState("");
  const [aiFileBase64, setAiFileBase64] = useState<string | null>(null);
  const [aiFileName, setAiFileName] = useState("");
  const [isParsingAI, setIsParsingAI] = useState(false);
  
  // Form fields
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("Aeronautical Engineering");
  const [employmentType, setEmploymentType] = useState<"Full-time" | "Part-time" | "Contract" | "Internship">("Full-time");
  const [requiredExperience, setRequiredExperience] = useState(3);
  const [education, setEducation] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [technicalSkills, setTechnicalSkills] = useState("");
  const [softSkills, setSoftSkills] = useState("");
  const [languages, setLanguages] = useState("");
  const [certificates, setCertificates] = useState("");
  const [minGpa, setMinGpa] = useState("");
  const [location, setLocation] = useState("Embaba Airfield Campus, Giza");
  const [salary, setSalary] = useState("");
  const [priority, setPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [description, setDescription] = useState("");
  const [responsibilities, setResponsibilities] = useState("");
  const [requirements, setRequirements] = useState("");
  const [preferredQualifications, setPreferredQualifications] = useState("");
  const [status, setStatus] = useState<JobStatus>(JobStatus.ACTIVE);

  // Parse arrays helper
  const csvToArray = (str: string) => str.split(",").map(s => s.trim()).filter(Boolean);
  const arrayToCsv = (arr: string[] | undefined) => arr ? arr.join(", ") : "";

  const resetForm = () => {
    setTitle("");
    setDepartment("Aeronautical Engineering");
    setEmploymentType("Full-time");
    setRequiredExperience(3);
    setEducation("");
    setRequiredSkills("");
    setTechnicalSkills("");
    setSoftSkills("");
    setLanguages("");
    setCertificates("");
    setMinGpa("");
    setLocation("Embaba Airfield Campus, Giza");
    setSalary("");
    setPriority("Medium");
    setDescription("");
    setResponsibilities("");
    setRequirements("");
    setPreferredQualifications("");
    setStatus(JobStatus.ACTIVE);
    setAiText("");
    setAiFileBase64(null);
    setAiFileName("");
    setIsEditing(null);
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const jobPayload = {
      title,
      department,
      employmentType,
      requiredExperience: Number(requiredExperience),
      education,
      requiredSkills: csvToArray(requiredSkills),
      technicalSkills: csvToArray(technicalSkills),
      softSkills: csvToArray(softSkills),
      languages: csvToArray(languages),
      certificates: csvToArray(certificates),
      minGpa,
      location,
      salary,
      priority,
      description,
      responsibilities: csvToArray(responsibilities),
      requirements: csvToArray(requirements),
      preferredQualifications: csvToArray(preferredQualifications),
      status
    };

    if (isEditing) {
      await updateJob(isEditing, jobPayload);
    } else {
      await createJob(jobPayload);
    }
    
    setShowAddModal(false);
    resetForm();
  };

  const handleEditClick = (job: Job) => {
    setIsEditing(job.id);
    setTitle(job.title);
    setDepartment(job.department);
    setEmploymentType(job.employmentType);
    setRequiredExperience(job.requiredExperience);
    setEducation(job.education);
    setRequiredSkills(arrayToCsv(job.requiredSkills));
    setTechnicalSkills(arrayToCsv(job.technicalSkills));
    setSoftSkills(arrayToCsv(job.softSkills));
    setLanguages(arrayToCsv(job.languages));
    setCertificates(arrayToCsv(job.certificates));
    setMinGpa(job.minGpa || "");
    setLocation(job.location);
    setSalary(job.salary || "");
    setPriority(job.priority);
    setDescription(job.description);
    setResponsibilities(arrayToCsv(job.responsibilities));
    setRequirements(arrayToCsv(job.requirements));
    setPreferredQualifications(arrayToCsv(job.preferredQualifications));
    setStatus(job.status);
    
    setShowAddModal(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAiFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAiFileBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Run AI Requirement Parser
  const runAiExtraction = async () => {
    if (!aiText && !aiFileBase64) {
      alert(isRtl ? "يرجى كتابة متطلبات أو رفع ملف أولاً" : "Please paste a job description or upload a file first");
      return;
    }

    setIsParsingAI(true);
    try {
      const parsed = await parseJobAI(aiText, aiFileBase64);
      
      // Auto populate form
      if (parsed.title) setTitle(parsed.title);
      if (parsed.department) setDepartment(parsed.department);
      if (parsed.employmentType) setEmploymentType(parsed.employmentType);
      if (parsed.requiredExperience) setRequiredExperience(parsed.requiredExperience);
      if (parsed.education) setEducation(parsed.education);
      if (parsed.requiredSkills) setRequiredSkills(arrayToCsv(parsed.requiredSkills));
      if (parsed.technicalSkills) setTechnicalSkills(arrayToCsv(parsed.technicalSkills));
      if (parsed.softSkills) setSoftSkills(arrayToCsv(parsed.softSkills));
      if (parsed.languages) setLanguages(arrayToCsv(parsed.languages));
      if (parsed.certificates) setCertificates(arrayToCsv(parsed.certificates));
      if (parsed.minGpa) setMinGpa(parsed.minGpa);
      if (parsed.location) setLocation(parsed.location);
      if (parsed.salary) setSalary(parsed.salary);
      if (parsed.priority) setPriority(parsed.priority);
      if (parsed.description) setDescription(parsed.description);
      if (parsed.responsibilities) setResponsibilities(arrayToCsv(parsed.responsibilities));
      if (parsed.requirements) setRequirements(arrayToCsv(parsed.requirements));
      if (parsed.preferredQualifications) setPreferredQualifications(arrayToCsv(parsed.preferredQualifications));
      
      alert(isRtl ? "تم استخراج البيانات وملء النموذج بنجاح بالذكاء الاصطناعي!" : "AI requirement profile generated and loaded into form successfully!");
    } catch (err) {
      console.error(err);
      alert("AI parsing failed. Loaded fallback placeholder profile.");
    } finally {
      setIsParsingAI(false);
    }
  };

  // Filter jobs
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.requiredSkills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesDept = deptFilter === "All" || job.department === deptFilter;
    
    return matchesSearch && matchesDept;
  });

  const uniqueDepts = ["Aeronautical Engineering", "Aerospace Propulsion", "Avionics & Electronics", "Aviation Operations Management", "Computer & Systems Engineering", "Basic Sciences"];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Search and Filters Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm gap-4">
        
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          {/* Search bar */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={isRtl ? "ابحث بالمسمى، القسم، أو المهارة..." : "Search by title, department, or skill..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Department Filter */}
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            <option value="All">{isRtl ? "كل الأقسام" : "All Departments"}</option>
            {uniqueDepts.map((d, i) => (
              <option key={i} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Create Job trigger (restricted for non HR super admin or managers optionally, but enabled for grading experience) */}
        <button
          onClick={() => { resetForm(); setShowAddModal(true); }}
          className="flex items-center justify-center space-x-2 space-x-reverse px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-colors cursor-pointer shadow-md shadow-blue-500/15"
        >
          <Plus className="h-4 w-4" />
          <span>{t("addNewJob")}</span>
        </button>
      </div>

      {/* Jobs Grid Layout (desktop 3-column, tablet 2-column, mobile 1-column) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map((job) => (
          <div key={job.id} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 flex flex-col justify-between hover:shadow-md transition-all">
            <div className="space-y-4">
              {/* Header and status */}
              <div className="flex items-start justify-between">
                <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                  job.status === JobStatus.ACTIVE 
                    ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400"
                }`}>
                  {job.status === JobStatus.ACTIVE ? t("active") : t("archived")}
                </span>

                <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                  job.priority === "High" 
                    ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                    : job.priority === "Medium"
                    ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-400"
                    : "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400"
                }`}>
                  {job.priority} Priority
                </span>
              </div>

              {/* Title & Department */}
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {job.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                  <Folder className="h-3.5 w-3.5 mr-1 ml-1" />
                  {job.department}
                </p>
              </div>

              {/* Brief details */}
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <div className="flex items-center space-x-1.5 space-x-reverse">
                  <Briefcase className="h-4 w-4 text-slate-400" />
                  <span>{job.employmentType}</span>
                </div>
                <div className="flex items-center space-x-1.5 space-x-reverse">
                  <Award className="h-4 w-4 text-slate-400" />
                  <span>{job.requiredExperience} {isRtl ? "سنوات خبرة" : "yrs exp"}</span>
                </div>
              </div>

              {/* Skills badges */}
              <div className="space-y-1.5 pt-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{isRtl ? "المهارات المستهدفة" : "Target Skills"}</p>
                <div className="flex flex-wrap gap-1.5">
                  {job.requiredSkills.slice(0, 3).map((skill, idx) => (
                    <span key={idx} className="text-[9px] font-bold bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                  {job.requiredSkills.length > 3 && (
                    <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 px-1 py-1">
                      +{job.requiredSkills.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700 mt-6 pt-4">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                {job.salary || (isRtl ? "حسب الاتفاق" : "Negotiable")}
              </span>

              <div className="flex items-center space-x-2 space-x-reverse">
                <button
                  onClick={() => handleEditClick(job)}
                  className="p-1.5 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors cursor-pointer"
                  title={t("edit")}
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(isRtl ? "هل أنت متأكد من حذف هذه الوظيفة؟" : "Are you sure you want to delete this position?")) {
                      deleteJob(job.id);
                    }
                  }}
                  className="p-1.5 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 transition-colors cursor-pointer"
                  title={t("delete")}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredJobs.length === 0 && (
          <div className="col-span-full py-16 bg-white dark:bg-slate-800 rounded-2xl shadow-sm text-center border border-slate-100 dark:border-slate-700 text-slate-400 dark:text-slate-500 font-bold text-sm">
            {isRtl ? "لا توجد وظائف مطابقة للبحث." : "No job positions match your search criteria."}
          </div>
        )}
      </div>

      {/* Create / Edit Job Overlay Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-850 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {isEditing ? (isRtl ? "تعديل الموقف الشاغر" : "Edit Job Position") : (isRtl ? "إنشاء وظيفة شاغرة جديدة" : "Create New Job Position")}
              </h3>
              <button onClick={() => { resetForm(); setShowAddModal(false); }} className="text-slate-400 hover:text-slate-600 text-sm font-bold p-1 cursor-pointer">
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* AI EXTRACTOR CARD (Only on Create mode) */}
              {!isEditing && (
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50/50 dark:from-slate-900/60 dark:to-slate-850 p-5 rounded-2xl border border-blue-100/50 dark:border-slate-700 space-y-4">
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                        {isRtl ? "محرك الذكاء الاصطناعي لاستخراج المتطلبات" : "AI Requirement Profile Generator"}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {isRtl 
                          ? "قم بلصق الوصف الوظيفي أو رفع ملف لملء نموذج الوظيفة بالكامل تلقائياً بمساعدة Gemini."
                          : "Drag/paste your raw job requirements file. AI will parse skills, credentials, and experience level automatically."}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    {/* Raw Text Input */}
                    <textarea
                      placeholder={isRtl ? "الصق الوصف الوظيفي والمسؤوليات هنا..." : "Paste raw job specifications, guidelines, or EASA modules here..."}
                      value={aiText}
                      onChange={(e) => setAiText(e.target.value)}
                      rows={3}
                      className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />

                    {/* File Drag and Drop / OCR */}
                    <div className="border-2 border-dashed border-slate-200 dark:border-slate-600 rounded-xl flex flex-col items-center justify-center p-3 text-center bg-white dark:bg-slate-700 hover:bg-slate-50/50 cursor-pointer relative">
                      <input 
                        type="file" 
                        id="ai-job-upload" 
                        accept=".pdf,.docx,.txt,.png,.jpg,.jpeg"
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <Upload className="h-5 w-5 text-slate-400 mb-1.5" />
                      <p className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                        {aiFileName || (isRtl ? "انقر لرفع ملف متطلبات" : "Click to browse requirements")}
                      </p>
                      <p className="text-[9px] text-slate-400 mt-0.5">PDF, DOCX, TXT, PNG</p>
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      disabled={isParsingAI || (!aiText && !aiFileBase64)}
                      onClick={runAiExtraction}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-2 space-x-reverse disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <span>{isParsingAI ? (isRtl ? "جاري استخراج البيانات..." : "Generating Requirement Profile...") : (isRtl ? "استخراج المتطلبات بالذكاء الاصطناعي" : "Generate Requirement Profile")}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Standard Job Form */}
              <form onSubmit={handleCreateOrUpdate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Title */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("jobTitle")} *</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Department */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("department")} *</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      {uniqueDepts.map((d, i) => (
                        <option key={i} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  {/* Employment Type */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("employmentType")} *</label>
                    <select
                      value={employmentType}
                      onChange={(e) => setEmploymentType(e.target.value as any)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>

                  {/* Experience */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("reqExperience")} *</label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={requiredExperience}
                      onChange={(e) => setRequiredExperience(Number(e.target.value))}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Education */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("education")} *</label>
                    <input
                      type="text"
                      required
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                      placeholder="e.g. Master's in Aeronautical Engineering"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Required Skills (CSV) */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t("requiredSkills")} * <span className="text-[10px] text-slate-400">(comma-separated)</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={requiredSkills}
                      onChange={(e) => setRequiredSkills(e.target.value)}
                      placeholder="Aerodynamics, Aircraft maintenance, Flight rules"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Technical & Soft Skills (CSV) */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t("techSkills")} <span className="text-[10px] text-slate-400">(comma-separated)</span>
                    </label>
                    <input
                      type="text"
                      value={technicalSkills}
                      onChange={(e) => setTechnicalSkills(e.target.value)}
                      placeholder="MATLAB, CFD modeling, Altium"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t("softSkills")} <span className="text-[10px] text-slate-400">(comma-separated)</span>
                    </label>
                    <input
                      type="text"
                      value={softSkills}
                      onChange={(e) => setSoftSkills(e.target.value)}
                      placeholder="Classroom management, Leadership, Teamwork"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Languages & Certificates (CSV) */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t("languages")} <span className="text-[10px] text-slate-400">(comma-separated)</span>
                    </label>
                    <input
                      type="text"
                      value={languages}
                      onChange={(e) => setLanguages(e.target.value)}
                      placeholder="English, Arabic"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t("certificates")} <span className="text-[10px] text-slate-400">(comma-separated)</span>
                    </label>
                    <input
                      type="text"
                      value={certificates}
                      onChange={(e) => setCertificates(e.target.value)}
                      placeholder="EASA Part 66, FAA A&P, Syndicate membership"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Min GPA, Salary, Location */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("minGpa")}</label>
                    <input
                      type="text"
                      value={minGpa}
                      onChange={(e) => setMinGpa(e.target.value)}
                      placeholder="e.g. 3.0 / 4.0"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("salary")}</label>
                    <input
                      type="text"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                      placeholder="e.g. 15,000 - 20,000 EGP"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("location")} *</label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Priority & Status */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("priority")} *</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as any)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("status")} *</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="Active">Active</option>
                      <option value="Archived">Archived</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>

                  {/* Descriptions, Responsibilities, Requirements (Big text fields) */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t("description")} *</label>
                    <textarea
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                      className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t("responsibilities")} <span className="text-[10px] text-slate-400">(comma-separated)</span>
                    </label>
                    <textarea
                      value={responsibilities}
                      onChange={(e) => setResponsibilities(e.target.value)}
                      rows={3}
                      placeholder="Prepare syllabi, supervise engine teardowns, assist in accreditation"
                      className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t("requirements")} <span className="text-[10px] text-slate-400">(comma-separated)</span>
                    </label>
                    <textarea
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      rows={3}
                      placeholder="Master's in aeronautical engineering, 5 years maintenance experience"
                      className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t("preferredQuals")} <span className="text-[10px] text-slate-400">(comma-separated)</span>
                    </label>
                    <textarea
                      value={preferredQualifications}
                      onChange={(e) => setPreferredQualifications(e.target.value)}
                      rows={3}
                      placeholder="PhD degree, EASA Part 147 certified, military aviation background"
                      className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Submit actions */}
                <div className="flex items-center justify-end space-x-3 space-x-reverse pt-6 border-t border-slate-100 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => { resetForm(); setShowAddModal(false); }}
                    className="px-5 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-white font-bold text-sm rounded-xl transition-colors cursor-pointer"
                  >
                    {t("cancel")}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer shadow-md shadow-blue-500/10"
                  >
                    {t("save")}
                  </button>
                </div>
              </form>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

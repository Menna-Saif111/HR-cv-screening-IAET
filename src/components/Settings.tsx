import React, { useState } from "react";
import { useApp } from "./AppContext";
import { 
  Settings as SettingsIcon, ShieldCheck, Download, Upload, AlertCircle, 
  HelpCircle, CheckSquare, ListFilter, Sliders, Database, Save, RotateCcw 
} from "lucide-react";

export const Settings: React.FC = () => {
  const { t, language, settings, saveAdminThresholds, restoreSystemBackup, currentUser } = useApp();
  const isRtl = language === "ar";

  // Form states
  const [acceptVal, setAcceptVal] = useState(settings.acceptThreshold);
  const [reviewVal, setReviewVal] = useState(settings.reviewThreshold);
  const [isSaving, setIsSaving] = useState(false);
  
  // Backup file state
  const [backupFileName, setBackupFileName] = useState("");
  const [backupJson, setBackupJson] = useState<any | null>(null);
  const [isRestoring, setIsRestoring] = useState(false);

  // Sync state with settings update
  React.useEffect(() => {
    setAcceptVal(settings.acceptThreshold);
    setReviewVal(settings.reviewThreshold);
  }, [settings]);

  const handleSaveThresholds = async (e: React.FormEvent) => {
    e.preventDefault();
    if (acceptVal <= reviewVal) {
      alert(isRtl ? "يجب أن يكون حد القبول أعلى من حد المراجعة" : "Acceptance threshold must be greater than the manual review threshold");
      return;
    }
    
    setIsSaving(true);
    try {
      const success = await saveAdminThresholds(acceptVal, reviewVal);
      if (success) {
        alert(isRtl ? "تم تحديث عتبات مطابقة الذكاء الاصطناعي بنجاح!" : "AI Matching Thresholds updated successfully!");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  // Export full system state database as JSON
  const handleExportDB = async () => {
    try {
      const res = await fetch("/api/db-state");
      if (res.ok) {
        const fullDb = await res.json();
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullDb, null, 2));
        const dlAnchorElem = document.createElement("a");
        dlAnchorElem.setAttribute("href", dataStr);
        dlAnchorElem.setAttribute("download", `IAET_Recruitment_DB_Backup_${Date.now()}.json`);
        document.body.appendChild(dlAnchorElem);
        dlAnchorElem.click();
        document.body.removeChild(dlAnchorElem);
      }
    } catch (err) {
      console.error("Export DB failed:", err);
    }
  };

  // Read backup file upload
  const handleBackupUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBackupFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          setBackupJson(parsed);
        } catch (err) {
          alert(isRtl ? "ملف غير صالح. يرجى رفع ملف JSON صحيح." : "Invalid backup file structure. Please upload a valid JSON.");
          setBackupFileName("");
          setBackupJson(null);
        }
      };
      reader.readAsText(file);
    }
  };

  // Post backup file upload to database restore endpoint
  const handleRestoreDB = async () => {
    if (!backupJson) return;
    if (!confirm(isRtl ? "تنبيه: سيؤدي هذا الإجراء لاستبدال كافة بيانات التوظيف الحالية. هل تود المتابعة؟" : "Warning: Restoring will overwrite all current candidates, analyses, and logs. Do you want to proceed?")) {
      return;
    }

    setIsRestoring(true);
    try {
      const success = await restoreSystemBackup(backupJson);
      if (success) {
        alert(isRtl ? "تمت استعادة حالة النظام والبيانات بالكامل بنجاح!" : "System database state successfully restored!");
        setBackupFileName("");
        setBackupJson(null);
      } else {
        alert("Restoration failed");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRestoring(false);
    }
  };

  // Pre-load original seed state reset
  const handleResetToSeed = async () => {
    if (!confirm(isRtl ? "هل ترغب بإعادة تعيين قاعدة البيانات للحالة الافتراضية الأولية؟" : "Reset system state back to default seed data?")) {
      return;
    }
    setIsRestoring(true);
    try {
      // Fetch default state by overriding with empty content payload, or post imported null to force seed reset
      const res = await fetch("/api/db-state/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resetToSeed: true }) // server triggers seed reset automatically if payload format fails criteria
      });
      alert(isRtl ? "تمت إعادة تعيين النظام للحالة الأولية!" : "System reset back to factory seed defaults!");
      window.location.reload();
    } catch (err) {
      console.error(err);
    } finally {
      setIsRestoring(false);
    }
  };

  // Determine permissions
  const isSuperAdmin = currentUser?.role === "Super Admin";

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Settings Header */}
      <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center space-x-4 space-x-reverse">
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl">
          <SettingsIcon className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {t("settings")}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isRtl 
              ? "إدارة معايير مطابقة الذكاء الاصطناعي، الصلاحيات الأمنية، والنسخ الاحتياطي لقاعدة البيانات." 
              : "Manage AI evaluation levels, RBAC boundaries, and system database backups."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Threshold Configs */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center border-b pb-3 border-slate-100 dark:border-slate-700">
              <Sliders className="h-4.5 w-4.5 mr-1.5 ml-1.5 text-blue-600" />
              {isRtl ? "ضبط عتبات مصفوفة المطابقة" : "AI Matching Matrix Threshold Configs"}
            </h3>

            <form onSubmit={handleSaveThresholds} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-semibold">
                
                {/* Accept Threshold */}
                <div className="space-y-2">
                  <label className="text-slate-750 dark:text-slate-300">
                    {isRtl ? "نسبة القبول الفوري المعتمدة (%)" : "Auto-Acceptance Threshold (%)"}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    disabled={!isSuperAdmin}
                    value={acceptVal}
                    onChange={(e) => setAcceptVal(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-65"
                  />
                  <p className="text-[10px] text-slate-400 leading-normal">
                    {isRtl 
                      ? "السير الذاتية التي تحصل على مطابقة أكبر أو تساوي هذه القيمة تصنف تلقائياً للقبول الفوري."
                      : "Candidates exceeding this score are flagged as Accepted (Preliminary). Default is 80%."}
                  </p>
                </div>

                {/* Review Threshold */}
                <div className="space-y-2">
                  <label className="text-slate-750 dark:text-slate-300">
                    {isRtl ? "نسبة المراجعة البشرية المعتمدة (%)" : "Manual Review Threshold (%)"}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    disabled={!isSuperAdmin}
                    value={reviewVal}
                    onChange={(e) => setReviewVal(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-65"
                  />
                  <p className="text-[10px] text-slate-400 leading-normal">
                    {isRtl 
                      ? "السير الذاتية بين قيمتي القبول والمراجعة تصنف تحت خانة المراجعة الشفهية."
                      : "Candidates scored below acceptance but above this value are marked for Manual Review. Default is 60%."}
                  </p>
                </div>

              </div>

              {!isSuperAdmin && (
                <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-100 dark:border-yellow-900 rounded-xl text-[10px] text-yellow-700 dark:text-yellow-400 font-bold flex items-center space-x-2 space-x-reverse">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{isRtl ? "هذه الإعدادات محمية. يتطلب تعديلها حساب مدير النظام (Super Admin)." : "Restricted Workspace. Only a Super Admin is authorized to commit threshold changes."}</span>
                </div>
              )}

              {isSuperAdmin && (
                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-2 space-x-reverse cursor-pointer shadow-md shadow-blue-500/10 disabled:opacity-50"
                  >
                    <Save className="h-4 w-4" />
                    <span>{isSaving ? (isRtl ? "جاري الحفظ..." : "Committing...") : (isRtl ? "حفظ وتثبيت العتبات" : "Commit Thresholds")}</span>
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Right 1 Column: DB backup and restore */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center border-b pb-3 border-slate-100 dark:border-slate-700">
              <Database className="h-4.5 w-4.5 mr-1.5 ml-1.5 text-blue-600" />
              {isRtl ? "صيانة النظام والنسخ الاحتياطي" : "Database Maintenance Ledger"}
            </h3>

            <div className="space-y-4">
              
              {/* Export Backup button */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                  {isRtl ? "1. تصدير نسخة احتياطية كاملة" : "1. Export Full Database State"}
                </p>
                <p className="text-[10px] text-slate-400 leading-normal">
                  {isRtl ? "قم بتحميل مجمل ملفات الموظفين، السير الذاتية المرفوعة، والتحليلات كملف JSON." : "Downloads a complete backup JSON containing candidates, configurations, and analytical logs."}
                </p>
                <button
                  type="button"
                  onClick={handleExportDB}
                  className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-700 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-2 space-x-reverse cursor-pointer transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>{isRtl ? "تحميل نسخة احتياطية (.json)" : "Download Backup (.json)"}</span>
                </button>
              </div>

              {/* Import Backup file upload form */}
              {isSuperAdmin && (
                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                  <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    {isRtl ? "2. استعادة نسخة احتياطية سابقة" : "2. Restore System Backup"}
                  </p>
                  
                  <div className="border border-dashed border-slate-200 dark:border-slate-600 rounded-xl p-3 text-center bg-slate-50/50 dark:bg-slate-700 relative hover:bg-slate-100/50 cursor-pointer">
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleBackupUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <Upload className="h-4.5 w-4.5 mx-auto text-slate-400 mb-1" />
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 block">
                      {backupFileName || (isRtl ? "اختر ملف backup.json" : "Select backup.json file")}
                    </span>
                  </div>

                  {backupJson && (
                    <button
                      type="button"
                      disabled={isRestoring}
                      onClick={handleRestoreDB}
                      className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 space-x-reverse cursor-pointer transition-colors shadow-xs"
                    >
                      <span>{isRestoring ? (isRtl ? "جاري الاستعادة..." : "Restoring...") : (isRtl ? "تأكيد استيراد البيانات" : "Confirm Database Restore")}</span>
                    </button>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

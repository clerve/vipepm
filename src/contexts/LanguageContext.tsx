"use client";

import { createContext, useContext, useEffect, useState, useMemo } from "react";

type Language = "en" | "ar";
type Direction = "ltr" | "rtl";

interface Translations {
  // Header
  commandCenter: string;
  systemsOnline: string;
  active: string;

  // Kanban
  todo: string;
  inProgress: string;
  complete: string;
  noMissionsQueued: string;
  enterMissionObjective: string;
  abort: string;
  deploy: string;
  missionTitle: string;
  missionDetails: string;
  save: string;
  cancel: string;
  initializingSystems: string;

  // Task Details
  taskId: string;
  category: string;
  assignee: string;
  targetDate: string;
  priority: string;
  priorityLow: string;
  priorityMedium: string;
  priorityHigh: string;
  none: string;

  // Sidebar
  quickTasks: string;
  missionNotes: string;
  addQuickTask: string;
  allClearCommander: string;
  active_count: string;
  done: string;
  chars: string;
  syncing: string;
  saved: string;
  logYourThoughts: string;
}

const translations: Record<Language, Translations> = {
  en: {
    // Header
    commandCenter: "Command Center",
    systemsOnline: "Systems Online",
    active: "Active",

    // Kanban
    todo: "Todo",
    inProgress: "In Progress",
    complete: "Complete",
    noMissionsQueued: "No missions queued",
    enterMissionObjective: "Enter mission objective...",
    abort: "Abort",
    deploy: "Deploy",
    missionTitle: "Mission title",
    missionDetails: "Mission details (optional)",
    save: "Save",
    cancel: "Cancel",
    initializingSystems: "Initializing Systems...",

    // Task Details
    taskId: "Task ID",
    category: "Category",
    assignee: "Assignee",
    targetDate: "Target Date",
    priority: "Priority",
    priorityLow: "Low",
    priorityMedium: "Medium",
    priorityHigh: "High",
    none: "None",

    // Sidebar
    quickTasks: "Quick Tasks",
    missionNotes: "Mission Notes",
    addQuickTask: "Add quick task...",
    allClearCommander: "All clear, Commander",
    active_count: "active",
    done: "done",
    chars: "chars",
    syncing: "Syncing...",
    saved: "Saved",
    logYourThoughts: "Log your thoughts, ideas, and mission notes...",
  },
  ar: {
    // Header
    commandCenter: "مركز القيادة",
    systemsOnline: "الأنظمة متصلة",
    active: "نشط",

    // Kanban
    todo: "المهام",
    inProgress: "قيد التنفيذ",
    complete: "مكتمل",
    noMissionsQueued: "لا توجد مهام في الانتظار",
    enterMissionObjective: "أدخل هدف المهمة...",
    abort: "إلغاء",
    deploy: "نشر",
    missionTitle: "عنوان المهمة",
    missionDetails: "تفاصيل المهمة (اختياري)",
    save: "حفظ",
    cancel: "إلغاء",
    initializingSystems: "جاري تهيئة الأنظمة...",

    // Task Details
    taskId: "رقم المهمة",
    category: "الفئة",
    assignee: "المسؤول",
    targetDate: "تاريخ الاستحقاق",
    priority: "الأولوية",
    priorityLow: "منخفضة",
    priorityMedium: "متوسطة",
    priorityHigh: "عالية",
    none: "لا شيء",

    // Sidebar
    quickTasks: "المهام السريعة",
    missionNotes: "ملاحظات المهمة",
    addQuickTask: "إضافة مهمة سريعة...",
    allClearCommander: "لا توجد مهام، أيها القائد",
    active_count: "نشط",
    done: "مكتمل",
    chars: "حرف",
    syncing: "جاري المزامنة...",
    saved: "تم الحفظ",
    logYourThoughts: "سجّل أفكارك وملاحظاتك هنا...",
  },
};

interface LanguageContextType {
  language: Language;
  direction: Direction;
  t: Translations;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("vibepm-language") as Language | null;
    if (stored && (stored === "en" || stored === "ar")) {
      setLanguageState(stored);
      document.documentElement.setAttribute("dir", stored === "ar" ? "rtl" : "ltr");
      document.documentElement.setAttribute("lang", stored);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("vibepm-language", language);
      document.documentElement.setAttribute("dir", language === "ar" ? "rtl" : "ltr");
      document.documentElement.setAttribute("lang", language);
    }
  }, [language, mounted]);

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === "en" ? "ar" : "en"));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const direction: Direction = language === "ar" ? "rtl" : "ltr";
  const t = translations[language];

  const value = useMemo(
    () => ({ language, direction, t, toggleLanguage, setLanguage }),
    [language, direction, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === null) {
    // Return default values during SSR
    return {
      language: "en" as Language,
      direction: "ltr" as Direction,
      t: translations.en,
      toggleLanguage: () => {},
      setLanguage: () => {},
    };
  }
  return context;
}

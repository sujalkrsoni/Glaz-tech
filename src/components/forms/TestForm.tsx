"use client";

import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { useEffect, useMemo, useState } from "react";

type TestStatus = "draft" | "scheduled" | "live" | "completed" | "archived";

type TestType =
  | "practice"
  | "timed"
  | "mock"
  | "competition"
  | "chapter"
  | "subject"
  | "full_syllabus"
  | "custom";

type SectionDraft = {
  name: string;
  questionCount: number;
  durationMinutes?: number;
  marksPerQuestion: number;
  negativeMarks: number;
  difficultyDistribution?: {
    easy?: number;
    moderate?: number;
    hard?: number;
  };
};

type TestDraft = {
  name: string;
  templateId: string;
  examType: TestType;
  boardId: string;
  classId: string;
  subjectId: string;
  chapterIds: string[];
  startTime: string;
  endTime: string;
  versionSeed: string;
  randomizationSeed: string;
  isGlobal: boolean;
  status: TestStatus;
  sections: SectionDraft[];
  rules: {
    allowFlagging: boolean;
    allowBookmarking: boolean;
    shuffleOptions: boolean;
    allowBackNavigation: boolean;
    enforceSectionTime: boolean;
    offlineEnabled: boolean;
    showExplanationsAfterSubmit: boolean;
  };
  proctoring: {
    video: boolean;
    audio: boolean;
    tabSwitchLimit: number;
  };
};

type TaxonomyItem = {
  _id: string;
  name?: string;
  code?: string;
  boardId?: any;
  classId?: any;
  subjectId?: any;
};

type TemplateItem = {
  _id: string;
  name: string;
  examType?: TestType;
  boardId?: any;
  classId?: any;
  subjectId?: any;
  chapterIds?: any[];
};

const DEFAULT_SECTIONS: SectionDraft[] = [
  {
    name: "Section A",
    questionCount: 10,
    marksPerQuestion: 4,
    negativeMarks: 0,
  },
];

const DEFAULT_RULES = {
  allowFlagging: true,
  allowBookmarking: true,
  shuffleOptions: true,
  allowBackNavigation: true,
  enforceSectionTime: false,
  offlineEnabled: false,
  showExplanationsAfterSubmit: true,
};

const DEFAULT_PROCTORING = {
  video: false,
  audio: false,
  tabSwitchLimit: 3,
};

const createEmptyTest = (): TestDraft => ({
  name: "",
  templateId: "",
  examType: "mock",
  boardId: "",
  classId: "",
  subjectId: "",
  chapterIds: [],
  startTime: "",
  endTime: "",
  versionSeed: "",
  randomizationSeed: "",
  isGlobal: false,
  status: "draft",
  sections: DEFAULT_SECTIONS,
  rules: DEFAULT_RULES,
  proctoring: DEFAULT_PROCTORING,
});

const toId = (value: any) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object" && value._id) return value._id;
  return "";
};

interface TestFormProps {
  data?: any;
  onClose?: () => void;
  formType: string;
  setPaginate?: (data: any) => void;
  setFilteredData?: (data: any) => void;
}

const TestForm: React.FC<TestFormProps> = (props) => {
  const fetchUrl = endpoints[props.formType]?.url;
  const [formData, setFormData] = useState<TestDraft>(createEmptyTest());
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [boards, setBoards] = useState<TaxonomyItem[]>([]);
  const [classes, setClasses] = useState<TaxonomyItem[]>([]);
  const [subjects, setSubjects] = useState<TaxonomyItem[]>([]);
  const [chapters, setChapters] = useState<TaxonomyItem[]>([]);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);

  const selectedTemplate = useMemo(
    () => templates.find((tpl) => tpl._id === formData.templateId),
    [templates, formData.templateId]
  );

  const loadTaxonomy = async () => {
    const loaders = [
      { key: "Board", setter: setBoards },
      { key: "Class", setter: setClasses },
      { key: "Subject", setter: setSubjects },
      { key: "Chapter", setter: setChapters },
    ] as const;

    await Promise.all(
      loaders.map(async ({ key, setter }) => {
        try {
          const url = endpoints[key]?.url;
          const response: any = await Fetch(
            url,
            { pagination: false },
            5000,
            true,
            false
          );
          const list = response?.data?.result ?? response?.data ?? [];
          if (response?.success && Array.isArray(list)) setter(list);
        } catch (error) {
          console.error(`Failed to load ${key} list`, error);
        }
      })
    );
  };

  const loadTemplates = async () => {
    try {
      const url = endpoints["TestTemplate"]?.url;
      const response: any = await Fetch(
        url,
        { pagination: false },
        5000,
        true,
        false
      );
      const list = response?.data?.result ?? response?.data ?? [];
      if (response?.success && Array.isArray(list)) setTemplates(list);
    } catch (error) {
      console.error("Failed to load templates", error);
    }
  };

  useEffect(() => {
    loadTaxonomy();
    loadTemplates();
  }, []);

  const hydrateForm = (payload: any) => {
    setEditingId(payload?._id || null);
    setFormData({
      name: payload?.name ?? "",
      templateId: toId(payload?.templateId),
      examType: payload?.examType ?? "mock",
      boardId: toId(payload?.boardId),
      classId: toId(payload?.classId),
      subjectId: toId(payload?.subjectId),
      chapterIds: Array.isArray(payload?.chapterIds)
        ? payload.chapterIds.map((id: any) => toId(id)).filter(Boolean)
        : [],
      startTime: payload?.startTime
        ? new Date(payload.startTime).toISOString().slice(0, 16)
        : "",
      endTime: payload?.endTime
        ? new Date(payload.endTime).toISOString().slice(0, 16)
        : "",
      versionSeed: payload?.versionSeed ?? "",
      randomizationSeed: payload?.randomizationSeed ?? "",
      isGlobal: Boolean(payload?.isGlobal),
      status: payload?.status ?? "draft",
      sections:
        Array.isArray(payload?.sections) && payload.sections.length > 0
          ? payload.sections.map((s: SectionDraft) => ({
              name: s.name ?? "",
              questionCount: s.questionCount ?? 0,
              durationMinutes: s.durationMinutes,
              marksPerQuestion: s.marksPerQuestion ?? 4,
              negativeMarks: s.negativeMarks ?? 0,
              difficultyDistribution: s.difficultyDistribution,
            }))
          : DEFAULT_SECTIONS,
      rules: {
        ...DEFAULT_RULES,
        ...(payload?.rules || {}),
      },
      proctoring: {
        ...DEFAULT_PROCTORING,
        ...(payload?.proctoring || {}),
      },
    });
  };

  useEffect(() => {
    const incoming = props.data?.test ?? props.data;
    if (incoming?._id) {
      hydrateForm(incoming);
    } else {
      setEditingId(null);
      setFormData(createEmptyTest());
    }
  }, [props.data]);

  const refreshList = async () => {
    if (!fetchUrl) return;
    try {
      const response: any = await Fetch(fetchUrl, {}, 5000, true, false);
      if (response?.success) {
        props.setFilteredData?.(response?.data?.result);
        if (response?.data?.pagination) {
          props.setPaginate?.(response.data.pagination);
        }
      }
    } catch (error) {
      console.error("Failed to refresh test list", error);
    }
  };

  const getClassesForBoard = (boardId: string) =>
    !boardId ? classes : classes.filter((cls) => toId(cls.boardId) === boardId);

  const getSubjectsForClass = (classId: string) =>
    !classId
      ? subjects
      : subjects.filter((sub) => toId(sub.classId) === classId);

  const getChaptersForSubject = (subjectId: string) =>
    !subjectId
      ? chapters
      : chapters.filter((ch) => toId(ch.subjectId) === subjectId);

  const handleSectionChange = (
    index: number,
    field: keyof SectionDraft,
    value: any
  ) => {
    setFormData((prev) => {
      const nextSections = [...prev.sections];
      const existing = nextSections[index] || {
        name: "",
        questionCount: 0,
        marksPerQuestion: 4,
        negativeMarks: 0,
      };
      nextSections[index] = {
        ...existing,
        [field]: value,
      };
      return { ...prev, sections: nextSections };
    });
  };

  const applyTemplateDefaults = (template?: TemplateItem) => {
    if (!template) return;
    setFormData((prev) => {
      const mappedSections =
        Array.isArray((template as any).sections) &&
        (template as any).sections.length > 0
          ? (template as any).sections.map((s: any) => ({
              name: s.name ?? "",
              questionCount: s.questionCount ?? 0,
              durationMinutes: s.durationMinutes,
              marksPerQuestion: s.marksPerQuestion ?? 4,
              negativeMarks: s.negativeMarks ?? 0,
              difficultyDistribution: s.difficultyDistribution,
            }))
          : prev.sections;

      return {
        ...prev,
        templateId: template._id,
        examType: (template as any).examType ?? prev.examType,
        boardId: toId((template as any).boardId) || prev.boardId,
        classId: toId((template as any).classId) || prev.classId,
        subjectId: toId((template as any).subjectId) || prev.subjectId,
        chapterIds:
          Array.isArray((template as any).chapterIds) &&
          (template as any).chapterIds.length > 0
            ? (template as any).chapterIds
                .map((id: any) => toId(id))
                .filter(Boolean)
            : prev.chapterIds,
        sections: mappedSections,
        rules: (template as any).rules
          ? { ...prev.rules, ...(template as any).rules }
          : prev.rules,
        randomizationSeed:
          prev.randomizationSeed ||
          (template as any).seed ||
          prev.randomizationSeed,
      };
    });
  };

  const addSection = () => {
    setFormData((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        {
          name: `Section ${prev.sections.length + 1}`,
          questionCount: 0,
          marksPerQuestion: 4,
          negativeMarks: 0,
        },
      ],
    }));
  };

  const removeSection = (index: number) => {
    setFormData((prev) => {
      if (prev.sections.length <= 1) return prev;
      return {
        ...prev,
        sections: prev.sections.filter((_, idx) => idx !== index),
      };
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fetchUrl) {
      toast.error("Unable to determine test endpoint.");
      return;
    }

    if (!formData.name.trim()) {
      toast.error("Name is required.");
      return;
    }

    const payload: any = {
      name: formData.name.trim(),
      templateId: formData.templateId || undefined,
      examType: formData.examType,
      boardId: formData.boardId || undefined,
      classId: formData.classId || undefined,
      subjectId: formData.subjectId || undefined,
      chapterIds: (formData.chapterIds || []).filter(Boolean),
      startTime: formData.startTime ? new Date(formData.startTime) : undefined,
      endTime: formData.endTime ? new Date(formData.endTime) : undefined,
      versionSeed: formData.versionSeed?.trim() || undefined,
      randomizationSeed: formData.randomizationSeed?.trim() || undefined,
      isGlobal: formData.isGlobal,
      status: formData.status,
      rules: formData.rules,
      proctoring: formData.proctoring,
      sections: (formData.sections || []).map((section) => ({
        name: section.name?.trim() || "Section",
        questionCount: Number(section.questionCount) || 0,
        durationMinutes: section.durationMinutes
          ? Number(section.durationMinutes)
          : undefined,
        marksPerQuestion: Number(section.marksPerQuestion) || 0,
        negativeMarks: Number(section.negativeMarks) || 0,
        difficultyDistribution: section.difficultyDistribution,
      })),
    };

    if (payload.sections.some((s: any) => !s.name || s.questionCount <= 0)) {
      toast.error("Each section needs a name and at least 1 question.");
      return;
    }

    const endpoint = editingId ? `${fetchUrl}/${editingId}` : fetchUrl;
    const method = editingId ? Put : Post;

    try {
      setSubmitting(true);
      await method(endpoint, payload);
      await refreshList();
      toast.success(editingId ? "Test updated" : "Test created");
      props.onClose?.();
      setEditingId(null);
      setFormData(createEmptyTest());
    } catch (error: any) {
      toast.error(error?.message || "Failed to submit test");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredClasses = useMemo(
    () => getClassesForBoard(formData.boardId),
    // eslint-disable-next-line
    [classes, formData.boardId]
  );
  const filteredSubjects = useMemo(
    () => getSubjectsForClass(formData.classId),
    // eslint-disable-next-line
    [subjects, formData.classId]
  );
  const filteredChapters = useMemo(
    () => getChaptersForSubject(formData.subjectId),
    // eslint-disable-next-line
    [chapters, formData.subjectId]
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="border-b border-border pb-4 flex flex-col gap-1">
        <h2 className="text-2xl font-semibold">
          {editingId ? "Edit Test" : "Create Test"}
        </h2>
        <p className="text-sm text-gray-500">
          Configure test instances, link templates, sections, timing, and
          proctoring.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="flex flex-col gap-2 text-sm">
          Test Name *
          <input
            required
            value={formData.name}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, name: event.target.value }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
            placeholder="Mock Test - Physics Unit 1"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Template (optional)
          <select
            value={formData.templateId}
            onChange={(event) => {
              const value = event.target.value;
              const tpl = templates.find((t) => t._id === value);
              setFormData((prev) => ({ ...prev, templateId: value }));
              applyTemplateDefaults(tpl);
            }}
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
          >
            <option value="">Select template</option>
            {templates.map((template) => (
              <option key={template._id} value={template._id}>
                {template.name}{" "}
                {template.examType ? `(${template.examType})` : ""}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Mode
          <select
            value={formData.examType}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                examType: event.target.value as TestType,
              }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
          >
            {[
              "practice",
              "timed",
              "mock",
              "competition",
              "chapter",
              "subject",
              "full_syllabus",
              "custom",
            ].map((value) => (
              <option key={value} value={value}>
                {value.replace("_", " ").toUpperCase()}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Status
          <select
            value={formData.status}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                status: event.target.value as TestStatus,
              }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
          >
            {["draft", "scheduled", "live", "completed", "archived"].map(
              (value) => (
                <option key={value} value={value}>
                  {value.toUpperCase()}
                </option>
              )
            )}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Board
          <select
            value={formData.boardId}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                boardId: event.target.value,
                classId: "",
                subjectId: "",
                chapterIds: [],
              }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
          >
            <option value="">Select board</option>
            {boards.map((board) => (
              <option key={board._id} value={board._id}>
                {board.name} {board.code ? `(${board.code})` : ""}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Class
          <select
            value={formData.classId}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                classId: event.target.value,
                subjectId: "",
                chapterIds: [],
              }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
          >
            <option value="">Select class</option>
            {filteredClasses.map((cls) => (
              <option key={cls._id} value={cls._id}>
                {cls.name} {cls.code ? `(${cls.code})` : ""}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Subject
          <select
            value={formData.subjectId}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                subjectId: event.target.value,
                chapterIds: [],
              }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
          >
            <option value="">Select subject</option>
            {filteredSubjects.map((subject) => (
              <option key={subject._id} value={subject._id}>
                {subject.name} {subject.code ? `(${subject.code})` : ""}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Chapters (optional)
          <select
            multiple
            value={formData.chapterIds}
            onChange={(event) => {
              const selected = Array.from(event.target.selectedOptions).map(
                (opt) => opt.value
              );
              setFormData((prev) => ({ ...prev, chapterIds: selected }));
            }}
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm h-36"
          >
            {filteredChapters.map((chapter: any) => (
              <option key={chapter._id} value={chapter._id}>
                {chapter.title || chapter.name || "Untitled"}
              </option>
            ))}
          </select>
          <span className="text-[12px] text-gray-500">
            Hold Ctrl/Cmd to select multiple chapters.
          </span>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Start time
          <input
            type="datetime-local"
            value={formData.startTime}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                startTime: event.target.value,
              }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          End time
          <input
            type="datetime-local"
            value={formData.endTime}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, endTime: event.target.value }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Version seed
          <input
            value={formData.versionSeed}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                versionSeed: event.target.value,
              }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
            placeholder="Optional seed to lock question order"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Randomization seed
          <input
            value={formData.randomizationSeed}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                randomizationSeed: event.target.value,
              }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
            placeholder="Optional seed to reproduce randomization"
          />
        </label>

        <div className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={formData.isGlobal}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                isGlobal: event.target.checked,
              }))
            }
            className="h-4 w-4 rounded border-stone-300 text-primary focus:ring-primary"
          />
          <span>Make test visible to all assigned groups/users</span>
        </div>
      </div>

      {selectedTemplate && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-primary/5 border border-primary/20 rounded-xl p-4">
          <div className="space-y-1">
            <p className="text-[12px] uppercase tracking-wide text-primary font-semibold">
              Auto-filled from template
            </p>
            <p className="text-sm text-gray-700">
              Using{" "}
              <span className="font-semibold">{selectedTemplate.name}</span> —
              adjust any fields before saving.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-gray-500">Structure</p>
            <p className="text-sm text-gray-800">
              Sections:{" "}
              {Array.isArray((selectedTemplate as any).sections)
                ? (selectedTemplate as any).sections.length
                : 0}
            </p>
            <p className="text-sm text-gray-800">
              Chapters:{" "}
              {Array.isArray((selectedTemplate as any).chapterIds)
                ? (selectedTemplate as any).chapterIds.length
                : 0}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-gray-500">Mode & Rules</p>
            <p className="text-sm text-gray-800 uppercase">
              {(selectedTemplate as any).examType || formData.examType}
            </p>
            <p className="text-sm text-gray-800">
              Randomize:{" "}
              {(selectedTemplate as any).randomizeQuestions
                ? "Questions"
                : "No Qs"}
              ,{" "}
              {(selectedTemplate as any).randomizeOptions
                ? "Options"
                : "No Opts"}
            </p>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Sections</h3>
          <button
            type="button"
            onClick={addSection}
            className="px-3 py-1.5 rounded-lg border border-primary text-primary text-xs font-semibold"
          >
            + Add section
          </button>
        </div>

        <div className="space-y-3">
          {formData.sections.map((section, idx) => (
            <div
              key={`section-${idx}`}
              className="grid grid-cols-1 md:grid-cols-3 gap-3 border border-stone-200 rounded-lg p-3"
            >
              <div className="md:col-span-3 flex items-center justify-between">
                <p className="font-semibold text-sm">
                  {section.name || `Section ${idx + 1}`}
                </p>
                {formData.sections.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSection(idx)}
                    className="text-xs text-red-600 border border-red-200 px-2 py-1 rounded-lg"
                  >
                    Remove
                  </button>
                )}
              </div>

              <label className="flex flex-col gap-1 text-xs">
                Name
                <input
                  value={section.name}
                  onChange={(event) =>
                    handleSectionChange(idx, "name", event.target.value)
                  }
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs">
                Question count
                <input
                  type="number"
                  min={1}
                  value={section.questionCount}
                  onChange={(event) =>
                    handleSectionChange(
                      idx,
                      "questionCount",
                      Number(event.target.value)
                    )
                  }
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs">
                Duration (minutes)
                <input
                  type="number"
                  min={0}
                  value={section.durationMinutes || ""}
                  onChange={(event) =>
                    handleSectionChange(
                      idx,
                      "durationMinutes",
                      event.target.value
                        ? Number(event.target.value)
                        : undefined
                    )
                  }
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs">
                Marks/question
                <input
                  type="number"
                  value={section.marksPerQuestion}
                  onChange={(event) =>
                    handleSectionChange(
                      idx,
                      "marksPerQuestion",
                      Number(event.target.value)
                    )
                  }
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs">
                Negative marks
                <input
                  type="number"
                  value={section.negativeMarks}
                  onChange={(event) =>
                    handleSectionChange(
                      idx,
                      "negativeMarks",
                      Number(event.target.value)
                    )
                  }
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                />
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-stone-200 rounded-lg p-3 space-y-2">
          <p className="font-semibold text-sm">Rules</p>
          {(
            [
              ["allowFlagging", "Allow flagging"],
              ["allowBookmarking", "Allow bookmarking"],
              ["shuffleOptions", "Shuffle options"],
              ["allowBackNavigation", "Allow back navigation"],
              ["enforceSectionTime", "Enforce section time"],
              ["offlineEnabled", "Offline enabled"],
              ["showExplanationsAfterSubmit", "Show explanations after submit"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={(formData.rules as any)[key]}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    rules: { ...prev.rules, [key]: event.target.checked },
                  }))
                }
                className="h-4 w-4 rounded border-stone-300 text-primary focus:ring-primary"
              />
              <span>{label}</span>
            </label>
          ))}
        </div>

        <div className="border border-stone-200 rounded-lg p-3 space-y-2">
          <p className="font-semibold text-sm">Proctoring</p>
          <label className="flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={formData.proctoring.video}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  proctoring: {
                    ...prev.proctoring,
                    video: event.target.checked,
                  },
                }))
              }
              className="h-4 w-4 rounded border-stone-300 text-primary focus:ring-primary"
            />
            <span>Video monitoring</span>
          </label>
          <label className="flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={formData.proctoring.audio}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  proctoring: {
                    ...prev.proctoring,
                    audio: event.target.checked,
                  },
                }))
              }
              className="h-4 w-4 rounded border-stone-300 text-primary focus:ring-primary"
            />
            <span>Audio monitoring</span>
          </label>
          <label className="flex flex-col gap-1 text-xs">
            Tab switch limit
            <input
              type="number"
              min={0}
              value={formData.proctoring.tabSwitchLimit}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  proctoring: {
                    ...prev.proctoring,
                    tabSwitchLimit: Number(event.target.value),
                  },
                }))
              }
              className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
            />
          </label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2 rounded-lg bg-primary text-white text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? "Saving..." : editingId ? "Update test" : "Create test"}
        </button>
        <button
          type="button"
          onClick={() => {
            props.onClose?.();
            setEditingId(null);
            setFormData(createEmptyTest());
          }}
          className="px-5 py-2 rounded-lg border border-stone-200 text-sm font-semibold"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TestForm;

"use client";

import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { useEffect, useMemo, useState } from "react";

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

type TemplateDraft = {
  name: string;
  examType: TestType;
  boardId: string;
  classId: string;
  subjectId: string;
  chapterIds: string[];
  totalDurationMinutes?: number;
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  seed: string;
  rules: {
    allowBackNavigation: boolean;
    enforceSectionTime: boolean;
    showExplanationsAfterSubmit: boolean;
    allowFlagging: boolean;
    allowBookmarking: boolean;
    shuffleOptions: boolean;
    offlineEnabled: boolean;
  };
  metadata: {
    notes: string;
    createdBy: string;
    difficultyMix: {
      easy?: number;
      moderate?: number;
      hard?: number;
    };
  };
  proctoring: {
    video: boolean;
    audio: boolean;
    tabSwitchLimit: number;
  };
  sections: SectionDraft[];
};

type TaxonomyItem = {
  _id: string;
  name?: string;
  code?: string;
  boardId?: any;
  classId?: any;
  subjectId?: any;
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
  allowBackNavigation: true,
  enforceSectionTime: false,
  showExplanationsAfterSubmit: true,
  allowFlagging: true,
  allowBookmarking: true,
  shuffleOptions: true,
  offlineEnabled: false,
};

const DEFAULT_METADATA = {
  notes: "",
  createdBy: "",
  difficultyMix: { easy: 0, moderate: 0, hard: 0 },
};

const DEFAULT_PROCTORING = {
  video: false,
  audio: false,
  tabSwitchLimit: 3,
};

const createEmptyTemplate = (): TemplateDraft => ({
  name: "",
  examType: "mock",
  boardId: "",
  classId: "",
  subjectId: "",
  chapterIds: [],
  totalDurationMinutes: undefined,
  randomizeQuestions: true,
  randomizeOptions: true,
  seed: "",
  rules: DEFAULT_RULES,
  metadata: DEFAULT_METADATA,
  proctoring: DEFAULT_PROCTORING,
  sections: DEFAULT_SECTIONS,
});

const toId = (value: any) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object" && value._id) return value._id;
  return "";
};

interface TestTemplateFormProps {
  data?: any;
  onClose?: () => void;
  formType: string;
  setPaginate?: (data: any) => void;
  setFilteredData?: (data: any) => void;
}

const TestTemplateForm: React.FC<TestTemplateFormProps> = (props) => {
  const fetchUrl =
    endpoints[props.formType]?.url ?? endpoints.TestTemplate?.url ?? "";
  const [formData, setFormData] = useState<TemplateDraft>(
    createEmptyTemplate()
  );
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [boards, setBoards] = useState<TaxonomyItem[]>([]);
  const [classes, setClasses] = useState<TaxonomyItem[]>([]);
  const [subjects, setSubjects] = useState<TaxonomyItem[]>([]);
  const [chapters, setChapters] = useState<TaxonomyItem[]>([]);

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

  useEffect(() => {
    loadTaxonomy();
  }, []);

  const hydrateForm = (payload: any) => {
    setEditingId(payload?._id || null);
    setFormData({
      name: payload?.name ?? "",
      examType: payload?.examType ?? "mock",
      boardId: toId(payload?.boardId),
      classId: toId(payload?.classId),
      subjectId: toId(payload?.subjectId),
      chapterIds: Array.isArray(payload?.chapterIds)
        ? payload.chapterIds.map((id: any) => toId(id)).filter(Boolean)
        : [],
      totalDurationMinutes: payload?.totalDurationMinutes,
      randomizeQuestions: Boolean(payload?.randomizeQuestions),
      randomizeOptions: Boolean(payload?.randomizeOptions),
      seed: payload?.seed ?? "",
      rules: { ...DEFAULT_RULES, ...(payload?.rules || {}) },
      metadata: {
        ...DEFAULT_METADATA,
        ...(payload?.metadata || {}),
        difficultyMix: {
          ...DEFAULT_METADATA.difficultyMix,
          ...(payload?.metadata?.difficultyMix || {}),
        },
      },
      proctoring: {
        ...DEFAULT_PROCTORING,
        ...(payload?.metadata?.proctoring || {}),
      },
      sections:
        Array.isArray(payload?.sections) && payload.sections.length > 0
          ? payload.sections.map((s: any) => ({
              name: s.name ?? "",
              questionCount: s.questionCount ?? 0,
              durationMinutes: s.durationMinutes,
              marksPerQuestion: s.marksPerQuestion ?? 4,
              negativeMarks: s.negativeMarks ?? 0,
              difficultyDistribution: s.difficultyDistribution,
            }))
          : DEFAULT_SECTIONS,
    });
  };

  useEffect(() => {
    const incoming = props.data?.template ?? props.data;
    if (incoming?._id) {
      hydrateForm(incoming);
    } else {
      setEditingId(null);
      setFormData(createEmptyTemplate());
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
      console.error("Failed to refresh template list", error);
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

  const sectionStats = useMemo(() => {
    const totals = (formData.sections || []).reduce(
      (acc, section) => {
        const questions = Number(section.questionCount) || 0;
        const marksPerQuestion = Number(section.marksPerQuestion) || 0;
        const duration = Number(section.durationMinutes) || 0;
        acc.questions += questions;
        acc.marks += questions * marksPerQuestion;
        acc.duration += duration;
        return acc;
      },
      { questions: 0, marks: 0, duration: 0 }
    );

    return {
      questions: totals.questions,
      marks: totals.marks,
      duration:
        formData.totalDurationMinutes ||
        totals.duration ||
        (formData.sections.length ? formData.sections.length * 10 : 0),
    };
  }, [formData.sections, formData.totalDurationMinutes]);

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
      toast.error("Unable to determine template endpoint.");
      return;
    }

    if (!formData.name.trim()) {
      toast.error("Name is required.");
      return;
    }

    const payload: any = {
      name: formData.name.trim(),
      examType: formData.examType,
      boardId: formData.boardId || undefined,
      classId: formData.classId || undefined,
      subjectId: formData.subjectId || undefined,
      chapterIds: (formData.chapterIds || []).filter(Boolean),
      totalDurationMinutes: formData.totalDurationMinutes
        ? Number(formData.totalDurationMinutes)
        : undefined,
      randomizeQuestions: formData.randomizeQuestions,
      randomizeOptions: formData.randomizeOptions,
      seed: formData.seed?.trim() || undefined,
      rules: formData.rules,
      metadata: {
        ...formData.metadata,
        difficultyMix: formData.metadata.difficultyMix,
        proctoring: formData.proctoring,
      },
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
      toast.success(editingId ? "Template updated" : "Template created");
      props.onClose?.();
      setEditingId(null);
      setFormData(createEmptyTemplate());
    } catch (error: any) {
      toast.error(error?.message || "Failed to submit template");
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
          {editingId ? "Edit Template" : "Create Template"}
        </h2>
        <p className="text-sm text-gray-500">
          Define reusable test templates with sections, rules, and defaults.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2">
          <p className="text-[12px] uppercase tracking-wide text-primary font-semibold">
            Template snapshot
          </p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Sections</span>
            <span className="font-semibold text-primary">
              {formData.sections.length}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Questions</span>
            <span className="font-semibold text-primary">
              {sectionStats.questions}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Est. duration</span>
            <span className="font-semibold text-primary">
              {sectionStats.duration || 0} mins
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Total marks</span>
            <span className="font-semibold text-primary">
              {sectionStats.marks}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-4 space-y-2">
          <p className="text-[12px] uppercase tracking-wide text-gray-500 font-semibold">
            How this applies
          </p>
          <p className="text-sm text-gray-600">
            Board, class, subject, and chapters help auto-fill tests created
            from this template. Randomization + rules are reused every time the
            template is picked.
          </p>
          <p className="text-sm text-gray-600">
            Sections act as defaults; tests can override them, but starting with
            a clear structure keeps attempts consistent.
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-gradient-to-br from-stone-50 to-white p-4 space-y-2">
          <p className="text-[12px] uppercase tracking-wide text-gray-500 font-semibold">
            Tips
          </p>
          <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
            <li>Use a meaningful name so authors can search quickly.</li>
            <li>
              Duration can be per section or total - set whichever you know.
            </li>
            <li>
              Seed + randomization make question order predictable for audits.
            </li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="flex flex-col gap-2 text-sm">
          Template Name *
          <input
            required
            value={formData.name}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, name: event.target.value }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
            placeholder="Chapter Test - Motion"
          />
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
          Total duration (minutes)
          <input
            type="number"
            min={0}
            value={formData.totalDurationMinutes || ""}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                totalDurationMinutes: event.target.value
                  ? Number(event.target.value)
                  : undefined,
              }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Seed (optional)
          <input
            value={formData.seed}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, seed: event.target.value }))
            }
            className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
            placeholder="Lock randomization with a seed"
          />
        </label>

        <div className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={formData.randomizeQuestions}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                randomizeQuestions: event.target.checked,
              }))
            }
            className="h-4 w-4 rounded border-stone-300 text-primary focus:ring-primary"
          />
          <span>Randomize questions</span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={formData.randomizeOptions}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                randomizeOptions: event.target.checked,
              }))
            }
            className="h-4 w-4 rounded border-stone-300 text-primary focus:ring-primary"
          />
          <span>Randomize options</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold">Sections</h3>
            <p className="text-xs text-gray-500">
              Define default structure. Counts flow into tests created from this
              template.
            </p>
          </div>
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

              <div className="md:col-span-3 grid grid-cols-3 gap-2">
                {(["easy", "moderate", "hard"] as const).map((level) => (
                  <label key={level} className="flex flex-col gap-1 text-xs">
                    {level} %
                    <input
                      type="number"
                      min={0}
                      value={section.difficultyDistribution?.[level] ?? ""}
                      onChange={(event) =>
                        handleSectionChange(idx, "difficultyDistribution", {
                          ...section.difficultyDistribution,
                          [level]: event.target.value
                            ? Number(event.target.value)
                            : undefined,
                        })
                      }
                      className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                    />
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-stone-200 rounded-lg p-3 space-y-2">
          <p className="font-semibold text-sm">Rules</p>
          {(
            [
              ["allowBackNavigation", "Allow back navigation"],
              ["enforceSectionTime", "Enforce section time"],
              ["showExplanationsAfterSubmit", "Show explanations after submit"],
              ["allowFlagging", "Allow flagging"],
              ["allowBookmarking", "Allow bookmarking"],
              ["shuffleOptions", "Shuffle options"],
              ["offlineEnabled", "Offline enabled"],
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
          <p className="font-semibold text-sm">Proctoring & Metadata</p>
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

          <label className="flex flex-col gap-1 text-xs">
            Notes
            <textarea
              value={formData.metadata.notes}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  metadata: { ...prev.metadata, notes: event.target.value },
                }))
              }
              rows={2}
              className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
              placeholder="Internal notes"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs">
            Created by
            <input
              value={formData.metadata.createdBy}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  metadata: { ...prev.metadata, createdBy: event.target.value },
                }))
              }
              className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
              placeholder="Owner or author"
            />
          </label>

          <div className="grid grid-cols-3 gap-2">
            {(["easy", "moderate", "hard"] as const).map((level) => (
              <label key={level} className="flex flex-col gap-1 text-xs">
                {level} %
                <input
                  type="number"
                  min={0}
                  value={formData.metadata.difficultyMix?.[level] ?? ""}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      metadata: {
                        ...prev.metadata,
                        difficultyMix: {
                          ...prev.metadata.difficultyMix,
                          [level]: event.target.value
                            ? Number(event.target.value)
                            : undefined,
                        },
                      },
                    }))
                  }
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                />
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2 rounded-lg bg-primary text-white text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting
            ? "Saving..."
            : editingId
            ? "Update template"
            : "Create template"}
        </button>
        <button
          type="button"
          onClick={() => {
            props.onClose?.();
            setEditingId(null);
            setFormData(createEmptyTemplate());
          }}
          className="px-5 py-2 rounded-lg border border-stone-200 text-sm font-semibold"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TestTemplateForm;

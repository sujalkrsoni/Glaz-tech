"use client";

import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { useEffect, useMemo, useState } from "react";

type DifficultyLevel = "easy" | "moderate" | "hard";
type QuestionType =
  | "single"
  | "passage"
  | "numeric"
  | "multiple"
  | "assertion_reason";

type QuestionStatus = "draft" | "published" | "archived";

type QuestionOptionDraft = {
  key: string;
  text: string;
  mediaUrl?: string;
  isCorrect: boolean;
};

type QuestionDraft = {
  tags: string;
  marks: number;
  prompt: string;
  localId: string;
  passage: string;
  boardId: string;
  classId: string;
  subjectId: string;
  chapterId: string;
  type: QuestionType;
  explanation: string;
  negativeMarks: number;
  status: QuestionStatus;
  metadataSource: string;
  metadataAuthor: string;
  difficulty: DifficultyLevel;
  estimatedTimeSeconds: number;
  options: QuestionOptionDraft[];
};

const QUESTION_TYPES: QuestionType[] = [
  "single",
  "passage",
  "numeric",
  "multiple",
  "assertion_reason",
];

const OPTION_KEYS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const DIFFICULTY_OPTIONS: DifficultyLevel[] = ["easy", "moderate", "hard"];
const STATUS_OPTIONS: QuestionStatus[] = ["draft", "published", "archived"];

const createLocalId = () => Math.random().toString(36).slice(2);

const createEmptyQuestion = (): QuestionDraft => ({
  localId: createLocalId(),
  prompt: "",
  passage: "",
  type: "single",
  difficulty: "moderate",
  options: [
    { key: "A", text: "", isCorrect: false },
    { key: "B", text: "", isCorrect: false },
    { key: "C", text: "", isCorrect: false },
    { key: "D", text: "", isCorrect: false },
  ],
  tags: "",
  marks: 4,
  boardId: "",
  classId: "",
  subjectId: "",
  chapterId: "",
  explanation: "",
  status: "draft",
  negativeMarks: 0,
  metadataSource: "",
  metadataAuthor: "",
  estimatedTimeSeconds: 60,
});

const toId = (value: any) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object" && value?._id) return value._id;
  return "";
};

const toTagsString = (tags: any) => {
  if (!tags) return "";
  if (Array.isArray(tags)) return tags.join(", ");
  return String(tags);
};

const sanitizeOptions = (options: QuestionOptionDraft[]) => {
  return options
    .filter((opt) => opt.text?.trim())
    .map((opt, idx) => ({
      key: opt.key?.trim() || OPTION_KEYS[idx] || `Option ${idx + 1}`,
      text: opt.text.trim(),
      mediaUrl: opt.mediaUrl?.trim() || undefined,
      isCorrect: Boolean(opt.isCorrect),
    }));
};

const parseTags = (input: string) =>
  input
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

interface QuestionFormProps {
  data?: any;
  onClose?: () => void;
  formType: string;
  setPaginate?: (data: any) => void;
  setFilteredData?: (data: any) => void;
}

type TaxonomyListItem = {
  _id: string;
  name?: string;
  code?: string;
  boardId?: any;
  classId?: any;
  subjectId?: any;
};

const QuestionForm: React.FC<QuestionFormProps> = (props) => {
  const [questions, setQuestions] = useState<QuestionDraft[]>([
    createEmptyQuestion(),
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const fetchUrl = endpoints[props.formType]?.url;

  const [boards, setBoards] = useState<TaxonomyListItem[]>([]);
  const [classes, setClasses] = useState<TaxonomyListItem[]>([]);
  const [subjects, setSubjects] = useState<TaxonomyListItem[]>([]);
  const [chapters, setChapters] = useState<TaxonomyListItem[]>([]);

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

  const hydrateQuestion = (payload: any): QuestionDraft => {
    const opts =
      Array.isArray(payload?.options) && payload.options.length > 0
        ? payload.options
        : [
            { key: "A", text: "", isCorrect: false, mediaUrl: "" },
            { key: "B", text: "", isCorrect: false, mediaUrl: "" },
          ];

    return {
      passage: payload?.passage ?? "",
      type: payload?.type ?? "single",
      localId: payload?._id ?? createLocalId(),
      difficulty: payload?.difficulty ?? "moderate",
      prompt: payload?.prompt ?? payload?.text ?? "",
      options: opts.map((opt: any, index: number) => ({
        text: opt?.text ?? "",
        mediaUrl: opt?.mediaUrl ?? "",
        isCorrect: Boolean(opt?.isCorrect),
        key: opt?.key || OPTION_KEYS[index] || `Option ${index + 1}`,
      })),
      marks: payload?.marks ?? 4,
      boardId: toId(payload?.boardId),
      classId: toId(payload?.classId),
      tags: toTagsString(payload?.tags),
      status: payload?.status ?? "draft",
      subjectId: toId(payload?.subjectId),
      chapterId: toId(payload?.chapterId),
      explanation: payload?.explanation ?? "",
      negativeMarks: payload?.negativeMarks ?? 0,
      metadataSource: payload?.metadata?.source ?? "",
      metadataAuthor: payload?.metadata?.author ?? "",
      estimatedTimeSeconds: payload?.estimatedTimeSeconds ?? 60,
    };
  };

  useEffect(() => {
    const questionPayload = props.data?.question ?? props.data;
    if (questionPayload?._id) {
      setEditingId(questionPayload._id);
      setQuestions([hydrateQuestion(questionPayload)]);
    } else {
      setEditingId(null);
      setQuestions([createEmptyQuestion()]);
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
      console.error("Failed to refresh question list", error);
    }
  };

  const setQuestionValue = (
    localId: string,
    field: keyof QuestionDraft,
    value: any
  ) => {
    setQuestions((prev) =>
      prev.map((q) => (q.localId === localId ? { ...q, [field]: value } : q))
    );
  };

  const setOptionValue = (
    localId: string,
    index: number,
    field: keyof QuestionOptionDraft,
    value: any
  ) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.localId !== localId) return q;
        const updatedOptions = [...q.options];
        const existing = updatedOptions[index] ?? {
          key: OPTION_KEYS[index] || `Option ${index + 1}`,
          text: "",
          isCorrect: false,
        };
        const nextOption = {
          ...existing,
          [field]: value,
        };

        // Enforce single correct answer when type === "single"
        if (field === "isCorrect" && value && q.type === "single") {
          updatedOptions.forEach((opt, idx) => {
            updatedOptions[idx] = { ...opt, isCorrect: idx === index };
          });
        } else {
          updatedOptions[index] = nextOption;
        }

        return { ...q, options: updatedOptions };
      })
    );
  };

  const addOption = (localId: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.localId !== localId) return q;
        const nextIndex = q.options.length;
        const nextKey = OPTION_KEYS[nextIndex] || `Option ${nextIndex + 1}`;
        return {
          ...q,
          options: [
            ...q.options,
            { key: nextKey, text: "", isCorrect: false, mediaUrl: "" },
          ],
        };
      })
    );
  };

  const removeOption = (localId: string, index: number) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.localId !== localId) return q;
        if (q.options.length <= 1) return q;
        const next = q.options.filter((_, idx) => idx !== index);
        return { ...q, options: next };
      })
    );
  };

  const addQuestion = () => {
    if (editingId) {
      toast.info("Bulk add is disabled while editing an existing question.");
      return;
    }
    setQuestions((prev) => [...prev, createEmptyQuestion()]);
  };

  const removeQuestion = (localId: string) => {
    setQuestions((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((q) => q.localId !== localId);
    });
  };

  const getClassesForBoard = (boardId: string) =>
    !boardId
      ? classes
      : classes.filter(
          (cls) => toId(cls.boardId)?.toString() === boardId.toString()
        );

  const getSubjectsForClass = (classId: string) =>
    !classId
      ? subjects
      : subjects.filter(
          (sub) => toId(sub.classId)?.toString() === classId.toString()
        );

  const getChaptersForSubject = (subjectId: string) =>
    !subjectId
      ? chapters
      : chapters.filter(
          (ch) => toId(ch.subjectId)?.toString() === subjectId.toString()
        );

  const validateQuestion = (question: QuestionDraft, position: number) => {
    if (!question.prompt.trim()) {
      throw new Error(`Question ${position}: prompt is required`);
    }

    const options = sanitizeOptions(question.options);
    if (!options.length) {
      throw new Error(`Question ${position}: at least one option is required`);
    }

    const correctCount = options.filter((opt) => opt.isCorrect).length;

    if (question.type === "single" && correctCount !== 1) {
      throw new Error(
        `Question ${position}: select exactly one correct option`
      );
    }
    if (question.type !== "single" && correctCount < 1) {
      throw new Error(`Question ${position}: mark at least one correct option`);
    }

    return options;
  };

  const buildPayload = (question: QuestionDraft, index: number) => {
    const options = validateQuestion(question, index + 1);

    const marks = Number(question.marks) || 0;
    const negativeMarks = Number(question.negativeMarks) || 0;
    const estimatedTimeSeconds = Number(question.estimatedTimeSeconds) || 0;

    return {
      prompt: question.prompt.trim(),
      passage: question.passage?.trim() || undefined,
      type: question.type,
      difficulty: question.difficulty,
      options,
      tags: parseTags(question.tags),
      explanation: question.explanation?.trim() || undefined,
      boardId: question.boardId || undefined,
      classId: question.classId || undefined,
      subjectId: question.subjectId || undefined,
      chapterId: question.chapterId || undefined,
      marks,
      negativeMarks,
      estimatedTimeSeconds,
      status: question.status,
      metadata: {
        source: question.metadataSource?.trim() || undefined,
        author: question.metadataAuthor?.trim() || undefined,
      },
    };
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fetchUrl) {
      toast.error("Unable to determine question endpoint.");
      return;
    }

    try {
      const payloads = questions.map((q, index) => buildPayload(q, index));
      const payloadToSend = editingId ? payloads[0] : payloads;
      const endpoint = editingId ? `${fetchUrl}/${editingId}` : fetchUrl;
      const method = editingId ? Put : Post;

      setSubmitting(true);
      await method(endpoint, payloadToSend);
      await refreshList();
      toast.success(
        editingId
          ? "Question updated successfully"
          : `${payloads.length} question(s) created`
      );
      props.onClose?.();
      setEditingId(null);
      setQuestions([createEmptyQuestion()]);
    } catch (error: any) {
      const message = error?.message || "Failed to submit question(s)";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const questionCountLabel = useMemo(
    () =>
      editingId
        ? "Edit question"
        : `Create ${questions.length} question${
            questions.length > 1 ? "s" : ""
          }`,
    [editingId, questions.length]
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="border-b border-border pb-4 flex flex-col gap-1">
        <h2 className="text-2xl font-semibold capitalize">
          {questionCountLabel}
        </h2>
        <p className="text-sm text-gray-500">
          Build questions aligned with the question model. Add multiple entries
          and submit them together.
        </p>
      </div>

      <div className="flex justify-between items-center gap-3">
        <button
          type="button"
          onClick={addQuestion}
          disabled={Boolean(editingId)}
          className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
        >
          + Add another question
        </button>
        <span className="text-sm text-gray-500">
          {editingId
            ? "Editing existing question"
            : "All questions will be created in one request"}
        </span>
      </div>

      {questions.map((question, idx) => {
        const classOptions = getClassesForBoard(question.boardId);
        const subjectOptions = getSubjectsForClass(question.classId);
        const chapterOptions = getChaptersForSubject(question.subjectId);

        return (
          <div
            key={question.localId}
            className="border border-stone-200 rounded-xl p-4 space-y-4 shadow-sm"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold">
                Question {idx + 1}
                {editingId ? " (Edit)" : ""}
              </h3>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                {!editingId && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(question.localId)}
                    disabled={questions.length === 1}
                    className="px-3 py-1 rounded-lg border border-red-200 text-red-600 disabled:opacity-60"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-2 text-sm md:col-span-2">
                Prompt *
                <textarea
                  required
                  value={question.prompt}
                  onChange={(event) =>
                    setQuestionValue(
                      question.localId,
                      "prompt",
                      event.target.value
                    )
                  }
                  rows={3}
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  placeholder="Enter the question prompt"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm md:col-span-2">
                Passage / Context (optional)
                <textarea
                  value={question.passage}
                  onChange={(event) =>
                    setQuestionValue(
                      question.localId,
                      "passage",
                      event.target.value
                    )
                  }
                  rows={2}
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  placeholder="Shared passage for assertion/passage types"
                />
              </label>

              <div className="grid grid-cols-4 col-span-2 gap-5">
                <label className="flex flex-col gap-2 text-sm">
                  Type
                  <select
                    value={question.type}
                    onChange={(event) =>
                      setQuestionValue(
                        question.localId,
                        "type",
                        event.target.value as QuestionType
                      )
                    }
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  >
                    {QUESTION_TYPES.map((value) => (
                      <option key={value} value={value}>
                        {value.replace("_", " ").toUpperCase()}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  Difficulty
                  <select
                    value={question.difficulty}
                    onChange={(event) =>
                      setQuestionValue(
                        question.localId,
                        "difficulty",
                        event.target.value as DifficultyLevel
                      )
                    }
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  >
                    {DIFFICULTY_OPTIONS.map((value) => (
                      <option key={value} value={value}>
                        {value.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  Status
                  <select
                    value={question.status}
                    onChange={(event) =>
                      setQuestionValue(
                        question.localId,
                        "status",
                        event.target.value as QuestionStatus
                      )
                    }
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  >
                    {STATUS_OPTIONS.map((value) => (
                      <option key={value} value={value}>
                        {value.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  Board
                  <select
                    value={question.boardId}
                    onChange={(event) => {
                      const value = event.target.value;
                      setQuestionValue(question.localId, "boardId", value);
                      setQuestionValue(question.localId, "classId", "");
                      setQuestionValue(question.localId, "subjectId", "");
                      setQuestionValue(question.localId, "chapterId", "");
                    }}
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
              </div>

              <div className="grid grid-cols-4 col-span-2 gap-5">
                <label className="flex flex-col gap-2 text-sm">
                  Class
                  <select
                    value={question.classId}
                    onChange={(event) => {
                      const value = event.target.value;
                      setQuestionValue(question.localId, "classId", value);
                      setQuestionValue(question.localId, "subjectId", "");
                      setQuestionValue(question.localId, "chapterId", "");
                    }}
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  >
                    <option value="">Select class</option>
                    {classOptions.map((cls) => (
                      <option key={cls._id} value={cls._id}>
                        {cls.name} {cls.code ? `(${cls.code})` : ""}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  Subject
                  <select
                    value={question.subjectId}
                    onChange={(event) => {
                      const value = event.target.value;
                      setQuestionValue(question.localId, "subjectId", value);
                      setQuestionValue(question.localId, "chapterId", "");
                    }}
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  >
                    <option value="">Select subject</option>
                    {subjectOptions.map((subject) => (
                      <option key={subject._id} value={subject._id}>
                        {subject.name} {subject.code ? `(${subject.code})` : ""}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  Chapter
                  <select
                    value={question.chapterId}
                    onChange={(event) =>
                      setQuestionValue(
                        question.localId,
                        "chapterId",
                        event.target.value
                      )
                    }
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  >
                    <option value="">Select chapter</option>
                    {chapterOptions.map((chapter: any) => (
                      <option key={chapter._id} value={chapter._id}>
                        {chapter.title || chapter.name || "Untitled"}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  Marks
                  <input
                    type="number"
                    value={question.marks}
                    min={0}
                    onChange={(event) =>
                      setQuestionValue(
                        question.localId,
                        "marks",
                        Number(event.target.value)
                      )
                    }
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  Negative Marks
                  <input
                    type="number"
                    value={question.negativeMarks}
                    onChange={(event) =>
                      setQuestionValue(
                        question.localId,
                        "negativeMarks",
                        Number(event.target.value)
                      )
                    }
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  Estimated Time (seconds)
                  <input
                    type="number"
                    min={0}
                    value={question.estimatedTimeSeconds}
                    onChange={(event) =>
                      setQuestionValue(
                        question.localId,
                        "estimatedTimeSeconds",
                        Number(event.target.value)
                      )
                    }
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-2 col-span-2 text-sm">
                  Tags (comma separated)
                  <input
                    value={question.tags}
                    onChange={(event) =>
                      setQuestionValue(
                        question.localId,
                        "tags",
                        event.target.value
                      )
                    }
                    className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2 text-sm md:col-span-2">
                Explanation (optional)
                <textarea
                  value={question.explanation}
                  onChange={(event) =>
                    setQuestionValue(
                      question.localId,
                      "explanation",
                      event.target.value
                    )
                  }
                  rows={3}
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  placeholder="Clarify the reasoning or add a solution snippet"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm">
                Metadata Source
                <input
                  value={question.metadataSource}
                  onChange={(event) =>
                    setQuestionValue(
                      question.localId,
                      "metadataSource",
                      event.target.value
                    )
                  }
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  placeholder="Book, author, or internal source"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm">
                Metadata Author
                <input
                  value={question.metadataAuthor}
                  onChange={(event) =>
                    setQuestionValue(
                      question.localId,
                      "metadataAuthor",
                      event.target.value
                    )
                  }
                  className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                  placeholder="Who created or last updated this question?"
                />
              </label>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm">Options</p>
                <button
                  type="button"
                  onClick={() => addOption(question.localId)}
                  className="px-3 py-1.5 rounded-lg border border-primary text-primary text-xs font-semibold"
                >
                  + Add option
                </button>
              </div>

              <div className="space-y-3">
                {question.options.map((option, optionIndex) => (
                  <div
                    key={`${question.localId}-opt-${optionIndex}`}
                    className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center border border-stone-200 rounded-lg p-3"
                  >
                    <label className="flex flex-col gap-1 text-xs">
                      Key
                      <input
                        value={option.key}
                        onChange={(event) =>
                          setOptionValue(
                            question.localId,
                            optionIndex,
                            "key",
                            event.target.value
                          )
                        }
                        className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                      />
                    </label>

                    <label className="flex flex-col gap-1 text-xs md:col-span-2">
                      Text
                      <input
                        value={option.text}
                        onChange={(event) =>
                          setOptionValue(
                            question.localId,
                            optionIndex,
                            "text",
                            event.target.value
                          )
                        }
                        className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                        placeholder="Option text"
                      />
                    </label>

                    <label className="flex flex-col gap-1 text-xs">
                      Media URL (optional)
                      <input
                        value={option.mediaUrl || ""}
                        onChange={(event) =>
                          setOptionValue(
                            question.localId,
                            optionIndex,
                            "mediaUrl",
                            event.target.value
                          )
                        }
                        className="px-3 py-2 border rounded-lg border-stone-200 text-sm"
                        placeholder="https://..."
                      />
                    </label>

                    <div className="flex items-center gap-2 text-xs md:col-span-4">
                      <input
                        type="checkbox"
                        checked={option.isCorrect}
                        onChange={(event) =>
                          setOptionValue(
                            question.localId,
                            optionIndex,
                            "isCorrect",
                            event.target.checked
                          )
                        }
                        className="h-4 w-4 rounded border-stone-300 text-primary focus:ring-primary"
                      />
                      <span>Mark as correct</span>
                      {question.options.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            removeOption(question.localId, optionIndex)
                          }
                          className="ml-auto text-xs text-red-600 border border-red-200 px-2 py-1 rounded-lg"
                        >
                          Remove option
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}

      <div className="flex justify-end gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2 rounded-lg bg-primary text-white text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting
            ? "Saving..."
            : editingId
            ? "Update question"
            : "Create questions"}
        </button>
        <button
          type="button"
          onClick={() => {
            props.onClose?.();
            setEditingId(null);
            setQuestions([createEmptyQuestion()]);
          }}
          className="px-5 py-2 rounded-lg border border-stone-200 text-sm font-semibold"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default QuestionForm;

import { FormField } from "@/hooks/types";

export const boardFormFields: FormField[] = [
  {
    type: "text",
    name: "name",
    required: true,
    label: "Name",
    placeholder: "e.g., Central Board of Secondary Education",
  },
  {
    type: "text",
    name: "code",
    label: "Code",
    placeholder: "Unique board code (optional)",
  },
  {
    type: "text",
    name: "mediums",
    label: "Mediums (comma-separated)",
    placeholder: "English, Hindi, etc.",
  },
  {
    rows: 1,
    type: "textarea",
    name: "description",
    label: "Description",
    placeholder: "Short overview of the board",
  },
  {
    type: "choose",
    name: "isActive",
    label: "Board Status",
    placeholder: "Enable or disable this board",
  },
];

export const classFormFields: FormField[] = [
  {
    type: "text",
    name: "name",
    required: true,
    label: "Name",
    placeholder: "e.g., Grade 10",
  },
  {
    type: "text",
    name: "code",
    label: "Code",
    placeholder: "Internal code (optional)",
  },
  {
    type: "select",
    name: "boardId",
    required: true,
    label: "Board ID",
    placeholder: "Select board",
    options: [],
  },
  {
    type: "text",
    name: "stream",
    label: "Stream",
    placeholder: "Science / Commerce / Arts",
  },
  {
    type: "text",
    name: "mediums",
    label: "Mediums (comma-separated)",
    placeholder: "English, Hindi, etc.",
  },
  {
    type: "choose",
    name: "isActive",
    label: "Class Status",
    placeholder: "Enable or disable this class",
  },
];

export const subjectFormFields: FormField[] = [
  {
    type: "text",
    name: "name",
    required: true,
    label: "Name",
    placeholder: "e.g., Physics",
  },
  {
    type: "text",
    name: "code",
    label: "Code",
    placeholder: "Subject code (optional)",
  },
  {
    type: "select",
    name: "boardId",
    required: true,
    label: "Board ID",
    placeholder: "Select board",
    options: [],
  },
  {
    type: "select",
    name: "classId",
    required: true,
    label: "Class ID",
    placeholder: "Select class",
    options: [],
  },
  {
    rows: 1,
    type: "textarea",
    name: "description",
    label: "Description",
    placeholder: "Brief subject summary",
  },
  {
    type: "choose",
    name: "isActive",
    label: "Subject Status",
    placeholder: "Enable or disable this subject",
  },
];

export const chapterFormFields: FormField[] = [
  {
    type: "text",
    name: "title",
    required: true,
    label: "Title",
    placeholder: "e.g., Motion & Kinematics",
  },
  {
    type: "select",
    required: true,
    name: "subjectId",
    label: "Subject ID",
    placeholder: "Select subject",
    options: [],
  },
  {
    type: "text",
    name: "tags",
    label: "Tags (comma-separated)",
    placeholder: "motion, displacement, etc.",
  },
  {
    type: "select",
    name: "recommendedDifficulty",
    label: "Recommended Difficulty",
    options: [
      { value: "Easy", label: "easy" },
      { value: "Moderate", label: "moderate" },
      { value: "Hard", label: "hard" },
      { value: "Mixed", label: "mixed" },
    ],
  },
  {
    rows: 1,
    type: "textarea",
    name: "summary",
    label: "Summary",
    placeholder: "Short description of the chapter focus",
  },
  {
    type: "choose",
    name: "isActive",
    label: "Chapter Status",
    placeholder: "Enable or disable this chapter",
  },
];

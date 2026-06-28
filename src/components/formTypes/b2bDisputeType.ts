import { FormField } from "@/hooks/types";

export const b2bDisputeType: FormField[] = [
    {
        type: "select",
        name: "status",
        label: "Dispute Status",
        required: true,
        options: [
            { value: "open", label: "Open" },
            { value: "in_review", label: "In Review" },
            { value: "resolved", label: "Resolved" },
            { value: "rejected", label: "Rejected" },
        ],
    },
    {
        type: "textarea",
        name: "resolutionNote",
        label: "Resolution Note",
        placeholder: "Explain the resolution or investigation status...",
        required: true,
    },
];

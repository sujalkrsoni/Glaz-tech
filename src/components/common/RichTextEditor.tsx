"use client";

import dynamic from "next/dynamic";
import { useRef, useMemo } from "react";

// Dynamically import JoditEditor with SSR disabled
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

type RichTextEditorProps = {
  data: any;
  name?: string;
  label?: string;
  required?: boolean;
  placeholder?: string;
  setData: (updater: any) => void;
};

const RichTextEditor = ({
  data,
  setData,
  name = "content",
  label = "Content / Description",
  required = false,
  placeholder = "",
}: RichTextEditorProps) => {
  const editorRef = useRef(null);
  const options = [
    "bold",
    "italic",
    "|",
    "ul",
    "ol",
    "|",
    "font",
    "fontsize",
    "|",
    "outdent",
    "indent",
    "align",
    "|",
    "hr",
    "|",
    "fullsize",
    "brush",
    "|",
    "table",
    "link",
    "|",
    "undo",
    "redo",
  ];

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "",
      defaultActionOnPaste: "insert_as_html",
      defaultLineHeight: 1.5,
      enter: "div",
      buttons: options,
      buttonsMD: options,
      buttonsSM: options,
      buttonsXS: options,
      statusbar: false,
      sizeLG: 2000,
      sizeMD: 700,
      sizeSM: 400,
      toolbarAdaptive: false,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [placeholder]
  );

  if (typeof window === "undefined") {
    return null; // Ensure component only renders on the client
  }

  return (
    <div className="w-full">
      <label htmlFor={name} className="block font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <JoditEditor
        ref={editorRef}
        value={data}
        {...config}
        onChange={(htmlString: any) =>
          setData((prev: any) => ({ ...prev, [name]: htmlString }))
        }
      />
    </div>
  );
};

export default RichTextEditor;

import { useState, useRef } from "react";
import { IoCloudUpload } from "react-icons/io5";

interface VideoData {
  url: string;
  file: File | null;
  id?: string;
}

interface MultipleVideoUploadProps {
  field: {
    name: string;
    label: string;
    required?: boolean;
    multiple?: boolean;
    maxVideos?: number;
    value?: any;
  };
  setFormData: any;
  maxVideos?: number; // fallback if not provided in field
  uploadBoxMessage?: string; // Custom message for upload box
}

const MultipleVideoUpload: React.FC<MultipleVideoUploadProps> = ({
  field,
  setFormData,
  maxVideos = 5,
  uploadBoxMessage = `Click to upload videos (max ${maxVideos})`,
}) => {
  const fieldname = field.name;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const limit = field?.maxVideos || maxVideos;

  const initialVideos: VideoData[] = Array.isArray(field?.value)
    ? field.value.map((item: any) => ({
        url: item?.url || item,
        file: null,
        id: item?.id || item?._id,
      }))
    : [];

  const [selectedVideos, setSelectedVideos] =
    useState<VideoData[]>(initialVideos);

  const handleVideoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const remainingSlots = limit - selectedVideos.length;
    const newFiles = Array.from(files).slice(0, remainingSlots);
    const newVideos = newFiles.map((file) => ({
      url: URL.createObjectURL(file),
      file,
    }));

    const updated = [...selectedVideos, ...newVideos];
    setSelectedVideos(updated);
    setFormData((prev: any) => ({
      ...prev,
      [fieldname]: updated.map((v) => v.file || v.url),
    }));
  };

  const handleRemoveVideo = (url: string) => {
    const updated = selectedVideos.filter((video) => video.url !== url);
    setSelectedVideos(updated);
    setFormData((prev: any) => ({
      ...prev,
      [fieldname]: updated.map((v) => v.file || v.url),
    }));
  };

  const atLimit = selectedVideos.length >= limit;

  return (
    <div className="flex flex-col items-start space-y-4">
      <label htmlFor={field.name} className="block font-medium text-gray-700">
        {field.label}
        {field.required && <span className="text-red-500">*</span>}
      </label>
      {/* Hidden File Input */}
      <input
        type="file"
        accept="video/*"
        multiple={field?.multiple}
        onChange={handleVideoChange}
        ref={fileInputRef}
        className="hidden"
      />

      {/* Upload Box */}
      {selectedVideos.length !== limit && (
        <div
          onClick={() => !atLimit && fileInputRef.current?.click()}
          className={`relative flex flex-col w-full h-60 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden group ${
            !atLimit
              ? "border-gray-300 hover:border-primary"
              : "border-red-500 cursor-not-allowed bg-gray-100 opacity-70"
          }`}
        >
          <div className="absolute inset-0 pointer-events-none opacity-5 bg-[url('/grid.svg')] bg-cover" />
          <div className="flex flex-col justify-center items-center h-full text-center px-6">
            <h2 className="text-lg font-semibold text-gray-700 group-hover:text-primary transition-colors">
              Upload Your Videos
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Supported formats: <strong>MP4, MOV, WebM</strong>
            </p>
            <p className="text-sm text-gray-500 mb-3">
              Limit: <strong>{limit} files</strong>
            </p>
            <div className="relative">
              <IoCloudUpload
                size={64}
                className="text-gray-400 group-hover:text-primary transition-colors duration-300 animate-bounce"
              />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-sm px-2 py-0.5 rounded-full shadow-md">
                {selectedVideos.length}/{limit}
              </span>
            </div>
            <span className="text-gray-500 mt-3 text-sm font-medium">
              {!atLimit
                ? uploadBoxMessage
                : `Upload limit reached (${limit} files).`}
            </span>
            <span className="text-sm text-gray-400 mt-1 italic">
              Click to browse files
            </span>
          </div>
        </div>
      )}

      {/* Video Previews */}
      <div className="grid grid-cols-5 gap-5 w-full">
        {selectedVideos.map((video, index) => {
          const uniqueKey = video.id || video.url || `video-${index}`;
          return (
            <div key={uniqueKey} className="relative h-36">
            <video
              src={video.url}
              controls
              className="w-full h-full object-cover rounded-lg border border-primary bg-black"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveVideo(video.url);
              }}
              className="absolute -top-3 -right-3 bg-red-500 text-white w-7 h-7 flex justify-center items-center aspect-square rounded-full p-1 hover:bg-primary/90 transition-all duration-200"
            >
              ✕
            </button>
          </div>
          );
        })}
      </div>
    </div>
  );
};

export default MultipleVideoUpload;

"use client";

import { toast } from "react-toastify";
import { useState, useRef, useEffect } from "react";
import { Delete } from "@/hooks/apiUtils";
import { IoCloudUpload } from "react-icons/io5";
import Image from "next/image";

interface ImageData {
  url: string;
  file: File | null;
  id?: string;
}

const MultipleImageUpload: React.FC<any> = ({
  field,
  setFormData,
  uploadBoxMessage = `Click to upload images (max ${field.maxImages || 10})`,
}) => {
  const fieldname = field.name;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const initialImages: ImageData[] = Array.isArray(field?.value)
    ? field.value.map((url: any) => ({
        url: url?.image || url?.url || (typeof url === "string" ? url : null),
        file: null,
        id: url?.id || url?._id,
      }))
    : [];

  const [selectedImages, setSelectedImages] =
    useState<ImageData[]>(initialImages);
  const blobUrlsRef = useRef<Set<string>>(new Set());

  // Cleanup blob URLs on unmount
  useEffect(() => {
    const blobUrls = blobUrlsRef.current;
    return () => {
      blobUrls.forEach((url) => {
        URL.revokeObjectURL(url);
      });
      blobUrls.clear();
    };
  }, []);

  // Update images when field value changes
  useEffect(() => {
    if (Array.isArray(field?.value)) {
      const updatedImages: ImageData[] = field.value.map((item: any) => {
        // Handle File objects (new uploads)
        if (item instanceof File) {
          // Check if we already have a blob URL for this file
          const existingImage = selectedImages.find(
            (img) => img.file === item
          );
          if (existingImage?.url?.startsWith("blob:")) {
            return existingImage;
          }
          // Create new blob URL for this file
          const blobUrl = URL.createObjectURL(item);
          blobUrlsRef.current.add(blobUrl);
          return {
            url: blobUrl,
            file: item,
            id: undefined,
          };
        }
        // Handle objects with image/url properties (existing images from backend)
        if (typeof item === "object" && item !== null) {
          const imageUrl = item?.image || item?.url;
          return {
            url: imageUrl || null,
            file: null,
            id: item?.id || item?._id,
          };
        }
        // Handle string URLs
        if (typeof item === "string") {
          return {
            url: item,
            file: null,
            id: undefined,
          };
        }
        return null;
      }).filter((img: ImageData | null): img is ImageData => img !== null);

      // Clean up blob URLs that are no longer in the new selection
      const newBlobUrls = new Set<string>();
      updatedImages.forEach((img) => {
        if (img.url?.startsWith("blob:")) {
          newBlobUrls.add(img.url);
        }
      });
      
      // Revoke URLs that are no longer needed
      blobUrlsRef.current.forEach((url) => {
        if (!newBlobUrls.has(url)) {
          URL.revokeObjectURL(url);
          blobUrlsRef.current.delete(url);
        }
      });

      setSelectedImages(updatedImages);
    } else if (!field?.value) {
      // Clean up all blob URLs when clearing
      blobUrlsRef.current.forEach((url) => {
        URL.revokeObjectURL(url);
      });
      blobUrlsRef.current.clear();
      setSelectedImages([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [field?.value]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    const maxSizeMB = 5;
    const remainingSlots = (field.maxImages || 10) - selectedImages.length;

    const validNewFiles: File[] = [];

    Array.from(files)
      .slice(0, remainingSlots)
      .forEach((file) => {
        if (!allowedTypes.includes(file.type)) {
          toast.warn(`Unsupported file type: ${file.name}`);
          return;
        }
        if (file.size > maxSizeMB * 1024 * 1024) {
          toast.warn(`File too large: ${file.name} (max ${maxSizeMB}MB)`);
          return;
        }
        const alreadySelected = selectedImages.some(
          (img) => img.file?.name === file.name && img.file?.size === file.size
        );
        if (!alreadySelected) validNewFiles.push(file);
      });

    if (validNewFiles.length === 0) return;

    const newImageData: ImageData[] = validNewFiles.map((file) => {
      const blobUrl = URL.createObjectURL(file);
      blobUrlsRef.current.add(blobUrl);
      return {
        url: blobUrl,
        file,
      };
    });

    const updatedImages = [...selectedImages, ...newImageData];
    setSelectedImages(updatedImages);
    setFormData((prev: any) => ({
      ...prev,
      [fieldname]: updatedImages.map((img) => img.file || img.url),
    }));
  };

  const handleRemoveImage = async (url: any) => {
    try {
      if (url.id) await Delete("/api/admin/product-image/" + url.id);
      const imageUrl = url?.url;
      // Revoke blob URL if it's a blob URL
      if (imageUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(imageUrl);
      }
      const updated = selectedImages.filter((img) => img.url !== imageUrl);
      setSelectedImages(updated);
      setFormData((prev: any) => ({
        ...prev,
        [fieldname]: updated.map((img) => img.file || img.url),
      }));
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  return (
    <div className="flex flex-col items-start space-y-4">
      <label htmlFor={fieldname} className="font-medium text-gray-700">
        {field.label}
        {field.required && <span className="text-red-500">*</span>}
      </label>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        multiple={field?.multiple}
        onChange={handleImageChange}
        accept="image/jpeg,image/jpg,image/png,image/webp"
      />

      {/* Upload Box */}
      <>
        {selectedImages && selectedImages.length !== (field.maxImages || 10) && (
          <div
            onClick={() =>
              selectedImages.length < (field.maxImages || 10) &&
              fileInputRef.current?.click()
            }
            className={`relative flex flex-col w-full h-60 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden group
          ${
            selectedImages.length < (field.maxImages || 10)
              ? "border-gray-300 hover:border-primary"
              : "border-red-500 cursor-not-allowed bg-gray-100 opacity-70"
          }`}
          >
            {/* Subtle background effect */}
            <div className="absolute inset-0 pointer-events-none opacity-5 bg-[url('/grid.svg')] bg-cover" />

            <div className="flex flex-col justify-center items-center h-full text-center px-6">
              <h2 className="text-lg font-semibold text-gray-700 group-hover:text-primary transition-colors">
                Upload Your Images
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                Supported formats: <strong>JPG, JPEG, PNG</strong>
              </p>
              <p className="text-sm text-gray-500 mb-3">
                Max size: <strong>5MB</strong> each | Limit:{" "}
                <strong>{field.maxImages || 10} files</strong>
              </p>

              {/* Upload Icon */}
              <div className="relative">
                <IoCloudUpload
                  size={64}
                  className="text-gray-400 group-hover:text-primary transition-colors duration-300 animate-bounce"
                />
                <span className="absolute -top-2 -right-2 bg-primary text-white text-sm px-2 py-0.5 rounded-full shadow-md">
                  {selectedImages.length}/{field.maxImages || 10}
                </span>
              </div>

              {/* Message */}
              <span className="text-gray-500 mt-3 text-sm font-medium">
                {selectedImages.length < (field.maxImages || 10)
                  ? uploadBoxMessage
                  : `Upload limit reached (${field.maxImages || 10} files).`}
              </span>

              {/* Hint */}
              <span className="text-sm text-gray-400 mt-1 italic">
                Drag & drop is also supported
              </span>
            </div>
          </div>
        )}
      </>
      <div className="grid grid-cols-5 w-full gap-5">
        {selectedImages.map((image, index) => {
          const uniqueKey = image.id || image.url || `image-${index}`;
          return (
            <div key={uniqueKey} className="relative h-36">
              <Image
                src={image.url}
                alt="Selected"
                fill
                className="object-cover rounded-lg border border-primary"
                unoptimized={image.url?.startsWith("blob:")}
                onError={(e) => {
                  if (image.url?.includes("http")) {
                    e.currentTarget.src = `/api/image?url=${encodeURIComponent(image.url)}`;
                  }
                }}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveImage(image);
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

export default MultipleImageUpload;

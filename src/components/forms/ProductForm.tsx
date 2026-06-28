"use client";

import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { useEffect, useState, useCallback, useMemo } from "react";
import DynamicForm from "@/components/common/DynamicForm";
import { productType } from "../formTypes/accessType";
import { HiPlus, HiTrash } from "react-icons/hi";
import ImageUploader from "../input/ImageUploader";
import DynamicStringInput from "@/components/common/DynamicStringInput";

interface ProductFormProps {
  data?: any;
  onClose?: () => void;
  formType: string;
  setPaginate?: (pagination: any) => void;
  setFilteredData?: (data: any) => void;
}

const ProductForm: React.FC<ProductFormProps> = ({
  data,
  onClose,
  setPaginate,
  setFilteredData,
}) => {
  const editing = !!data?._id;
  const [formData, setFormData] = useState<any>(() => {
    if (!data) return { status: "active", priority: "0", details: [] };
    return {
      ...data,
      category: data?.category?._id || data?.category || "",
      details: data?.details || [],
    };
  });

  const [categories, setCategories] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<"basic" | "details">("basic");

  const loadCategories = useCallback(async () => {
    try {
      const resp: any = await Fetch(
        endpoints.ProductCategory.url,
        { pagination: false, status: "active" },
        5000,
        true,
        false
      );
      const list = resp?.data?.result ?? resp?.data ?? [];
      if (Array.isArray(list)) {
        setCategories(list.map((c: any) => ({ value: c._id, label: c.name })));
      }
    } catch (err) {
      console.error("Failed to load categories", err);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const fields = useMemo(() => {
    return productType.map((f) => {
      if (f.name === "category") {
        return { ...f, options: categories };
      }
      return f;
    });
  }, [categories]);

  const handleAddDetail = () => {
    setFormData((prev: any) => ({
      ...prev,
      details: [
        ...(prev.details || []),
        { heading: "", name: "", description: "", features: [], image: "" },
      ],
    }));
  };

  const handleRemoveDetail = (index: number) => {
    setFormData((prev: any) => ({
      ...prev,
      details: prev.details.filter((_: any, i: number) => i !== index),
    }));
  };

  const handleDetailChange = (index: number, field: string, value: any) => {
    setFormData((prev: any) => {
      const newDetails = [...prev.details];
      newDetails[index] = { ...newDetails[index], [field]: value };
      return { ...prev, details: newDetails };
    });
  };

  const handleSubmit = async () => {
    // If we are getting FormData from DynamicForm, we need to append our 'details' manually
    // or if we are getting a plain object, we merge it.
    // DynamicForm usually calls makeApiCall with the result.

    setSubmitting(true);
    try {
      const url = endpoints.Product.url;
      const payload = new FormData();

      // Append basic fields from DynamicForm's result (finalData)
      // Note: finalData might be FormData or object based on 'returnAs' prop
      // For more control, we build our own FormData here

      Object.keys(formData).forEach((key) => {
        if (key === "details") {
          // We'll handle details separately
          return;
        }

        if (key === "mainImage" || key === "images") {
          // These are handled by DynamicForm or captured in our formData
          const value = formData[key];
          if (Array.isArray(value)) {
            value.forEach((v) => {
              if (v instanceof File) payload.append(key, v);
              else if (typeof v === "string") payload.append(key, v);
            });
          } else if (value instanceof File) {
            payload.append(key, value);
          } else if (typeof value === "string" && value) {
            payload.append(key, value);
          }
          return;
        }

        if (formData[key] !== undefined && formData[key] !== null) {
          payload.append(key, formData[key]);
        }
      });

      // Handle Details
      // To handle images within details, we'll send them as 'detailsImages' 
      // and keep track of which index they belong to in the background.
      // Alternatively, we can just JSON stringify the non-file parts.

      const detailsToStore = formData.details.map((d: any, index: number) => {
        const { image, ...rest } = d;
        if (image instanceof File) {
          payload.append("detailsImages", image);
          // We'll let the backend match by order or we can send a map
          return { ...rest, hasNewImage: true, index };
        }
        return { ...rest, image }; // Keep existing string URL
      });

      payload.append("details", JSON.stringify(detailsToStore));

      const resp: any = editing
        ? await Put(`${url}/${data._id}`, payload, 15000, false)
        : await Post(url, payload, 15000, false);

      if (resp.success) {
        toast.success(editing ? "Product updated" : "Product created");
        // Refresh table
        const refreshed: any = await Fetch(url, { populate: "category" }, 5000, true, false);
        if (refreshed?.success) {
          setFilteredData?.(refreshed?.data?.result ?? refreshed?.data);
          if (refreshed?.data?.pagination) setPaginate?.(refreshed?.data?.pagination);
        }
        onClose?.();
      } else {
        toast.error(resp.message || "Operation failed");
      }
    } catch (err: any) {
      toast.error(err?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Tab Switcher */}
      <div className="flex border-b border-gray-200 mb-6 font-medium">
        <button
          onClick={() => setActiveTab("basic")}
          className={`px-6 py-3 transition-all ${activeTab === "basic"
              ? "border-b-2 border-primary text-primary"
              : "text-gray-500 hover:text-gray-700"
            }`}
        >
          Basic Information
        </button>
        <button
          onClick={() => setActiveTab("details")}
          className={`px-6 py-3 transition-all ${activeTab === "details"
              ? "border-b-2 border-primary text-primary"
              : "text-gray-500 hover:text-gray-700"
            }`}
        >
          Product Details / Features
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {activeTab === "basic" ? (
          <DynamicForm
            formData={formData}
            setFormData={setFormData}
            fields={fields}
            submitting={submitting}
            onClose={onClose}
            makeApiCall={handleSubmit}
            id={data?._id}
          />
        ) : (
          <div className="space-y-8 pb-8">
            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-sm">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Custom Sections</h3>
                <p className="text-sm text-gray-500">Add detailed sections for product specifications or features</p>
              </div>
              <button
                type="button"
                onClick={handleAddDetail}
                className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-primary/90 transition-all font-semibold shadow-md active:scale-95"
              >
                <HiPlus className="w-5 h-5" />
                Add Section
              </button>
            </div>

            {formData.details.length === 0 && (
              <div className="text-center py-20 border-2 border-dashed border-gray-300 rounded-3xl bg-gray-50/50">
                <div className="bg-gray-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                  <HiPlus className="w-8 h-8" />
                </div>
                <h4 className="text-gray-600 font-medium text-lg">No sections added yet</h4>
                <p className="text-gray-400 max-w-sm mx-auto mt-2">Add custom sections to describe technical details, features, or unique selling points of the product.</p>
              </div>
            )}

            <div className="grid gap-6">
              {formData.details.map((detail: any, index: number) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-2 h-full bg-primary/20 group-hover:bg-primary transition-colors"></div>

                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Section #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveDetail(index)}
                      className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-xl transition-all"
                      title="Remove Section"
                    >
                      <HiTrash className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-2">
                    <div className="space-y-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Section Heading</label>
                        <input
                          type="text"
                          value={detail.heading}
                          onChange={(e) => handleDetailChange(index, "heading", e.target.value)}
                          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400"
                          placeholder="Ex: Technical Specs, Performance"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Sub-name / Title</label>
                        <input
                          type="text"
                          value={detail.name}
                          onChange={(e) => handleDetailChange(index, "name", e.target.value)}
                          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400"
                          placeholder="Ex: Engine Power, Durability"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Description</label>
                        <textarea
                          rows={4}
                          value={detail.description}
                          onChange={(e) => handleDetailChange(index, "description", e.target.value)}
                          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400 resize-none"
                          placeholder="Provide more context for this section..."
                        />
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Section Image</label>
                        <div className="bg-gray-50 rounded-2xl p-1 border border-dashed border-gray-300">
                          <ImageUploader
                            field={{ name: `detail_img_${index}`, label: "", value: detail.image }}
                            setFormData={(callback: any) => {
                              // ImageUploader calls setFormData with updater function
                              const dummyPrev = { [`detail_img_${index}`]: detail.image };
                              const result = callback(dummyPrev);
                              const newValue = result[`detail_img_${index}`];
                              handleDetailChange(index, "image", newValue);
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Features / Key Points</label>
                        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
                          <DynamicStringInput
                            field={{ name: `features_${index}`, label: "" }}
                            formData={{ [`features_${index}`]: detail.features }}
                            keyname={`features_${index}`}
                            setFormData={(callback: any) => {
                              const dummyPrev = { [`features_${index}`]: detail.features };
                              const result = callback(dummyPrev);
                              handleDetailChange(index, "features", result[`features_${index}`]);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-8 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all active:scale-95 shadow-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleSubmit()}
                className="px-10 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all active:scale-95 shadow-md shadow-primary/20 disabled:bg-primary/50"
              >
                {submitting ? "Saving..." : editing ? "Save Changes" : "Create Product"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductForm;

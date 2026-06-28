"use client";

import { toast } from "react-toastify";
import { FormField } from "@/hooks/types";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { useEffect, useMemo, useState, useCallback } from "react";
import DynamicForm from "@/components/common/DynamicForm";
import SingleImageUploader from "@/components/input/ImageUploader";
import SingleVideoUploader from "@/components/input/VideoUploader";

type GeneralFormState = {
  title: string;
  city?: string;
  owner?: string;
  status: string;
  state?: string;
  country?: string;
  countryId?: string;
  stateId?: string;
  cityId?: string;
  latitude?: string;
  longitude?: string;
  postalCode?: string;
  propertyType: string;
  description?: string;
  isFeatured?: boolean;
  addressLine1?: string;
  addressLine2?: string;
  furnishingType?: string;
  amenities?: string[];
  galleryImages?: File[];
  galleryVideos?: File[];
  coverImage?: File | null;
};

type UnitForm = {
  _id?: string;
  label: string;
  bedrooms?: number;
  areaSqft?: number;
  bathrooms?: number;
  balconies?: number;
  rentAmount: number;
  unitImage?: File | string | null;
  unitVideo?: File | string | null;
  originalImage?: string | null; // Track original image URL for deletion detection
  originalVideo?: string | null; // Track original video URL for deletion detection
  furnishing?: string;
  amenities?: string[];
  securityDeposit?: number;
  availabilityDate?: string;
  status?: string;
};

const PROPERTY_TYPES = [
  { value: "pg", label: "PG" },
  { value: "flat", label: "Flat" },
  { value: "villa", label: "Villa" },
  { value: "house", label: "House" },
  { value: "studio", label: "Studio" },
  { value: "apartment", label: "Apartment" },
];

const FURNISHING_TYPES = [
  { value: "furnished", label: "Furnished" },
  { value: "semi_furnished", label: "Semi Furnished" },
  { value: "unfurnished", label: "Unfurnished" },
];

const STATUS_OPTIONS = [
  { key: "pending_approval", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "listed", label: "Listed" },
  { key: "rejected", label: "Rejected" },
  { key: "occupied", label: "Occupied" },
  { key: "draft", label: "Draft" },
  { key: "under_maintenance", label: "Maintenance" },
];

const emptyGeneral: GeneralFormState = {
  title: "",
  propertyType: "",
  status: "pending_approval",
  country: "India",
  galleryImages: [],
  galleryVideos: [],
  coverImage: null,
};

const emptyUnit: UnitForm = {
  label: "",
  rentAmount: 0,
  unitImage: null,
  unitVideo: null,
  status: "available",
};

const normalizeGeneral = (payload?: any): GeneralFormState => {
  if (!payload?._id) return { ...emptyGeneral };
  const coords = payload?.address?.coordinates || {};
  const amenitiesArray = payload?.amenities || [];
  
  // Process gallery media - separate images and videos
  const gallery = Array.isArray(payload?.gallery) ? payload.gallery : [];
  // Filter images: items with type "image" OR items without type but with url (assume images)
  const galleryImages = gallery
    .filter((item: any) => {
      // Include if type is explicitly "image"
      if (item?.type === "image") return true;
      // Include if no type is specified but has url (likely an image)
      if (!item?.type && item?.url) return true;
      return false;
    })
    .map((item: any) => {
      const imageUrl = item?.url || item;
      return {
        image: imageUrl, // MultipleImageUploader expects url?.image
        url: imageUrl,
        id: item?._id || item?.id,
      };
    });
  const galleryVideos = gallery
    .filter((item: any) => item?.type === "video")
    .map((item: any) => {
      const videoUrl = item?.url || item;
      return {
        url: videoUrl, // MultipleVideoUploader expects item?.url || item
        id: item?._id || item?.id,
      };
    });
  
  return {
    ...emptyGeneral,
    title: payload?.title || "",
    description: payload?.description || "",
    owner: payload?.owner?._id || payload?.owner || "",
    propertyType: payload?.propertyType || "",
    furnishingType: payload?.furnishingType || "",
    status: payload?.status || "pending_approval",
    isFeatured: payload?.isFeatured || false,
    amenities: Array.isArray(amenitiesArray)
      ? amenitiesArray.map((a: any) => a?._id || a).filter(Boolean)
      : [],
    addressLine1: payload?.address?.line1 || "",
    addressLine2: payload?.address?.line2 || "",
    city: payload?.address?.city || "",
    state: payload?.address?.state || "",
    country: payload?.address?.country || "India",
    countryId: payload?.address?.countryId?._id || payload?.address?.countryId || "",
    stateId: payload?.address?.stateId?._id || payload?.address?.stateId || "",
    cityId: payload?.address?.cityId?._id || payload?.address?.cityId || "",
    postalCode: payload?.address?.postalCode || "",
    latitude:
      coords?.latitude?.toString() ??
      payload?.address?.latitude?.toString() ??
      "",
    longitude:
      coords?.longitude?.toString() ??
      payload?.address?.longitude?.toString() ??
      "",
    coverImage: payload?.coverImage || null,
    galleryImages: galleryImages.length > 0 ? galleryImages : [],
    galleryVideos: galleryVideos.length > 0 ? galleryVideos : [],
  };
};

const normalizeUnits = (units?: any[]): UnitForm[] => {
  if (!Array.isArray(units)) return [];
  return units.map((u) => {
    // Get first image and first video from media array
    const media = Array.isArray(u?.media) ? u.media : [];
    const firstImage = media.find(
      (item: any) => item?.type === "image" || (!item?.type && item?.url)
    );
    const firstVideo = media.find((item: any) => item?.type === "video");
    
    const unitImage = firstImage?.url || firstImage || null;
    const unitVideo = firstVideo?.url || firstVideo || null;

    return {
      ...emptyUnit,
      ...u,
      unitImage,
      unitVideo,
      originalImage: unitImage, // Track original for deletion detection
      originalVideo: unitVideo, // Track original for deletion detection
      status: u?.status || "available",
      availabilityDate: u?.availabilityDate
        ? new Date(u.availabilityDate).toISOString().slice(0, 10)
        : "",
    };
  });
};

const propertyFieldBase: FormField[] = [
  {
    type: "text",
    name: "title",
    label: "Title",
    required: true,
    placeholder: "Ex: Spacious 2BHK in Bangalore",
  },
  {
    type: "select",
    name: "owner",
    label: "Property Owner",
    placeholder: "Select property owner",
    options: [],
  },
  {
    type: "textarea",
    name: "description",
    label: "Description",
    rows: 3,
    placeholder: "Highlight key selling points, amenities, location perks",
    widthFull: true,
  },
  {
    type: "select",
    name: "propertyType",
    label: "Property Type",
    required: true,
    options: PROPERTY_TYPES,
    placeholder: "Choose property category",
  },
  {
    type: "select",
    name: "status",
    label: "Status",
    options: STATUS_OPTIONS.map((s) => ({ value: s.key, label: s.label })),
    placeholder: "Select listing status",
  },
  {
    type: "select",
    name: "furnishingType",
    label: "Furnishing",
    options: FURNISHING_TYPES,
    placeholder: "Select furnishing level",
  },
  { type: "choose", name: "isFeatured", label: "Mark as featured" },
  {
    type: "select",
    name: "amenities",
    label: "Amenities",
    placeholder: "Select amenities",
    isMultiple: true,
    options: [],
  },
  {
    type: "text",
    name: "addressLine1",
    label: "Address Line 1",
    placeholder: "Street / building / door",
  },
  {
    type: "text",
    name: "addressLine2",
    label: "Address Line 2",
    placeholder: "Landmark / area",
  },
  {
    type: "select",
    name: "countryId",
    label: "Country",
    placeholder: "Select country",
    required: true,
    options: [],
  },
  {
    type: "select",
    name: "stateId",
    label: "State",
    placeholder: "Select state",
    required: true,
    options: [],
  },
  {
    type: "select",
    name: "cityId",
    label: "City",
    placeholder: "Select city",
    required: true,
    options: [],
  },
  {
    type: "text",
    name: "postalCode",
    label: "Postal Code",
    placeholder: "PIN / ZIP code",
  },
  {
    type: "text",
    name: "latitude",
    label: "Latitude",
    placeholder: "Ex: 12.9716",
  },
  {
    type: "text",
    name: "longitude",
    label: "Longitude",
    placeholder: "Ex: 77.5946",
  },
  {
    type: "file",
    name: "coverImage",
    label: "Cover Image",
    placeholder: "Upload a hero image",
  },
  {
    type: "file",
    multiple: true,
    widthFull: true,
    name: "galleryImages",
    label: "Gallery Images",
    placeholder: "Upload multiple images",
    maxImages: 20,
  },
  {
    type: "file",
    isVideo: true,
    multiple: true,
    widthFull: true,
    name: "galleryVideos",
    label: "Gallery Videos",
    placeholder: "Upload videos (MP4/MOV/WebM)",
  },
];

interface PropertyFormProps {
  data?: any;
  onClose?: () => void;
  formType: string;
  setPaginate?: (pagination: any) => void;
  setFilteredData?: (data: any) => void;
}

const PropertyForm: React.FC<PropertyFormProps> = ({
  data,
  onClose,
  setPaginate,
  setFilteredData,
}) => {
  const editing = !!data?._id;
  const [activeTab, setActiveTab] = useState<"general" | "units">("general");
  const [generalFormData, setGeneralFormData] = useState<GeneralFormState>(() =>
    normalizeGeneral(data)
  );
  const [units, setUnits] = useState<UnitForm[]>(() =>
    normalizeUnits(data?.units)
  );
  const [unitForm, setUnitForm] = useState<UnitForm>({ ...emptyUnit });
  const [submitting, setSubmitting] = useState(false);
  const [unitSubmitting, setUnitSubmitting] = useState(false);
  const [propertyId, setPropertyId] = useState<string | undefined>(data?._id);
  const [ownerOptions, setOwnerOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [amenityOptions, setAmenityOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [formFields, setFormFields] = useState<FormField[]>(propertyFieldBase);

  const updateFieldOptions = useCallback((fieldName: string, options: { value: string; label: string }[]) => {
    setFormFields((prev) =>
      prev.map((field) =>
        field.name === fieldName ? { ...field, options } : field
      )
    );
  }, []);

  const loadOwners = async () => {
    try {
      const resp: any = await Fetch(
        endpoints.PropertyOwner.url,
        { role: "PropertyOwner", pagination: false },
        6000,
        true,
        false
      );
      const list = resp?.data?.result ?? resp?.data ?? [];
      if (Array.isArray(list)) {
        setOwnerOptions(
          list.map((o: any) => ({
            value: o._id,
            label: o.name || o.email || o.username || o._id,
          }))
        );
      }
    } catch (err) {
      console.error("Failed to load owners", err);
    }
  };

  const loadAmenities = useCallback(async () => {
    try {
      const resp: any = await Fetch(
        endpoints.Amenity.url,
        { pagination: false, isActive: true },
        6000,
        true,
        false
      );
      const list = resp?.data?.result ?? resp?.data ?? [];
      if (Array.isArray(list)) {
        const options = list.map((a: any) => ({
          value: a._id,
          label: a.name || a._id,
        }));
        setAmenityOptions(options);
        updateFieldOptions("amenities", options);
      }
    } catch (err) {
      console.error("Failed to load amenities", err);
    }
  }, [updateFieldOptions]);

  const clearChildFields = useCallback((fields: string[]) => {
    setGeneralFormData((prev) => {
      const updated = { ...prev };
      fields.forEach((key) => {
        (updated as any)[key] = "";
      });
      return updated;
    });
  }, []);

  const fetchCountries = useCallback(async () => {
    try {
      const response: any = await Fetch(
        "/api/location/country",
        { pagination: false },
        5000,
        true,
        false
      );
      const countryData = Array.isArray(response?.data)
        ? response.data
        : response?.data?.result || [];
      const options = countryData.map((item: any) => ({
        label: item.name,
        value: item._id,
      }));
      updateFieldOptions("countryId", options);
    } catch (error) {
      console.log("Failed to load countries", error);
    }
  }, [updateFieldOptions]);

  const fetchStates = useCallback(
    async (countryId: string) => {
      if (!countryId) {
        updateFieldOptions("stateId", []);
        clearChildFields(["stateId", "cityId"]);
        return;
      }
      try {
        const response: any = await Fetch(
          "/api/location/state",
          { pagination: false, countryId },
          5000,
          true,
          false
        );
        const stateData = Array.isArray(response?.data)
          ? response.data
          : response?.data?.result || [];
        const options = stateData.map((item: any) => ({
          label: item.name,
          value: item._id,
        }));
        updateFieldOptions("stateId", options);
      } catch (error) {
        console.log("Failed to load states", error);
        updateFieldOptions("stateId", []);
      }
    },
    [updateFieldOptions, clearChildFields]
  );

  const fetchCities = useCallback(
    async (stateId: string) => {
      if (!stateId) {
        updateFieldOptions("cityId", []);
        clearChildFields(["cityId"]);
        return;
      }
      try {
        const response: any = await Fetch(
          "/api/location/city",
          { pagination: false, stateId },
          5000,
          true,
          false
        );
        const cityData = Array.isArray(response?.data)
          ? response.data
          : response?.data?.result || [];
        const options = cityData.map((item: any) => ({
          label: item.name,
          value: item._id,
        }));
        updateFieldOptions("cityId", options);
      } catch (error) {
        console.log("Failed to load cities", error);
        updateFieldOptions("cityId", []);
      }
    },
    [updateFieldOptions, clearChildFields]
  );

  useEffect(() => {
    setGeneralFormData(normalizeGeneral(data));
    setUnits(normalizeUnits(data?.units));
    setPropertyId(data?._id);
  }, [data]);

  useEffect(() => {
    loadOwners();
    loadAmenities();
    fetchCountries();
  }, [fetchCountries, loadAmenities]);

  // Initialize location data when editing
  useEffect(() => {
    const initializeLocationData = async () => {
      if (data?._id && generalFormData.countryId) {
        await fetchStates(generalFormData.countryId);
        if (generalFormData.stateId) {
          await fetchCities(generalFormData.stateId);
        }
      }
    };
    
    if (generalFormData.countryId) {
      initializeLocationData();
    }
  }, [data?._id, generalFormData.countryId, generalFormData.stateId, fetchStates, fetchCities]);

  useEffect(() => {
    if (generalFormData.countryId) {
      fetchStates(generalFormData.countryId);
    } else {
      updateFieldOptions("stateId", []);
      clearChildFields(["stateId", "cityId"]);
    }
  }, [generalFormData.countryId, fetchStates, updateFieldOptions, clearChildFields]);

  useEffect(() => {
    if (generalFormData.stateId) {
      fetchCities(generalFormData.stateId);
    } else {
      updateFieldOptions("cityId", []);
      clearChildFields(["cityId"]);
    }
  }, [generalFormData.stateId, fetchCities, updateFieldOptions, clearChildFields]);

  const appendValue = (fd: FormData, key: string, value: any) => {
    if (value === undefined || value === null || value === "") return;
    if (value instanceof File) {
      fd.append(key, value);
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (v instanceof File) fd.append(key, v);
        else fd.append(key, v);
      });
      return;
    }
    if (typeof value === "object") {
      fd.append(key, JSON.stringify(value));
      return;
    }
    fd.append(key, value);
  };

  const buildGeneralPayload = (values: GeneralFormState) => {
    const fd = new FormData();
    const address = {
      line1: values.addressLine1,
      line2: values.addressLine2,
      postalCode: values.postalCode,
      coordinates:
        values.latitude || values.longitude
          ? {
              latitude: values.latitude ? Number(values.latitude) : undefined,
              longitude: values.longitude
                ? Number(values.longitude)
                : undefined,
            }
          : undefined,
    };
    appendValue(fd, "title", values.title);
    appendValue(fd, "description", values.description);
    appendValue(fd, "owner", values.owner);
    appendValue(fd, "propertyType", values.propertyType);
    appendValue(fd, "furnishingType", values.furnishingType);
    appendValue(fd, "status", values.status);
    appendValue(fd, "isFeatured", values.isFeatured ? "true" : "false");
    if (values.amenities && Array.isArray(values.amenities) && values.amenities.length > 0) {
      appendValue(fd, "amenities", values.amenities.join(","));
    }
    appendValue(fd, "address", address);
    if (values.countryId) appendValue(fd, "countryId", values.countryId);
    if (values.stateId) appendValue(fd, "stateId", values.stateId);
    if (values.cityId) appendValue(fd, "cityId", values.cityId);
    
    // REPLACE ALL APPROACH: Send all current images (both existing URLs and new Files)
    // Cover Image - send URL string if it's a string, or File if it's a File
    if (values.coverImage !== undefined && values.coverImage !== null) {
      if (values.coverImage instanceof File) {
        appendValue(fd, "coverImage", values.coverImage);
      } else if (typeof values.coverImage === "string" && values.coverImage) {
        // Existing URL - send as string so backend knows to keep it
        fd.append("coverImage", values.coverImage);
      }
    } else if (editing && data?.coverImage) {
      // Fallback: if coverImage is not in form data but exists in original data, send it
      fd.append("coverImage", data.coverImage);
    }
    
    // Gallery Images - send all current images (URLs and Files)
    const galleryImagesToSend: any[] = [];
    
    // Check if galleryImages is in form state (even if empty array means user removed all)
    if (values.galleryImages !== undefined) {
      // Form has galleryImages data - use it (empty array means user removed all)
      (values.galleryImages || []).forEach((item: any) => {
        if (item instanceof File) {
          galleryImagesToSend.push(item);
        } else if (typeof item === "string" && item) {
          galleryImagesToSend.push(item);
        } else if (item && typeof item === "object") {
          const url = item.url || item.image;
          if (url && typeof url === "string") {
            galleryImagesToSend.push(url);
          } else if (item.file instanceof File) {
            galleryImagesToSend.push(item.file);
          }
        }
      });
    } else if (editing && data?.gallery) {
      // galleryImages is undefined in form state - restore from original data
      const existingImages = data.gallery
        .filter((item: any) => item?.type === "image" || (!item?.type && item?.url))
        .map((item: any) => item?.url || item)
        .filter(Boolean);
      galleryImagesToSend.push(...existingImages);
    }
    
    // Send all gallery images
    galleryImagesToSend.forEach((item) => {
      if (item instanceof File) {
        appendValue(fd, "galleryImages", item);
      } else if (typeof item === "string") {
        fd.append("galleryImages", item);
      }
    });
    
    // Gallery Videos - send all current videos (URLs and Files)
    const galleryVideosToSend: any[] = [];
    
    // Check if galleryVideos is in form state (even if empty array means user removed all)
    if (values.galleryVideos !== undefined) {
      // Form has galleryVideos data - use it (empty array means user removed all)
      (values.galleryVideos || []).forEach((item: any) => {
        if (item instanceof File) {
          galleryVideosToSend.push(item);
        } else if (typeof item === "string" && item) {
          galleryVideosToSend.push(item);
        } else if (item && typeof item === "object") {
          const url = item.url;
          if (url && typeof url === "string") {
            galleryVideosToSend.push(url);
          } else if (item.file instanceof File) {
            galleryVideosToSend.push(item.file);
          }
        }
      });
    } else if (editing && data?.gallery) {
      // galleryVideos is undefined in form state - restore from original data
      const existingVideos = data.gallery
        .filter((item: any) => item?.type === "video")
        .map((item: any) => item?.url || item)
        .filter(Boolean);
      galleryVideosToSend.push(...existingVideos);
    }
    
    // Send all gallery videos
    galleryVideosToSend.forEach((item) => {
      if (item instanceof File) {
        appendValue(fd, "galleryVideos", item);
      } else if (typeof item === "string") {
        fd.append("galleryVideos", item);
      }
    });
    
    return fd;
  };

  const refreshListing = async () => {
    const url = endpoints.Property.url;
    try {
      const refreshed: any = await Fetch(url, {}, 5000, true, false);
      if (refreshed?.success) {
        setFilteredData?.(refreshed?.data?.result ?? refreshed?.data);
        if (refreshed?.data?.pagination)
          setPaginate?.(refreshed?.data?.pagination);
      }
    } catch (err) {
      console.log("Refresh failed", err);
    }
  };

  const saveGeneral = async (values?: GeneralFormState) => {
    const payload = buildGeneralPayload(values || generalFormData);
    const url = endpoints.Property.url;
    try {
      setSubmitting(true);
      const response: any = propertyId
        ? await Put(`${url}/${propertyId}`, payload, 12000, false)
        : await Post(url, payload, 12000, false);

      if (response.success) {
        const saved = response?.data || response;
        const newId = saved?._id || propertyId;
        if (!propertyId && newId) setPropertyId(newId);
        await refreshListing();
        if (editing) {
          onClose?.();
        } else if (newId) {
          setActiveTab("units");
        }
      } else {
        toast.error(response?.message || "Something went wrong!");
      }
    } catch (err: any) {
      toast.error(err?.message || "Failed to save property");
    } finally {
      setSubmitting(false);
    }
  };

  const resetUnitForm = () => setUnitForm({ ...emptyUnit });

  const handleUnitSubmit = async () => {
    if (!propertyId) {
      toast.warn("Save the property first, then add units.");
      return;
    }
    const fd = new FormData();
    appendValue(fd, "label", unitForm.label);
    appendValue(fd, "areaSqft", unitForm.areaSqft);
    appendValue(fd, "bedrooms", unitForm.bedrooms);
    appendValue(fd, "bathrooms", unitForm.bathrooms);
    appendValue(fd, "balconies", unitForm.balconies);
    appendValue(fd, "furnishing", unitForm.furnishing);
    appendValue(fd, "rentAmount", unitForm.rentAmount);
    appendValue(fd, "securityDeposit", unitForm.securityDeposit);
    appendValue(fd, "availabilityDate", unitForm.availabilityDate);
    appendValue(fd, "status", unitForm.status || "available");
    
    // REPLACE ALL APPROACH: Send all current unit media (both existing URLs and new Files)
    // Unit Image - send URL string if it's a string, or File if it's a File
    if (unitForm.unitImage !== undefined && unitForm.unitImage !== null) {
      if (unitForm.unitImage instanceof File) {
        appendValue(fd, "unitMedia", unitForm.unitImage);
      } else if (typeof unitForm.unitImage === "string") {
        // Existing URL - send as string so backend knows to keep it
        fd.append("unitMedia", unitForm.unitImage);
      }
    }
    
    // Unit Video - send URL string if it's a string, or File if it's a File
    if (unitForm.unitVideo !== undefined && unitForm.unitVideo !== null) {
      if (unitForm.unitVideo instanceof File) {
        appendValue(fd, "unitMedia", unitForm.unitVideo);
      } else if (typeof unitForm.unitVideo === "string") {
        // Existing URL - send as string so backend knows to keep it
        fd.append("unitMedia", unitForm.unitVideo);
      }
    }

    try {
      setUnitSubmitting(true);
      // Add propertyId to form data
      fd.append("propertyId", propertyId);
      
      if (unitForm._id) {
        await Put(`api/units/${unitForm._id}`, fd, 10000, true);
      } else {
        await Post("api/units", fd, 10000, true);
      }

      const refreshed: any = await Fetch(
        `${endpoints.Property.url}/${propertyId}`,
        {},
        5000,
        true,
        false
      );
      const updated = refreshed?.data || refreshed;
      if (updated?.units) setUnits(normalizeUnits(updated.units));
      await refreshListing();
      resetUnitForm();
    } catch (err: any) {
      toast.error(err?.message || "Failed to save unit");
    } finally {
      setUnitSubmitting(false);
    }
  };

  const generalFieldsMemo = useMemo(
    () =>
      formFields.map((field) => {
        if (field.name === "owner") {
          return {
            ...field,
            options: ownerOptions,
            placeholder:
              ownerOptions.length > 0
                ? "Select property owner"
                : "No owners found",
          };
        }
        if (field.name === "amenities") {
          return {
            ...field,
            options: amenityOptions,
            placeholder:
              amenityOptions.length > 0
                ? "Select amenities (hold Ctrl/Cmd for multiple)"
                : "No amenities available",
          };
        }
        return field;
      }),
    [ownerOptions, amenityOptions, formFields]
  );

  return (
    <div className="space-y-4 max-h-[82vh] overflow-y-auto pr-1">
      <div className="flex gap-2 mb-2">
        <button
          className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
            activeTab === "general"
              ? "bg-primary text-white border-primary"
              : "bg-white text-slate-700 border-slate-200"
          }`}
          onClick={() => setActiveTab("general")}
        >
          Property Details
        </button>
        <button
          className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
            activeTab === "units"
              ? "bg-primary text-white border-primary"
              : "bg-white text-slate-700 border-slate-200"
          }`}
          onClick={() => setActiveTab("units")}
        >
          Units & Media
        </button>
      </div>

      {activeTab === "general" && (
        <DynamicForm
          onClose={onClose}
          returnAs="object"
          submitting={submitting}
          makeApiCall={saveGeneral}
          fields={generalFieldsMemo}
          formData={generalFormData}
          setFormData={setGeneralFormData}
        />
      )}

      {activeTab === "units" && (
        <div className="space-y-4">
          {!propertyId && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
              Save the property details first to unlock unit management.
            </div>
          )}
          {propertyId && (
            <>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-slate-500 font-medium">
                      Units
                    </p>
                    <h4 className="text-lg font-semibold text-slate-900 mt-1">
                      {unitForm._id ? "Edit Unit" : "Add New Unit"}
                    </h4>
                  </div>
                  {unitForm._id && (
                    <button
                      className="text-sm text-slate-600 hover:text-slate-900 underline font-medium"
                      onClick={resetUnitForm}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                {/* Basic Information Section */}
                <div className="space-y-4">
                  <h5 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                    Basic Information
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-slate-700">
                        Unit Label <span className="text-red-500">*</span>
                      </label>
                      <input
                        className="input w-full border border-slate-300"
                        placeholder="e.g., 2BHK-Standard, Studio-A"
                        value={unitForm.label}
                        onChange={(e) =>
                          setUnitForm((prev) => ({
                            ...prev,
                            label: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-slate-700">
                        Furnishing Type
                      </label>
                      <select
                        className="input w-full border border-slate-300"
                        value={unitForm.furnishing || ""}
                        onChange={(e) =>
                          setUnitForm((prev) => ({
                            ...prev,
                            furnishing: e.target.value,
                          }))
                        }
                      >
                        <option value="">Select furnishing type</option>
                        {FURNISHING_TYPES.map((f) => (
                          <option key={f.value} value={f.value}>
                            {f.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Pricing Section */}
                <div className="space-y-4">
                  <h5 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                    Pricing & Availability
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-slate-700">
                        Rent Amount <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                          ₹
                        </span>
                        <input
                          className="input w-full pl-8 border border-slate-300 rounded-lg"
                          type="number"
                          placeholder="0.00"
                          value={unitForm.rentAmount || ""}
                          onChange={(e) =>
                            setUnitForm((prev) => ({
                              ...prev,
                              rentAmount: Number(e.target.value),
                            }))
                          }
                          required
                          min="0"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-slate-700">
                        Security Deposit
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                          ₹
                        </span>
                        <input
                          className="input w-full pl-8 border border-slate-300 rounded-lg"
                          type="number"
                          placeholder="0.00"
                          value={unitForm.securityDeposit ?? ""}
                          onChange={(e) =>
                            setUnitForm((prev) => ({
                              ...prev,
                              securityDeposit: Number(e.target.value),
                            }))
                          }
                          min="0"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-slate-700">
                        Availability Date
                      </label>
                      <input
                        className="input w-full border border-slate-300"
                        type="date"
                        value={unitForm.availabilityDate || ""}
                        onChange={(e) =>
                          setUnitForm((prev) => ({
                            ...prev,
                            availabilityDate: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Quantity Section */}
                <div className="space-y-4">
                  <h5 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                    Quantity
                  </h5>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-slate-700">
                      Status <span className="text-red-500">*</span>
                    </label>
                    <select
                      className="input w-full border border-slate-300"
                      value={unitForm.status || "available"}
                      onChange={(e) =>
                        setUnitForm((prev) => ({
                          ...prev,
                          status: e.target.value,
                        }))
                      }
                      required
                    >
                      <option value="available">Available</option>
                      <option value="occupied">Occupied</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="pending_approval">Pending Approval</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                {/* Specifications Section */}
                <div className="space-y-4">
                  <h5 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                    Unit Specifications
                  </h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-slate-700">
                        Area (sqft)
                      </label>
                      <input
                        className="input w-full border border-slate-300"
                        type="number"
                        placeholder="0"
                        value={unitForm.areaSqft ?? ""}
                        onChange={(e) =>
                          setUnitForm((prev) => ({
                            ...prev,
                            areaSqft: Number(e.target.value),
                          }))
                        }
                        min="0"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-slate-700">
                        Bedrooms
                      </label>
                      <input
                        className="input w-full border border-slate-300"
                        type="number"
                        placeholder="0"
                        value={unitForm.bedrooms ?? ""}
                        onChange={(e) =>
                          setUnitForm((prev) => ({
                            ...prev,
                            bedrooms: Number(e.target.value),
                          }))
                        }
                        min="0"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-slate-700">
                        Bathrooms
                      </label>
                      <input
                        className="input w-full border border-slate-300"
                        type="number"
                        placeholder="0"
                        value={unitForm.bathrooms ?? ""}
                        onChange={(e) =>
                          setUnitForm((prev) => ({
                            ...prev,
                            bathrooms: Number(e.target.value),
                          }))
                        }
                        min="0"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-medium text-slate-700">
                        Balconies
                      </label>
                      <input
                        className="input w-full border border-slate-300"
                        type="number"
                        placeholder="0"
                        value={unitForm.balconies ?? ""}
                        onChange={(e) =>
                          setUnitForm((prev) => ({
                            ...prev,
                            balconies: Number(e.target.value),
                          }))
                        }
                        min="0"
                      />
                    </div>
                  </div>
                </div>

                {/* Media Section */}
                <div className="space-y-6">
                  <h5 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                    Unit Media
                  </h5>
                  
                  <SingleImageUploader
                    field={{
                      name: "unitImage",
                      label: "Unit Image",
                      value: typeof unitForm.unitImage === "string" ? unitForm.unitImage : undefined,
                    }}
                    setFormData={(updater: any) => {
                      setUnitForm((prev: UnitForm) => {
                        if (typeof updater === "function") {
                          return updater(prev);
                        }
                        return { ...prev, ...updater };
                      });
                    }}
                  />

                  <SingleVideoUploader
                    field={{
                      name: "unitVideo",
                      label: "Unit Video",
                      value: typeof unitForm.unitVideo === "string" ? unitForm.unitVideo : undefined,
                    }}
                    setFormData={(updater: any) => {
                      setUnitForm((prev: UnitForm) => {
                        if (typeof updater === "function") {
                          return updater(prev);
                        }
                        return { ...prev, ...updater };
                      });
                    }}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                  <button
                    className="px-5 py-2.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={resetUnitForm}
                    disabled={unitSubmitting}
                  >
                    Clear
                  </button>
                  <button
                    className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleUnitSubmit}
                    disabled={unitSubmitting}
                  >
                    {unitSubmitting
                      ? "Saving..."
                      : unitForm._id
                      ? "Update Unit"
                      : "Add Unit"}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">
                      Existing Units
                    </h4>
                    <p className="text-sm text-slate-500 mt-1">
                      {units.length} unit{units.length !== 1 ? "s" : ""} added
                    </p>
                  </div>
                </div>
                {units.length === 0 ? (
                  <div className="text-center py-12">
                    <svg
                      className="mx-auto h-12 w-12 text-slate-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                    <p className="mt-4 text-sm text-slate-500">
                      No units added yet. Add your first unit above.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {units.map((unit) => (
                      <div
                        key={unit._id || unit.label}
                        className="rounded-xl border border-slate-200 p-4 bg-gradient-to-br from-white to-slate-50 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h5 className="text-base font-semibold text-slate-900 mb-1">
                              {unit.label || "Untitled unit"}
                            </h5>
                            {unit.furnishing && (
                              <span className="inline-block px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                                {FURNISHING_TYPES.find(
                                  (f) => f.value === unit.furnishing
                                )?.label || unit.furnishing}
                              </span>
                            )}
                          </div>
                          <button
                            className="text-sm text-primary hover:text-primary/80 font-medium underline ml-2"
                            onClick={() =>
                              setUnitForm({ ...unit })
                            }
                          >
                            Edit
                          </button>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-600">Rent Amount:</span>
                            <span className="font-semibold text-slate-900">
                              ₹{unit.rentAmount?.toLocaleString() || "-"}
                            </span>
                          </div>
                          {unit.securityDeposit && (
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-slate-600">
                                Security Deposit:
                              </span>
                              <span className="font-medium text-slate-700">
                                ₹{unit.securityDeposit.toLocaleString()}
                              </span>
                            </div>
                          )}
                          <div className="flex items-center gap-4 pt-2 border-t border-slate-200">
                            <div className="flex items-center gap-1.5">
                              <svg
                                className="w-4 h-4 text-slate-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                />
                              </svg>
                              <span className="text-xs text-slate-600">
                                {unit.bedrooms ?? 0} Beds
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <svg
                                className="w-4 h-4 text-slate-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                                />
                              </svg>
                              <span className="text-xs text-slate-600">
                                {unit.bathrooms ?? 0} Baths
                              </span>
                            </div>
                            {unit.areaSqft && (
                              <div className="flex items-center gap-1.5">
                                <svg
                                  className="w-4 h-4 text-slate-400"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                                  />
                                </svg>
                                <span className="text-xs text-slate-600">
                                  {unit.areaSqft} sqft
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                            <div className="text-xs">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                unit.status === "available" 
                                  ? "bg-green-100 text-green-800"
                                  : unit.status === "occupied"
                                  ? "bg-red-100 text-red-800"
                                  : unit.status === "under_maintenance"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : unit.status === "pending_approval"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-gray-100 text-gray-800"
                              }`}>
                                {unit.status ? unit.status.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase()) : "N/A"}
                              </span>
                            </div>
                            {unit.availabilityDate && (
                              <span className="text-xs text-slate-500">
                                Available:{" "}
                                {new Date(unit.availabilityDate)
                                  .toLocaleDateString()
                                  .slice(0, 10)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default PropertyForm;

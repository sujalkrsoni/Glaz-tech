"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { productCategoryType } from "../formTypes/accessType";
import DynamicForm from "@/components/common/DynamicForm";
import { populateFormData, populateFormFields } from "@/hooks/general";

interface ProductCategoryFormProps {
  data?: any;
  onClose?: any;
  formType: any;
  setPaginate?: any;
  setFilteredData?: any;
}

const ProductCategoryForm: React.FC<ProductCategoryFormProps> = (props: any) => {
  const data = props.data;
  const formType = props.formType;
  const [submitting, setSubmitting] = useState(false);
  
  const formField = data?._id
    ? populateFormFields(productCategoryType, data)
    : productCategoryType;

  const [formData, setFormData] = useState<any>(
    data?._id ? populateFormData(productCategoryType, data) : { status: "active", priority: 0 }
  );

  const makeApiCall = async (updatedData: any) => {
    try {
      const url = endpoints[formType]?.url;

      setSubmitting(true);
      // Use FormData for file uploads if DynamicForm returnAs="formData" is used
      // However, looking at other forms, some use "object" and some use "formData"
      // Based on my backend, it expects multipart/form-data for the image
      
      const response: any = data?._id
        ? await Put(`${url}/${data?._id}`, updatedData)
        : await Post(url, updatedData);

      if (response.success) {
        const resp: any = await Fetch(url, {}, 5000, true, false);
        if (resp?.success) props?.setFilteredData(resp?.data?.result);
        if (resp?.success && resp?.data?.pagination)
          props?.setPaginate(resp?.data?.pagination);
        props.onClose?.();
      } else return toast.error(response.message || "Something went wrong!");
    } catch (error: any) {
      console.log("Error: ", error);
      toast.error(error.message || "Failed to save category");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <DynamicForm
        returnAs="formData"
        fields={formField}
        formData={formData}
        submitting={submitting}
        onClose={props?.onClose}
        setFormData={setFormData}
        makeApiCall={makeApiCall}
      />
    </div>
  );
};

export default ProductCategoryForm;

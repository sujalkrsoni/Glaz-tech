import { FormField } from "@/hooks/types";
import { formatDate } from "@/hooks/general";
import { includes } from "@/hooks/polyfills";

export const seoType: FormField[] = [
  {
    type: "text",
    name: "pageType",
    label: "Page Type",
    placeholder: "e.g. home, products, about",
    required: true,
  },
  {
    type: "text",
    name: "slug",
    label: "Slug",
    placeholder: "e.g. home, product-name",
    required: true,
  },
  {
    type: "text",
    name: "title",
    label: "SEO Title",
    placeholder: "Enter SEO title",
    required: true,
  },
  {
    type: "textarea",
    name: "description",
    label: "SEO Description",
    placeholder: "Enter SEO description",
    required: true,
    rows: 4,
    widthFull: true,
  },
  {
    type: "textarea",
    name: "keywords",
    label: "Keywords",
    placeholder: "Enter keywords (comma-separated)",
    widthFull: true,
    rows: 2,
  },
  {
    type: "text",
    name: "canonical",
    label: "Canonical URL",
    placeholder: "https://example.com/page",
    widthFull: true,
  },
  {
    type: "choose",
    name: "isIndexed",
    label: "Index this page?",
  },
];

export const taskType: FormField[] = [];

export const blogType: FormField[] = [
  {
    type: "text",
    name: "title",
    maxLength: 100,
    required: true,
    label: "Title",
    placeholder: "Enter Blog title",
  },
  {
    type: "text",
    name: "meta_title",
    maxLength: 150,
    label: "Meta Title",
    placeholder: "Enter SEO Meta Title",
  },
  {
    label: "Body",
    required: true,
    widthFull: true,
    name: "description",
    type: "richTextEditor",
  },
  {
    type: "file",
    name: "image",
    label: "Upload Blog Cover Image",
  },
];

export const faqType: FormField[] = [
  {
    rows: 1,
    type: "textarea",
    name: "question",
    label: "Question",
    placeholder: "Enter FAQ Question",
    required: true,
    maxLength: 200,
    widthFull: true,
  },
  {
    rows: 3,
    type: "textarea",
    name: "answer",
    label: "Answer",
    placeholder: "Enter FAQ Answer",
    required: true,
    widthFull: true,
  },
];

export const privacyType: FormField[] = [
  {
    type: "text",
    name: "version",
    maxLength: 100,
    required: true,
    label: "Content Version",
    placeholder: "Update Version",
  },
  {
    name: "effectiveFrom",
    type: "date",
    required: true,
    label: "Effective From",
    placeholder: "Select effective date",
    currentDate: formatDate(new Date()),
  },
  {
    required: true,
    name: "content",
    widthFull: true,
    label: "Description",
    type: "richTextEditor",
  },
  {
    type: "text",
    name: "title",
    maxLength: 150,
    label: "Title",
    placeholder: "Optional title",
  },
  {
    type: "choose",
    name: "isActive",
    label: "Is Active?",
  },
];

export const userType: FormField[] = [
  {
    type: "text",
    label: "Name",
    required: true,
    name: "name",
    placeholder: "Full name",
  },
  {
    name: "email",
    type: "email",
    required: true,
    label: "Email",
    placeholder: "user@example.com",
  },
  {
    name: "mobile",
    maxLength: 15,
    required: true,
    type: "stringNumeric",
    label: "Phone Number",
    placeholder: "Primary contact number",
  },
  {
    type: "text",
    required: true,
    name: "username",
    label: "Username",
    placeholder: "Unique username",
  },
  {
    type: "password",
    name: "password",
    label: "Password",
    placeholder: "Enter password",
  },
  {
    name: "role",
    label: "Role",
    type: "select",
    required: true,
    placeholder: "Select role",
    options: [
      { value: "Tenant", label: "Tenant" },
      { value: "PropertyOwner", label: "Property Owner" },
    ],
  },
  {
    name: "ownerType",
    label: "Owner Type",
    type: "select",
    placeholder: "Select owner type",
    options: [
      { value: "individual", label: "Individual" },
      { value: "company", label: "Company" },
      { value: "trust", label: "Trust" },
      { value: "partnership", label: "Partnership" },
    ],
  },
  {
    name: "gender",
    type: "select",
    label: "Gender",
    placeholder: "Select gender",
    options: [
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
      { value: "other", label: "Other" },
      { value: "prefer_not_to_say", label: "Prefer Not to Say" },
    ],
  },
  {
    type: "date",
    name: "dateOfBirth",
    label: "Date Of Birth",
    placeholder: "Select D.O.B.",
    currentDate: formatDate(new Date()),
  },
  {
    name: "status",
    type: "select",
    required: true,
    label: "Status",
    placeholder: "Select status",
    options: [
      { value: "active", label: "Active" },
      { value: "inactive", label: "Inactive" },
      { value: "suspended", label: "Suspended" },
      { value: "deactivated", label: "Deactivated" },
      { value: "pending_verification", label: "Pending Verification" },
    ],
  },
  {
    type: "text",
    name: "addressLine1",
    label: "Address Line 1",
    placeholder: "Street / building / door",
  },
  {
    type: "select",
    name: "countryId",
    label: "Country",
    placeholder: "Select country",
    options: [],
  },
  {
    type: "select",
    name: "stateId",
    label: "State",
    placeholder: "Select state",
    options: [],
  },
  {
    type: "select",
    name: "cityId",
    label: "City",
    placeholder: "Select city",
    options: [],
  },
  {
    type: "text",
    name: "postalCode",
    label: "Postal Code",
    placeholder: "Enter postal code",
  },
  {
    type: "choose",
    name: "isEmailVerified",
    label: "Email Verified",
  },
  {
    type: "choose",
    name: "isMobileVerified",
    label: "Mobile Verified",
  },
  {
    type: "choose",
    name: "agreedToTerms",
    label: "Agreed to Terms",
  },
  {
    type: "choose",
    name: "privacyPolicyAccepted",
    label: "Privacy Policy Accepted",
  },
  {
    type: "choose",
    name: "notification.sms",
    label: "Notify via SMS",
  },
  {
    type: "choose",
    name: "notification.push",
    label: "Notify via Push",
  },
  {
    type: "choose",
    name: "notification.email",
    label: "Notify via Email",
  },
  {
    type: "text",
    name: "panCard",
    label: "PAN",
    placeholder: "PAN number",
  },
  {
    type: "text",
    name: "aadhaarCard",
    label: "Aadhaar Number",
    placeholder: "Aadhaar number",
  },
  {
    type: "file",
    name: "avatar",
    label: "Avatar",
  },
  {
    type: "file",
    name: "panDocument",
    label: "PAN Document",
  },
  {
    type: "file",
    name: "aadhaarDocument",
    label: "Aadhaar Document",
  },
];

export const adminType: FormField[] = [
  {
    type: "text",
    required: true,
    name: "username",
    label: "Employee Name",
    placeholder: "Enter full legal name",
  },
  {
    name: "email",
    type: "email",
    label: "Email",
    required: true,
    placeholder: "work.email@example.com",
    validation: (value) => (includes(value, "@") ? null : "Invalid email"),
  },
  {
    name: "role",
    type: "select",
    required: true,
    label: "Employee Role",
    placeholder: "Select a role to assign",
    options: [],
  },
  {
    type: "text",
    name: "password",
    label: "Enter Password",
    placeholder: "Create a strong password",
  },
  {
    type: "choose",
    name: "status",
    label: "Do you want to activate this employee?",
    required: false,
  },
];

export const departmentType: FormField[] = [
  {
    min: 2,
    type: "text",
    name: "name",
    maxLength: 50,
    required: true,
    label: "Department Name",
    placeholder: "e.g., Finance",
  },
  {
    min: 2,
    rows: 1,
    maxLength: 500,
    type: "textarea",
    name: "description",
    label: "Department Description",
    placeholder: "Enter Description",
  },
];

export const countryFormField: FormField[] = [
  {
    type: "text",
    name: "name",
    label: "Country Name",
    placeholder: "Enter country name",
    required: true,
  },
  {
    type: "text",
    name: "code",
    label: "Country Code",
    placeholder: "Enter Country Code",
    required: true,
  },
];

export const stateFormField: FormField[] = [
  {
    options: [],
    required: true,
    type: "select",
    label: "Country",
    name: "countryId",
    placeholder: "Select country",
  },
  {
    type: "text",
    name: "name",
    label: "State Name",
    placeholder: "Enter State name",
    required: true,
  },
  {
    type: "text",
    name: "code",
    label: "State Code",
    placeholder: "Enter State Code",
    required: true,
  },
];

export const cityFormField: FormField[] = [
  {
    options: [],
    required: true,
    type: "select",
    label: "Country",
    name: "countryId",
    placeholder: "Select country",
  },
  {
    options: [],
    required: true,
    type: "select",
    label: "State",
    name: "stateId",
    placeholder: "Select state",
  },
  {
    type: "text",
    name: "name",
    label: "City Name",
    placeholder: "Enter City name",
    required: true,
  },
];

export const pincodeField: FormField[] = [
  {
    options: [],
    required: true,
    type: "select",
    label: "Country",
    name: "countryId",
    placeholder: "Select the country where the area is located",
  },
  {
    options: [],
    required: true,
    type: "select",
    label: "State / Province",
    name: "stateId",
    placeholder: "Choose the state or province",
  },
  {
    options: [],
    required: true,
    type: "select",
    label: "City / District",
    name: "cityId",
    placeholder: "Select the city or district",
  },
  {
    type: "text",
    name: "name",
    label: "Area or Locality Name",
    placeholder: "e.g., Downtown, Industrial Area, Old Town",
    required: true,
  },
  {
    type: "text",
    required: true,
    name: "code",
    label: "Postal / ZIP Code",
    placeholder: "Enter the postal or ZIP code (e.g., 00100)",
  },
];

export const blogcatType: FormField[] = [
  {
    type: "text",
    name: "name",
    label: "Name",
    required: true,
    placeholder: "Enter Blog category Name",
  },
  {
    type: "text",
    name: "type",
    label: "Type",
    required: true,
    placeholder: "e.g. general",
  },
  {
    type: "choose",
    name: "isActive",
    label: "Is Active?",
  },
  {
    rows: 1,
    widthFull: true,
    type: "textarea",
    name: "description",
    label: "Description",
    placeholder: "Optional short description",
  },
];

export const faqcatType: FormField[] = [];

export const amenityType: FormField[] = [
  {
    type: "text",
    name: "name",
    label: "Amenity Name",
    required: true,
    placeholder: "e.g. WiFi",
  },
  {
    type: "text",
    name: "category",
    label: "Category",
    placeholder: "e.g. utilities, safety",
  },
  {
    type: "choose",
    name: "isActive",
    label: "Is Active?",
  },
  {
    type: "textarea",
    name: "description",
    label: "Description",
    rows: 7,
    placeholder: "Optional short description",
  },
  {
    type: "file",
    name: "iconUrl",
    label: "Icon (optional)",
  },
];

export const unitType: FormField[] = [
  {
    type: "select",
    name: "propertyId",
    label: "Property",
    required: true,
    placeholder: "Select property",
    options: [],
  },
  {
    type: "text",
    name: "label",
    label: "Unit Label",
    required: true,
    placeholder: "e.g., 2BHK-Standard, Studio-A",
  },
  {
    type: "select",
    name: "furnishing",
    label: "Furnishing Type",
    placeholder: "Select furnishing type",
    options: [
      { value: "furnished", label: "Furnished" },
      { value: "semi_furnished", label: "Semi Furnished" },
      { value: "unfurnished", label: "Unfurnished" },
    ],
  },
  {
    type: "number",
    name: "rentAmount",
    label: "Rent Amount",
    required: true,
    placeholder: "0.00",
    min: 0,
  },
  {
    type: "number",
    name: "securityDeposit",
    label: "Security Deposit",
    placeholder: "0.00",
    min: 0,
  },
  {
    type: "date",
    name: "availabilityDate",
    label: "Availability Date",
    placeholder: "Select availability date",
  },
  {
    type: "select",
    name: "status",
    label: "Status",
    required: true,
    placeholder: "Select status",
    options: [
      { value: "available", label: "Available" },
      { value: "occupied", label: "Occupied" },
      { value: "under_maintenance", label: "Under Maintenance" },
      { value: "pending_approval", label: "Pending Approval" },
      { value: "active", label: "Active" },
      { value: "inactive", label: "Inactive" },
    ],
  },
  {
    type: "number",
    name: "areaSqft",
    label: "Area (sqft)",
    placeholder: "0",
    min: 0,
  },
  {
    type: "number",
    name: "bedrooms",
    label: "Bedrooms",
    placeholder: "0",
    min: 0,
  },
  {
    type: "number",
    name: "bathrooms",
    label: "Bathrooms",
    placeholder: "0",
    min: 0,
  },
  {
    type: "number",
    name: "balconies",
    label: "Balconies",
    placeholder: "0",
    min: 0,
  },
  {
    type: "select",
    name: "amenities",
    label: "Amenities",
    placeholder: "Select amenities",
    isMultiple: true,
    options: [],
  },
  {
    type: "file",
    name: "unitMedia",
    label: "Unit Media",
    multiple: true,
    placeholder: "Upload images and videos",
  },
];

export const doctorFormFields = [
  {
    required: true,
    type: "text",
    name: "firstName",
    label: "First Name",
    placeholder: "Enter first name",
  },
  {
    type: "text",
    name: "lastName",
    required: true,
    label: "Last Name",
    placeholder: "Enter last name",
  },
  {
    type: "email",
    name: "email",
    label: "Email Address",
    placeholder: "Enter doctor's email",
    required: true,
  },
  {
    type: "text",
    name: "password",
    label: "Password",
    placeholder: "Enter a secure password (min 8 characters)",
    required: true,
  },
  {
    type: "text",
    name: "phoneNumber",
    label: "Phone Number",
    placeholder: "Enter phone number with country code",
    required: true,
  },
  {
    type: "select",
    name: "status",
    label: "Account Status",
    required: true,
    options: [
      { value: "Active", label: "Active" },
      { value: "Inactive", label: "Inactive" },
      { value: "Suspended", label: "Suspended" },
      { value: "Blacklisted", label: "Blacklisted" },
    ],
  },
  {
    type: "select",
    name: "gender",
    label: "Gender",
    required: true,
    options: [
      { value: "Male", label: "Male" },
      { value: "Female", label: "Female" },
      { value: "Other", label: "Other" },
      { value: "Prefer not to say", label: "Prefer not to say" },
    ],
  },
  {
    type: "choose",
    name: "twoFactorAuth",
    label: "Enable Two-Factor Authentication",
    defaultValue: false,
  },
  {
    type: "textarea",
    name: "bio",
    rows: 7,
    label: "Professional Bio",
    placeholder: "Write a short professional bio (max 500 chars)",
    maxLength: 500,
  },
  {
    type: "file",
    name: "profilePicture",
    label: "Profile Picture",
    accept: "image/*",
    maxSize: 2 * 1024 * 1024, // 2MB
    hint: "Upload JPG/logo.png format, max size 2MB",
  },
];

export const employeeType: FormField[] = [];

export const testimonialType: FormField[] = [
  {
    name: "name",
    type: "text",
    required: true,
    label: "Full Name",
    placeholder: "Enter full name",
  },
  {
    type: "email",
    name: "email",
    required: true,
    label: "Email",
    placeholder: "customer@example.com",
  },
  {
    options: [
      { value: 1, label: "⭐ 1" },
      { value: 2, label: "⭐ 2" },
      { value: 3, label: "⭐ 3" },
      { value: 4, label: "⭐ 4" },
      { value: 5, label: "⭐ 5" },
    ],
    type: "select",
    name: "rating",
    required: true,
    label: "Rating (1-5)",
    placeholder: "Select rating",
  },
  {
    rows: 7,
    required: true,
    name: "message",
    type: "textarea",
    label: "Message",
    placeholder: "Write your testimonial here",
    maxLength: 1000,
  },
  {
    type: "file",
    name: "imageUrl",
    label: "Upload Profile Image",
  },
  {
    type: "choose",
    name: "isActive",
    label: "Is Active?",
  },
];

export const reviewType: FormField[] = [
  {
    type: "select",
    name: "userId",
    label: "Review For (User ID)",
    placeholder: "Enter user ID",
    required: true,
  },
  {
    options: [
      { value: 1, label: "⭐ 1" },
      { value: 2, label: "⭐ 2" },
      { value: 3, label: "⭐ 3" },
      { value: 4, label: "⭐ 4" },
      { value: 5, label: "⭐ 5" },
    ],
    type: "select",
    name: "rating",
    required: true,
    label: "Star Rating",
    placeholder: "Select star rating",
  },
  {
    rows: 7,
    required: true,
    name: "review",
    type: "textarea",
    label: "Customer Review",
    placeholder: "Write your review here",
  },
];

export const productCategoryType: FormField[] = [
  {
    type: "text",
    name: "name",
    label: "Category Name",
    required: true,
    placeholder: "Enter category name",
  },
  {
    type: "file",
    name: "image",
    label: "Upload Image",
  },
  {
    rows: 1,
    type: "textarea",
    name: "shortDescription",
    label: "Short Description",
    placeholder: "Short description for category",
  },
  {
    type: "richTextEditor",
    name: "longDescription",
    label: "Long Description",
    widthFull: true,
  },
  {
    type: "stringNumeric",
    name: "priority",
    label: "Priority",
    placeholder: "Enter priority (0, 1, 2...)",
  },
  {
    type: "select",
    name: "status",
    label: "Status",
    placeholder: "Select status",
    options: [
      { value: "active", label: "Active" },
      { value: "inactive", label: "Inactive" },
    ],
  },
  {
    type: "text",
    name: "metaTitle",
    label: "Meta Title",
    placeholder: "SEO Meta Title",
  },
  {
    type: "textarea",
    name: "metaDescription",
    label: "Meta Description",
    placeholder: "SEO Meta Description",
    rows: 2,
    widthFull: true,
  },
];

export const productType: FormField[] = [
  {
    type: "text",
    name: "name",
    label: "Product Name",
    required: true,
    placeholder: "Enter product name",
  },
  {
    type: "select",
    name: "category",
    label: "Category",
    required: true,
    placeholder: "Select category",
    options: [], // To be populated
  },
  {
    type: "file",
    name: "mainImage",
    label: "Main Image",
  },
  {
    type: "select",
    name: "status",
    label: "Status",
    placeholder: "Select status",
    options: [
      { value: "active", label: "Active" },
      { value: "inactive", label: "Inactive" },
    ],
  },
  {
    type: "stringNumeric",
    name: "priority",
    label: "Priority",
    placeholder: "Enter priority (0, 1, 2...)",
  },
  {
    type: "file",
    multiple: true,
    name: "images",
    label: "Gallery Images",
    widthFull: true,
  },
  {
    rows: 2,
    type: "textarea",
    name: "shortDescription",
    label: "Short Description",
    placeholder: "Brief overview of the product",
    widthFull: true,
  },
  {
    type: "richTextEditor",
    name: "longDescription",
    label: "Long Description",
    widthFull: true,
  },
  {
    type: "text",
    name: "metaTitle",
    label: "Meta Title",
    placeholder: "SEO Meta Title",
  },
  {
    type: "textarea",
    name: "metaDescription",
    label: "Meta Description",
    placeholder: "SEO Meta Description",
    rows: 2,
    widthFull: true,
  },
];

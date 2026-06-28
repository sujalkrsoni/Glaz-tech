import FAQForm from "../forms/FAQForm";
import Userform from "../forms/Userform";
import TestForm from "../forms/TestForm";
import CityForm from "../forms/CityForm";
import BlogForm from "../forms/BlogForm";
import StateForm from "../forms/StateForm";
import BoardForm from "../forms/BoardForm";
import ClassForm from "../forms/ClassForm";
import AdminForm from "../forms/Adminform";
import BannerForm from "../forms/BannerForm";
import CountryForm from "../forms/CountryForm";
import ManageRoleForm from "../crud/Roleform";
import PrivacyForm from "../forms/PrivacyForm";
import SubjectForm from "../forms/SubjectForm";
import ChapterForm from "../forms/ChapterForm";
import QuestionForm from "../forms/QuestionForm";
import SpacedTaskForm from "../forms/SpacedTaskForm";
import LeaderboardForm from "../forms/LeaderboardForm";
import TestimonialForm from "../forms/TestimonialForm";
import GamificationForm from "../forms/GamificationForm";
import TestTemplateForm from "../forms/TestTemplateForm";
import AmenityForm from "../forms/AmenityForm";
import PropertyForm from "../forms/PropertyForm";
import SubscriptionPlanForm from "../forms/SubscriptionPlanForm";
import B2bSubscriptionForm from "../forms/B2bSubscriptionForm";
import B2bAgentForm from "../forms/B2bAgentForm";
import B2bOwnerForm from "../forms/B2bOwnerForm";
import B2bDriverForm from "../forms/B2bDriverForm";
import B2bDisputeForm from "../forms/B2bDisputeForm";
import B2bPayoutRequestForm from "../forms/B2bPayoutRequestForm";
import SupportAgentForm from "../forms/SupportAgentForm";
import PropertyApplicationStatusForm from "../forms/PropertyApplicationStatusForm";
import LeaseForm from "../forms/LeaseForm";
import UnitForm from "../forms/UnitForm";
import ProductCategoryForm from "../forms/ProductCategoryForm";
import ProductForm from "../forms/ProductForm";
import SeoForm from "../forms/SeoForm";

interface FormRendererProps {
  data: any;
  onClose?: any;
  formType: string;
  setPaginate?: any;
  setFilteredData?: any;
  additionalFilters?: Record<string, any>;
  fetchFilteredData?: (filterParams?: any) => Promise<void>;
}

const FormRenderer: React.FC<FormRendererProps> = (props: any) => {
  switch (props.formType) {
    case "Question":
      return <QuestionForm {...props} />;
    case "Employee":
      return <AdminForm {...props} />;
    case "User":
      return <Userform {...props} />;
    case "Board":
      return <BoardForm {...props} />;
    case "Class":
      return <ClassForm {...props} />;
    case "Subject":
      return <SubjectForm {...props} />;
    case "Chapter":
      return <ChapterForm {...props} />;
    case "Test":
      return <TestForm {...props} />;
    case "TestTemplate":
      return <TestTemplateForm {...props} />;
    case "Role":
      return <ManageRoleForm {...props} />;
    case "Gamification":
      return <GamificationForm {...props} />;
    case "Leaderboard":
      return <LeaderboardForm {...props} />;
    case "Spaced":
      return <SpacedTaskForm {...props} />;
    case "Tenant":
    case "PropertyOwner":
      return <Userform {...props} />;
    case "Banner":
      return <BannerForm {...props} />;
    case "Blog":
      return <BlogForm {...props} />;
    case "Country":
      return <CountryForm {...props} />;
    case "State":
      return <StateForm {...props} />;
    case "City":
      return <CityForm {...props} />;
    case "FAQ":
      return <FAQForm {...props} />;
    case "Testimonial":
      return <TestimonialForm {...props} />;
    case "Amenity":
      return <AmenityForm {...props} />;
    case "Property":
      return <PropertyForm {...props} />;
    case "Terms":
    case "Privacy":
    case "RefundPolicy":
      return <PrivacyForm {...props} />;
    case "SubscriptionPlan":
    case "SubscriptionPlans":
      return <SubscriptionPlanForm {...props} />;
    case "Subscription":
    case "B2bSubscription":
      return <B2bSubscriptionForm {...props} />;
    case "B2bAgents":
      return <B2bAgentForm {...props} />;
    case "B2bOwners":
      return <B2bOwnerForm {...props} />;
    case "B2bDrivers":
      return <B2bDriverForm {...props} />;
    case "B2bDisputes":
      return <B2bDisputeForm {...props} />;
    case "B2bPayoutRequests":
      return <B2bPayoutRequestForm {...props} />;
    case "SupportAgent":
      return <SupportAgentForm {...props} />;
    case "PropertyApplicationStatus":
      return <PropertyApplicationStatusForm {...props} />;
    case "Lease":
      return <LeaseForm {...props} />;
    case "Unit":
      return <UnitForm {...props} />;
    case "ProductCategory":
      return <ProductCategoryForm {...props} />;
    case "Product":
      return <ProductForm {...props} />;
    case "Seo":
      return <SeoForm {...props} />;
    default:
      return <div>No Form Exist</div>;
  }
};

export default FormRenderer;

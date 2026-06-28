import {
  // FaBell,
  FaBlog,
  FaTags,
  FaBookOpen,
  FaComments,
  // FaChartLine,
  // FaCreditCard,
  FaHome,
  FaImage,
  FaListUl,
  // FaListAlt,
  // FaHeadset,
  FaNewspaper,
  // FaLayerGroup,
  // FaMoneyCheckAlt,
  FaQuestionCircle,
  FaBox,
  FaBoxOpen,
  FaUndoAlt,
  // FaUserTie,
  FaShieldAlt,
  // FaTicketAlt,
  FaQuoteRight,
  FaUserShield,
  FaSearch,
} from "react-icons/fa";
import { MdManageAccounts } from "react-icons/md";

export type TabItem = {
  id: number;
  icon: any;
  href: string;
  label: string;
  tabs?: TabItem[];
  parentIcon?: any;
  pageTitle: string;
  permission: string;
  parentLabel?: string;
  parentPermission?: string;
};

export const tabs: TabItem[] = [
  {
    id: 1,
    icon: FaHome,
    href: "/dashboard",
    label: "Admin Dashboard",
    permission: "platformOverview",
    pageTitle: "Glaztech Admin Overview",
  },

  {
    id: 2,
    href: "",
    icon: FaUserShield,
    permission: "identityAccess",
    label: "Identity & Access Control",
    pageTitle: "Identity & Access Control",
    tabs: [
      {
        id: 21,
        icon: FaUserShield,
        href: "/dashboard/admins",
        label: "Platform Administrators",
        pageTitle: "Manage Platform Administrators",
        permission: "platformAdmins",
      },
      {
        id: 1202,
        icon: MdManageAccounts,
        href: "/dashboard/role-management",
        label: "Roles & Access Policies",
        pageTitle: "Roles & Permission Policies",
        permission: "roleManagement",
      },
      // {
      //   id: 231,
      //   icon: FaUsers,
      //   label: "Registered Agents",
      //   href: "/dashboard/b2b-agents",
      //   pageTitle: "Verified Booking Agents",
      //   permission: "agentManagement",
      // },
      // {
      //   id: 232,
      //   icon: FaUserTie,
      //   label: "Fleet Owners / Agencies",
      //   href: "/dashboard/b2b-owners",
      //   pageTitle: "Vehicle Owners & Agencies",
      //   permission: "ownerAgencyManagement",
      // },
      // {
      //   id: 233,
      //   icon: FaUsers,
      //   label: "Registered Drivers",
      //   href: "/dashboard/b2b-drivers",
      //   pageTitle: "Verified Drivers",
      //   permission: "driverManagement",
      // },
    ],
  },

  // {
  //   id: 3,
  //   icon: FaBuilding,
  //   label: "Fleet & Trip Management",
  //   href: "",
  //   pageTitle: "Fleet & Trip Management",
  //   permission: "fleetTripManagement",
  //   tabs: [
  //     {
  //       id: 31,
  //       icon: FaBuilding,
  //       label: "Trip Listings",
  //       href: "/dashboard/trips",
  //       pageTitle: "Active & Scheduled Trips",
  //       permission: "tripListings",
  //     },
  //     {
  //       id: 32,
  //       icon: FaTools,
  //       label: "Trip Preferences & Features",
  //       href: "/dashboard/trips/preferences",
  //       pageTitle: "Trip Preferences & Requirements",
  //       permission: "tripPreferences",
  //     },
  //     {
  //       id: 33,
  //       icon: FaBox,
  //       label: "Vehicle Inventory",
  //       href: "/dashboard/fleet/vehicles",
  //       pageTitle: "Registered Vehicles",
  //       permission: "vehicleInventory",
  //     },
  //   ],
  // },

  // {
  //   id: 4,
  //   icon: FaClipboardCheck,
  //   label: "Requests & Verification",
  //   href: "",
  //   pageTitle: "Requests & Verification",
  //   permission: "requestsVerification",
  //   tabs: [
  //     {
  //       id: 33,
  //       icon: FaClipboardCheck,
  //       label: "Trip Applications",
  //       href: "/dashboard/requests/trip-applications",
  //       pageTitle: "Driver Trip Requests",
  //       permission: "tripApplications",
  //     },
  //     {
  //       id: 34,
  //       icon: FaFileContract,
  //       label: "Confirmed Trip Contracts",
  //       href: "/dashboard/trips/contracts",
  //       pageTitle: "Locked & Accepted Trips",
  //       permission: "tripContracts",
  //     },
  //     {
  //       id: 35,
  //       icon: FaWrench,
  //       label: "Vehicle Issues & Compliance",
  //       href: "/dashboard/fleet/compliance",
  //       pageTitle: "Vehicle Issues & Compliance Requests",
  //       permission: "vehicleCompliance",
  //     },
  //     {
  //       id: 36,
  //       icon: FaFlag,
  //       label: "Policy Violations & Flags",
  //       href: "/dashboard/compliance/violations",
  //       pageTitle: "Reported Violations",
  //       permission: "policyViolations",
  //     },
  //     {
  //       id: 37,
  //       icon: FaShieldAlt,
  //       label: "B2B Disputes",
  //       href: "/dashboard/b2b-disputes",
  //       pageTitle: "Trip & Payment Disputes",
  //       permission: "b2bDisputes",
  //     },
  //   ],
  // },

  // {
  //   id: 5,
  //   icon: FaCreditCard,
  //   label: "Revenue & Subscriptions",
  //   href: "",
  //   pageTitle: "Revenue & Subscriptions",
  //   permission: "revenueSubscriptions",
  //   tabs: [
  //     {
  //       id: 41,
  //       icon: FaLayerGroup,
  //       label: "Subscription Tiers",
  //       href: "/dashboard/subscription-plans",
  //       pageTitle: "Subscription Plans",
  //       permission: "subscriptionTiers",
  //     },
  //     {
  //       id: 42,
  //       icon: FaListAlt,
  //       label: "Active Subscriptions",
  //       href: "/dashboard/subscriptions",
  //       pageTitle: "Agent & Driver Subscriptions",
  //       permission: "activeSubscriptions",
  //     },
  //     {
  //       id: 43,
  //       icon: FaMoneyCheckAlt,
  //       label: "Transactions & Settlements",
  //       href: "/dashboard/billing/settlements",
  //       pageTitle: "Payments, Commissions & Settlements",
  //       permission: "financialSettlements",
  //     },
  //     {
  //       id: 44,
  //       icon: FaMoneyCheckAlt,
  //       label: "Payout Requests",
  //       href: "/dashboard/billing/payout-requests",
  //       pageTitle: "Agent Payout Requests",
  //       permission: "financialSettlements",
  //     },
  //   ],
  // },
  // {
  //   id: 6,
  //   icon: FaHeadset,
  //   label: "Operations & Communication",
  //   href: "",
  //   pageTitle: "Operations & Communication",
  //   permission: "operationsCommunication",
  //   tabs: [
  //     {
  //       id: 51,
  //       icon: FaTicketAlt,
  //       label: "Issue Tickets",
  //       href: "/dashboard/support/tickets",
  //       pageTitle: "Support & Issue Tickets",
  //       permission: "issueTickets",
  //     },
  //     {
  //       id: 52,
  //       icon: FaUserTie,
  //       label: "Support Team",
  //       href: "/dashboard/support/team",
  //       pageTitle: "Support Team Members",
  //       permission: "supportTeam",
  //     },
  //     // {
  //     //   id: 53,
  //     //   icon: FaComments,
  //     //   label: "Agent–Driver Conversations",
  //     //   href: "/dashboard/communications/chats",
  //     //   pageTitle: "Trip-Level Conversations",
  //     //   permission: "tripConversations",
  //     // },
  //     {
  //       id: 54,
  //       icon: FaBell,
  //       label: "System Alerts & Notices",
  //       href: "/dashboard/system/notifications",
  //       pageTitle: "System Notifications",
  //       permission: "systemNotifications",
  //     },
  //     {
  //       id: 55,
  //       icon: FaChartLine,
  //       label: "Operational Reports & Analytics",
  //       href: "/dashboard/reports",
  //       pageTitle: "Platform Reports & Insights",
  //       permission: "platformReports",
  //     },
  //   ],
  // },

  {
    id: 7,
    icon: FaNewspaper,
    label: "CMS & Content",
    href: "",
    pageTitle: "Content Management System",
    permission: "cmsManagement",
    tabs: [
      {
        id: 61,
        icon: FaImage,
        label: "Promotional Banners",
        href: "/dashboard/cms/banners",
        pageTitle: "Marketing Banners",
        permission: "cmsBanners",
      },
      {
        id: 62,
        icon: FaBlog,
        label: "Content Articles",
        href: "/dashboard/cms/blogs",
        pageTitle: "Blogs & Articles",
        permission: "cmsBlogs",
      },
      {
        id: 64,
        icon: FaQuestionCircle,
        label: "Help Articles (FAQs)",
        href: "/dashboard/cms/faqs",
        pageTitle: "Frequently Asked Questions",
        permission: "cmsFaqs",
      },
      {
        id: 66,
        icon: FaQuoteRight,
        label: "User Testimonials",
        href: "/dashboard/cms/testimonials",
        pageTitle: "Customer Testimonials",
        permission: "cmsTestimonials",
      },
      {
        id: 67,
        icon: FaBookOpen,
        label: "Platform Terms & Conditions",
        href: "/dashboard/cms/terms",
        pageTitle: "Terms & Conditions",
        permission: "cmsTerms",
      },
      {
        id: 68,
        icon: FaShieldAlt,
        label: "Data Privacy Policy",
        href: "/dashboard/cms/privacy-policy",
        pageTitle: "Privacy Policy",
        permission: "cmsPrivacyPolicy",
      },
      {
        id: 69,
        icon: FaUndoAlt,
        label: "Cancellation & Refund Policy",
        href: "/dashboard/cms/refund-policy",
        pageTitle: "Refund & Cancellation Policy",
        permission: "cmsRefundPolicy",
      },
      {
        id: 70,
        icon: FaSearch,
        label: "Search Engine Optimization",
        href: "/dashboard/cms/seo",
        pageTitle: "SEO Management",
        permission: "cmsSeo",
      },
    ],
  },
  {
    id: 8,
    icon: FaBox,
    label: "Product Management",
    href: "",
    pageTitle: "Product Management System",
    permission: "productManagement",
    tabs: [
      {
        id: 71,
        icon: FaListUl,
        label: "Product Categories",
        href: "/dashboard/cms/product-categories",
        pageTitle: "Product Categories",
        permission: "productCategories",
      },
      {
        id: 72,
        icon: FaBoxOpen,
        label: "Products",
        href: "/dashboard/cms/products",
        pageTitle: "Products",
        permission: "productManagement",
      },
      {
        id: 73,
        icon: FaComments,
        label: "Product Inquiries",
        href: "/dashboard/cms/inquiries",
        pageTitle: "Product Inquiries",
        permission: "productInquiries",
      },
    ],
  },
];

/* ---- BELOW LOGIC UNCHANGED ---- */

export const reverseFormatPermission = (
  formattedPermission: string
): string => {
  return formattedPermission
    .replace(/\s+/g, "")
    .replace(/^\w/, (str) => str.toLowerCase());
};

export const flattenTabs = (tabList: TabItem[]): TabItem[] => {
  const flatList: TabItem[] = [];
  const formatPermission = (permission: string): string => {
    return permission
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toLowerCase())
      .trim()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };
  const recurse = (tabs: TabItem[], parent?: string) => {
    for (const tab of tabs) {
      const permission = formatPermission(tab?.permission);
      const { tabs: nested, ...rest } = tab;
      if (nested && nested.length > 0) recurse(nested, tab.label);
      else
        flatList.push({
          ...rest,
          permission: permission,
          ...(parent ? { parent } : {}),
        });
    }
  };
  recurse(tabList);
  return flatList;
};

export const combineParentTabs = (tabList: TabItem[]): TabItem[] => {
  const combinedList: TabItem[] = [];

  tabList.forEach((tab: any) => {
    if (tab.parent) {
      let parentTab = combinedList.find((item) => item.label === tab.parent);

      if (!parentTab) {
        parentTab = {
          href: "",
          tabs: [],
          id: Date.now(),
          icon: tab.icon,
          label: tab.parent,
          permission: tab.parent,
          pageTitle: `${tab.parent} Overview`,
        };
        combinedList.push(parentTab);
      }
      parentTab.tabs?.push({
        id: tab.id,
        label: tab.label,
        href: tab.href,
        pageTitle: tab.pageTitle,
        permission: tab.permission,
        icon: tab.icon || FaTags,
      });
    } else {
      combinedList.push({
        id: tab.id,
        label: tab.label,
        href: tab.href,
        pageTitle: tab.pageTitle,
        permission: tab.permission,
        icon: tab.icon || FaTags,
      });
    }
  });

  return combinedList;
};

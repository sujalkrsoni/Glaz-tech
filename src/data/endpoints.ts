type EndpointConfig = {
  url: string;
  operations: any;
  writeUrl?: string;
};

const operations = {
  read: true,
  create: true,
  update: true,
  delete: true,
};

const readOnlyOperations = {
  read: true,
  create: false,
  update: false,
  delete: false,
};

export const endpoints: Record<string, EndpointConfig> = {
  Dashboard: { url: "api/dashboard/overview", operations: readOnlyOperations },

  // Access & Directory
  Employee: { url: "api/admin", operations },
  Role: { url: "api/role", operations },
  User: {
    operations,
    url: "api/user",
    writeUrl: "api/user/manage",
  },
  Tenant: { url: "api/user", writeUrl: "api/user/manage", operations: { ...operations, read: true } },
  PropertyOwner: { url: "api/user", writeUrl: "api/user/manage", operations: { ...operations, read: true } },
  KycProfile: { url: "api/kyc-profiles", operations },

  // Property Operations
  Lease: { url: "api/leases", operations: { ...readOnlyOperations, read: true, create: false, update: false, delete: false } },
  Amenity: { url: "api/amenities", operations },
  Property: { url: "api/property", operations },
  Unit: { url: "api/units", operations },
  Maintenance: { url: "api/maintenance", operations },
  PropertyApplication: { url: "api/ad-property-applications", operations: { ...operations, read: true, create: false, update: false, delete: false } },
  AbuseReport: { url: "api/abusereport", operations: readOnlyOperations },

  City: { url: "api/location/city", operations },
  State: { url: "api/location/state", operations },
  Country: { url: "api/location/country", operations },

  // Billing & Plans
  Subscription: { url: "api/ad-b2b/subscriptions", operations },
  Payment: { url: "api/payments", operations: readOnlyOperations },
  SubscriptionPlans: { url: "api/ad-b2b/subscription-plans", operations },
  SubscriptionPlan: { url: "api/ad-b2b/subscription-plans", operations },
  B2bAgents: { url: "api/ad-b2b/accounts?role=agent", operations },
  B2bOwners: { url: "api/ad-b2b/accounts?role=owner", operations },
  B2bDrivers: { url: "api/ad-b2b/accounts?role=driver", operations },
  B2bTrips: { url: "api/ad-b2b/trips", operations: readOnlyOperations },
  B2bTripPreferences: { url: "api/ad-b2b/trips", operations: readOnlyOperations },
  B2bVehicles: { url: "api/ad-b2b/vehicles", operations: readOnlyOperations },
  B2bTripApplications: { url: "api/ad-b2b/trip-applications", operations: readOnlyOperations },
  B2bTripContracts: {
    url: "api/ad-b2b/trips?status=locked",
    operations: readOnlyOperations,
  },
  B2bPayoutRequests: {
    url: "api/ad-b2b/payout-requests",
    operations: { read: true, create: false, update: true, delete: false },
  },
  B2bVehicleCompliance: {
    url: "api/ad-b2b/vehicles?verification.status=in_progress",
    operations: readOnlyOperations,
  },
  B2bPolicyViolations: { url: "api/ad-b2b/disputes", operations: readOnlyOperations },
  B2bDisputes: { url: "api/ad-b2b/disputes", operations },
  B2bSettlements: { url: "api/ad-b2b/commissions", operations: readOnlyOperations },

  // Support & Communications
  Chat: { url: "api/chats", operations },
  Ticket: { url: "api/support/tickets", operations: { ...operations, read: true, create: false, update: false, delete: true } },
  SupportAgent: { url: "api/support/agents", operations },
  Report: { url: "api/reports", operations: readOnlyOperations },
  Notification: { url: "api/ad-notifications", operations: readOnlyOperations },
  SystemNotifications: { url: "api/notifications", operations: readOnlyOperations },
  B2bConversations: { url: "api/chat/inbox", operations: readOnlyOperations },
  OperationalReports: { url: "api/ad-b2b/reports/stats", operations: readOnlyOperations },

  // CMS (admin)
  FAQ: { url: "api/faq", operations },
  Blog: { url: "api/blog", operations },
  Terms: { url: "api/terms", operations },
  Banner: { url: "api/banner", operations },
  Privacy: { url: "api/privacy-policy", operations },
  Testimonial: { url: "api/testimonial", operations },
  RefundPolicy: { url: "api/refund-policy", operations },
  ProductCategory: { url: "api/productcategory", operations },
  Product: { url: "api/product", operations },
  Inquiry: { url: "api/inquiry", operations },
  Seo: { url: "api/seo", operations },
};

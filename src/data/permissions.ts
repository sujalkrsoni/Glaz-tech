export type CrudAction = "read" | "create" | "update" | "delete";

export type PermissionConfig = {
  label: string;
  formTypes: string[];
  description?: string;
  permissions: Partial<Record<CrudAction, string | string[]>>;
};

export const CRUD_PERMISSION_MATRIX: PermissionConfig[] = [
  {
    label: "Roles",
    formTypes: ["Role"],
    description: "Manage access roles and their privileges.",
    permissions: {
      read: "role:read",
      create: "role:create",
      update: "role:update",
      delete: "role:delete",
    },
  },
  {
    label: "Admins & Users",
    formTypes: ["Employee", "User"],
    description: "Create and manage admin or user accounts.",
    permissions: {
      read: "admin:read",
      create: "admin:create",
      update: "admin:update",
      delete: "admin:delete",
    },
  },
  {
    label: "Curriculum",
    formTypes: ["Board", "Class", "Subject", "Chapter"],
    description: "Boards, classes, subjects and chapters.",
    permissions: {
      read: "curriculum:write",
      create: "curriculum:write",
      update: "curriculum:write",
      delete: "curriculum:write",
    },
  },
  {
    label: "Questions",
    formTypes: ["Question"],
    permissions: {
      read: "question:read",
      create: "question:create",
      update: "question:update",
      delete: "question:delete",
    },
  },
  {
    label: "Assessment Templates",
    formTypes: ["TestTemplate"],
    description: "Create or edit reusable test templates.",
    permissions: {
      read: "template:create",
      create: "template:create",
      update: "template:update",
    },
  },
  {
    label: "Assessments",
    formTypes: ["Test"],
    description: "Create, schedule, and edit test instances.",
    permissions: {
      read: "test:create",
      create: "test:create",
      update: "test:create",
    },
  },
  {
    label: "Attempts",
    formTypes: ["Attempts"],
    description: "View practice/assessment attempts.",
    permissions: {
      read: "attempts:read",
    },
  },
  {
    label: "Subscriptions",
    formTypes: ["SubscriptionPlans"],
    description: "Create, update, and remove subscription plans.",
    permissions: {
      read: "subscription:manage",
      create: "subscription:manage",
      update: "subscription:manage",
      delete: "subscription:manage",
    },
  },
  {
    label: "Gamification",
    formTypes: ["Gamification"],
    description: "Manage XP, streaks, and badges for users.",
    permissions: {
      read: "gamification:read",
      create: "gamification:create",
      update: "gamification:update",
      delete: "gamification:delete",
    },
  },
  {
    label: "Leaderboard",
    formTypes: ["Leaderboard"],
    description: "Manage leaderboard entries.",
    permissions: {
      read: "leaderboard:read",
      create: "leaderboard:create",
      update: "leaderboard:update",
      delete: "leaderboard:delete",
    },
  },
  {
    label: "Spaced Repetition",
    formTypes: ["Spaced"],
    description: "Manage spaced repetition tasks.",
    permissions: {
      read: "spaced:read",
      create: "spaced:create",
      update: "spaced:update",
      delete: "spaced:delete",
    },
  },
];

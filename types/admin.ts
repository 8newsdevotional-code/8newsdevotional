export type UserRole = "super_admin" | "admin" | "editor" | "reporter";

export type Permission =
  | "articles.create"
  | "articles.update"
  | "articles.delete"
  | "articles.publish"
  | "media.manage"
  | "ads.manage"
  | "seo.manage"
  | "settings.manage"
  | "users.manage"
  | "roles.manage"
  | "notifications.send";

export interface AdminProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl?: string;
  permissions: Permission[];
}

export interface DashboardMetric {
  label: string;
  value: string;
  change: string;
  tone: "primary" | "secondary" | "accent";
}

import type { Permission, UserRole } from "@/types";

export const rolePermissions: Record<UserRole, Permission[]> = {
  super_admin: [
    "articles.create",
    "articles.update",
    "articles.delete",
    "articles.publish",
    "media.manage",
    "ads.manage",
    "seo.manage",
    "settings.manage",
    "users.manage",
    "roles.manage",
    "notifications.send"
  ],
  admin: [
    "articles.create",
    "articles.update",
    "articles.delete",
    "articles.publish",
    "media.manage",
    "ads.manage",
    "seo.manage",
    "settings.manage",
    "notifications.send"
  ],
  editor: ["articles.create", "articles.update", "articles.publish", "media.manage", "seo.manage"],
  reporter: ["articles.create", "articles.update", "media.manage"]
};

export const roleLabels: Record<UserRole, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  editor: "Editor",
  reporter: "Reporter"
};

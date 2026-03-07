import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  userSettings: defineTable({
    userId: v.string(),
    notifications: v.boolean(),
    darkMode: v.boolean(),
  }).index("by_userId", ["userId"]),
});

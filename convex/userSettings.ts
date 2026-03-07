import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getByUserId = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("userSettings")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .unique();
  },
});

export const upsert = mutation({
  args: {
    userId: v.string(),
    notifications: v.optional(v.boolean()),
    darkMode: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("userSettings")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, {
        ...(args.notifications !== undefined && {
          notifications: args.notifications,
        }),
        ...(args.darkMode !== undefined && { darkMode: args.darkMode }),
      });
      return existing._id;
    }

    return await ctx.db.insert("userSettings", {
      userId: args.userId,
      notifications: args.notifications ?? true,
      darkMode: args.darkMode ?? false,
    });
  },
});

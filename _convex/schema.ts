import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  contacts: defineTable({
    name: v.string(),
    email: v.string(),
    organization: v.optional(v.string()),
    service: v.string(),
    budget: v.optional(v.string()),
    message: v.string(),
    status: v.string(), // e.g., "new", "read", "replied"
    createdAt: v.number(),
  }),
  pages: defineTable({
    title: v.string(),
    slug: v.string(),
    status: v.string(), // "draft", "published"
    authorId: v.optional(v.string()),
    seoTitle: v.optional(v.string()),
    seoDescription: v.optional(v.string()),
    contentBlocks: v.optional(v.any()),
    updatedAt: v.number(),
    createdAt: v.number(),
  }).index("by_slug", ["slug"]),
  settings: defineTable({
    key: v.string(),
    value: v.any(),
    updatedAt: v.number(),
  }).index("by_key", ["key"]),
  media: defineTable({
    name: v.string(),
    url: v.string(),
    type: v.string(),
    size: v.number(),
    uploadedAt: v.number(),
  }),
});

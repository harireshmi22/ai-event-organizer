import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    users: defineTable({
        name: v.string(),
        tokenIdentifier: v.string(), // Clerk user Id for auth
        email: v.string(),
        imageUrl: v.optional(v.string()),

        // Onboarding 
        hasCompletedOnboarding: v.optional(v.boolean()),

        location: v.optional(
            v.object({
                city: v.string(),
                state: v.optional(v.string()),
                country: v.optional(v.string()),
                postalCode: v.optional(v.string()),
                coordinates: v.optional(v.array(v.number())) // [longitude, latitude]
            })
        ),

        interests: v.optional(v.array(v.string())), // Min 3 categories 

        // Oraganizer Tracking (user Subscription) 
        freeEventsCreated: v.number(), // Track free event limit (1 free)

        emailConfirmed: v.optional(v.boolean()),



        subscriptionPlan: v.optional(v.union(
            v.literal("free"),
            v.literal("starter"),
            v.literal("pro"),
            v.literal("enterprise")
        )),
        subscriptionStatus: v.optional(v.union(
            v.literal("active"),
            v.literal("past_due"),
            v.literal("canceled"),
            v.literal("incomplete"),
            v.literal("incomplete_expired"),
            v.literal("trialing"),
            v.literal("unpaid")
        )),
        subscriptionProration: v.optional(v.boolean()),
        subscriptionStartedAt: v.optional(v.number()),
        subscriptionPeriodEndAt: v.optional(v.number()),
        subscriptionCancelAt: v.optional(v.number()),
        subscriptionCancelAtPeriodEnd: v.optional(v.boolean()),
        subscriptionCanceledAt: v.optional(v.number()),
        stripeSubscriptionId: v.optional(v.union(v.string(), v.null())),
        stripeCustomerId: v.optional(v.union(v.string(), v.null())),
        stripeSetupIntentId: v.optional(v.union(v.string(), v.null())),



        // Timestamps 
        createdAt: v.number(),
        updatedAt: v.number(),
    }).index("by_token", ["tokenIdentifier"]),
});
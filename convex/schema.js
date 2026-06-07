import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { register } from "next/dist/next-devtools/userspace/pages/pages-dev-overlay-setup";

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


    // Events tables 
    events: defineTable({
        title: v.string(),
        description: v.string(),
        slug: v.string(),

        // Organizer 
        organizerId: v.id("users"),
        organizerName: v.string(),

        // Event Details 
        category: v.optional(v.string()),
        tags: v.array(v.string()),


        // Date and Time
        startDate: v.number(),
        endDate: v.number(),
        timezone: v.string(),

        // Location 
        locationType: v.union(v.literal("physical"), v.literal("online")),
        venue: v.optional(v.string()),
        address: v.optional(v.string()),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        country: v.optional(v.string()),

        // Capacity & Ticketing 
        capacity: v.number(),
        tickeType: v.union(v.literal("free"), v.literal("paid")), // Free or Paid
        ticketPrice: v.optional(v.number()), // Only for paid events 
        registrationCount: v.number(),


        // Customization 
        coverImage: v.optional(v.string()),
        themeColor: v.optional(v.string()),

        // TimeStamps 
        createdAt: v.number(),
        updatedAt: v.number(),
    }).index("by_organizer", ["organizerId"])
        .index("by_category", ["category"])
        .index("by_start_date", ["startDate"])
        .index("by_slug", ["slug"])
        .searchIndex("search_title", { searchField: "title" }),


    registerations: defineTable({
        eventId: v.id("events"),
        attendeeName: v.string(),
        attendeeEmail: v.string(),
        qrCode: v.string(), // base 64 encoded or URL to the QR code image
        checkedIn: v.boolean(), // true if checked in, false otherwise
        checkedInAt: v.number(),
        registeredAt: v.number(),

        // Optional to link the user from the users table
        userId: v.optional(v.id("users")),
        status: v.union(
            v.literal("confirmed"),
            v.literal("cancelled")
        )
    }).index("by_event", ["eventId"])
        .index("by_attendee_email", ["attendeeEmail"])
        .index("by_event_user", ["eventId", "userId"])
        .index("by_user", ["userId"])
        .index("by_qr_code", ["qrCode"]),


    payments: defineTable({
        stripePaymentIntentId: v.string(),
        eventId: v.id("events"),
        userId: v.id("users"),
        amount: v.number(),
        currency: v.string(),
        status: v.union(
            v.literal("succeeded"),
            v.literal("requires_payment_method"),
            v.literal("processing"),
            v.literal("failed")
        ),
        paidAt: v.number(),
    })
        .index("by_payment_intent_id", ["stripePaymentIntentId"])
        .index("by_event", ["eventId"])
        .index("by_user", ["userId"]),


});
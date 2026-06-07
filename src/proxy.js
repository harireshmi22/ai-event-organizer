import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)"]);


const isProtectedRoute = createRouteMatcher([
  "/my-events(.*)",
  "/create-event(.*)",
  "/my-tickets(.*)",
])

export default clerkMiddleware(async (auth, request) => {
  console.log("REQUEST URL:", request.url);
  console.log("Is Public Route?", isPublicRoute(request));

  const userId = await auth();

  if (!userId && isProtectedRoute(request)) {
    const { redirectToSignIn } = await auth();

    return redirectToSignIn({ to: '/sign-in' });
  }

  if (!isPublicRoute(request)) {
    await auth.protect();
  }


  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};

# Calendar & Paywall Integration Strategy

This document outlines the strategy for adding Google Calendar integration and a subscription paywall to the Digital Sign application, as discussed.

## 1. Google Calendar Integration via Supabase

Since the application already uses Supabase for authentication with Google OAuth, we will leverage this existing connection to seamlessly integrate Google Calendar.

### **The Approach**
1. **Update OAuth Scopes:** 
   Modify the Supabase Google OAuth sign-in call to request the calendar read-only scope:
   `https://www.googleapis.com/auth/calendar.readonly`.
2. **Capture Tokens:** 
   When a user signs in, Supabase will capture the Google **Provider Access Token** and **Provider Refresh Token**.
3. **Secure Storage & Usage:** 
   Save these tokens securely in Supabase. The backend will use these tokens to authenticate directly with the Google Calendar API on behalf of the user.
4. **Data Fetching:** 
   Create a Next.js API route that polls or fetches the day's events from the Google Calendar API.
5. **UI Updates:** 
   The Door Sign display component will fetch from our Next.js API route and automatically update its UI (e.g., turning red for current meetings, showing a list of upcoming meetings).

### **Advantages**
- **Frictionless UX:** Users authenticate and connect their calendar in a single click during login. No secondary "Connect Calendar" flow is needed.
- **Real-time & Structured:** Direct API access provides clean, structured data and real-time capabilities compared to parsing iCal links.
- **Leverages Existing Stack:** No need for third-party calendar APIs like Nylas or Cronofy.

### **Important Caveat for Production**
Because `calendar.readonly` is a sensitive scope, the Google Cloud OAuth app will require Google's Verification Process before launching to the public, otherwise users will see an "Unverified App" warning. This does not block development or private beta testing.

---

## 2. Subscription Paywall (Stripe)

To monetize the calendar features, we will gate them behind a Stripe subscription.

### **The Approach**
1. **Database Updates:**
   Add `stripe_customer_id` and `subscription_status` columns to the Supabase `users` (or `profiles`) table.
2. **Paywall UI:**
   In the Door Sign settings panel, check the user's `subscription_status`. If they are not an active subscriber, render a Paywall component masking the calendar settings.
3. **Stripe Checkout:**
   When a user clicks "Upgrade", generate a Stripe Checkout Session via a Next.js API route and redirect them.
4. **Stripe Webhooks:**
   Create a webhook listener at `src/app/api/webhooks/stripe/route.js`. This will listen for events like `checkout.session.completed` and `customer.subscription.updated` to securely update the user's subscription status in Supabase.

### **Next Steps when ready to build**
- Configure Google Cloud OAuth Consent screen for calendar scopes.
- Set up Stripe products and prices in the Stripe Dashboard.
- Build the backend token management and calendar fetch routes.
- Build the frontend paywall and calendar display UI.

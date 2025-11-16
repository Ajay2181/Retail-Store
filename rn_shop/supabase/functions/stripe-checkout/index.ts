// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import Stripe from 'npm:stripe@^16.10.0';
import { getOrCreateStripeCustonerForSupabaseUser } from '../supabase.ts';

export const stripe = Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, {
    // This is needed to use the Fetch API rather than relying on the Node http package.
    httpClient: Stripe.createFetchHttpClient(),
});

Deno.serve(async req => {
    const { totalAmount } = await req.json();


    const amountRupees = typeof totalAmount === 'string' ? parseFloat(totalAmount) : totalAmount;

    // Safe number check
    if (!amountRupees || isNaN(amountRupees)) {
        return new Response(JSON.stringify({ error: 'Invalid amount passed from client' }), {
            headers: { 'Content-Type': 'application/json' },
            status: 400,
        });
    }

    // INR: amount to Stripe must be in PAISA (rupees * 100)
    const amountInPaise = Math.round(amountRupees * 100);

    // Stripe minimum charge INR: ₹50 (paise = 5000)
    if (amountInPaise < 5000) {
        return new Response(
            JSON.stringify({ error: 'Minimum order amount is ₹50.00' }),
            {
                headers: { 'Content-Type': 'application/json' },
                status: 400,
            }
        );
    }

    const customer = await getOrCreateStripeCustonerForSupabaseUser(req);

    const ephemeralKey = await stripe.ephemeralKeys.create(
        { customer },
        { apiVersion: '2020-08-27' }
    );

    const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInPaise, // always in paise for INR
        currency: 'inr',
        customer, // links payment to the customer
    });

    const response = {
        paymentIntent: paymentIntent.client_secret,
        publicKey: Deno.env.get('STRIPE_PUBLISHABLE_KEY'),
        ephemeralKey: ephemeralKey.secret,
        customer,
        displayAmount: amountRupees, // optional for frontend view
    };

    return new Response(JSON.stringify(response), {
        headers: { 'Content-Type': 'application/json' },
    });
});

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/stripe-checkout' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"totalAmount":"4000"}'

*/
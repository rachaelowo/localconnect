import { createClient } from 'npm:@supabase/supabase-js@2';
import Stripe from 'npm:stripe@17';
import { corsHeaders } from '../_shared/cors.ts';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, {
  apiVersion: '2024-06-20',
  httpClient: Stripe.createFetchHttpClient(),
});

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) throw new Error('Missing Authorization header');

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) throw new Error('Not authenticated');

    let plan = 'quarterly';
    try {
      const body = await req.json();
      if (body?.plan === 'monthly') plan = 'monthly';
    } catch {
      // No body sent — default to quarterly.
    }
    const priceId = plan === 'monthly'
      ? Deno.env.get('STRIPE_PRICE_ID_MONTHLY')!
      : Deno.env.get('STRIPE_PRICE_ID')!;

    const { data: profile } = await supabase
      .from('provider_profiles')
      .select('stripe_customer_id')
      .eq('user_id', user.id)
      .maybeSingle();

    let customerId = profile?.stripe_customer_id;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { supabase_user_id: user.id },
      });
      customerId = customer.id;
      const { data: updated, error: updateError } = await supabase
        .from('provider_profiles')
        .update({ stripe_customer_id: customerId })
        .eq('user_id', user.id)
        .select('user_id');
      if (updateError) throw new Error(`Failed to save Stripe customer id: ${updateError.message}`);
      if (!updated || updated.length === 0) throw new Error('No provider_profiles row found for this user.');
    }

    const siteUrl = Deno.env.get('SITE_URL')!;
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${siteUrl}/settings.html?subscription=success`,
      cancel_url: `${siteUrl}/settings.html?subscription=cancelled`,
      client_reference_id: user.id,
      subscription_data: { metadata: { supabase_user_id: user.id, plan } },
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

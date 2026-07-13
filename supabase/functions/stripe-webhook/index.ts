import { createClient } from 'npm:@supabase/supabase-js@2';
import Stripe from 'npm:stripe@17';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, {
  apiVersion: '2024-06-20',
  httpClient: Stripe.createFetchHttpClient(),
});
const cryptoProvider = Stripe.createSubtleCryptoProvider();

const admin = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

function mapStatus(stripeStatus: string): 'active' | 'past_due' | 'canceled' {
  if (stripeStatus === 'active' || stripeStatus === 'trialing') return 'active';
  if (stripeStatus === 'past_due') return 'past_due';
  return 'canceled';
}

async function syncSubscription(subscription: Stripe.Subscription) {
  // Newer Stripe API versions moved current_period_end off the top-level
  // Subscription object onto each subscription item, so fall back to that.
  const periodEnd = subscription.current_period_end
    ?? (subscription as unknown as { items?: { data?: { current_period_end?: number }[] } }).items?.data?.[0]?.current_period_end;

  const { data, error } = await admin
    .from('provider_profiles')
    .update({
      subscription_status: mapStatus(subscription.status),
      stripe_subscription_id: subscription.id,
      subscription_current_period_end: periodEnd ? new Date(periodEnd * 1000).toISOString() : null,
    })
    .eq('stripe_customer_id', subscription.customer as string)
    .select('user_id');

  if (error) throw new Error(`DB update failed for customer ${subscription.customer}: ${error.message}`);
  if (!data || data.length === 0) {
    throw new Error(`No provider_profiles row found for stripe_customer_id ${subscription.customer}`);
  }
}

Deno.serve(async req => {
  const signature = req.headers.get('stripe-signature');
  const body = await req.text();

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      body,
      signature!,
      Deno.env.get('STRIPE_WEBHOOK_SECRET')!,
      undefined,
      cryptoProvider
    );
  } catch (error) {
    return new Response(`Signature verification failed: ${error.message}`, { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode === 'subscription' && session.subscription) {
          const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
          await syncSubscription(subscription);
        }
        break;
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        // Re-fetch fresh from Stripe instead of trusting this event's embedded
        // object: webhook delivery order isn't guaranteed, so an older
        // "incomplete" event processed after a newer "active" one would
        // otherwise clobber the correct status.
        const subscriptionId = (event.data.object as Stripe.Subscription).id;
        const subscription = await stripe.subscriptions.retrieve(subscriptionId);
        await syncSubscription(subscription);
        break;
      }
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        await admin
          .from('provider_profiles')
          .update({ subscription_status: 'canceled' })
          .eq('stripe_customer_id', subscription.customer as string);
        break;
      }
      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        await admin
          .from('provider_profiles')
          .update({ subscription_status: 'past_due' })
          .eq('stripe_customer_id', invoice.customer as string);
        break;
      }
    }
  } catch (error) {
    console.error(error);
    return new Response(`Handler error: ${error.message}`, { status: 500 });
  }

  return new Response(JSON.stringify({ received: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
});

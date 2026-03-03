const apiDomain = process.env.EXPO_PUBLIC_API_DOMAIN?.trim() || '';
const stripePublishableKey = process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim() || '';
const appEnv = (process.env.EXPO_PUBLIC_APP_ENV || process.env.APP_ENV || 'development').toLowerCase();

if (appEnv === 'production' && apiDomain && !apiDomain.startsWith('https://')) {
  throw new Error('EXPO_PUBLIC_API_DOMAIN must use HTTPS in production');
}

export const config = {
  apiDomain,
  stripePublishableKey,
};
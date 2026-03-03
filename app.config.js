import 'dotenv/config';

const appEnv = (process.env.APP_ENV || process.env.EAS_BUILD_PROFILE || 'development').toLowerCase();
const defaultApiDomain = appEnv === 'production' ? 'https://api.beefo.app' : 'http://localhost:3000';
const apiDomain = process.env.EXPO_PUBLIC_API_DOMAIN || defaultApiDomain;
const stripePublishableKey = process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || '';

if (appEnv === 'production' && !apiDomain.startsWith('https://')) {
  throw new Error('EXPO_PUBLIC_API_DOMAIN must use HTTPS in production');
}

export default {
  expo: {
    name: "beefo",
    slug: "beefo",
    scheme: "beefo",
    deepLinking: true,
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "dark",
    newArchEnabled: true,
    developmentClient: {
      silentLaunch: true
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.beefo.app",
      buildNumber: "1.0.0",
      config: {
        usesNonExemptEncryption: false,
      },
      infoPlist: {
        NSCameraUsageDescription: "This is necessary for taking photos during profile editing."
      }
    },
    android: {
      package: "com.beefo.app",
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff"
      },
      edgeToEdgeEnabled: true
    },
    privacy: "public",
    description: "Practice English through uncensored, heated debates. Sharpen your language skills by arguing with AI personas over trending topics — no filters, no judgment, just raw conversation.",
    plugins: [
      [
        "@stripe/stripe-react-native",
        {
          enableGooglePay: false
        }
      ],
      [
        "expo-splash-screen",
        {
          "image": "./assets/logo-light.png",
          "resizeMode": "contain",
          "backgroundColor": "#ffffff",
          "dark": {
            "image": "./assets/logo-dark.png",
            "backgroundColor": "#000000"
          },
          "imageWidth": 215
        }
      ],
      "expo-web-browser"
    ],
    extra: {
      appEnv,
      apiDomain,
      stripePublishableKey,
      eas: {
        projectId: "669b77f8-c1c3-41ce-bc69-79bee2f19fb8"
      }
    }
  }
};
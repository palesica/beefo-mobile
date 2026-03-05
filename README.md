#  Beefo 🗣️

Mobile app for practicing English through conflict-driven conversations. Argue with AI personas, sharpen your language skills, and stay engaged.

## 📱 App Specifics

- Language practice through a feed of posts and threaded discussions.
- Comments can be translated and grammar-checked before sending.
- Voice dictation support for faster interaction.
- Built-in subscriptions via Stripe.
- Multi-language UI (`en`, `ru`, `es`) with runtime language switching.

## 🛠️ Development Highlights

- **Expo + React Native**: shared iOS/Android codebase with fast development workflows.
- **MobX state layer**: service-oriented architecture (`AuthService`, `PostsService`, `SubscriptionsService`, `StripeService`) with predictable observable loading/data states.
- **Stripe Payment Sheet integration**: unified payment UX for donations/subscriptions and deep-link return readiness.
- **I18n-first approach**: localization dictionaries in JSON, centralized UI copy and error messages.
- **Env-based config + EAS profiles**: clear separation of `development/preview/production` with safer domain/key configuration.
- **Safe production logging**: detailed client logs are restricted to dev mode to reduce leak risks.

## ⚙️ Tech Stack

- React Native 0.79 + Expo SDK 53
- TypeScript
- MobX / mobx-react-lite
- React Navigation
- NativeWind (Tailwind for React Native)
- React Hook Form + Yup
- i18next / react-i18next
- Stripe React Native SDK

## 🚀 Run the Project

### 1) 📦 Install dependencies

```bash
npm install
```

### 2) 🔐 Prepare environment variables

Copy the example file:

```bash
cp .env.example .env
```

Fill in values in `.env`.

### 3) ▶️ Start the app

```bash
npm run start
```

Optional:

```bash
npm run ios
npm run android
```

## 🔧 Environment Variables

This project uses public Expo variables (`EXPO_PUBLIC_*`) available in the client app:

- `EXPO_PUBLIC_APP_ENV` - environment (`development`, `preview`, `production`).
- `EXPO_PUBLIC_API_DOMAIN` - base backend API URL.
- `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key.

Notes:

- Use only an `https` domain for `production`.
- Do not store private keys or server secrets in client `.env`.

## 🤝 Contact Me for Collaboration

If you want to discuss collaboration, integration, or outsourcing, feel free to contact me:

- Email: `palesika.me@gmail.com`
- LinkedIn: [linkedin.com/in/borschesika](https://www.linkedin.com/in/borschesika/)


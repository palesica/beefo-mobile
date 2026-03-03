import { useStripe } from "@stripe/stripe-react-native";
import { Alert } from "react-native";
import { AuthService, StripeService, SubscriptionsService } from "store";
import { SubscriptionPlan } from "types";
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { logger } from "utils";

export const useStripeActions = () => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  const createDonation = async (amount: number) => {
    if (!amount) return;

    const { paymentIntent, ephemeralKey, customer } = await StripeService.getDonationParams(amount);

    const { error } = await initPaymentSheet({
      paymentIntentClientSecret: paymentIntent,
      customerId: customer,
      customerEphemeralKeySecret: ephemeralKey,
      allowsDelayedPaymentMethods: true,
      merchantDisplayName: 'beefo',
      defaultBillingDetails: AuthService.currentUser?.email ? {
        email: AuthService.currentUser.email,
      } : undefined,
      returnURL: Linking.createURL('stripe-redirect'),
    });

    if (!error) {
      const { error } = await presentPaymentSheet();

      if (error) {
        logger.error("Error presenting payment sheet", error);
      } else {
        Alert.alert('Payment successful');
      }
    } else {
      logger.error("Error initializing payment sheet", error);
    }
  };

  const createSubscription = async (plan: SubscriptionPlan) => {
    if (!plan) return;
  
    const { paymentIntent, customer, ephemeralKey } =
      await StripeService.getSubscriptionParams(plan.metadata?.priceId || '');
  
    const { error: initError } = await initPaymentSheet({
      customerId: customer,
      customerEphemeralKeySecret: ephemeralKey,
      paymentIntentClientSecret: paymentIntent,
      merchantDisplayName: 'beefo',
      allowsDelayedPaymentMethods: false,
      returnURL: Linking.createURL('stripe-redirect'),
    });
  
    if (initError) {
      logger.error('Init error', initError);
      return;
    }
  
    const { error: presentError } = await presentPaymentSheet();
  
    if (presentError) {
      logger.error('Present error', presentError);
    } else {
      Alert.alert('Подписка активирована!');
    }
  };

  const createCheckoutSession = async (plan: SubscriptionPlan) => {
    if (!plan) return;
  
    try {
      const data = await StripeService.createCheckoutSession(plan.metadata?.priceId || '');
      const result = await WebBrowser.openBrowserAsync(data.url);

      if (
        result.type === WebBrowser.WebBrowserResultType.DISMISS ||
        result.type === WebBrowser.WebBrowserResultType.CANCEL
      ) {
        await SubscriptionsService.getCurrentSubscription();
      }
    } catch (e) {
      logger.error('Ошибка создания сессии:', e);
    }
  };

  const cancelSubscription = async (subscriptionId: string) => {
    try {  
      const { success } = await StripeService.cancelSubscription(subscriptionId);
      
      if (success) {
        Alert.alert('Подписка отменена');
      } else {
        Alert.alert('Ошибка отмены');
      }
    } catch (e) {
      logger.error('Ошибка отмены:', e);
    }
  };

  const checkSubscription = async () => {
    // const res = await fetch('https://your-server.com/check-subscription', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ customerId }),
    // });
  
    // const { active, subscription } = await res.json();
  
    // if (active) {
    //   console.log('🔓 Доступ открыт, активная подписка:', subscription.id);
    // } else {
    //   console.log('🔒 Нет активной подписки');
    // }
  };

  return {
    createDonation,
    createSubscription,
    createCheckoutSession,
    cancelSubscription,
    checkSubscription,
  };
};
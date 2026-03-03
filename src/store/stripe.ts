import { config } from "const";
import { action, makeObservable } from "mobx";
import { StripePaymentSheetParams } from "types";

class StripeService {
  constructor() {
    makeObservable(this);
  }

  public createCheckoutSession = async (priceId: string): Promise<{ sessionId: string, url: string }> => {
    const response = await fetch(`${config.apiDomain}/subscriptions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ priceId }),
    });

    if (!response.ok) {
      throw new Error('Failed to create checkout session');
    }

    return response.json();
  };

  @action
  public getDonationParams = async (amount: number): Promise<StripePaymentSheetParams> => {
    const response = await fetch(`${config.apiDomain}/stripe/payment-sheet`, {
      method: 'POST',
      body: JSON.stringify({ amount }),
    });

    if (!response.ok) {
      throw new Error('Failed to get payment sheet params');
    }

    return response.json();
  };

  @action
  public getSubscriptionParams = async (priceId: string): Promise<StripePaymentSheetParams> => {
    const response = await fetch(`${config.apiDomain}/subscriptions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        priceId,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to get payment sheet params');
    }

    return response.json();
  };

  @action
  public cancelSubscription = async (subscriptionId: string): Promise<{ success: boolean }> => {
    const response = await fetch(`${config.apiDomain}/stripe/cancel-subscription`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscriptionId }),
    });

    return { success: !!response.ok };
  }
}

export default new StripeService();
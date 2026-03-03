import { action, makeObservable, observable, runInAction } from "mobx";
import { SubscriptionPlan, UserSubscription } from "src/types/subscriptions";
import { config } from "const";
import { logger } from "utils";

class SubscriptionsService {
  @observable public currentSubscription: UserSubscription | null = null;
  @observable public currentSubscriptionLoading: boolean = false;
  @observable public plans: SubscriptionPlan[] = [];
  @observable public plansLoading: boolean = false;

  constructor() {
    makeObservable(this);
  }

  @action
  public getCurrentSubscription = async (): Promise<void> => {
    this.currentSubscriptionLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/subscriptions`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        if (response.status === 404) {
          this.currentSubscription = null;
          return;
        }
        const errorData = await response.json();
        throw new Error(errorData.error || 'Ошибка получения текущей подписки');
      }

      const subscriptionData = await response.json();

      runInAction(() => {
        this.currentSubscription = subscriptionData.subscription || {
          planId: 'free'
        };
      });
    } catch (error) {
      logger.error('Ошибка получения текущей подписки:', error);
      this.currentSubscription = null;
      throw error;
    } finally {
      this.currentSubscriptionLoading = false;
    }
  };

  @action
  public getPlans = async (): Promise<void> => {
    this.plansLoading = true;

    try {
      const response = await fetch(`${config.apiDomain}/subscriptions/plans`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Ошибка получения планов подписок');
      }

      const plans = await response.json();

      runInAction(() => {
        this.plans = plans;
      });
    } catch (error) {
      logger.error('Ошибка получения планов подписок:', error);
      this.plans = [];
      throw error;
    } finally {
      this.plansLoading = false;
    }
  };
}

export default new SubscriptionsService();
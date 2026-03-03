import { Entity } from "./common";
import { Currency } from "./currency";
import { PromptModels } from "./llm";

export enum SubscriptionPlanTypes {
  FREE = 'free',
  BASIC = 'basic',
  PRO = 'pro',
  ULTRA = 'ultra',
}

export interface SubscriptionPlanFeatures {
  maxMessages: number;
  maxDictationMinutes: number;
  models: PromptModels[];
}

export interface SubscriptionPlan extends Entity {
  type: SubscriptionPlanTypes;
  currency: Currency;
  price: number;
  features: SubscriptionPlanFeatures;
  metadata?: Record<string, string>;
}

export interface UserSubscription extends Entity {
  planId: string;
  expiresAt: string;
  messagesUsed: number;
  dictationMinutesUsed: number;
  stripeSubscriptionId?: string;
  createdAt: string;
}
export interface StripePaymentSheetParams {
  paymentIntent: string;
  ephemeralKey: string;
  customer: string;
};
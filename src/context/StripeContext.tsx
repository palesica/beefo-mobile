import { StripeProvider, StripeProviderProps } from '@stripe/stripe-react-native';
import { config } from 'const';
import * as Linking from 'expo-linking';

export const ExpoStripeProvider= (props: Omit<StripeProviderProps, 'publishableKey' | 'merchantIdentifier'>) => {
  return (
    <StripeProvider
      publishableKey={config.stripePublishableKey}
      urlScheme={Linking.createURL('/')?.split(':')[0]}
      {...props}
    />
  );
};
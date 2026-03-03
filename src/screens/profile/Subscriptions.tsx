import { View, Text, TouchableOpacity, ScrollView, Alert } from "react-native";
import { observer } from "mobx-react-lite";
import { useState, useEffect, useCallback, useContext } from "react";
import { Ionicons } from '@expo/vector-icons';
import SubscriptionsService from "src/store/subscriptions";
import { useFocusEffect } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { LayoutContext } from "context";
import { BackButton, Button, Loader } from "components";
import { SubscriptionPlan } from "types";
import { useStripeActions } from "hooks";
import { CURRENCY_SYMBOL } from "const";

export const Subscriptions = observer(() => {
  const { t } = useTranslation();
  const { setTitle } = useContext(LayoutContext);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const { createCheckoutSession } = useStripeActions();

  const handleSubscribe = async () => {
    if (!selectedPlan) return;

    await createCheckoutSession(selectedPlan);
  };

  useFocusEffect(
    useCallback(() => {
      setTitle("layout.title.subscribtions");
    }, [])
  );

  useEffect(() => {
    (async () => {
      await SubscriptionsService.getCurrentSubscription();
      await SubscriptionsService.getPlans();
    })();
  }, []);

  useEffect(() => {
    if (SubscriptionsService.currentSubscription?.planId) {
      setSelectedPlan(SubscriptionsService.plans.find((plan) => plan.id === SubscriptionsService.currentSubscription?.planId) || null);
    }
  }, [SubscriptionsService.currentSubscription, SubscriptionsService.plans]);

  return (
    <View className="flex-1 bg-white dark:bg-gray-950">
      <BackButton />
      <ScrollView className="flex-1 px-4 py-6" showsVerticalScrollIndicator={false}>
        <View className="mb-6 px-20 flex flex-col items-center">
          <Text className="w-full text-center text-2xl font-bold text-gray-950 dark:text-neutral-100 mb-2">
            {t("profile.subscriptions.title")}
          </Text>
          <Text className="w-full text-sm text-center text-gray-600 dark:text-gray-400">
            {t("profile.subscriptions.description")}
          </Text>
        </View>
        {
          SubscriptionsService.currentSubscriptionLoading || SubscriptionsService.plansLoading ? (
            <View className="flex-1 justify-center items-center">
              <Loader spinnerClassName="text-gray-950 dark:text-white" />
            </View>
          ) : (
            <View className="flex-1 flex flex-col gap-y-4 pb-4">
              <View className="flex flex-col gap-y-2 space-y-3">
                {SubscriptionsService.plans.map((plan) => {
                  const currentSubscription = SubscriptionsService.currentSubscription;
                  const isCurrent = SubscriptionsService.currentSubscription?.planId === plan.id;;
                  const isSelected = selectedPlan?.id === plan.id;
                  
                  return (
                    <TouchableOpacity
                      key={plan.id}
                      onPress={() => setSelectedPlan(plan)}
                      className={`p-4 rounded-xl border-[1px] ${
                        isCurrent 
                          ? 'border-blue-300 dark:border-blue-400' 
                          : isSelected 
                            ? 'border-gray-950 dark:border-white' 
                            : 'border-gray-300 dark:border-gray-700'
                      }`}
                    >
                      <View className="flex-row items-center justify-between mb-3">
                        <View className="flex-row items-center">
                          <View className={`w-5 h-5 rounded-full border-[1px] mr-3 flex items-center justify-center ${
                            isCurrent 
                              ? `border-blue-500 dark:border-blue-400 ${isSelected ? 'bg-blue-500 dark:bg-blue-400' : ''}`
                              : isSelected 
                                ? 'border-gray-950 dark:border-white' 
                                : 'border-gray-400 dark:border-gray-600'
                          }`}>
                            {isCurrent && isSelected && (
                              <Ionicons name="checkmark" size={12} className="text-white dark:text-gray-950" />
                            )}
                            {isSelected && !isCurrent && (
                              <View className="w-2 h-2 rounded-full bg-gray-950 dark:bg-white" />
                            )}
                          </View>
                          <Text className={`text-lg font-semibold ${
                            isCurrent 
                              ? 'text-blue-600 dark:text-blue-400' 
                              : 'text-gray-950 dark:text-white'
                          }`}>
                            {t(`profile.subscriptions.types.${plan.type}`)}
                          </Text>
                        </View>
                        <View className="items-end">
                          <Text className={`text-lg font-bold ${
                            isCurrent 
                              ? 'text-blue-600 dark:text-blue-400' 
                              : 'text-gray-950 dark:text-white'
                          }`}>
                            {plan.price === 0 ? t("profile.subscriptions.price.free") : t("profile.subscriptions.price.monthly", { num: plan.price, currency: CURRENCY_SYMBOL[plan.currency] })}
                          </Text>
                          {isCurrent && (
                            <Text className="text-xs text-blue-600 dark:text-blue-400">
                              {t("profile.subscriptions.current.title")}
                            </Text>
                          )}
                        </View>
                      </View>

                      <View className="space-y-2 flex flex-col gap-1">
                        <View className="flex-row items-center">
                          <Ionicons name="chatbubble-outline" size={14} className={isCurrent ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'} />
                          {
                            isCurrent ? (
                              <Text className="text-blue-600 dark:text-blue-400 ml-2 text-sm">
                                {t("profile.subscriptions.usage.messages", { num: currentSubscription!.messagesUsed, max: plan.features.maxMessages })}
                              </Text>
                            ) : (
                              <Text className="text-gray-600 dark:text-gray-400 ml-2 text-sm">
                                {t("profile.subscriptions.features.messages", { num: plan.features.maxMessages })}
                              </Text>
                            )
                          }
                        </View>
                        <View className="flex-row items-center">
                          <Ionicons name="mic-outline" size={16} className={isCurrent ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'} />
                          {
                            isCurrent ? (
                              <Text className="text-blue-600 dark:text-blue-400 ml-2 text-sm">
                                {t("profile.subscriptions.usage.dictation", { num: currentSubscription!.dictationMinutesUsed, max: plan.features.maxDictationMinutes })}
                              </Text>
                            ) : (
                              <Text className="text-gray-600 dark:text-gray-400 ml-2 text-sm">
                                {t("profile.subscriptions.features.dictation", { num: plan.features.maxDictationMinutes })}
                              </Text>
                            )
                          }
                        </View>
                        <View className="flex-row items-center">
                          <Ionicons name="settings-outline" size={14} className={isCurrent ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'} />
                          <Text className={`ml-2 text-sm ${isCurrent ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'}`}>
                            {t("profile.subscriptions.features.models", { num: plan.features.models.length })}
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <View className="flex-1 justify-center items-center">
                <Button
                  title="Продолжить"
                  onPress={handleSubscribe}
                  disabled={selectedPlan?.id === SubscriptionsService.currentSubscription?.planId}
                  className="w-full py-4 rounded-xl flex items-center justify-center"
                />
              </View>
            </View>
          )
        }
      </ScrollView>
    </View>
  );
});
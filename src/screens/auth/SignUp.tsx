import React, { FC, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { observer } from 'mobx-react-lite';
import { yupResolver } from '@hookform/resolvers/yup';
import { object, string } from 'yup';
import { AuthService } from 'store';
import { Input, Button } from 'components';

interface FormValues {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const SignUp: FC<NativeStackScreenProps<any>> = observer(({ navigation }) => {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>();
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    mode: 'onBlur',
    resolver: yupResolver(object<FormValues>().shape({
      firstname: string().required(t("errors.requiredField")),
      lastname: string().required(t("errors.requiredField")),
      email: string().email(t("errors.invalidEmailField")).required(t("errors.requiredField")),
      password: string()
        .required(t("errors.requiredField"))
        .min(6, t("notes.passwordRequirementsNote")),
      confirmPassword: string()
        .required(t("errors.requiredField"))
        .test('passwordEquality', t("errors.passwordsDontMatch"), function (value) {
          return this.parent.password === value;
        })
    })),
  });

  const handleSignUpSubmit = (props: FormValues) => {
    setServerError(null);
    AuthService.signUp(props).catch(() => {
      setServerError("Auth error");
    });
  };

  const handleSignInOpen = () => {
    navigation.replace('SignIn');
  };

  return (
    <View className="flex-1 justify-center items-center px-8 bg-white dark:bg-gray-950">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="w-full"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="py-8">
            <Text className="text-2xl font-bold text-center text-gray-950 dark:text-neutral-100">
              {t("auth.signUp.title")}
            </Text>
          </View>
          <View className="space-y-6">
            {serverError ? (
              <View className="border-l-4 border-red-500 dark:border-red-400 p-3">
                <Text className="text-red-500 dark:text-red-400 text-lg">{serverError}</Text>
              </View>
            ) : null}

            <Controller
              control={control}
              name="firstname"
              render={({ field: { onChange, value } }) => (
                <View className="mb-3">
                  <Input
                    className="text-base"
                    placeholder={t("auth.signUp.firstnamePlaceholder")}
                    placeholderTextColor="#9CA3AF"
                    value={value}
                    onChangeText={onChange}
                    autoCapitalize="words"
                    autoCorrect={false}
                  />
                  {errors?.firstname && (
                    <Text className="text-red-500 dark:text-red-400 text-xs mt-1">
                      {errors.firstname.message}
                    </Text>
                  )}
                </View>
              )}
            />

            <Controller
              control={control}
              name="lastname"
              render={({ field: { onChange, value } }) => (
                <View className="mb-3">
                  <Input
                    className="text-base"
                    placeholder={t("auth.signUp.lastnamePlaceholder")}
                    value={value}
                    onChangeText={onChange}
                    autoCapitalize="words"
                    autoCorrect={false}
                  />
                  {errors?.lastname && (
                    <Text className="text-red-500 dark:text-red-400 text-xs mt-1">
                      {errors.lastname.message}
                    </Text>
                  )}
                </View>
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <View className="mb-3">
                  <Input
                    className="text-base"
                    placeholder={t("auth.signUp.emailPlaceholder")}
                    value={value}
                    onChangeText={onChange}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  {errors?.email && (
                    <Text className="text-red-500 dark:text-red-400 text-xs mt-1">
                      {errors.email.message}
                    </Text>
                  )}
                </View>
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <View className="mb-3">
                  <Input
                    className="text-base"
                    placeholder={t("auth.signUp.passwordPlaceholder")}
                    value={value}
                    onChangeText={onChange}
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  {errors?.password && (
                    <Text className="text-red-500 dark:text-red-400 text-xs mt-1">
                      {errors.password.message}
                    </Text>
                  )}
                </View>
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, value } }) => (
                <View>
                  <Input
                    className="text-base"
                    placeholder={t("auth.signUp.confirmPasswordPlaceholder")}
                    placeholderTextColor="#9CA3AF"
                    value={value}
                    onChangeText={onChange}
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  {errors?.confirmPassword && (
                    <Text className="text-red-500 text-xs mt-1">
                      {errors.confirmPassword.message}
                    </Text>
                  )}
                </View>
              )}
            />

            <View className="flex-row justify-between items-center pt-8">
              <Button
                className="w-full justify-center"
                title={t("auth.signUp.continue")}
                onPress={handleSubmit(handleSignUpSubmit)}
                disabled={AuthService.signUpLoading}
                loading={AuthService.signUpLoading}
              />
            </View>
          </View>
          <View className="pt-6 items-center">
            <Button
              className="w-full justify-center"
              title={t("auth.signIn.title")}
              onPress={handleSignInOpen}
              variant="ghost"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
});
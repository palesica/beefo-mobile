import { yupResolver } from "@hookform/resolvers/yup";
import { Input, BackButton, Button, AvatarUploader } from "components";
import { getAvatarUrl, getUserInitials } from "utils";
import { Controller, useForm } from "react-hook-form";
import { View, Text, ScrollView, Alert } from "react-native";
import { AuthService } from "store";
import { object, string } from "yup";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { LayoutContext } from "context";
import { ImagePickerAsset } from "expo-image-picker";

interface FormValues {
  firstname: string;
  lastname: string;
}

export const ProfileEdit = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { setTitle } = useContext(LayoutContext);
  const [avatar, setAvatar] = useState<ImagePickerAsset | null>(null);
  const [loading, setLoading] = useState(false);
  const {
    control,
    getValues,
    formState: { errors, isDirty, isValid },
  } = useForm<FormValues>({
    reValidateMode: 'onChange',
    shouldFocusError: false,
    defaultValues: {
      firstname: AuthService.currentUser?.firstname,
      lastname: AuthService.currentUser?.lastname
    },
    mode: 'onChange',
    resolver: yupResolver(object<FormValues>().shape({
      firstname: string().required("This field is required"),
      lastname: string().required("This field is required"),
    })),
  });

  useFocusEffect(
    useCallback(() => {
      setTitle("layout.title.profileEdit");
    }, [])
  );

  const handleSave = async () => {
    setLoading(true);
    try {
      const { firstname, lastname } = getValues();
      
      await AuthService.updateCurrentUser({
        firstname,
        lastname,
        avatar,
      });
      
      navigation.goBack();
    } catch (error: any) {
      Alert.alert("Error", error?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-950">
      <BackButton />
      <View className="flex-col gap-6 flex-1 px-4 py-4">
        <View className="flex items-center">
          <AvatarUploader
            initialImage={getAvatarUrl(AuthService.currentUser!.avatarUrl)}
            onResetAvatar={() => {
              setAvatar(null);
            }}
            onImageChange={setAvatar}
            placeholder={
              <Text className="text-2xl font-medium text-gray-400">
                {getUserInitials(AuthService.currentUser!)}
              </Text>
            }
          />
        </View>
        
        <View className="flex-col gap-6">
          <View className="space-y-6">
            <Controller
              control={control}
              name="firstname"
              render={({ field }) => (
                <View className="mb-3">
                  <Input
                    label="First name"
                    className="text-base"
                    value={field.value}
                    onChangeText={field.onChange}
                    placeholder="Enter first name"
                  />
                  {errors?.firstname && (
                    <Text className="text-sm text-red-500 mt-1">
                      {errors.firstname.message}
                    </Text>
                  )}
                </View>
              )}
            />
            <Controller
              control={control}
              name="lastname"
              render={({ field }) => (
                <View className="mb-3">
                  <Input
                    label="Last name"
                    className="text-base"
                    value={field.value}
                    onChangeText={field.onChange}
                    placeholder="Enter last name"
                  />
                  {errors?.lastname && (
                    <Text className="text-sm text-red-500 mt-1">
                      {errors.lastname.message}
                    </Text>
                  )}
                </View>
              )}
            />
            <Input label="Email" placeholder="Email" disabled value={AuthService.currentUser!.email} />
          </View>
          <Button
            title="Save"
            onPress={handleSave}
            className="justify-center gap-3"
            disabled={loading || ((!isDirty || !isValid) && !avatar)}
          />
        </View>
      </View>
    </ScrollView>
  );
}; 
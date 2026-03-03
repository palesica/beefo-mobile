import { observer } from "mobx-react-lite";
import { View, Text, ScrollView, Alert } from "react-native";
import { Avatar, Button, MainLayout } from "components";
import { AuthService } from "store";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import AntDesign from '@expo/vector-icons/AntDesign';
import { getAvatarUrl, getUserFullName, getUserInitials } from "utils";
import { useCallback, useContext } from "react";
import { LayoutContext } from "context";
import { useTranslation } from "react-i18next";

export const ProfileInfo = observer(() => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { setTitle } = useContext(LayoutContext);

  useFocusEffect(
    useCallback(() => {
      setTitle("layout.title.profile");
    }, [])
  );
  
  const handleSignOut = () => {
    Alert.alert(
      t("profile.signOut.confirm.title"),
      t("profile.signOut.confirm.message"),
      [
        {
          text: t("profile.signOut.confirm.cancel"),
          style: 'cancel',
        },
        {
          text: t("profile.signOut.confirm.signOut"),
          style: 'destructive',
          onPress: () => {
            AuthService.signOut();
          },
        },
      ]
    );
  };
  
  return (
    <MainLayout>
      <ScrollView className="flex-1">
        <View className="flex-1 px-4 py-4">
          <View className="flex flex-col gap-6">
            <View className="flex items-center">
              <Avatar 
                size="xxl"
                source={AuthService.currentUser!.avatarUrl ? getAvatarUrl(AuthService.currentUser!.avatarUrl) : ""}
                placeholder={getUserInitials(AuthService.currentUser!)}
              />
              <Text className="text-gray-950 dark:text-white text-2xl font-bold mt-4">{getUserFullName(AuthService.currentUser!)}</Text>
              <Text className="text-gray-500">{AuthService.currentUser!.email}</Text>
            </View>
            
            <View className="flex flex-col gap-8">
              <View className="flex flex-col gap-3">
                <Button
                  title={t("profile.menu.edit")}
                  onPress={() => navigation.navigate('ProfileEdit' as never)}
                  variant="ghost"
                  className="border-b-[1px] gap-2 rounded-none border-b-gray-300 dark:border-b-gray-700"
                  icon={<AntDesign name="edit" size={16} className="text-gray-950 dark:text-white" />}
                />
                {/* <Button
                  title={t("profile.menu.subscriptions")}
                  onPress={() => navigation.navigate('Subscriptions' as never)}
                  variant="ghost"
                  className="border-b-[1px] gap-2 rounded-none border-b-gray-300 dark:border-b-gray-700"
                  icon={<AntDesign name="creditcard" size={16} className="text-gray-950 dark:text-white" />}
                /> */}
              </View>
              <Button
                title={t("profile.signOut.button")}
                onPress={handleSignOut}
                className="justify-center gap-3"
                icon={<AntDesign name="logout" size={16} color="white" />}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </MainLayout>
    
  );
});  
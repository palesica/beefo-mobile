import { TouchableOpacity, Text, View } from "react-native";
import { useSettings } from "hooks";
import { useTranslation } from 'react-i18next';

export const ReviewToggler = () => {
  const { t } = useTranslation();
  const { commentsCheck, setCommentsCheck } = useSettings();

  const toggleCommentsCheck = () => {
    setCommentsCheck(!commentsCheck);
  };

  return (
    <TouchableOpacity className="flex flex-row items-center gap-1" onPress={toggleCommentsCheck}>
      <Text className="text-gray-400 text-lg">{t("thread.input.review.label")}</Text>
      <Text className="text-gray-950 dark:text-white text-lg">
        {commentsCheck ? t("thread.input.review.on") : t("thread.input.review.off")}
      </Text>
    </TouchableOpacity>
  );
};
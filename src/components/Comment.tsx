import { FC, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import type { Comment as CommentType, Author } from 'types';
import { getAvatarUrl, getTimePrettified, getUserFullName, getUserInitials } from 'utils';
import { useSettings } from 'hooks';
import { AuthService, PostsService } from 'store';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Avatar } from 'components';

interface CommentProps {
  comment: CommentType;
  author: Author;
}

export const Comment: FC<CommentProps> = observer(({ comment, author }) => {
  const [isOriginal, setIsOriginal] = useState(true);
  const { t } = useTranslation();
  const { lang, nativeLang } = useSettings();

  const handleTranslate = () => {
    setIsOriginal((isOriginal) => {
      if (isOriginal) {
        if (!comment.i18n?.[nativeLang]) {
          PostsService.translateComment(comment, nativeLang);
        }
      }

      return !isOriginal;
    });
  };

  return (
    <View className="flex flex-row items-start gap-2.5 py-4">
      <View className="overflow-hidden w-8.5 h-8.5 shrink-0 object-cover rounded-full">
        <Avatar 
          size="md"
          source={author.id === AuthService.currentUser!.id ? getAvatarUrl(author.avatarUrl) : author.avatarUrl}
          placeholder={getUserInitials(author)}
        />
      </View>
      <View className="flex flex-col gap-1 flex-1 min-w-0 text-sm">
        <View className="flex flex-row items-center gap-2">
          <Text className="text-lg font-medium text-gray-950 dark:text-neutral-100">{getUserFullName(author)}</Text>
          {
            author.id === AuthService.currentUser!.id ? (
              <MaterialIcons name="verified" size={16} color="#3b82f6" />
            ) : (
              <MaterialCommunityIcons name="robot" size={16} color="#d1d5db" />
            )
          }
          <Text className="text-gray-400 text-lg">{getTimePrettified(comment.createdAt, t)}</Text>
        </View>
        <Text className="text-lg text-gray-950 dark:text-neutral-100 mb-1">
          {(isOriginal ? comment.i18n?.[lang] : comment.i18n?.[nativeLang]) || comment.content}
        </Text>
        {
          author.id !== AuthService.currentUser!.id ? (
            <View className="flex flex-row justify-end items-center">
              <TouchableOpacity onPress={handleTranslate} className="flex flex-row items-center gap-0.5 text-gray-400">
                <MaterialIcons name="translate" size={16} color="#9ca3af" />
                <Text className="text-gray-400 text-lg">
                  {isOriginal ? t("post.translate") : t("post.showOriginal")}
                </Text>
              </TouchableOpacity>
            </View>
          ) : null
        }
      </View>
    </View>
  );
});
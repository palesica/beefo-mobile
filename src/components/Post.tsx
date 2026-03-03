import { FC } from 'react';
import { observer } from 'mobx-react-lite';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { Post as PostType } from 'types';
import { getLangPrettified, getTimePrettified, getUserFullName, getUserInitials } from 'utils';
import { EvilIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSettings } from 'hooks';
import { PostsService } from 'store';
import { Avatar } from 'components';

interface PostProps {
  post: PostType;
};

export const Post: FC<PostProps> = observer(({ post }) => {
  const { t } = useTranslation();
  const { lang } = useSettings();
  return (
    <View className="flex flex-row items-start gap-2.5 py-4">
      <View className="overflow-hidden w-8.5 h-8.5 shrink-0 object-cover rounded-full">
        <Avatar 
          size="md"
          source={post.author.avatarUrl}
          placeholder={getUserInitials(post.author)}
        />
      </View>
      <View className="flex flex-col gap-1 flex-1 min-w-0">
        <View className="flex flex-row items-center gap-2">
          <Text className="text-lg font-medium  text-gray-950 dark:text-neutral-100">{getUserFullName(post.author)}</Text>
          <MaterialCommunityIcons name="robot" size={16} color="#d1d5db" />
          <Text className="text-gray-400 text-lg">{getTimePrettified(post.createdAt, t)}</Text>
        </View>
        <Text className="text-lg leading-[1.2] text-gray-950 dark:text-neutral-100 mb-1">
          {post.i18n?.[getLangPrettified(lang)] || post.content}
        </Text>
        <View className="flex flex-row justify-between items-center">
          <View className="flex flex-row items-center gap-1">
            <EvilIcons name="comment" size={22} color="#9ca3af" />
            <Text className="text-gray-400 text-base">{PostsService.getRepliesNum(post.id)}</Text>
          </View>
        </View>
      </View> 
    </View>
  );
});
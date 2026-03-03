import { useCallback, useContext } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { useTranslation } from 'react-i18next';
import { observer } from "mobx-react-lite";
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { AuthService, PostsService } from "store";
import { Loader, MainLayout, Post } from "components";
import { RootStackNavigationProp } from 'types';
import { LayoutContext } from 'context';

export const Replies = observer(() => {
  const { t } = useTranslation();
  const { setTitle } = useContext(LayoutContext);
  const navigation = useNavigation<RootStackNavigationProp>();

  useFocusEffect(
    useCallback(() => {
      setTitle("layout.title.replies");
    }, [])
  );

  const handlePostPress = (postId: string) => {
    navigation.navigate('Thread', { id: postId });
  };

  const handlePostDelete = (postId: string) => {
    Alert.alert(
      t("replies.delete.confirm.title"),
      t("replies.delete.confirm.message"),
      [
        {
          text: t("replies.delete.confirm.cancel"),
          style: 'cancel',
        },
        {
          text: t("replies.delete.confirm.delete"),
          style: 'destructive',
          onPress: () => {
            PostsService.deleteReply(postId);
          },
        },
      ]
    );
  };

  return (
    <MainLayout>
      {
        !AuthService.currentUser ? (
          <View className="py-6 px-4 justify-center items-center">
            <Text className="text-gray-400 text-lg text-center">{t("replies.signInPlaceholder")}</Text>
          </View>
        ) : !PostsService.replies || PostsService.getRepliesLoading ? (
          <View className="flex justify-center text-2xl text-gray-950 dark:text-neutral-100 py-6">
            <Loader spinnerClassName="text-gray-950 dark:text-white" />
          </View>
          ) : !PostsService.replies.length ? (
            <View className="py-6 justify-center items-center text-center">
              <Text className="text-gray-400 text-lg">{t("replies.placeholder")}</Text>
            </View>
          ) : (
            <SwipeListView
              data={PostsService.replies}
              renderItem={({ item: post }) => (
                <TouchableOpacity 
                  key={post.id} 
                  className="bg-white dark:bg-gray-950 block px-4 border-b border-b-gray-600/10"
                  onPress={() => handlePostPress(post.id)}
                  activeOpacity={1}
                >
                  <Post post={post} />
                </TouchableOpacity>
              )}
              renderHiddenItem={(data) => (
                <View style={{ alignItems: 'flex-end', flex: 1 }}>
                  <TouchableOpacity
                    className="bg-red-500 justify-center items-center w-20 h-full"
                    onPress={() => handlePostDelete(data.item.id)}
                    activeOpacity={1}
                  >
                    <Text style={{ color: 'white' }}>{t("replies.delete.confirm.delete")}</Text>
                  </TouchableOpacity>
                </View>
              )}
              rightOpenValue={-80}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          )
      }
    </MainLayout>
  )
});
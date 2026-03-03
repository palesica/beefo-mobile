import { useCallback, useContext, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { observer } from "mobx-react-lite";
import { PostsService } from "store";
import { Loader, MainLayout, Post } from "components";
import { RootStackNavigationProp } from "types";
import { LayoutContext } from 'context';

export const Feed = observer(() => {
  const { t } = useTranslation();
  const [refreshing, setRefreshing] =   useState(false);
  const { setTitle } = useContext(LayoutContext);
  const navigation = useNavigation<RootStackNavigationProp>();

  useFocusEffect(
    useCallback(() => {
      setTitle("layout.title.feed");
    }, [])
  );

  const handlePostPress = (postId: string) => {
    navigation.navigate('Thread', { id: postId });
  };

  const loadMoreData = async () => {
    await PostsService.getPosts();
  };

  const refreshData = async () => {
    setRefreshing(true);
    await PostsService.getPosts(true);
    setRefreshing(false);
  };

  return (
    <MainLayout>
      {
        !PostsService.posts?.length && !PostsService.getPostsLoading ? (
          <View className="dark:text-gray-300 py-6 justify-center items-center text-center">
            <Text className="text-gray-400 text-lg">{t("feed.placeholder")}</Text>
          </View>
        ) : (
          <View>
            <FlatList
              data={PostsService.posts}
              renderItem={({ item: post, index }) => (
                <TouchableOpacity 
                  key={post.id} 
                  className="block px-4 border-b border-b-gray-600/10 dark:border-b-gray-100/10 bg-white dark:bg-gray-950"
                  style={{
                    borderBottomWidth: PostsService.posts && index === PostsService.posts.length - 1 ? 0 : 1,
                  }}
                  onPress={() => handlePostPress(post.id)}
                  activeOpacity={1}
                >
                  <Post post={post} />
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              onEndReached={loadMoreData}
              onEndReachedThreshold={0.5}
              refreshing={refreshing}
              onRefresh={refreshData}
              progressViewOffset={100}
            />
          </View>
        )
      }
      {
        PostsService.getPostsLoading ? (
          <View className="flex justify-center text-2xl text-gray-950 dark:text-neutral-100 py-6">
            <Loader spinnerClassName="text-gray-950 dark:text-white" />
          </View>
        ) : null
      }
    </MainLayout>
  );
});
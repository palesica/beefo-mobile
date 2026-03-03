import React, { useState, useEffect, useRef, FC, useContext, useCallback } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { View, Text, ScrollView, FlatList, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { Post, InputShield, Comment, BackButton, Loader } from 'components';
import { AuthService, PostsService } from 'store';
import { useSettings } from 'hooks';
import { CheckCommentResponse, RootStackParamList } from 'types';
import { LayoutContext, useBottomSheet } from 'context';
import { useFocusEffect } from '@react-navigation/native';

export const Thread: FC<NativeStackScreenProps<RootStackParamList, 'Thread'>> = observer(({ route: { params: { id } } }) => {
  const { t } = useTranslation();
  const { setTitle } = useContext(LayoutContext);
  const { openBottomSheet } = useBottomSheet();
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const [suggestions, setSuggestions] = useState<CheckCommentResponse | null>(null);
  const { lang, commentsCheck } = useSettings();
  const post = PostsService.posts?.find((post) => post.id === id);

  const handleSubmit = async (text: string, onReset?: () => void) => {    
    if (!text.trim()) return;

    setIsLoading(true);

    if (commentsCheck) {
      const check = await PostsService.checkComment(post!.id, text);
      
      if (!check.isCorrect) {
        setSuggestions(check);
        setIsLoading(false);
        return;
      }
    }

    await handleClientComment(text);
    setSuggestions(null);
    setIsLoading(false);
    onReset?.();

    await handleAuthorComment();
  };

  const handleClientComment = async (text: string) => {
    if (!post) return;

    PostsService.addComment(post.id, text);
  };

  const handleAuthorComment = async (): Promise<void> => {
    if (!post) return;

    PostsService.generateComment(post.id, lang);
  };

  useFocusEffect(
    useCallback(() => {
      setTitle("layout.title.thread");
    }, [])
  );

  useEffect(() => {
    if (AuthService.currentUser && post) {
      PostsService.getComments(post.id);
    }
  }, [AuthService.currentUser, post]);

  useEffect(() => {
    if (suggestions) {
      openBottomSheet(
        <View className="flex flex-col gap-6">
          <View className="flex flex-col gap-4">
            <Text className="text-md font-medium text-gray-950 dark:text-neutral-100">{t("thread.hints.hintsLabel")}</Text>
            <View className="text-sm">
              {suggestions.explanation.map((text, index) => (
                <View key={index} className="flex-row items-start py-1">
                  <Text className="text-gray-950 dark:text-neutral-100 mr-2">•</Text>
                  <Text className="text-gray-950 dark:text-neutral-100 flex-1">{text}</Text>
                </View>
              ))}
            </View>
          </View>
          
          {suggestions.suggestedVersion && (
            <View className="flex flex-col gap-4">
              <Text className="text-md font-medium text-gray-950 dark:text-neutral-100">{t("thread.hints.suggestedLabel")}</Text>
              <Text className="text-sm text-gray-950 dark:text-neutral-100">"{suggestions.suggestedVersion}"</Text>
            </View>
          )}
        </View>
      );
    }
  }, [suggestions]);

  const renderComment = ({ item: comment }: { item: any }) => (
    <Comment 
      key={comment.id} 
      comment={comment} 
      author={comment.authorId === post?.author.id ? post!.author : AuthService.currentUser} 
    />
  );

  if (!post) {
    return null;
  }

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-950">
      <KeyboardAvoidingView
        className="flex flex-col flex-1" behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
      >
        <BackButton />
        <View className="flex flex-col flex-1 bg-white dark:bg-gray-950">
          <ScrollView 
            ref={scrollViewRef}
            className="flex-1 pb-[120px]"
            showsVerticalScrollIndicator={false}
          >
            <View className="px-4 border-b border-b-gray-600/10 dark:border-b-gray-100/10">
              <Post post={post} />
            </View>
            <View className="px-4 border-b border-b-gray-600/10 dark:border-b-gray-100/10 py-2">
              <Text className="text-sm text-center text-gray-400 dark:text-gray-400">{t("replies.comments")}</Text>
            </View>
            {
              !AuthService.currentUser ? (
                <View className="px-4 py-6">
                  <Text className="text-center text-lg text-gray-400">{t("thread.signInPlaceholder")}</Text>
                </View>
              ) : PostsService.getCommentsLoading ? (
                <View className="flex justify-center text-2xl text-gray-950 dark:text-neutral-100 py-6">
                  <Loader />
                </View>
              ) : !post.comments.length ? (
                <View className="px-4 py-6">
                  <Text className="text-center text-gray-400 text-lg">{t("thread.placeholder")}</Text>
                </View>
              ) : (
                <FlatList
                  className="px-4"
                  data={post.comments}
                  renderItem={renderComment}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                />
              )
            }
          </ScrollView>
          {AuthService.currentUser && (
            <View>
              <View className="fixed bottom-0 left-0 pb-4">
                <InputShield isLoading={isLoading} onSubmit={handleSubmit} />
              </View>
            </View>
          )}
        </View> 
      </KeyboardAvoidingView>
    </SafeAreaView>
    
  );
});
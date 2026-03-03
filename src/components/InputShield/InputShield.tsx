import { FC, useState } from "react";
import { AntDesign } from '@expo/vector-icons';
import { View, TextInput, TouchableOpacity } from "react-native";
import { useTranslation } from 'react-i18next';
import { ReviewToggler } from './ReviewToggler';
import { SpeachRecorder } from './SpeachRecorder';

interface InputShieldProps {
  isLoading?: boolean;
  onReset?: () => void;
  onSubmit: (text: string, onReset?: () => void) => void;
}

export const InputShield: FC<InputShieldProps> = ({ onSubmit, onReset, isLoading = false }) => {
  const { t } = useTranslation();
  const [commentText, setCommentText] = useState('');
  const [submitDisabled, setSubmitDisabled] = useState(false);

  const handleInput = (text: string) => {
    setCommentText(text);
  };

  const handleSubmit = () => {
    onSubmit(commentText, () => setCommentText(""));
  };

  const handleReset = () => {
    setCommentText('');
    onReset?.();
  };

  return (
    <View className="flex w-full flex-col p-4 gap-2 bg-neutral-50 dark:bg-gray-900 rounded-3xl border border-gray-400/50 dark:border-gray-600/40">
      <TextInput 
        placeholder={t("thread.input.placeholder")} 
        className="text-gray-950 dark:text-white text-lg outline-0 placeholder:text-gray-400" 
        onChangeText={handleInput} 
        value={commentText}
        multiline
        style={{ minHeight: 40 }}
      />
      <View className="flex w-full flex-row items-center justify-between gap-4 overflow-hidden">
        <View className="grow">
          <SpeachRecorder
            onStart={() => setSubmitDisabled(true)}
            onFinish={() => setSubmitDisabled(false)}
            onResult={setCommentText}
          >
            <ReviewToggler />
          </SpeachRecorder>
        </View>
        <View className="flex items-center gap-2">
          {
            isLoading ? (
              <View
                className="flex items-center justify-center rounded-full w-9 aspect-square text-sm bg-gray-950/50 text-neutral-100 dark:bg-neutral-100/80 dark:text-gray-950 disabled:bg-neutral-100/50"
              >
                <AntDesign name="loading1" size={16} className="animate-spin text-white dark:text-gray-950" />
              </View>
            ) : (
              <TouchableOpacity
                className="flex items-center justify-center rounded-full w-9 aspect-square bg-gray-950 dark:bg-neutral-100 text-neutral-100 dark:text-gray-950 text-sm disabled:bg-gray-300 disabled:dark:bg-neutral-100/50"
                onPress={handleSubmit}
                disabled={submitDisabled || !commentText}
              >
                <AntDesign name="arrowup" size={18} className="text-white dark:text-gray-950" />
              </TouchableOpacity>
            )
          }
        </View>
      </View>
      {
        commentText ? (
          <TouchableOpacity
            onPress={handleReset}
            className="absolute z-1 right-4 top-4 w-6 h-6 flex items-center justify-center bg-gray-400/20 dark:bg-gray-950 rounded-full dark:text-neutral-100"
          >
            <AntDesign name="close" size={10} className="text-gray-950 dark:text-gray-400" />
          </TouchableOpacity>
        ) : null
      }
    </View>
  );
};
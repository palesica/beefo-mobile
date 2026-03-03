import React, { createContext, ReactNode, useContext, useRef, useState } from 'react';
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { View, Text, TouchableOpacity, ScrollView, useColorScheme } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';

interface BottomSheetProps {
  title?: string;
  snapPoints?: string[];
}

interface BottomSheetContextType {
  openBottomSheet: (content?: ReactNode, props?: BottomSheetProps) => void;
  closeBottomSheet: () => void;
}

const BottomSheetContext = createContext<BottomSheetContextType | undefined>(undefined);

export const BottomSheetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [snapPoints, setSnapPoints] = useState(['40%', '70%']);
  const [content, setContent] = useState<ReactNode | null>(null);
  const [title, setTitle] = useState<ReactNode | null>(null);
  const isDark = useColorScheme() === 'dark';

  const openBottomSheet = (content?: ReactNode, props?: BottomSheetProps) => {
    setContent(content);

    if (props?.snapPoints) {
      setSnapPoints(props.snapPoints);
    }

    if (props?.title) {
      setTitle(props.title);
    }
    
    bottomSheetRef.current?.expand();
  };

  const closeBottomSheet = () => {
    bottomSheetRef.current?.close();
  };

  const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.5}
    />
  );

  return (
    <BottomSheetContext.Provider value={{ openBottomSheet, closeBottomSheet }}>
      {children}
      
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
        backgroundStyle={{
          backgroundColor: isDark ? '#1f2937' : '#ffffff',
        }}
      >
        <BottomSheetView className="flex flex-col flex-1">
          <View className="flex-row justify-between items-center px-4 pb-4">
            {title ? (
              <Text className="text-lg font-semibold text-gray-950 dark:text-neutral-100">
                {title}
              </Text>
            ) : <View />}
            <TouchableOpacity
              onPress={() => bottomSheetRef.current?.close()}
              className="w-8 h-8 flex items-center justify-center bg-gray-400/20 dark:bg-gray-900 rounded-full"
            >
              <AntDesign name="close" size={14} className="text-gray-950 dark:text-white" />
            </TouchableOpacity>
          </View>
          
          <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
            {content}
          </ScrollView>
        </BottomSheetView>
      </BottomSheet>
    </BottomSheetContext.Provider>
  );
};

export const useBottomSheet = () => {
  const context = useContext(BottomSheetContext);
  if (!context) {
    throw new Error('useBottomSheet must be used within a BottomSheetProvider');
  }
  return context;
}; 
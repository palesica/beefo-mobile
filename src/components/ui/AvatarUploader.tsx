import React, { ReactNode, useState } from 'react';
import { Image, View, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { MaterialIcons } from '@expo/vector-icons';
import { ImagePickerAsset } from 'expo-image-picker';

interface AvatarUploaderProps {
  initialImage?: string;
  size?: number;
  onResetAvatar?: () => void;
  onImageChange?: (asset: ImagePickerAsset | null) => void;
  placeholder?: ReactNode;
}

export const AvatarUploader: React.FC<AvatarUploaderProps> = ({
  initialImage,
  size = 128,
  onResetAvatar,
  onImageChange,
  placeholder,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(initialImage || null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImageSrc(result.assets[0].uri);
      onImageChange?.(result.assets[0]);
    }
  };

  const resetAvatar = () => {
    setImageSrc(null);
    onResetAvatar?.();
  };

  const avatarSize = {
    width: size,
    height: size,
  };

  return (
    <TouchableOpacity onPress={pickImage} activeOpacity={0.9} className="relative rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-800" style={avatarSize}>
      {
        imageSrc ? (
          <Image
            source={{ uri: imageSrc || undefined }}
            className="rounded-full bg-gray-300"
            style={avatarSize}
          />
        ) : placeholder ? placeholder : null
      }
      

      <View className="absolute bottom-2 right-2 bg-white dark:bg-gray-950 rounded-full p-1 border border-gray-300 dark:border-gray-700">
        <MaterialIcons name="edit" size={14} className="text-gray-950 dark:text-white" />
      </View>

      {onResetAvatar && (
        <TouchableOpacity onPress={resetAvatar} className="absolute top-2 right-2 bg-gray-950 dark:bg-gray-700 rounded-full p-1">
          <MaterialIcons name="close" size={14} className="text-white" />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

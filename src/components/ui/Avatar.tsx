import { FC, PropsWithChildren } from 'react';
import { View, Image, Text } from 'react-native';
import clsx from 'clsx';

interface AvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  source?: string;
  placeholder?: string;
}

export const Avatar: FC<PropsWithChildren<AvatarProps>> = ({ size = 'md', source, placeholder = 'U' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12', 
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
    xxl: 'w-32 h-32',
  };

  const placeholderClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg',
    xxl: 'text-xl',
  };

  return (
    <View className={clsx(
      'rounded-full overflow-hidden bg-gray-200 dark:bg-gray-800',
      sizeClasses[size],
    )}>
      <View className="w-full h-full items-center justify-center">
        {
          source ? (
            <Image 
              source={{ uri: source }} 
              className="w-full h-full"
            />
          ) : (
            <Text className={clsx(
              'text-gray-400',
              placeholderClasses[size],
            )}>{placeholder}</Text>
          )
        }
      </View>
    </View>
  );
};
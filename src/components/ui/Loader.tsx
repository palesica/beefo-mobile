import React from 'react';
import { View, ViewStyle } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

interface LoaderProps {
  size?: number;
  color?: string;
  style?: ViewStyle;
  className?: string;
  spinnerClassName?: string;
}

export const Loader: React.FC<LoaderProps> = ({ 
  size = 24, 
  color = '#000',
  style,
  className = '',
  spinnerClassName = ''
}) => {
  return (
    <View 
      className={`flex items-center justify-center ${className}`}
      style={style}
    >
      <AntDesign 
        name="loading1" 
        size={size} 
        color={color}
        className={`animate-spin ${spinnerClassName}`}
      />
    </View>
  );
}; 
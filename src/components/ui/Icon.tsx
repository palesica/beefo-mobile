import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome, Feather } from '@expo/vector-icons';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: ViewStyle;
  family?: 'ionicons' | 'material' | 'fontawesome' | 'feather';
}

export const Icon: React.FC<IconProps> = ({ 
  name, 
  size = 20, 
  color = '#000', 
  style,
  family = 'ionicons' 
}) => {
  const renderIcon = () => {
    switch (family) {
      case 'material':
        return <MaterialIcons name={name as any} size={size} color={color} />;
      case 'fontawesome':
        return <FontAwesome name={name as any} size={size} color={color} />;
      case 'feather':
        return <Feather name={name as any} size={size} color={color} />;
      default:
        return <Ionicons name={name as any} size={size} color={color} />;
    }
  };

  return (
    <View style={[{ alignItems: 'center', justifyContent: 'center' }, style]}>
      {renderIcon()}
    </View>
  );
};
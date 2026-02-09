import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  type?: 'material' | 'community';
}

export const CustomIcon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = 'black',
  type = 'material'
}) => {
  if (type === 'community') {
    return <MaterialCommunityIcons name={name} size={size} color={color} />;
  }
  return <MaterialIcons name={name} size={size} color={color} />;
};

import React from 'react';
import { View, ViewStyle } from 'react-native';
import { GlassStyles } from '../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  dark?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, style, dark }) => {
  return (
    <View style={[dark ? GlassStyles.panelDark : GlassStyles.panel, style]}>
      {children}
    </View>
  );
};

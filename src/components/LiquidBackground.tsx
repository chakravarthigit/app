import React from 'react';
import { StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../theme';

export const LiquidBackground: React.FC = () => {
  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={[Colors.backgroundLight, '#ffffff', '#f0f9ff']}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.blob, styles.blob1]} />
      <View style={[styles.blob, styles.blob2]} />
    </View>
  );
};

const styles = StyleSheet.create({
  blob: {
    position: 'absolute',
    borderRadius: 9999,
    opacity: 0.2,
  },
  blob1: {
    width: 300,
    height: 300,
    backgroundColor: Colors.primary,
    top: -50,
    left: -50,
  },
  blob2: {
    width: 250,
    height: 250,
    backgroundColor: '#60a5fa',
    bottom: 100,
    right: -50,
  },
});

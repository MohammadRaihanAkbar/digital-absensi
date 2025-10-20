import React from 'react';
import { Image, StyleSheet } from 'react-native';

export default function AppLogo({ size = 120 }) {
  return (
    <Image
      source={require('../../../assets/logo.png')}
      style={[styles.logo, { width: size, height: size }]}
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    borderRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 6,
  },
}); 
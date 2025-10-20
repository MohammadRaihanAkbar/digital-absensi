import React from 'react';
import { Text } from 'react-native';
import { globalStyles } from '../../styles/globalStyles';

export default function SubtitleText({ children }) {
  return <Text style={globalStyles.subtitle}>{children}</Text>;
}

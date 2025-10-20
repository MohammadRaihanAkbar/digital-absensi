import React from 'react';
import { Text } from 'react-native';
import { globalStyles } from '../../styles/globalStyles';

export default function TitleText({ children }) {
  return <Text style={globalStyles.title}>{children}</Text>;
}

import React from 'react';
import { View } from 'react-native';
import { globalStyles } from '../../styles/globalStyles';

export default function QrBox({ children }) {
  return <View style={globalStyles.qrBox}>{children}</View>;
}

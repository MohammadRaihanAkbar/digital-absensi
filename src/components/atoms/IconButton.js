import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, globalColors } from '../../styles/globalStyles';

export default function IconButton({ icon, onPress }) {
  return (
    <TouchableOpacity style={globalStyles.iconButton} onPress={onPress}>
      <Ionicons name={icon} size={22} color={globalColors.secondary} />
    </TouchableOpacity>
  );
}

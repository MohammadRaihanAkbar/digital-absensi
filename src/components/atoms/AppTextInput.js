import React from 'react';
import { TextInput } from 'react-native';
import { globalStyles } from '../../styles/globalStyles';

export default function AppTextInput({ placeholder, value, onChangeText, secureTextEntry }) {
  return (
    <TextInput
      style={globalStyles.input}
      placeholder={placeholder}
      placeholderTextColor="#ddd"
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
    />
  );
}

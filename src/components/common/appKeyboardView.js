import React from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';

const AppKeyboardView = ({ children, iosPadding, androidPadding }) => {
  return (
    <KeyboardAvoidingView
      style={{ flex: 0.9 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
      enabled
      keyboardVerticalOffset={Platform.select({
        ios: iosPadding ? iosPadding : 60,
        android: androidPadding ? androidPadding : 0,
      })}
    >
      {children}
    </KeyboardAvoidingView>
  );
};

export default AppKeyboardView;

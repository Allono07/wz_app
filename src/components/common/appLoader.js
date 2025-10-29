import React from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import colours from '../../constants/colours';

const styles = StyleSheet.create({
  container: (props) => ({
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    backgroundColor: props.color ? 'transparent' : '#ddd',
    opacity: 0.5,
  }),
});

export const AppLoader = (props) => {
  return props.loading ? (
    <View style={styles.container(props)}>
      <ActivityIndicator
        color={props.color ? props.color : colours.bgColor}
        size={50}
        testID="ActivityIndicator"
        animating={props.loading}
      />
    </View>
  ) : null;
};

export default AppLoader;

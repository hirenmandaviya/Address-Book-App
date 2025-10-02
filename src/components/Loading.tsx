import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LOTTIE } from '../utils/images';
import LottieView from 'lottie-react-native';

const LoadingAnimation = () => {
  return (
    <View style={styles.container}>
      <LottieView
        style={{
          width: '50%',
          height: '50%',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        source={LOTTIE.Loading}
        loop={true}
        autoPlay
      />
    </View>
  );
};

export default LoadingAnimation;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

import { Image, Modal, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

import { COLORS } from '../utils/colors';
import { scale } from '../utils/scale';
import { FONTS } from '../utils/fonts';
import { IMAGES } from '../utils/images';
// Open Modal if no internet connection

const Network = () => {
  const [isConnected, setIsConnected] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(value => {
      setIsConnected(!!value.isConnected);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  if (!isConnected) {
    return (
      <Modal visible={!isConnected} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Image
              source={IMAGES.NoInternet}
              style={styles.modalImage}
              resizeMode="contain"
            />
            <Text style={styles.modalText}>No internet connection</Text>
          </View>
        </View>
      </Modal>
    );
  }
  return null;
};

export default Network;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: COLORS.White,
    padding: scale(24),
    borderRadius: scale(10),
    alignItems: 'center',
  },
  modalImage: {
    width: scale(135),
    height: scale(135),
  },
  modalText: {
    fontSize: scale(16),
    fontFamily: FONTS.Bold,
    color: COLORS.Black,
    marginTop: scale(24),
  },
});

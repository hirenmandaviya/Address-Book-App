import React, { useEffect } from 'react';
import { View, StyleSheet, Text, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { scale, verticalScale, moderateScale } from '../utils/scale';
import { COLORS } from '../utils/colors';
import { FONTS } from '../utils/fonts';
import { SCREENS } from '../utils/screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getToken } from '../utils/helper';

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.3);

  useEffect(() => {
    // Fade in and scale animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 10,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      nextStep();
    }, 2500);
  }, []);

  const nextStep = async () => {
    const token = await getToken();
    navigation.reset({
      index: 0,
      routes: [{ name: token ? SCREENS.HOME : SCREENS.LOGIN }],
    });
  };

  return (
    <LinearGradient
      colors={[COLORS.Primary, COLORS.Theme, COLORS.Pink]}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.iconContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={[COLORS.Orange, COLORS.Pink]}
            style={styles.iconGradient}
          >
            <Icon
              name="book-open-page-variant"
              size={moderateScale(100)}
              color={COLORS.White}
            />
          </LinearGradient>
        </Animated.View>

        <Animated.Text
          style={[
            styles.title,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          Address Book
        </Animated.Text>

        <Animated.Text
          style={[
            styles.subtitle,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          Your contacts, beautifully organized
        </Animated.Text>
      </View>
    </LinearGradient>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: scale(20),
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: verticalScale(30),
  },
  iconGradient: {
    width: moderateScale(180),
    height: moderateScale(180),
    borderRadius: moderateScale(90),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.Black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: moderateScale(42),
    fontFamily: FONTS.Bold,
    marginTop: verticalScale(20),
    color: COLORS.White,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: moderateScale(16),
    fontFamily: FONTS.Medium,
    marginTop: verticalScale(12),
    color: COLORS.White,
    opacity: 0.9,
    textAlign: 'center',
  },
});

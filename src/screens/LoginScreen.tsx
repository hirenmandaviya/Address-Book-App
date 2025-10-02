import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { scale, verticalScale, moderateScale } from '../utils/scale';
import { SCREENS } from '../utils/screen';
import { COLORS } from '../utils/colors';
import { FONTS } from '../utils/fonts';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoadingAnimation from '../components/Loading';
import { API } from '../services/api';

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const params: any = {
        username,
        password,
      };
      const res = await API.login(JSON.stringify(params));
      console.log('res', res);
      await AsyncStorage.setItem('token', res[0].accessToken);
      navigation.reset({
        index: 0,
        routes: [{ name: SCREENS.HOME }],
      });
    } catch (err) {
      console.log('err', err);
      Alert.alert('Login Failed', 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={[COLORS.Primary, COLORS.Theme, COLORS.OffWhite]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea} />
      <ScrollView
        bounces={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.container}
        >
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <LinearGradient
              colors={[COLORS.Orange, COLORS.Pink]}
              style={styles.logoGradient}
            >
              <Icon
                name="book-open-page-variant"
                size={moderateScale(60)}
                color={COLORS.White}
              />
            </LinearGradient>
            <Text style={styles.logoText}>Address Book</Text>
            <Text style={styles.welcomeText}>Welcome back!</Text>
          </View>

          {/* Login Card */}
          <View style={styles.loginCard}>
            <Text style={styles.loginTitle}>Sign In</Text>

            {/* Username Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputIconContainer}>
                <LinearGradient
                  colors={[COLORS.Primary, COLORS.Theme]}
                  style={styles.inputIconGradient}
                >
                  <Icon
                    name="account"
                    size={moderateScale(18)}
                    color={COLORS.White}
                  />
                </LinearGradient>
              </View>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Username</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your username"
                  placeholderTextColor={COLORS.TextGrey}
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputIconContainer}>
                <LinearGradient
                  colors={[COLORS.Primary, COLORS.Theme]}
                  style={styles.inputIconGradient}
                >
                  <Icon
                    name="lock"
                    size={moderateScale(18)}
                    color={COLORS.White}
                  />
                </LinearGradient>
              </View>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    placeholder="Enter your password"
                    placeholderTextColor={COLORS.TextGrey}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeIcon}
                  >
                    <Icon
                      name={showPassword ? 'eye-off' : 'eye'}
                      size={moderateScale(20)}
                      color={COLORS.TextGrey}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              onPress={handleLogin}
              activeOpacity={0.8}
              style={styles.loginButtonWrapper}
            >
              <LinearGradient
                colors={[COLORS.Primary, COLORS.Theme]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.loginButton}
              >
                <Text style={styles.loginButtonText}>Sign In</Text>
                <Icon
                  name="arrow-right"
                  size={moderateScale(20)}
                  color={COLORS.White}
                />
              </LinearGradient>
            </TouchableOpacity>

            {/* Info Text */}
            <View style={styles.infoContainer}>
              <Icon
                name="information"
                size={moderateScale(16)}
                color={COLORS.Primary}
              />
              <Text style={styles.infoText}>
                Demo credentials are pre-filled
              </Text>
            </View>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
      {loading && <LoadingAnimation />}
    </LinearGradient>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 0,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(40),
    paddingBottom: verticalScale(20),
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: verticalScale(40),
  },
  logoGradient: {
    width: moderateScale(110),
    height: moderateScale(110),
    borderRadius: moderateScale(55),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: verticalScale(20),
    ...Platform.select({
      ios: {
        shadowColor: COLORS.Black,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  logoText: {
    fontSize: moderateScale(32),
    fontFamily: FONTS.Bold,
    color: COLORS.White,
    marginBottom: verticalScale(8),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  welcomeText: {
    fontSize: moderateScale(16),
    fontFamily: FONTS.Medium,
    color: COLORS.White,
    opacity: 0.9,
  },
  loginCard: {
    backgroundColor: COLORS.White,
    borderRadius: moderateScale(24),
    padding: scale(24),
    ...Platform.select({
      ios: {
        shadowColor: COLORS.Black,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  loginTitle: {
    fontSize: moderateScale(24),
    fontFamily: FONTS.Bold,
    color: COLORS.Text,
    marginBottom: verticalScale(24),
  },
  inputWrapper: {
    flexDirection: 'row',
    marginBottom: verticalScale(20),
  },
  inputIconContainer: {
    marginRight: scale(12),
    paddingTop: verticalScale(24),
  },
  inputIconGradient: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainer: {
    flex: 1,
  },
  inputLabel: {
    fontSize: moderateScale(13),
    fontFamily: FONTS.SemiBold,
    color: COLORS.Text,
    marginBottom: verticalScale(8),
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.GreyBorder,
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    fontSize: moderateScale(15),
    fontFamily: FONTS.Medium,
    color: COLORS.Text,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.GreyBorder,
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(16),
  },
  passwordInput: {
    flex: 1,
    paddingVertical: verticalScale(12),
    fontSize: moderateScale(15),
    fontFamily: FONTS.Medium,
    color: COLORS.Text,
  },
  eyeIcon: {
    padding: scale(4),
  },
  loginButtonWrapper: {
    borderRadius: moderateScale(14),
    overflow: 'hidden',
    marginTop: verticalScale(12),
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(20),
    borderRadius: moderateScale(14),
  },
  loginButtonText: {
    color: COLORS.White,
    fontSize: moderateScale(16),
    fontFamily: FONTS.Bold,
    marginRight: scale(8),
    letterSpacing: 0.5,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: verticalScale(20),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    backgroundColor: COLORS.OffWhite,
    borderRadius: moderateScale(12),
  },
  infoText: {
    fontSize: moderateScale(13),
    fontFamily: FONTS.Medium,
    color: COLORS.Primary,
    marginLeft: scale(8),
  },
});

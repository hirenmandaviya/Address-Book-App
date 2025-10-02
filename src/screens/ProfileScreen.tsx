import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Image,
  ScrollView,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { API } from '../services/api';
import { scale, verticalScale, moderateScale } from '../utils/scale';
import LoadingAnimation from '../components/Loading';
import { COLORS } from '../utils/colors';
import { FONTS } from '../utils/fonts';
import { SCREENS } from '../utils/screen';
import GradientWrapper from '../components/GradientWrapper';
import { ACTIVE_OPACITY } from '../utils/constant';

interface InfoItemProps {
  icon: string;
  label: string;
  value: string;
}

const InfoItem: React.FC<InfoItemProps> = ({ icon, label, value }) => (
  <View style={styles.infoItem}>
    <View style={styles.iconContainer}>
      <LinearGradient
        colors={[COLORS.Primary, COLORS.Theme]}
        style={styles.iconGradient}
      >
        <Icon name={icon} size={moderateScale(20)} color={COLORS.White} />
      </LinearGradient>
    </View>
    <View style={styles.infoTextContainer}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const res = await API.getMe();
      setUser(res[0]);
    } catch (error) {
      console.log('error', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('token');
            navigation.reset({
              index: 0,
              routes: [{ name: SCREENS.LOGIN }],
            });
          },
        },
      ],
      { cancelable: true },
    );
  };

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading) return <LoadingAnimation />;

  return (
    <GradientWrapper colors={[COLORS.Primary, COLORS.Theme, COLORS.OffWhite]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Header Section */}
          <View style={styles.headerSection}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={[COLORS.Orange, COLORS.Pink]}
                style={styles.avatarGradientBorder}
              >
                <View style={styles.avatarInnerContainer}>
                  <Image
                    source={{
                      uri: user?.image || 'https://via.placeholder.com/150',
                    }}
                    style={styles.avatar}
                  />
                </View>
              </LinearGradient>
              <View style={styles.statusBadge}>
                <Icon
                  name="check-circle"
                  size={moderateScale(24)}
                  color="#4CAF50"
                />
              </View>
            </View>

            <Text style={styles.name}>
              {`${user?.firstName || ''} ${user?.lastName || ''}`}
            </Text>
            <Text style={styles.email}>{user?.email || 'N/A'}</Text>
          </View>

          {/* Info Card */}
          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>Personal Information</Text>

            <InfoItem
              icon="account-circle"
              label="Username"
              value={user?.username || 'N/A'}
            />

            <InfoItem icon="phone" label="Phone" value={user?.phone || 'N/A'} />

            <InfoItem
              icon="map-marker"
              label="Address"
              value={
                user?.address
                  ? `${user.address.address}, ${user.address.city}`
                  : 'N/A'
              }
            />

            <InfoItem icon="email" label="Email" value={user?.email || 'N/A'} />
          </View>

          {/* Sign Out Button */}
          <TouchableOpacity
            onPress={handleSignOut}
            activeOpacity={ACTIVE_OPACITY}
            style={styles.signOutButtonWrapper}
          >
            <LinearGradient
              colors={['#FF3B30', '#FF6B6B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.signOutButton}
            >
              <Icon
                name="logout"
                size={moderateScale(20)}
                color={COLORS.White}
              />
              <Text style={styles.signOutText}>Sign Out</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </GradientWrapper>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingBottom: verticalScale(20),
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: verticalScale(60),
    paddingBottom: verticalScale(30),
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: verticalScale(20),
  },
  avatarGradientBorder: {
    width: moderateScale(140),
    height: moderateScale(140),
    borderRadius: moderateScale(70),
    padding: 4,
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
  avatarInnerContainer: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(68),
    overflow: 'hidden',
    backgroundColor: COLORS.White,
    padding: 3,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(65),
  },
  statusBadge: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: COLORS.White,
    borderRadius: moderateScale(15),
    ...Platform.select({
      ios: {
        shadowColor: COLORS.Black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  name: {
    fontSize: moderateScale(28),
    fontFamily: FONTS.Bold,
    color: COLORS.White,
    marginBottom: verticalScale(6),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  email: {
    fontSize: moderateScale(15),
    fontFamily: FONTS.Medium,
    color: COLORS.White,
    opacity: 0.9,
  },
  infoCard: {
    backgroundColor: COLORS.White,
    marginHorizontal: scale(16),
    borderRadius: moderateScale(24),
    padding: scale(20),
    ...Platform.select({
      ios: {
        shadowColor: COLORS.Black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  sectionTitle: {
    fontSize: moderateScale(20),
    fontFamily: FONTS.Bold,
    color: COLORS.Text,
    marginBottom: verticalScale(20),
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(16),
    paddingBottom: verticalScale(16),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GreyBorder,
  },
  iconContainer: {
    marginRight: scale(12),
  },
  iconGradient: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: moderateScale(12),
    fontFamily: FONTS.Medium,
    color: COLORS.TextGrey,
    marginBottom: verticalScale(2),
  },
  infoValue: {
    fontSize: moderateScale(15),
    fontFamily: FONTS.SemiBold,
    color: COLORS.Text,
  },
  signOutButtonWrapper: {
    borderRadius: moderateScale(14),
    overflow: 'hidden',
    marginHorizontal: scale(16),
    marginTop: verticalScale(24),
    marginBottom: verticalScale(10),
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(20),
    borderRadius: moderateScale(14),
  },
  signOutText: {
    color: COLORS.White,
    fontSize: moderateScale(16),
    fontFamily: FONTS.Bold,
    marginLeft: scale(10),
    letterSpacing: 0.5,
  },
});

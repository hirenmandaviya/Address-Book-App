import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { scale, verticalScale, moderateScale } from '../utils/scale';
import { COLORS } from '../utils/colors';

interface Props {
  user: any;
  onFavourite?: () => void;
}

const UserCard: React.FC<Props> = ({ user, onFavourite }) => (
  <View style={styles.card}>
    <View style={styles.contentContainer}>
      <View style={styles.avatarContainer}>
        <LinearGradient
          colors={
            user.isFavourite
              ? [COLORS.Orange, COLORS.Pink]
              : [COLORS.Primary, COLORS.Theme]
          }
          style={styles.avatarGradientBorder}
        >
          <View style={styles.avatarInnerContainer}>
            <Image source={{ uri: user.image }} style={styles.avatar} />
          </View>
        </LinearGradient>
        <View style={styles.statusBadge} />
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {`${user.firstName} ${user.lastName}`}
          </Text>
          {user.isFavourite && (
            <Icon
              name="star"
              size={moderateScale(16)}
              color={COLORS.Orange}
              style={styles.starBadge}
            />
          )}
        </View>
        <View style={styles.emailRow}>
          <Icon
            name="email-outline"
            size={moderateScale(18)}
            color={COLORS.TextGrey}
          />
          <Text style={styles.email} numberOfLines={1}>
            {user.email}
          </Text>
        </View>
      </View>
    </View>

    {onFavourite && (
      <TouchableOpacity
        onPress={onFavourite}
        activeOpacity={0.8}
        style={styles.buttonContainer}
      >
        <LinearGradient
          colors={
            user.isFavourite
              ? [COLORS.Orange, COLORS.Pink]
              : [COLORS.Primary, COLORS.Theme]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          <Icon
            name={user.isFavourite ? 'star' : 'star-outline'}
            size={moderateScale(18)}
            color={COLORS.White}
          />
          <Text style={styles.buttonText}>
            {user.isFavourite ? 'Unfavourite' : 'Add Favourite'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    )}
  </View>
);

export default UserCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.White,
    marginVertical: verticalScale(6),
    marginHorizontal: scale(16),
    borderRadius: moderateScale(20),
    padding: scale(16),
    ...Platform.select({
      ios: {
        shadowColor: COLORS.Black,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  avatarContainer: {
    position: 'relative',
    marginRight: scale(14),
  },
  avatarGradientBorder: {
    width: moderateScale(64),
    height: moderateScale(64),
    borderRadius: moderateScale(32),
    padding: 3,
  },
  avatarInnerContainer: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(29),
    overflow: 'hidden',
    backgroundColor: COLORS.White,
    padding: 2,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(27),
  },
  statusBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: moderateScale(16),
    height: moderateScale(16),
    borderRadius: moderateScale(8),
    backgroundColor: '#4CAF50',
    borderWidth: 2.5,
    borderColor: COLORS.White,
  },
  infoContainer: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(6),
  },
  name: {
    fontSize: moderateScale(17),
    fontWeight: '700',
    color: COLORS.Text,
    flex: 1,
  },
  starBadge: {
    marginLeft: scale(6),
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  email: {
    fontSize: moderateScale(13),
    color: COLORS.TextGrey,
    marginLeft: scale(4),
    flex: 1,
  },
  buttonContainer: {
    borderRadius: moderateScale(14),
    overflow: 'hidden',
  },
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(18),
    borderRadius: moderateScale(14),
  },
  buttonText: {
    color: COLORS.White,
    fontSize: moderateScale(14),
    fontWeight: '700',
    marginLeft: scale(8),
    letterSpacing: 0.5,
  },
});

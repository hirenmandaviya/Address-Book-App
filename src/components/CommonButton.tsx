//import liraries
import React from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { COLORS } from '../utils/colors';
import { ACTIVE_OPACITY } from '../utils/constant';
import { FONTS } from '../utils/fonts';
import { scale } from '../utils/scale';

interface CommonButtonProps {
  label: string;
  buttonStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  onPress: () => void;
  icon?: any;
  iconColor: string;
}

// create a component
const CommonButton = ({
  label,
  buttonStyle,
  labelStyle,
  onPress,
  icon,
  iconColor,
}: CommonButtonProps) => {
  return (
    <TouchableOpacity
      style={[styles.loginButtonContainer, buttonStyle]}
      onPress={onPress}
      activeOpacity={ACTIVE_OPACITY}
    >
      {icon && (
        <Image
          source={icon}
          style={[styles.image, { tintColor: iconColor }]}
          resizeMode="contain"
        />
      )}
      <Text style={[styles.loginButton, labelStyle]}>{label}</Text>
    </TouchableOpacity>
  );
};

// define your styles
const styles = StyleSheet.create({
  loginButtonContainer: {
    backgroundColor: COLORS.Theme,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: scale(22),
    borderRadius: scale(100),
  },
  loginButton: {
    color: COLORS.White,
    fontFamily: FONTS.Medium,
    fontSize: scale(18),
  },
  image: {
    height: scale(18),
    width: scale(18),
    marginRight: scale(10),
  },
});

//make this component available to the app
export default CommonButton;

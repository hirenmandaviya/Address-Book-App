import React, { ReactNode } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../utils/colors';

interface GradientWrapperProps {
  children: ReactNode;
  colors?: string[];
  style?: StyleProp<ViewStyle>;
}

const GradientWrapper: React.FC<GradientWrapperProps> = ({
  children,
  colors = [COLORS.Primary, COLORS.White, COLORS.Primary],
  style,
}) => {
  return (
    <LinearGradient colors={colors} style={[styles.container, style]}>
      {children}
    </LinearGradient>
  );
};

export default GradientWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

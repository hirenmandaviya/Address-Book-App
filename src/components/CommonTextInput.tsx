import React, { useRef, useImperativeHandle, forwardRef } from 'react';
import {
  StyleSheet,
  Dimensions,
  ReturnKeyType,
  KeyboardType,
} from 'react-native';
import { TextInput } from 'react-native-paper';
import { COLORS } from '../utils/colors';
import { scale } from '../utils/scale';
import { FONTS } from '../utils/fonts';

const { height } = Dimensions.get('window');

interface CommonTextInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  textInputStyle?: any;
  label?: string;
  isPassword?: boolean;
  onSubmitEditing?: () => void;
  returnKeyType?: ReturnKeyType;
  keyboardType?: KeyboardType;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters' | undefined;
  maxLength?: number;
  left?: any;
  outlineStyle?: any;
  mode?: 'outlined' | 'flat' | undefined;
  required?: boolean;
  multiline?: boolean;
  roundness?: number;
  editable?: boolean;
  onPressOut?: () => void;
  showSoftInputOnFocus?: boolean;
  right?: any;
}

const CommonTextInput = forwardRef(
  (
    {
      placeholder,
      value,
      onChangeText,
      textInputStyle,
      label,
      isPassword = false,
      onSubmitEditing,
      returnKeyType,
      keyboardType,
      autoCapitalize,
      maxLength = 80,
      left,
      outlineStyle,
      mode = 'outlined',
      required = false,
      multiline = false,
      roundness = 6,
      editable,
      onPressOut,
      showSoftInputOnFocus = true,
      right,
    }: CommonTextInputProps,
    ref,
  ) => {
    const textInputRef: any = useRef(null);

    useImperativeHandle(ref, () => ({
      focus: () => {
        if (textInputRef.current) {
          textInputRef.current.focus();
        }
      },
    }));

    return (
      // <TouchableOpacity
      //   activeOpacity={onPressOut ? 0.7 : 1}
      //   onPress={onPressOut}
      // >
      <TextInput
        label={label && label.trim() + (required ? '*' : '')}
        hitSlop={10}
        textColor={COLORS.Black}
        theme={{
          roundness: scale(roundness),
          colors: {
            primary: COLORS.Primary,
          },
        }}
        left={left}
        right={right}
        editable={editable}
        showSoftInputOnFocus={showSoftInputOnFocus}
        multiline={multiline}
        onPressOut={onPressOut}
        outlineStyle={outlineStyle}
        onBlur={onSubmitEditing}
        ref={textInputRef}
        outlineColor={COLORS.Outline}
        activeOutlineColor={COLORS.Primary}
        style={[styles.textInput, textInputStyle]}
        placeholder={placeholder + (required ? '*' : '')}
        value={value}
        onChangeText={text => {
          if (text.startsWith(' ') && text.length > 0) {
            onChangeText(text.trim());
            return;
          }
          onChangeText(text);
        }}
        placeholderTextColor={COLORS.InActive}
        secureTextEntry={isPassword}
        onSubmitEditing={onSubmitEditing}
        returnKeyType={returnKeyType}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        mode={mode}
        selectionColor={COLORS.Primary}
        maxLength={maxLength}
        // pointerEvents="none"
      />
      // {/* </TouchableOpacity> */}
    );
  },
);

const styles = StyleSheet.create({
  textInput: {
    borderRadius: scale(6),
    backgroundColor: COLORS.White,
    marginBottom: scale(12),
    fontFamily: FONTS.Regular,
    color: COLORS.Black,
    fontSize: scale(18),
    textAlign: 'auto',
    maxHeight: height * 0.15,
  },
  textInputContainer: {
    borderRadius: scale(6),
    paddingHorizontal: scale(8),
    backgroundColor: COLORS.GreyBackground,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInputHeading: {
    color: COLORS.Black,
    fontFamily: FONTS.Regular,
    fontSize: scale(16),
    marginBottom: scale(4),
  },
  iconStyle: {
    height: scale(16),
    width: scale(16),
  },
});

export default CommonTextInput;

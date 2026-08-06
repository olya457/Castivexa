import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ink} from '../../theme/tokens';

export function Screen({
  children,
  scroll = true,
  style,
}: {
  children: React.ReactNode;
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const {width, height} = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const compact = width < 360 || height < 700;
  const framePadding = {
    paddingHorizontal: compact ? 12 : Math.max(16, width * 0.045),
    paddingTop: (compact ? 12 : 20) + insets.top,
    paddingBottom: (compact ? 96 : 108) + insets.bottom,
  };

  const content = scroll ? (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.content, framePadding, style]}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.content, framePadding, styles.flex, style]}>
      {children}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {content}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  screen: {flex: 1, backgroundColor: ink.background},
  content: {width: '100%', alignSelf: 'center'},
});

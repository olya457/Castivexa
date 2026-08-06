import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {ink} from '../../theme/tokens';

export function Header({
  kicker,
  title,
  trailing,
  onBack,
  mark,
}: {
  kicker?: string;
  title: string;
  trailing?: React.ReactNode;
  onBack?: () => void;
  mark?: ImageSourcePropType;
}) {
  const {width} = useWindowDimensions();
  const tight = width < 360;
  return (
    <View style={[styles.header, tight && styles.headerTight]}>
      {onBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.back}
          onPress={onBack}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>
      )}
      <View style={styles.titleWrap}>
        {kicker && <Text style={styles.kicker}>{kicker}</Text>}
        <View style={styles.titleRow}>
          <Text
            style={[styles.title, tight && styles.titleTight]}
            numberOfLines={1}
            adjustsFontSizeToFit>
            {title}
          </Text>
          {mark && (
            <Image
              source={mark}
              resizeMode="contain"
              style={[styles.mark, tight && styles.markTight]}
            />
          )}
        </View>
      </View>
      {trailing}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  headerTight: {gap: 8, marginBottom: 12},
  titleWrap: {flex: 1},
  titleRow: {flexDirection: 'row', alignItems: 'center', gap: 8},
  kicker: {color: ink.secondary, fontSize: 12, marginBottom: 2},
  title: {color: ink.primary, fontSize: 25, fontWeight: '800'},
  titleTight: {fontSize: 21},
  mark: {width: 40, height: 40},
  markTight: {width: 30, height: 30},
  back: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: ink.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: ink.hairline,
  },
  backText: {color: ink.primary, fontSize: 26, fontWeight: '700', marginTop: -3},
});

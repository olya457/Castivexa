import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {ink} from '../../theme/tokens';

export function EmptyState({
  glyph,
  title,
  message,
  action,
  image,
}: {
  glyph: string;
  title: string;
  message: string;
  action?: React.ReactNode;
  image?: ImageSourcePropType;
}) {
  const {height} = useWindowDimensions();
  const compact = height < 700;
  return (
    <View style={[styles.wrap, compact && styles.wrapCompact]}>
      {image ? (
        <Image
          source={image}
          resizeMode="contain"
          style={[styles.image, compact && styles.imageCompact]}
        />
      ) : (
        <Text style={[styles.glyph, compact && styles.glyphCompact]}>
          {glyph}
        </Text>
      )}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    minHeight: 380,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  wrapCompact: {minHeight: 240, padding: 16},
  glyph: {fontSize: 46, marginBottom: 16},
  glyphCompact: {fontSize: 36, marginBottom: 10},
  image: {width: 92, height: 92, marginBottom: 16, borderRadius: 16},
  imageCompact: {width: 70, height: 70, marginBottom: 10},
  title: {fontSize: 19, fontWeight: '800', color: ink.primary},
  message: {
    color: ink.secondary,
    textAlign: 'center',
    lineHeight: 20,
    marginVertical: 9,
    maxWidth: 290,
  },
});

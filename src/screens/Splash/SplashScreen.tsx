import React, {useEffect, useRef} from 'react';
import {
  ActivityIndicator,
  Animated,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {brandMarkImage} from '../../assets/media';
import {LakeArt} from '../../components/kit';
import {ink} from '../../theme/tokens';

export function SplashScreen() {
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(rise, {
        toValue: 0,
        damping: 13,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, rise]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <Animated.View
          style={[styles.block, {opacity: fade, transform: [{translateY: rise}]}]}>
          <View style={styles.art}>
            <LakeArt />
            <Image source={brandMarkImage} style={styles.mark} resizeMode="contain" />
          </View>
          <Text style={styles.brand}>CASTIVEXA</Text>
          <Text style={styles.tagline}>World Lake Atlas</Text>
        </Animated.View>
      </View>
      <View style={styles.footer}>
        <ActivityIndicator color={ink.accent} />
        <Text style={styles.loading}>Loading the atlas…</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: ink.background},
  center: {flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28},
  block: {width: '100%', alignItems: 'center'},
  art: {width: '100%', justifyContent: 'center'},
  mark: {
    position: 'absolute',
    alignSelf: 'center',
    width: 84,
    height: 84,
  },
  brand: {
    color: ink.accent,
    fontWeight: '900',
    letterSpacing: 6,
    fontSize: 22,
    marginTop: 26,
  },
  tagline: {
    color: ink.secondary,
    marginTop: 8,
    letterSpacing: 2,
    fontSize: 12,
    fontWeight: '700',
  },
  footer: {alignItems: 'center', paddingBottom: 40, gap: 12},
  loading: {color: ink.secondary, fontSize: 13},
});

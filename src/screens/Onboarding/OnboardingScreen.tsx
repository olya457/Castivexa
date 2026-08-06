import React, {useRef, useState} from 'react';
import {
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {introImages} from '../../assets/media';
import {Button} from '../../components/kit';
import {introSlides} from '../../data/learning';
import {useLibrary} from '../../store/LibraryContext';
import {ink} from '../../theme/tokens';

export function OnboardingScreen() {
  const {completeOnboarding} = useLibrary();
  const {width} = useWindowDimensions();
  const [page, setPage] = useState(0);
  const scroller = useRef<ScrollView>(null);
  const last = introSlides.length - 1;

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== page) {
      setPage(next);
    }
  };

  const advance = () => {
    if (page < last) {
      scroller.current?.scrollTo({x: (page + 1) * width, animated: true});
    } else {
      completeOnboarding();
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        ref={scroller}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}>
        {introSlides.map((slide, i) => (
          <View key={slide.title} style={[styles.page, {width}]}>
            <View style={styles.art}>
              <Image
                source={introImages[i % introImages.length]}
                resizeMode="contain"
                style={styles.image}
              />
            </View>
            <Text style={styles.brand}>CASTIVEXA</Text>
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.body}>{slide.body}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {introSlides.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === page && styles.dotActive]}
            />
          ))}
        </View>
        <Button label={page === last ? 'Start exploring' : 'Next'} onPress={advance} />
        {page !== last && (
          <Text style={styles.skip} onPress={completeOnboarding}>
            Skip
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: ink.background},
  page: {flex: 1, paddingHorizontal: 28, justifyContent: 'center'},
  art: {
    height: 380,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  image: {width: '100%', height: '100%'},
  brand: {
    color: ink.accent,
    fontWeight: '900',
    letterSpacing: 3,
    fontSize: 13,
    marginBottom: 8,
  },
  title: {color: ink.primary, fontSize: 26, fontWeight: '800'},
  body: {color: ink.secondary, fontSize: 15, lineHeight: 22, marginTop: 10},
  footer: {paddingHorizontal: 28, paddingBottom: 12, gap: 16},
  dots: {flexDirection: 'row', gap: 7, justifyContent: 'center'},
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: ink.hairline,
  },
  dotActive: {backgroundColor: ink.accent, width: 22},
  skip: {color: ink.secondary, textAlign: 'center', fontWeight: '700'},
});

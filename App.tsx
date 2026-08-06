import React from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {RootNavigation} from './src/navigation/RootNavigation';
import {LibraryProvider} from './src/store/LibraryContext';
import {ink} from './src/theme/tokens';

export default function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <LibraryProvider>
        <StatusBar barStyle="light-content" backgroundColor={ink.background} />
        <RootNavigation />
      </LibraryProvider>
    </SafeAreaProvider>
  );
}

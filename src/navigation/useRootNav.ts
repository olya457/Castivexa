import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from './routes';

export function useRootNav() {
  return useNavigation<NativeStackNavigationProp<RootStackParamList>>();
}

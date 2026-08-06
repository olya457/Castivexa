import type {NavigatorScreenParams} from '@react-navigation/native';

export type TabParamList = {
  Learn: undefined;
  Atlas: undefined;
  Quiz: undefined;
  Progress: undefined;
  Library: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  LakeDetail: {id: string};
  QuizPlay: {topic?: string};
  Settings: undefined;
};

export type TabName = keyof TabParamList;

export const TAB_META: Record<TabName, {label: string; glyph: string}> = {
  Learn: {label: 'Learn', glyph: '📖'},
  Atlas: {label: 'Atlas', glyph: '🗺️'},
  Quiz: {label: 'Quiz', glyph: '🧭'},
  Progress: {label: 'Progress', glyph: '📈'},
  Library: {label: 'Library', glyph: '🔖'},
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

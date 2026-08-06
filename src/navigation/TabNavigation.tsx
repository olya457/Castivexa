import React from 'react';
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import {AtlasScreen} from '../screens/Atlas/AtlasScreen';
import {LearnScreen} from '../screens/Learn/LearnScreen';
import {LibraryScreen} from '../screens/Library/LibraryScreen';
import {ProgressScreen} from '../screens/Progress/ProgressScreen';
import {QuizScreen} from '../screens/Quiz/QuizScreen';
import {TabParamList} from './routes';
import {TabBar} from './TabBar';

const Tab = createBottomTabNavigator<TabParamList>();

const renderTabBar = (props: BottomTabBarProps) => <TabBar {...props} />;

export function TabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={{headerShown: false}}
      tabBar={renderTabBar}>
      <Tab.Screen name="Learn" component={LearnScreen} />
      <Tab.Screen name="Atlas" component={AtlasScreen} />
      <Tab.Screen name="Quiz" component={QuizScreen} />
      <Tab.Screen name="Progress" component={ProgressScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
    </Tab.Navigator>
  );
}

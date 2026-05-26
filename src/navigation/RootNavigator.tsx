import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Todo from '../screens/Todo';
import UserList from '../screens/UserList';
import TaskSelection from '../screens/TaskSelection';
import UserDetails from '../screens/UserDetail';
import { User } from '../types/User';

export type RootStackParamList = {
  TaskSelection: undefined;
  Todo: undefined;
  Users: undefined;
  UserDetail: {user: User};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="TaskSelection" screenOptions={{headerTitleAlign: 'center'}}>
      <Stack.Screen name="TaskSelection" component={TaskSelection} options={{headerShown: false}} />
      <Stack.Screen name="Todo" component={Todo} />
      <Stack.Screen name="Users" component={UserList} />
      <Stack.Screen name="UserDetail" component={UserDetails} />
    </Stack.Navigator>
  );
}

import { RouteProp } from '@react-navigation/native';
import React from 'react';
import { Text, View } from 'react-native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { styles } from './styles';

const UserDetails = ({route}: {route: RouteProp<RootStackParamList, 'UserDetail'>}) => {
  const {user} = route.params;
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>User Details</Text>
        <Text style={styles.cardContent}>Name: {user.name}</Text>
        <Text style={styles.cardContent}>Email: {user.email}</Text>
        <Text style={styles.cardContent}>Phone: {user.phone}</Text>
      </View>
    </View>
  )
}

export default UserDetails

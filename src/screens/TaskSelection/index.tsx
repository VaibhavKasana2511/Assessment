import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Button from '../../components/Button';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';


const TaskSelection = ({navigation}: {navigation: NativeStackNavigationProp<RootStackParamList>}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a task to continue</Text>
      <View style={styles.buttonContainer}>
        <Button title="User List App" onPress={() => navigation.navigate('Users')} />
        <Button title="Dynamic Todo App" onPress={() => navigation.navigate('Todo')} />
      </View>
    </View>
  )
}

export default TaskSelection

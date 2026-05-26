import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { moderateScale } from '../theme/metrics';

type ButtonProps = {
  title: string;
  onPress: () => void;
}

const Button:React.FC<ButtonProps> = ({ title, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#087540',
    padding: moderateScale(15),
    borderRadius: moderateScale(5),
    width: '50%',
  },
  text: {
    color: '#FFFFFF',
    fontSize: moderateScale(16),
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
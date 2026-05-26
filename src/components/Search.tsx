import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale} from '../theme/metrics';

type SearchProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

const Search: React.FC<SearchProps> = ({
  value,
  onChangeText,
  placeholder = 'Search...',
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>
          <Text style={styles.clear}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(10),
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  icon: {
    fontSize: moderateScale(18),
    color: '#6B7280',
    marginRight: moderateScale(8),
  },
  input: {
    flex: 1,
    fontSize: moderateScale(15),
    color: '#111827',
    padding: 0,
  },
  clear: {
    fontSize: moderateScale(14),
    color: '#9CA3AF',
    marginLeft: moderateScale(8),
  },
});

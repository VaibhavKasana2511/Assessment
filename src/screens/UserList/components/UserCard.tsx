import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { User } from '../../../types/User';
import {moderateScale} from '../../../theme/metrics';

type UserCardProps = {
  user: User;
  onPress: () => void;
};

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

const UserCard: React.FC<UserCardProps> = ({user, onPress}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {user.name}
        </Text>
        <Text style={styles.email} numberOfLines={1}>
          {user.email}
        </Text>
        <View style={styles.separator} />
        <View style={styles.companyBlock}>
          <Text style={styles.companyLabel}>Company</Text>
          <Text style={styles.companyName} numberOfLines={1}>
            {user.company.name}
          </Text>
          <Text style={styles.companyLine} numberOfLines={2}>
            {user.company.catchPhrase}
          </Text>
          <Text style={styles.companyLine} numberOfLines={2}>
            {user.company.bs}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default UserCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(16),
    padding: moderateScale(20),
    marginBottom: moderateScale(16),
    minHeight: moderateScale(120),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    width: moderateScale(64),
    height: moderateScale(64),
    borderRadius: moderateScale(32),
    backgroundColor: '#087540',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(14),
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: moderateScale(20),
    fontWeight: '700',
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    gap: moderateScale(6),
    width: '100%',
  },
  name: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: '#111827',
  },
  email: {
    fontSize: moderateScale(14),
    color: '#4B5563',
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: moderateScale(8),
  },
  companyBlock: {
    gap: moderateScale(4),
  },
  companyLabel: {
    fontSize: moderateScale(12),
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  companyName: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: '#111827',
  },
  companyLine: {
    fontSize: moderateScale(13),
    color: '#6B7280',
  },
});

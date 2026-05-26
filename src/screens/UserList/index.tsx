import React, {useCallback} from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from 'react-native';
import {styles} from './styles';
import useUserList from './hooks/useUserList';
import { User } from '../../types/User';
import Search from '../../components/Search';
import UserCard from './components/UserCard';
import Button from '../../components/Button';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';

const UserList = ({navigation}: {navigation: NativeStackNavigationProp<RootStackParamList>}) => {
  const {
    users,
    loading,
    loadingMore,
    error,
    searchQuery,
    setSearchQuery,
    loadMore,
    retry,
    refresh,
    isSearching,
  } = useUserList();

  const renderItem = useCallback(
    ({item}: {item: User}) => <UserCard user={item} onPress={() => navigation.navigate('UserDetail', {user: item})} />,
    [],
  );

  const renderFooter = () => {
    if (!loadingMore) {
      return null;
    }
    return (
      <View style={styles.footer}>
        <View style={styles.footerInner}>
          <ActivityIndicator size="large" color="#087540" />
          <Text style={styles.footerText}>Loading more...</Text>
        </View>
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading) {
      return null;
    }
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No users found</Text>
        <Text style={styles.emptySubtitle}>
          {isSearching
            ? 'Try a different search term'
            : 'Pull down to refresh'}
        </Text>
      </View>
    );
  };

  if (loading && users.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#087540" />
        <Text style={styles.loadingText}>Loading users...</Text>
      </View>
    );
  }

  if (error && users.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>Unable to load users</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <Button title="Try Again" onPress={retry} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <Search
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by name..."
        />
      </View>

      {error ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>{error}</Text>
          <Text style={styles.retryLink} onPress={retry}>
            Retry
          </Text>
        </View>
      ) : null}

      <FlatList
        data={users}
        renderItem={renderItem}
        keyExtractor={(item: User) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={loading && !loadingMore}
            onRefresh={refresh}
            colors={['#087540']}
            tintColor="#087540"
          />
        }
      />
    </View>
  );
};

export default UserList;

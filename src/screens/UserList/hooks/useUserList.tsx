import {useCallback, useEffect, useMemo, useState} from 'react';
import { User } from '../../../types/User';

const PAGE_SIZE = 5;
const USERS_API = 'https://jsonplaceholder.typicode.com/users';

const useUserList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchUsers = useCallback(async (pageNum: number, append = false) => {
    try {
      if (pageNum === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);

      const response = await fetch(
        `${USERS_API}?_page=${pageNum}&_limit=${PAGE_SIZE}`,
      );

      if (!response.ok) {
        throw new Error(`Failed to load users (${response.status})`);
      }

      const data: User[] = await response.json();
      setHasMore(data.length === PAGE_SIZE);
      setUsers(prev => (append ? [...prev, ...data] : data));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.',
      );
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers(page, page > 1);
  }, [page, fetchUsers]);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return users;
    }
    return users.filter(user => user.name.toLowerCase().includes(query));
  }, [users, searchQuery]);

  const loadMore = useCallback(() => {
    if (loading || loadingMore || !hasMore || searchQuery.trim().length > 0) {
      return;
    }
    setPage(prev => prev + 1);
  }, [loading, loadingMore, hasMore, searchQuery]);

  const retry = useCallback(() => {
    if (page === 1) {
      fetchUsers(1, false);
    } else {
      fetchUsers(page, true);
    }
  }, [page, fetchUsers]);

  const refresh = useCallback(() => {
    setPage(1);
    setUsers([]);
    setHasMore(true);
    fetchUsers(1, false);
  }, [fetchUsers]);

  return {
    users: filteredUsers,
    loading,
    loadingMore,
    error,
    searchQuery,
    setSearchQuery,
    loadMore,
    retry,
    refresh,
    isSearching: searchQuery.trim().length > 0,
  };
};

export default useUserList;

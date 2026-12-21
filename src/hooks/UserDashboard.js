import { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchUsers } from '../api/userApi';

const FAVORITES_KEY = 'dashboard_favorite_users';

export const useUserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('cards');
  const [selectedUser, setSelectedUser] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const initialFilters = {
    search: '',
    gender: 'all',
    country: 'all',
    ageRange: 'all',
    sortOrder: 'default',
  };

  const [draftFilters, setDraftFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchUsers(100);
      setUsers(data);
      setCurrentPage(1);
    } catch (err) {
      setError(err.message || 'Произошла ошибка');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const countries = useMemo(() => {
    const unique = new Set(users.map((u) => u.location.country));
    return Array.from(unique).sort();
  }, [users]);

  const filteredUsers = useMemo(() => {
    let result = users;

    if (activeTab === 'favorites') {
      result = result.filter((u) => favorites.includes(u.id));
    }

    if (appliedFilters.search.trim()) {
      const q = appliedFilters.search.toLowerCase().trim();
      result = result.filter((u) => {
        const fullName = `${u.name.first} ${u.name.last}`.toLowerCase();
        return fullName.includes(q) || u.email.toLowerCase().includes(q);
      });
    }

    if (appliedFilters.gender !== 'all') {
      result = result.filter((u) => u.gender === appliedFilters.gender);
    }

    if (appliedFilters.country !== 'all') {
      result = result.filter((u) => u.location.country === appliedFilters.country);
    }

    if (appliedFilters.ageRange !== 'all') {
      result = result.filter((u) => {
        const age = u.dob.age;
        if (appliedFilters.ageRange === '18-30') return age >= 18 && age <= 30;
        if (appliedFilters.ageRange === '31-45') return age >= 31 && age <= 45;
        if (appliedFilters.ageRange === '46+') return age >= 46;
        return true;
      });
    }

    if (appliedFilters.sortOrder !== 'default') {
      result = [...result].sort((a, b) =>
        appliedFilters.sortOrder === 'age-asc'
          ? a.dob.age - b.dob.age
          : b.dob.age - a.dob.age
      );
    }

    return result;
  }, [users, activeTab, favorites, appliedFilters]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / itemsPerPage));

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage, itemsPerPage]);

  const applyFilters = () => {
    setAppliedFilters(draftFilters);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setDraftFilters(initialFilters);
    setAppliedFilters(initialFilters);
    setCurrentPage(1);
  };

  const toggleFavorite = (userId) => {
    setFavorites((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const updateUserLocal = (updatedUser) => {
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    setSelectedUser(updatedUser);
  };

  return {
    users: paginatedUsers,
    totalFound: filteredUsers.length,
    isLoading,
    error,
    reloadUsers: loadUsers,
    activeTab,
    setActiveTab: (tab) => {
      setActiveTab(tab);
      setCurrentPage(1);
    },
    viewMode,
    setViewMode,
    selectedUser,
    setSelectedUser,
    favorites,
    toggleFavorite,
    updateUserLocal,
    draftFilters,
    setDraftFilters,
    applyFilters,
    resetFilters,
    countries,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    setItemsPerPage: (count) => {
      setItemsPerPage(count);
      setCurrentPage(1);
    },
  };
};

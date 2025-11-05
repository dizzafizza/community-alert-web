import { useAuthStore } from '../stores/authStore';

export const useAuth = () => {
  const { isAuthenticated, currentUser, login, logout, isLoading, errorMessage } = useAuthStore();

  return {
    isAuthenticated,
    currentUser,
    login,
    logout,
    isLoading,
    errorMessage,
  };
};


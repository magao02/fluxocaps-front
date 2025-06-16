import { useEffect } from 'react';
import { useAuthStore } from '@/stores/auth-store';

export function useAuthUser() {
  const user = useAuthStore.getState().user;
  const isAuthenticated = useAuthStore.getState().isAuthenticated;
  const loading = useAuthStore.getState().loading;
  const setUser = useAuthStore.getState().setUser;
  const setLoading = useAuthStore.getState().setLoading;
  const setError = useAuthStore.getState().setError;

  useEffect(() => {
    
    if (isAuthenticated || loading || user) return;

    setLoading(true);
    fetch('/api/me', { credentials: 'include' })
      .then(async (res) => {
        
        if (res.ok) {
          const user = await res.json();
          setUser(user);
        } else {
          setError('Não autenticado');
        }
      })
      .catch(() => setError('Erro ao buscar usuário'));
    // eslint-disable-next-line
  }, []);
}
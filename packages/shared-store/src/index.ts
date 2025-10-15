import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface AppState {
  count: number;
  user: {
    id?: string;
    name?: string;
    email?: string;
  } | null;
  theme: 'light' | 'dark' | 'auto';
  notifications: Array<{
    id: string;
    message: string;
    type: 'success' | 'error' | 'warning' | 'info';
    timestamp: number;
  }>;
}

interface AppActions {
  // Counter actions
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setCount: (count: number) => void;
  
  // User actions
  setUser: (user: AppState['user']) => void;
  clearUser: () => void;
  
  // Theme actions
  setTheme: (theme: AppState['theme']) => void;
  
  // Notification actions
  addNotification: (message: string, type: AppState['notifications'][0]['type']) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

type AppStore = AppState & AppActions;

export const useAppStore = create<AppStore>()(
  devtools(
    (set) => ({
      // Initial state
      count: 0,
      user: null,
      theme: 'auto',
      notifications: [],

      // Counter actions
      increment: () => set((state) => ({ count: state.count + 1 }), false, 'increment'),
      decrement: () => set((state) => ({ count: state.count - 1 }), false, 'decrement'),
      reset: () => set({ count: 0 }, false, 'reset'),
      setCount: (count) => set({ count }, false, 'setCount'),

      // User actions
      setUser: (user) => set({ user }, false, 'setUser'),
      clearUser: () => set({ user: null }, false, 'clearUser'),

      // Theme actions
      setTheme: (theme) => set({ theme }, false, 'setTheme'),

      // Notification actions
      addNotification: (message, type) => {
        const notification = {
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          message,
          type,
          timestamp: Date.now(),
        };
        set(
          (state) => ({ notifications: [...state.notifications, notification] }),
          false,
          'addNotification'
        );
      },
      removeNotification: (id) =>
        set(
          (state) => ({ notifications: state.notifications.filter((n) => n.id !== id) }),
          false,
          'removeNotification'
        ),
      clearNotifications: () => set({ notifications: [] }, false, 'clearNotifications'),
    }),
    {
      name: 'vtx5-store',
    }
  )
);

// Selector hooks for better performance
export const useCount = () => useAppStore((state) => state.count);
export const useUser = () => useAppStore((state) => state.user);
export const useTheme = () => useAppStore((state) => state.theme);
export const useNotifications = () => useAppStore((state) => state.notifications);

// Action hooks
export const useCountActions = () =>
  useAppStore((state) => ({
    increment: state.increment,
    decrement: state.decrement,
    reset: state.reset,
    setCount: state.setCount,
  }));

export const useUserActions = () =>
  useAppStore((state) => ({
    setUser: state.setUser,
    clearUser: state.clearUser,
  }));

export const useThemeActions = () =>
  useAppStore((state) => ({
    setTheme: state.setTheme,
  }));

export const useNotificationActions = () =>
  useAppStore((state) => ({
    addNotification: state.addNotification,
    removeNotification: state.removeNotification,
    clearNotifications: state.clearNotifications,
  }));
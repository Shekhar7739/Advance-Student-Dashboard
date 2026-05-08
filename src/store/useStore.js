import { create } from 'zustand';

/**
 * Global application store using Zustand.
 * Manages sidebar state, theme, and notification count.
 */
const useStore = create((set) => ({
  // Sidebar state
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  // Theme state (dark is default)
  isDarkMode: true,
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

  // Active page tracking
  activePage: 'dashboard',
  setActivePage: (page) => set({ activePage: page }),

  // Notification count
  unreadNotifications: 3,
  markNotificationsRead: () => set({ unreadNotifications: 0 }),

  // AI Assistant visibility
  showAiAssistant: false,
  toggleAiAssistant: () => set((state) => ({ showAiAssistant: !state.showAiAssistant })),

  // Search
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
}));

export default useStore;

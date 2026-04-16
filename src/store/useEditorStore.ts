import { create } from 'zustand';
import { EditorTab, ThemeMode } from '../types';

interface EditorState {
  tabs: EditorTab[];
  activeTabId: string | null;
  theme: ThemeMode;
  addTab: (tab: EditorTab) => void;
  removeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  setTheme: (theme: ThemeMode) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  tabs: [],
  activeTabId: null,
  theme: 'dark',
  addTab: (tab) => set((state) => ({
    tabs: state.tabs.find(t => t.id === tab.id) ? state.tabs : [...state.tabs, tab],
    activeTabId: tab.id,
  })),
  removeTab: (id) => set((state) => {
    const newTabs = state.tabs.filter((t) => t.id !== id);
    return {
      tabs: newTabs,
      activeTabId: state.activeTabId === id ? (newTabs.length > 0 ? newTabs[newTabs.length - 1].id : null) : state.activeTabId,
    };
  }),
  setActiveTab: (id) => set({ activeTabId: id }),
  setTheme: (theme) => set({ theme }),
}));

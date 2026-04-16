import { create } from 'zustand';
import { Plugin } from '../types';

interface PluginState {
  plugins: Plugin[];
  addPlugin: (plugin: Plugin) => void;
  togglePlugin: (id: string, enabled: boolean) => void;
}

export const usePluginStore = create<PluginState>((set) => ({
  plugins: [],
  addPlugin: (plugin) => set((state) => ({
    plugins: [...state.plugins, plugin],
  })),
  togglePlugin: (id, enabled) => set((state) => ({
    plugins: state.plugins.map((p) => p.id === id ? { ...p, enabled } : p),
  })),
}));

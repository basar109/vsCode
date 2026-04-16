import { useEditorStore } from '../store/useEditorStore';

export class ThemeService {
  static getTheme() {
    return useEditorStore.getState().theme;
  }

  static toggleTheme() {
    const current = useEditorStore.getState().theme;
    useEditorStore.getState().setTheme(current === 'dark' ? 'light' : 'dark');
  }

  static getStyles(theme: 'light' | 'dark') {
    return {
      backgroundColor: theme === 'dark' ? '#1e1e1e' : '#ffffff',
      textColor: theme === 'dark' ? '#ffffff' : '#000000',
      borderColor: theme === 'dark' ? '#333' : '#ddd',
      sidebarColor: theme === 'dark' ? '#252526' : '#f3f3f3',
    };
  }
}

export interface FileNode {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'directory';
  content?: string;
  children?: FileNode[];
  parentId?: string;
}

export interface Project {
  id: string;
  name: string;
  rootPath: string;
  type: 'local' | 'github' | 'gitlab';
}

export interface EditorTab {
  id: string;
  fileId: string;
  name: string;
  isDirty: boolean;
}

export interface Plugin {
  id: string;
  name: string;
  version: string;
  description: string;
  enabled: boolean;
  wasmPath?: string;
  wasmBinary?: string; // base64 for small plugins
}

export type ThemeMode = 'light' | 'dark';

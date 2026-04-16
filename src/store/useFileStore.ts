import { create } from 'zustand';
import { FileNode } from '../types';

interface FileState {
  files: FileNode[];
  rootPath: string;
  setFiles: (files: FileNode[]) => void;
  updateFileContent: (id: string, content: string) => void;
  addFile: (file: FileNode) => void;
  deleteFile: (id: string) => void;
}

export const useFileStore = create<FileState>((set) => ({
  files: [],
  rootPath: '',
  setFiles: (files) => set({ files }),
  updateFileContent: (id, content) => set((state) => ({
    files: updateNodeContent(state.files, id, content),
  })),
  addFile: (file) => set((state) => ({
    files: [...state.files, file],
  })),
  deleteFile: (id) => set((state) => ({
    files: state.files.filter((f) => f.id !== id),
  })),
}));

function updateNodeContent(nodes: FileNode[], id: string, content: string): FileNode[] {
  return nodes.map((node) => {
    if (node.id === id) {
      return { ...node, content };
    }
    if (node.children) {
      return { ...node, children: updateNodeContent(node.children, id, content) };
    }
    return node;
  });
}

import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { FileTree } from '../components/explorer/FileTree';
import { CodeEditor } from '../components/editor/CodeEditor';
import { TerminalView } from '../components/common/TerminalView';
import { DebuggerPanel } from '../components/editor/DebuggerPanel';
import { useFileStore } from '../store/useFileStore';
import { useEditorStore } from '../store/useEditorStore';
import { ThemeService } from '../services/ThemeService';
import { Menu, X, Moon, Sun } from 'lucide-react-native';

export const MainScreen: React.FC = () => {
  const [isExplorerOpen, setIsExplorerOpen] = useState(true);
  const [isDebuggerOpen, setIsDebuggerOpen] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const files = useFileStore((state) => state.files);
  const { tabs, activeTabId, addTab, setActiveTab, theme, setTheme } = useEditorStore();

  const themeStyles = ThemeService.getStyles(theme);
  const activeTab = tabs.find(t => t.id === activeTabId);
  const activeFile = activeTab ? findFileById(files, activeTab.fileId) : null;

  const handleFilePress = (file: any) => {
    addTab({
      id: file.id,
      fileId: file.id,
      name: file.name,
      isDirty: false,
    });
    if (Dimensions.get('window').width < 600) {
      setIsExplorerOpen(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeStyles.backgroundColor }]}>
      <View style={[styles.header, { borderBottomColor: themeStyles.borderColor }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => setIsExplorerOpen(!isExplorerOpen)} accessibilityLabel="Toggle Explorer">
            {isExplorerOpen ? <X color={themeStyles.textColor} /> : <Menu color={themeStyles.textColor} />}
          </TouchableOpacity>
          <Text style={[styles.title, { color: themeStyles.textColor }]}>Mobile Code Editor</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            style={{ marginRight: 15 }}
            accessibilityLabel="Toggle Theme"
          >
            {theme === 'dark' ? <Sun color="#fff" size={20} /> : <Moon color="#000" size={20} />}
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsDebuggerOpen(!isDebuggerOpen)} accessibilityLabel="Toggle Debugger">
            <Text style={{ color: isDebuggerOpen ? '#007acc' : themeStyles.textColor }}>Debug</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.content}>
        {isExplorerOpen && (
          <View style={[styles.sidebar, { backgroundColor: themeStyles.sidebarColor, borderRightColor: themeStyles.borderColor }]}>
            <FileTree nodes={files} onFilePress={handleFilePress} />
          </View>
        )}

        <View style={styles.editorContainer}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <View style={{ flex: 1 }}>
              {activeFile ? (
                <CodeEditor
                  fileId={activeFile.id}
                  content={activeFile.content || ''}
                  language={getFileLanguage(activeFile.name)}
                />
              ) : (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>Select a file to start editing</Text>
                </View>
              )}
            </View>
            {isDebuggerOpen && <DebuggerPanel />}
          </View>

          <TerminalView
            logs={logs}
            onClear={() => setLogs([])}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

function findFileById(nodes: any[], id: string): any {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findFileById(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

function getFileLanguage(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase();
  switch (ext) {
    case 'js': return 'javascript';
    case 'ts': return 'typescript';
    case 'py': return 'python';
    case 'html': return 'html';
    case 'cpp': return 'cpp';
    case 'java': return 'java';
    default: return 'javascript';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e1e',
  },
  header: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 250,
    backgroundColor: '#252526',
    borderRightWidth: 1,
    borderRightColor: '#333',
  },
  editorContainer: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
  },
});

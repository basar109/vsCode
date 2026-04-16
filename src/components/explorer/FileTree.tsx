import React from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { FileNode } from '../../types';
import { Folder, File, ChevronRight, ChevronDown } from 'lucide-react-native';

interface FileTreeProps {
  nodes: FileNode[];
  onFilePress: (file: FileNode) => void;
  level?: number;
}

const FileTreeItem: React.FC<{ node: FileNode; onFilePress: (file: FileNode) => void; level: number }> = ({ node, onFilePress, level }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handlePress = () => {
    if (node.type === 'directory') {
      setIsOpen(!isOpen);
    } else {
      onFilePress(node);
    }
  };

  return (
    <View>
      <TouchableOpacity onPress={handlePress} style={[styles.item, { paddingLeft: level * 16 }]}>
        {node.type === 'directory' ? (
          isOpen ? <ChevronDown size={16} color="#ccc" /> : <ChevronRight size={16} color="#ccc" />
        ) : (
          <View style={{ width: 16 }} />
        )}
        {node.type === 'directory' ? (
          <Folder size={18} color="#f0ad4e" style={styles.icon} />
        ) : (
          <File size={18} color="#5bc0de" style={styles.icon} />
        )}
        <Text style={styles.text}>{node.name}</Text>
      </TouchableOpacity>
      {node.type === 'directory' && isOpen && node.children && (
        <FileTree nodes={node.children} onFilePress={onFilePress} level={level + 1} />
      )}
    </View>
  );
};

export const FileTree: React.FC<FileTreeProps> = ({ nodes, onFilePress, level = 0 }) => {
  return (
    <View>
      {nodes.map(node => (
        <FileTreeItem key={node.id} node={node} onFilePress={onFilePress} level={level} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  icon: {
    marginHorizontal: 8,
  },
  text: {
    color: '#ccc',
    fontSize: 14,
  },
});

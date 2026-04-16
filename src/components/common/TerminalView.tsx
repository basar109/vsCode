import React from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { XCircle } from 'lucide-react-native';

interface TerminalViewProps {
  logs: string[];
  onClear: () => void;
}

export const TerminalView: React.FC<TerminalViewProps> = ({ logs, onClear }) => {
  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <Text style={styles.title}>Terminal</Text>
        <TouchableOpacity onPress={onClear}>
          <XCircle size={16} color="#888" />
        </TouchableOpacity>
      </View>
      <FlatList
        data={logs}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.logText}>{item}</Text>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 200,
    backgroundColor: '#1e1e1e',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#252526',
  },
  title: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  listContent: {
    padding: 10,
  },
  logText: {
    color: '#ccc',
    fontFamily: 'monospace',
    fontSize: 12,
    marginBottom: 2,
  },
});

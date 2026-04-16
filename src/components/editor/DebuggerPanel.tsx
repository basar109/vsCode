import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Play, StepForward, Square, Circle } from 'lucide-react-native';

export const DebuggerPanel: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.button}>
          <Play size={18} color="#4caf50" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <StepForward size={18} color="#2196f3" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Square size={18} color="#f44336" />
        </TouchableOpacity>
      </View>
      <View style={styles.watchList}>
        <Text style={styles.title}>Variables</Text>
        <View style={styles.variableRow}>
          <Text style={styles.varName}>x</Text>
          <Text style={styles.varValue}>42</Text>
        </View>
        <View style={styles.variableRow}>
          <Text style={styles.varName}>status</Text>
          <Text style={styles.varValue}>"running"</Text>
        </View>
      </View>
      <View style={styles.breakpoints}>
        <Text style={styles.title}>Breakpoints</Text>
        <View style={styles.breakpointRow}>
          <Circle size={10} color="#f44336" fill="#f44336" />
          <Text style={styles.breakpointText}>main.ts: 5</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 200,
    backgroundColor: '#252526',
    borderLeftWidth: 1,
    borderLeftColor: '#333',
    padding: 10,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  button: {
    padding: 5,
  },
  title: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  watchList: {
    marginBottom: 20,
  },
  variableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  varName: {
    color: '#9cdcfe',
    fontSize: 12,
  },
  varValue: {
    color: '#ce9178',
    fontSize: 12,
  },
  breakpoints: {},
  breakpointRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  breakpointText: {
    color: '#ccc',
    fontSize: 12,
    marginLeft: 8,
  },
});

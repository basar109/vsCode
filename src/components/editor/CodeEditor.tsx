import React, { useRef, useEffect } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import { useEditorStore } from '../../store/useEditorStore';
import { useFileStore } from '../../store/useFileStore';

interface CodeEditorProps {
  fileId: string;
  content: string;
  language: string;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ fileId, content, language }) => {
  const webViewRef = useRef<WebView>(null);
  const updateFileContent = useFileStore((state) => state.updateFileContent);

  useEffect(() => {
    if (webViewRef.current) {
        const script = `
            window.editor.setContent(${JSON.stringify(content)});
            window.editor.setLanguage(${JSON.stringify(language)});
        `;
        webViewRef.current.injectJavaScript(script);
    }
  }, [fileId]);

  const onMessage = (event: any) => {
    const data = JSON.parse(event.nativeEvent.data);
    if (data.type === 'change') {
      updateFileContent(fileId, data.content);
    }
  };

  const source = Platform.OS === 'android'
    ? { uri: 'file:///android_asset/editor/index.html' }
    : require('../../core/editor/dist/index.html');

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={source}
        onMessage={onMessage}
        originWhitelist={['*']}
        allowFileAccess={true}
        domStorageEnabled={true}
        javaScriptEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

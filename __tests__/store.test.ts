import { useFileStore } from '../src/store/useFileStore';
import { useEditorStore } from '../src/store/useEditorStore';

describe('Stores', () => {
  it('should add a file and update its content', () => {
    const { addFile, updateFileContent, files } = useFileStore.getState();
    const file = { id: '1', name: 'test.js', path: '/test.js', type: 'file' as const, content: 'orig' };
    addFile(file);
    expect(useFileStore.getState().files).toContainEqual(file);

    updateFileContent('1', 'updated');
    expect(useFileStore.getState().files[0].content).toBe('updated');
  });

  it('should add and activate a tab', () => {
    const { addTab } = useEditorStore.getState();
    const tab = { id: '1', fileId: '1', name: 'test.js', isDirty: false };
    addTab(tab);
    expect(useEditorStore.getState().tabs).toContainEqual(tab);
    expect(useEditorStore.getState().activeTabId).toBe('1');
  });
});

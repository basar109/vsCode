import RNFS from 'react-native-fs';
import { FileNode } from '../types';

export class FileSystemService {
  static async listFiles(path: string): Promise<FileNode[]> {
    const items = await RNFS.readDir(path);
    return items.map(item => ({
      id: item.path,
      name: item.name,
      path: item.path,
      type: item.isDirectory() ? 'directory' : 'file',
      // children will be loaded on demand if needed or recursive
    }));
  }

  static async readFile(path: string): Promise<string> {
    return await RNFS.readFile(path, 'utf8');
  }

  static async writeFile(path: string, content: string): Promise<void> {
    await RNFS.writeFile(path, content, 'utf8');
  }

  static async createDirectory(path: string): Promise<void> {
    await RNFS.mkdir(path);
  }

  static async deleteItem(path: string): Promise<void> {
    await RNFS.unlink(path);
  }

  static async exists(path: string): Promise<boolean> {
    return await RNFS.exists(path);
  }
}

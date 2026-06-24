import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { indexedDBStorage } from '@/utils/indexedDBStorage';

/**
 * 文件类型
 */
export type FileType = 'item' | 'display';

/**
 * 虚拟文件接口
 */
export interface VirtualFile {
  id: string;        // 文件唯一标识
  name: string;      // 文件名
  type: FileType;    // 文件类型
  content: string;   // 文件内容
  path: string;      // 逻辑路径 例如 "core/quest/example.yml"
}

/**
 * 虚拟文件夹接口
 */
export interface VirtualFolder {
  id: string;        // 文件夹唯一标识
  name: string;      // 文件夹名
  path: string;      // 父路径 例如 "core" 或 ""
  type: FileType;    // 文件类型
}

/**
 * 项目状态接口
 */
interface ProjectState {
  // 状态
  itemFiles: Record<string, VirtualFile>;              // 物品文件集合
  itemFolders: Record<string, VirtualFolder>;          // 物品文件夹集合
  displayFiles: Record<string, VirtualFile>;           // 展示方案文件集合
  displayFolders: Record<string, VirtualFolder>;       // 展示方案文件夹集合
  activeFileId: string | null;                          // 当前激活的文件 ID
  activeFileType: FileType | null;                      // 当前激活的文件类型

  // 文件操作
  createFile: (name: string, type: FileType, path: string, initialContent?: string) => { success: boolean; message?: string };
  deleteFile: (id: string, type: FileType) => void;
  updateFileContent: (id: string, type: FileType, content: string) => void;
  renameFile: (id: string, type: FileType, newName: string) => void;
  moveFile: (id: string, type: FileType, newPath: string) => { success: boolean; message?: string };

  // 文件夹操作
  createFolder: (name: string, path: string, type: FileType) => void;
  deleteFolder: (id: string, type: FileType) => void;
  renameFolder: (id: string, type: FileType, newName: string) => void;
  moveFolder: (id: string, type: FileType, newPath: string) => { success: boolean; message?: string };

  // 其他操作
  setActiveFile: (id: string | null, type?: FileType) => void;
  importFiles: (files: VirtualFile[]) => void;
}

/**
 * 项目 Store
 * 管理虚拟文件系统和文件状态
 * 使用 IndexedDB 持久化
 */

// IndexedDB 保存队列
let saveTimer: number | null = null;
let pendingSaveData: ProjectState | null = null;
let isSaving = false;

/**
 * 自动保存到 IndexedDB（带防抖和队列）
 * 使用 requestIdleCallback 在浏览器空闲时保存，避免阻塞主线程
 */
const autoSaveToIndexedDB = (state: ProjectState) => {
  // 保存最新的待保存数据
  pendingSaveData = state;

  // 清除旧的定时器
  if (saveTimer) clearTimeout(saveTimer);

  // 1000ms 防抖
  saveTimer = window.setTimeout(() => {
    // 如果正在保存，跳过（等待下次触发）
    if (isSaving || !pendingSaveData) return;

    const dataToSave = pendingSaveData;
    pendingSaveData = null;
    isSaving = true;

    // 使用 requestIdleCallback 在空闲时保存
    const saveTask = async () => {
      try {
        await indexedDBStorage.saveProject({
          itemFiles: dataToSave.itemFiles,
          displayFiles: dataToSave.displayFiles,
          itemFolders: dataToSave.itemFolders,
          displayFolders: dataToSave.displayFolders,
          activeFile: dataToSave.activeFileId
        });
        // console.log('[useProjectStore] 自动保存到 IndexedDB 成功');
      } catch (error) {
        console.error('[useProjectStore] 自动保存到 IndexedDB 失败:', error);
      } finally {
        isSaving = false;
        // 如果在保存期间又有新数据，再次触发保存
        if (pendingSaveData) {
          autoSaveToIndexedDB(pendingSaveData);
        }
      }
    };

    // 优先使用 requestIdleCallback，如果不支持则直接执行
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => saveTask());
    } else {
      saveTask();
    }

    saveTimer = null;
  }, 1000);
};

export const useProjectStore = create<ProjectState>()((set, get) => ({
  // 初始状态
  itemFiles: {},
  itemFolders: {},
  displayFiles: {},
  displayFolders: {},
  activeFileId: null,
  activeFileType: null,

  /**
   * 创建新文件
   * @param name 文件名
   * @param type 文件类型
   * @param path 文件路径
   * @param initialContent 初始内容
   * @returns 创建结果
   */
  createFile: (name, type, path, initialContent = '') => {
    const state = get();
    const files = type === 'item' ? state.itemFiles : type === 'display' ? state.displayFiles : state.groupFiles;

    // Check if file exists
    const exists = Object.values(files).some(f => f.name === name && f.path === path);
    if (exists) {
        return { success: false, message: `File '${name}' already exists in '${path || 'root'}'` };
    }

    set((state) => {
        const id = uuidv4();
        const newFile = { id, name, type, path, content: initialContent };

        let newState;
        if (type === 'item') {
          newState = {
              itemFiles: { ...state.itemFiles, [id]: newFile },
              activeFileId: id,
              activeFileType: type
          };
        } else {
          newState = {
              displayFiles: { ...state.displayFiles, [id]: newFile },
              activeFileId: id,
              activeFileType: type
          };
        }
        autoSaveToIndexedDB({ ...state, ...newState });
        return newState;
    });
    return { success: true };
  },

  /**
   * 删除文件
   * @param id 文件 ID
   * @param type 文件类型
   */
  deleteFile: (id, type) => set((state) => {
    let newState;
    if (type === 'item') {
      const newFiles = { ...state.itemFiles };
      delete newFiles[id];
      newState = {
        itemFiles: newFiles,
        activeFileId: state.activeFileId === id ? null : state.activeFileId,
        activeFileType: state.activeFileId === id ? null : state.activeFileType
      };
    } else {
      const newFiles = { ...state.displayFiles };
      delete newFiles[id];
      newState = {
        displayFiles: newFiles,
        activeFileId: state.activeFileId === id ? null : state.activeFileId,
        activeFileType: state.activeFileId === id ? null : state.activeFileType
      };
    }
    autoSaveToIndexedDB({ ...state, ...newState });
    return newState;
  }),

  /**
   * 更新文件内容
   * @param id 文件 ID
   * @param type 文件类型
   * @param content 新的文件内容
   */
  updateFileContent: (id, type, content) => set((state) => {
    let newState;
    if (type === 'item') {
      newState = {
        itemFiles: {
          ...state.itemFiles,
          [id]: { ...state.itemFiles[id], content }
        }
      };
    } else {
      newState = {
        displayFiles: {
          ...state.displayFiles,
          [id]: { ...state.displayFiles[id], content }
        }
      };
    }
    autoSaveToIndexedDB({ ...state, ...newState });
    return newState;
  }),

  /**
   * 重命名文件
   * @param id 文件 ID
   * @param type 文件类型
   * @param newName 新文件名
   */
  renameFile: (id, type, newName) => set((state) => {
    let newState;
    if (type === 'item') {
      newState = {
        itemFiles: {
          ...state.itemFiles,
          [id]: { ...state.itemFiles[id], name: newName }
        }
      };
    } else {
      newState = {
        displayFiles: {
          ...state.displayFiles,
          [id]: { ...state.displayFiles[id], name: newName }
        }
      };
    }
    autoSaveToIndexedDB({ ...state, ...newState });
    return newState;
  }),

  /**
   * 移动文件到新路径
   * @param id 文件 ID
   * @param type 文件类型
   * @param newPath 新的路径
   * @returns 移动结果
   */
  moveFile: (id, type, newPath) => {
    const state = get();
    const files = type === 'item' ? state.itemFiles : state.displayFiles;
    const file = files[id];

    if (!file) return { success: false, message: 'File not found' };

    // Normalize paths (remove trailing slashes)
    const normalizedNewPath = newPath.replace(/\/+$/, '');
    const normalizedCurrentPath = file.path.replace(/\/+$/, '');

    if (normalizedCurrentPath === normalizedNewPath) {
        return { success: false, message: `File is already in '${normalizedNewPath || 'root'}'` };
    }

    // Check if file with same name exists in destination
    const exists = Object.values(files).some(f => f.id !== id && f.name === file.name && f.path === normalizedNewPath);
    if (exists) {
        return { success: false, message: `File '${file.name}' already exists in '${normalizedNewPath || 'root'}'` };
    }

    set((state) => {
      let newState;
      if (type === 'item') {
        newState = {
            itemFiles: {
                ...state.itemFiles,
                [id]: { ...state.itemFiles[id], path: normalizedNewPath }
            }
        };
      } else {
        newState = {
            displayFiles: {
                ...state.displayFiles,
                [id]: { ...state.displayFiles[id], path: normalizedNewPath }
            }
        };
      }
      autoSaveToIndexedDB({ ...state, ...newState });
      return newState;
    });
    return { success: true };
  },

  /**
   * 创建新文件夹
   * @param name 文件夹名
   * @param path 父路径
   * @param type 文件类型
   */
  createFolder: (name, path, type) => set((state) => {
    const id = uuidv4();
    const newFolder = { id, name, path, type };
    let newState;

    if (type === 'item') {
      newState = {
        itemFolders: { ...state.itemFolders, [id]: newFolder }
      };
    } else {
      newState = {
        displayFolders: { ...state.displayFolders, [id]: newFolder }
      };
    }
    autoSaveToIndexedDB({ ...state, ...newState });
    return newState;
  }),

  /**
   * 删除文件夹
   * @param id 文件夹 ID
   * @param type 文件类型
   */
  deleteFolder: (id, type) => set((state) => {
    let newState;
    if (type === 'item') {
      const newFolders = { ...state.itemFolders };
      delete newFolders[id];
      newState = { itemFolders: newFolders };
    } else {
      const newFolders = { ...state.displayFolders };
      delete newFolders[id];
      newState = { displayFolders: newFolders };
    }
    autoSaveToIndexedDB({ ...state, ...newState });
    return newState;
  }),

  /**
   * 重命名文件夹
   * @param id 文件夹 ID
   * @param type 文件类型
   * @param newName 新文件夹名
   */
  renameFolder: (id, type, newName) => set((state) => {
    const folders =
      type === 'item'
        ? state.itemFolders
        : type === 'display'
        ? state.displayFolders
        : state.groupFolders;
    const folder = folders[id];
    if (!folder) return state;

    const oldPath = folder.path ? `${folder.path}/${folder.name}` : folder.name;
    const newPath = folder.path ? `${folder.path}/${newName}` : newName;
    let newState;

    if (type === 'item') {
        const newFolders = { ...state.itemFolders, [id]: { ...folder, name: newName } };
        const newFiles = { ...state.itemFiles };

        Object.values(newFiles).forEach(file => {
            if (file.path === oldPath) {
                newFiles[file.id] = { ...file, path: newPath };
            } else if (file.path.startsWith(oldPath + '/')) {
                newFiles[file.id] = { ...file, path: file.path.replace(oldPath, newPath) };
            }
        });

        Object.values(newFolders).forEach(f => {
            if (f.id === id) return;
            if (f.path === oldPath) {
                newFolders[f.id] = { ...f, path: newPath };
            } else if (f.path.startsWith(oldPath + '/')) {
                newFolders[f.id] = { ...f, path: f.path.replace(oldPath, newPath) };
            }
        });
        newState = { itemFiles: newFiles, itemFolders: newFolders };
    } else if (type === 'display') {
        const newFolders = { ...state.displayFolders, [id]: { ...folder, name: newName } };
        const newFiles = { ...state.displayFiles };

        Object.values(newFiles).forEach(file => {
            if (file.path === oldPath) {
                newFiles[file.id] = { ...file, path: newPath };
            } else if (file.path.startsWith(oldPath + '/')) {
                newFiles[file.id] = { ...file, path: file.path.replace(oldPath, newPath) };
            }
        });

        Object.values(newFolders).forEach(f => {
            if (f.id === id) return;
            if (f.path === oldPath) {
                newFolders[f.id] = { ...f, path: newPath };
            } else if (f.path.startsWith(oldPath + '/')) {
                newFolders[f.id] = { ...f, path: f.path.replace(oldPath, newPath) };
            }
        });
        newState = { displayFiles: newFiles, displayFolders: newFolders };
    }
    autoSaveToIndexedDB({ ...state, ...newState });
    return newState;
  }),

  /**
   * 移动文件夹到新路径
   * @param id 文件夹 ID
   * @param type 文件类型
   * @param newPath 新的父路径
   * @returns 移动结果
   */
  moveFolder: (id, type, newPath) => {
    const state = get();
    const folders =
      type === 'item'
        ? state.itemFolders
        : state.displayFolders;

    // 1. Determine old path and folder name
    let oldPath = '';
    let folderName = '';
    const folder = folders[id];

    if (folder) {
        // Explicit folder
        oldPath = folder.path ? `${folder.path}/${folder.name}` : folder.name;
        folderName = folder.name;
    } else if (id.startsWith('folder-')) {
        // Implicit folder
        oldPath = id.replace('folder-', '');
        const parts = oldPath.split('/');
        folderName = parts[parts.length - 1];
    } else {
        return { success: false, message: 'Folder not found' };
    }

    // 2. Check if moving to same location
    const currentParentPath = oldPath.includes('/') ? oldPath.substring(0, oldPath.lastIndexOf('/')) : '';

    // Normalize paths
    const normalizedNewPath = newPath.replace(/\/+$/, '');
    const normalizedCurrentParentPath = currentParentPath.replace(/\/+$/, '');

    if (normalizedNewPath === normalizedCurrentParentPath) {
        return { success: false, message: `Folder '${folderName}' is already in '${normalizedNewPath || 'root'}'` };
    }

    // 3. Check for circular dependency
    if (normalizedNewPath === oldPath || normalizedNewPath.startsWith(oldPath + '/')) {
        return { success: false, message: `Cannot move folder '${folderName}' into itself or its children` };
    }

    const newFolderPath = normalizedNewPath ? `${normalizedNewPath}/${folderName}` : folderName;

    set((state) => {
        let newState;
        if (type === 'item') {
            const newFolders = { ...state.itemFolders };
            const newFiles = { ...state.itemFiles };

            if (folder) {
                newFolders[id] = { ...folder, path: normalizedNewPath };
            }

            Object.values(newFiles).forEach(file => {
                if (file.path === oldPath) {
                    newFiles[file.id] = { ...file, path: newFolderPath };
                } else if (file.path.startsWith(oldPath + '/')) {
                    newFiles[file.id] = { ...file, path: file.path.replace(oldPath, newFolderPath) };
                }
            });

            Object.values(newFolders).forEach(f => {
                if (f.id === id) return;
                if (f.path === oldPath) {
                    newFolders[f.id] = { ...f, path: newFolderPath };
                } else if (f.path.startsWith(oldPath + '/')) {
                    newFolders[f.id] = { ...f, path: f.path.replace(oldPath, newFolderPath) };
                }
            });

            newState = { itemFiles: newFiles, itemFolders: newFolders };
        } else if (type === 'display') {
            const newFolders = { ...state.displayFolders };
            const newFiles = { ...state.displayFiles };

            if (folder) {
                newFolders[id] = { ...folder, path: normalizedNewPath };
            }

            Object.values(newFiles).forEach(file => {
                if (file.path === oldPath) {
                    newFiles[file.id] = { ...file, path: newFolderPath };
                } else if (file.path.startsWith(oldPath + '/')) {
                    newFiles[file.id] = { ...file, path: file.path.replace(oldPath, newFolderPath) };
                }
            });

            Object.values(newFolders).forEach(f => {
                if (f.id === id) return;
                if (f.path === oldPath) {
                    newFolders[f.id] = { ...f, path: newFolderPath };
                } else if (f.path.startsWith(oldPath + '/')) {
                    newFolders[f.id] = { ...f, path: f.path.replace(oldPath, newFolderPath) };
                }
            });

            newState = { displayFiles: newFiles, displayFolders: newFolders };
        }
        autoSaveToIndexedDB({ ...state, ...newState });
        return newState;
    });

    return { success: true };
  },

  /**
   * 设置当前激活的文件
   * @param id 文件 ID
   * @param type 文件类型（可选）
   */
  setActiveFile: (id, type) => set((state) => {
    const newState = {
      activeFileId: id,
      activeFileType: type || (id ? state.activeFileType : null)
    };
    autoSaveToIndexedDB({ ...state, ...newState });
    return newState;
  }),

  /**
   * 批量导入文件
   * @param newFiles 要导入的文件数组
   */
  importFiles: (newFiles) => set((state) => {
    const newItemFiles = { ...state.itemFiles };
    const newDisplayFiles = { ...state.displayFiles };

    newFiles.forEach(f => {
        if (f.type === 'item') {
            newItemFiles[f.id] = f;
        } else if (f.type === 'display') {
            newDisplayFiles[f.id] = f;
        }
    });

    const newState = {
      itemFiles: newItemFiles,
      displayFiles: newDisplayFiles,
      activeFileId: newFiles.length > 0 ? newFiles[0].id : state.activeFileId,
      activeFileType: newFiles.length > 0 ? newFiles[0].type : state.activeFileType
    };
    autoSaveToIndexedDB({ ...state, ...newState });
    return newState;
  })
}));

// 初始化：从 IndexedDB 加载数据
(async () => {
  try {
    // console.log('[useProjectStore] 开始初始化，尝试从 IndexedDB 加载数据...');

    // 尝试从 localStorage 迁移数据到 IndexedDB
    const migrated = await indexedDBStorage.migrateFromLocalStorage();
    if (migrated) {
      // console.log('[useProjectStore] 数据已从 localStorage 迁移到 IndexedDB');
    }

    // 从 IndexedDB 加载数据
    const projectData = await indexedDBStorage.loadProject();

    if (projectData) {
      // console.log('[useProjectStore] 从 IndexedDB 加载到数据:', projectData);
      useProjectStore.setState({
        itemFiles: projectData.itemFiles || {},
        displayFiles: projectData.displayFiles || {},
        itemFolders: projectData.itemFolders || {},
        displayFolders: projectData.displayFolders || {},
        activeFileId: projectData.activeFile
      });
      // console.log('[useProjectStore] 初始化完成，数据已加载');
    } else {
      // console.log('[useProjectStore] IndexedDB 中无数据，使用默认空状态');
    }
  } catch (error) {
    console.error('[useProjectStore] 初始化失败:', error);
  }
})();


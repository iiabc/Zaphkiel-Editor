# Zaphkiel Web Editor

一个基于 Web 的可视化物品编辑器，专为 Minecraft Zaphkiel 插件设计。使用现代化的图形界面替代手写 YAML 配置文件，让物品配置变得简单直观。

## 功能特性

### 🎨 展示方案编辑器
- **可视化编辑**：使用表单界面编辑展示方案的名称和描述
- **变量管理**：自动提取并显示已定义的变量
- **变量选择器**：快速插入变量到名称和描述中
- **创建新变量**：支持在编辑器中直接创建新变量
- **实时预览**：即时查看生成的 YAML 配置

### 🛡️ 物品编辑器
- **完整的物品配置**：支持所有 Zaphkiel 物品配置项
- **展示方案关联**：选择展示方案并自动检测变量
- **键值对编辑器**：分离的键和值输入框，支持变量建议
- **变量自动填充**：根据选择的展示方案自动建议变量
- **数据映射编辑器**：支持 Kether 脚本的数据映射
- **元数据编辑器**：专业的元数据编辑界面
  - **属性修改器**：支持所有属性类型，带中文说明
  - **附魔编辑器**：支持所有附魔类型，带中文说明
  - **物品标志**：多选物品标志
  - **方块列表**：可破坏/可放置方块列表
  - **颜色编辑器**：RGB 颜色选择
  - **其他元数据**：支持所有 Zaphkiel 元数据类型
- **事件编辑器**：完整的事件脚本编辑
  - **所有事件类型**：支持所有 Zaphkiel 事件类型
  - **取消事件**：支持 `!!` 后缀取消原事件
  - **多行脚本**：推荐使用多行字符串格式
  - **中文说明**：每个事件类型都有详细说明

### 🔌 API 中心
- **Zaphkiel Core**：内置 Zaphkiel Core API 定义
- **自动同步**：API 定义自动应用到编辑器
- **元数据组件**：支持所有 Zaphkiel 元数据组件

### 🎨 用户体验
- **暗黑/亮色主题**：自动跟随系统或手动切换
- **文件管理**：支持文件夹分组、重命名、拖拽移动
- **导入导出**：支持单文件、ZIP 批量导入导出
- **自动保存**：编辑内容实时保存到浏览器本地
- **搜索过滤**：快速定位文件和物品
- **变量高亮**：在变量选择器中高亮显示展示方案变量

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
pnpm build
```

### 预览生产版本

```bash
pnpm preview
```

## 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **UI 库**: Mantine v7
- **样式**: Tailwind CSS v4
- **状态管理**: Zustand
- **对话流程图**: ReactFlow
- **代码编辑器**: Monaco Editor
- **YAML 处理**: js-yaml
- **拖拽功能**: @hello-pangea/dnd

## 项目结构

```
zaphkiel-web-editor/
├── src/
│   ├── components/
│   │   ├── editors/
│   │   │   ├── display/        # 展示方案编辑器
│   │   │   └── item/          # 物品编辑器
│   │   │       ├── meta/      # 元数据编辑器
│   │   │       │   ├── AttributeEditor.tsx      # 属性修改器
│   │   │       │   ├── EnchantmentEditor.tsx    # 附魔编辑器
│   │   │       │   ├── ItemFlagEditor.tsx       # 物品标志
│   │   │       │   ├── BlockListEditor.tsx       # 方块列表
│   │   │       │   ├── ColorEditor.tsx          # 颜色编辑器
│   │   │       │   └── ItemMetaFields.tsx       # 元数据路由
│   │   │       ├── ItemEventEditor.tsx          # 事件编辑器
│   │   │       ├── ItemSettings.tsx             # 物品设置
│   │   │       └── ItemDataEditor.tsx            # 数据编辑器
│   │   ├── layout/             # 主布局
│   │   ├── pages/             # 页面组件
│   │   └── ui/                # 通用 UI 组件
│   │       ├── KeyValueEditor.tsx       # 键值对编辑器
│   │       ├── VariableSelector.tsx     # 变量选择器
│   │       ├── VariableInput.tsx       # 变量输入框
│   │       └── VariableTextarea.tsx    # 变量文本域
│   ├── store/                 # Zustand 状态管理
│   │   ├── useProjectStore.ts  # 项目文件管理（IndexedDB）
│   │   ├── useApiStore.ts     # API 数据管理
│   │   ├── useApiCenterStore.ts # API 中心管理
│   │   └── useThemeStore.ts   # 主题管理
│   ├── hooks/                 # React Hooks
│   │   ├── useItemVariables.ts      # 物品变量提取
│   │   └── useDisplayVariables.ts   # 展示方案变量提取
│   ├── utils/                 # 工具函数
│   │   ├── yaml-utils.ts       # YAML 转换
│   │   ├── indexedDBStorage.ts # IndexedDB 存储工具
│   │   └── displayVariableExtractor.ts # 变量提取工具
│   └── store/
│       └── defaultApiData.ts  # 默认 API 定义
├── public/
│   └── api-default.json       # Zaphkiel Core API 定义
```

## 使用指南

### 创建展示方案

1. 点击左侧 **新建** 按钮，选择 **新建文件**
2. 选择 **展示方案** 类型
3. 在右侧编辑器中填写展示方案信息：
   - **展示方案 ID**：唯一标识符
   - **展示名称**：使用变量选择器插入变量，如 `<item_name>`
   - **展示描述**：支持多行，使用变量选择器插入变量
4. 系统会自动提取并显示已定义的变量
5. 实时预览 YAML 输出

### 创建物品

1. 切换到 **物品** 选项卡
2. 点击左侧 **新建** 按钮，选择 **新建文件**
3. 在右侧编辑器中填写物品信息：
   - **基础信息**：图标、展示方案等
   - **名称变量**：使用键值对编辑器，键可以从展示方案中自动建议
   - **描述变量**：支持多行值，键可以从展示方案中自动建议
   - **数据**：支持字符串、数字、布尔值
   - **数据映射**：使用 Kether 脚本映射数据
   - **元数据**：选择元数据类型并配置
   - **事件**：选择事件类型并编写脚本

### 变量管理

#### 在展示方案中定义变量

在展示方案的名称或描述中使用 `<变量名>` 格式定义变量：

```yaml
display:
  name:
    item_name: '&7<item_name>'
  lore:
    item_type: '&9<item_type>'
    item_description: '&f<item_description>'
```

系统会自动提取这些变量并在变量选择器中显示。

#### 在物品中使用变量

1. 选择展示方案后，系统会自动检测展示方案中使用的变量
2. 在名称变量和描述变量编辑器中，键输入框会显示建议的变量名
3. 填写对应的值即可

### 元数据编辑

编辑器支持所有 Zaphkiel 元数据类型：

- **属性修改器**：选择槽位和属性类型，输入值（支持百分比）
- **附魔**：选择附魔类型和等级
- **物品标志**：多选要隐藏的标志
- **可破坏/可放置方块**：输入方块 ID 列表
- **颜色**：使用颜色选择器
- **其他元数据**：根据 API 定义自动生成表单

### 事件编辑

1. 选择事件类型（如 `on_right_click`、`on_attack` 等）
2. 编写 Kether 脚本（推荐使用多行格式）
3. 可选择"取消事件"来取消原事件

示例脚本：
```
tell '你释放了魔法！'
player health to math + [ player health 20 ]
item consume
```

详细的事件系统文档请参考：[Zaphkiel 事件系统文档](https://iplugin.hiusers.com/docs/zaphkiel-plus/tutorial/event)

### 导入导出

#### 导入
- **单文件**: 导入 `.yml` 或 `.yaml` 文件
- **批量导入**: 导入 `.zip` 压缩包（自动识别展示方案/物品）

#### 导出
- **当前文件**: 导出单个文件
- **全部导出**: 导出所有文件为 ZIP

### 数据持久化

数据存储策略：
- **项目文件**（展示方案、物品、文件夹）：保存在浏览器 **IndexedDB**
  - 支持大容量存储（50%+ 浏览器存储配额）
  - 异步操作，不阻塞 UI
  - 智能保存队列（1秒防抖 + 空闲时保存）
- **API 定义**：保存在浏览器 **localStorage**
  - 快速访问，适合小型数据
  - 用于 API 中心配置和缓存
- **主题设置**：保存在 localStorage

**重要提示**：
- 清除浏览器数据会丢失所有内容，建议定期导出备份
- 可在 API 中心使用"删除本地记录"按钮清空项目文件（不影响 API 配置）
- 首次访问时会自动从 localStorage 迁移旧数据到 IndexedDB

## API 中心

编辑器内置了 **Zaphkiel Core** API 定义，包含所有 Zaphkiel 元数据组件的定义。这些定义会自动应用到编辑器中，为元数据编辑提供类型检查和中文说明。

### 元数据组件

API 定义包含以下元数据组件：

- **属性修改器** (attribute)：所有属性类型和槽位
- **附魔** (enchantment)：所有附魔类型
- **物品标志** (itemflag)：所有物品标志
- **可破坏方块** (can-destroy)：方块列表
- **可放置方块** (can-place-on)：方块列表
- **颜色** (color)：RGB 颜色
- **其他元数据**：根据 Zaphkiel 源码自动生成

所有组件都包含中文说明，方便理解和使用。

## 快捷键

- **Ctrl/Cmd + S**: 手动保存（已自动保存）
- **Delete/Backspace**: 删除选中的文件或条目

## 常见问题

### Q: 数据保存在哪里？
A:
- **项目文件**：保存在浏览器 IndexedDB（展示方案、物品、文件夹）
- **API 配置**：保存在浏览器 localStorage（API 中心设置和缓存）
- 数据不会上传到服务器，完全本地存储

### Q: 如何备份数据？
A: 使用 **导出 → 导出全部 (ZIP)** 功能定期备份。

### Q: 支持哪些浏览器？
A: 推荐使用最新版本的 Chrome、Edge、Firefox 或 Safari。

### Q: 变量如何工作？
A:
1. 在展示方案中使用 `<变量名>` 格式定义变量
2. 系统会自动提取这些变量
3. 在物品编辑器中，选择展示方案后会自动建议变量
4. 在键值对编辑器中填写变量值即可

### Q: 可以离线使用吗？
A: 可以。首次加载后，应用会缓存在浏览器中。Zaphkiel Core API 定义已内置，可完全离线工作。

### Q: 事件脚本支持哪些功能？
A: 支持所有 Kether 脚本功能，包括条件判断、变量引用、数学运算等。详细文档请参考 [Zaphkiel 事件系统文档](https://iplugin.hiusers.com/docs/zaphkiel-plus/tutorial/event)。

## 贡献

欢迎提交 Issue 和 Pull Request！

### 开发指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 代码风格

- 使用 TypeScript 严格模式
- 遵循 ESLint 配置
- 组件使用函数式编写
- 状态管理使用 Zustand

## 相关链接

- [Zaphkiel 官方文档](https://iplugin.hiusers.com/docs/zaphkiel-plus/)
- [Zaphkiel GitHub](https://github.com/iiabc/zaphkiel-plus)

## 致谢

- 感谢 坏黑 开发并开源 Chemdah 编辑器
- 感谢 TabooLib 团队提供的开发框架
- 感谢所有贡献者和用户的支持

---

**Made with ❤️ for Minecraft Community**

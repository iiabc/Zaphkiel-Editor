import { Paper, Tabs } from '@mantine/core';
import { useProjectStore } from '@/store/useProjectStore';
import { parseYaml, toYaml } from '@/utils/yaml-utils';
import { IconSettings, IconDatabase, IconCode } from '@tabler/icons-react';
import { useState, useEffect, useMemo } from 'react';

import { ItemSettings } from './ItemSettings';
import { ItemDataEditor } from './ItemDataEditor';
import { ItemMetaEditor } from './ItemMetaEditor';
import { ItemEventEditor } from './ItemEventEditor';
import { AnimatedTabs } from '@/components/ui';

export default function ItemForm({ fileId }: { fileId: string }) {
  // 只订阅需要的数据
  const file = useProjectStore((state) => state.itemFiles[fileId]);
  const updateFileContent = useProjectStore((state) => state.updateFileContent);

  // 缓存 YAML 解析结果,避免每次渲染都重新解析
  const parsedData = useMemo(() => {
    return parseYaml(file.content) || {};
  }, [file.content]);

  // 获取第一个物品 ID（如果文件中有多个物品，取第一个）
  const itemId = useMemo(() => {
    const keys = Object.keys(parsedData).filter(key => !key.endsWith('$') && key !== '__group__');
    return keys[0] || 'new_item';
  }, [parsedData]);
  
  const itemData = useMemo(() => parsedData[itemId] || {}, [parsedData, itemId]);

  const handleUpdate = (newData: any, newId?: string) => {
    const idToUse = newId || itemId;
    const newYaml = toYaml({ [idToUse]: newData });
    updateFileContent(fileId, 'item', newYaml);
  };

  return (
    <Paper radius={0} h="100%" style={{ display: 'flex', flexDirection: 'column', backgroundColor: 'var(--mantine-color-dark-8)' }}>
      <AnimatedTabs
        defaultValue="settings"
        h="100%"
        display="flex"
        style={{ flexDirection: 'column' }}
        tabs={[
            { value: 'settings', label: '基础设置', icon: <IconSettings size={14} /> },
            { value: 'data', label: '数据配置', icon: <IconDatabase size={14} /> },
            { value: 'meta', label: '元数据', icon: <IconCode size={14} /> },
            { value: 'event', label: '事件', icon: <IconCode size={14} /> }
        ]}
      >
        <Tabs.Panel value="settings" style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
            <ItemSettings 
                fileId={fileId}
                itemId={itemId} 
                itemData={itemData} 
                onUpdate={handleUpdate} 
            />
        </Tabs.Panel>

        <Tabs.Panel value="data" style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
            <ItemDataEditor
                itemId={itemId}
                itemData={itemData}
                onUpdate={handleUpdate}
            />
        </Tabs.Panel>

        <Tabs.Panel value="meta" style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
            <ItemMetaEditor
                itemId={itemId}
                itemData={itemData}
                onUpdate={handleUpdate}
            />
        </Tabs.Panel>

        <Tabs.Panel value="event" style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
            <ItemEventEditor
                itemId={itemId}
                itemData={itemData}
                onUpdate={handleUpdate}
            />
        </Tabs.Panel>
      </AnimatedTabs>
    </Paper>
  );
}


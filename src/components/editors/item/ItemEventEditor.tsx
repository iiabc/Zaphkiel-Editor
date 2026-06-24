import { ScrollArea, Box, Stack, Title, Text, Button, Group, Card, Switch, Select } from '@mantine/core';
import { FormSection, FormTextarea, FormSelect } from '@/components/ui';
import { useState, useMemo } from 'react';
import { IconPlus, IconTrash } from '@tabler/icons-react';

interface ItemEventEditorProps {
    itemId: string;
    itemData: any;
    onUpdate: (newData: any) => void;
}

// Zaphkiel 支持的事件类型（根据源码和文档）
const EVENT_TYPES = [
    { value: 'on_right_click', label: '右键点击 (on_right_click)', description: '玩家右键点击物品时触发' },
    { value: 'on_left_click', label: '左键点击 (on_left_click)', description: '玩家左键点击物品时触发' },
    { value: 'on_attack', label: '攻击实体 (on_attack)', description: '用物品攻击实体时触发' },
    { value: 'on_consume', label: '消耗物品 (on_consume)', description: '消耗物品时触发（如食物）' },
    { value: 'on_drop', label: '丢弃物品 (on_drop)', description: '丢弃物品时触发' },
    { value: 'on_right_click_entity', label: '右键点击实体 (on_right_click_entity)', description: '右键点击实体时触发' },
    { value: 'on_item_break', label: '物品损坏 (on_item_break)', description: '物品损坏时触发' },
    { value: 'on_swap_to_offhand', label: '切换到副手 (on_swap_to_offhand)', description: '物品切换到副手时触发' },
    { value: 'on_swap_to_mainhand', label: '切换到主手 (on_swap_to_mainhand)', description: '物品切换到主手时触发' },
    { value: 'on_block_break', label: '破坏方块 (on_block_break)', description: '用物品破坏方块时触发' },
    { value: 'on_pick', label: '捡起物品 (on_pick)', description: '捡起物品时触发' },
    { value: 'on_pickup', label: '捡起物品 (on_pickup)', description: '捡起物品时触发（别名）' }
];

interface EventEntry {
    key: string;
    value: string | string[];
    cancelled: boolean;
}

export function ItemEventEditor({ itemId, itemData, onUpdate }: ItemEventEditorProps) {
    const events = itemData.event || {};

    // 解析事件：处理 !! 后缀和数组/字符串格式
    const eventEntries = useMemo<EventEntry[]>(() => {
        const entries: EventEntry[] = [];
        Object.entries(events).forEach(([key, value]) => {
            const cancelled = key.endsWith('!!');
            const actualKey = cancelled ? key.slice(0, -2) : key;
            
            // 将数组转换为多行字符串（用于显示）
            let scriptValue: string;
            if (Array.isArray(value)) {
                scriptValue = value.join('\n');
            } else {
                scriptValue = String(value || '');
            }
            
            entries.push({
                key: actualKey,
                value: scriptValue,
                cancelled
            });
        });
        return entries;
    }, [events]);

    const updateEvent = (index: number, field: 'key' | 'value' | 'cancelled', newValue: string | boolean) => {
        const entry = eventEntries[index];
        const newEntries = [...eventEntries];
        
        if (field === 'key') {
            newEntries[index] = { ...entry, key: newValue as string };
        } else if (field === 'value') {
            newEntries[index] = { ...entry, value: newValue as string };
        } else if (field === 'cancelled') {
            newEntries[index] = { ...entry, cancelled: newValue as boolean };
        }
        
        // 转换回 YAML 格式
        const newEvents: Record<string, string | string[]> = {};
        newEntries.forEach(entry => {
            const yamlKey = entry.cancelled ? `${entry.key}!!` : entry.key;
            // 如果包含换行符，保持为字符串（YAML 会解析为多行字符串）
            // 如果只有一行，保持为字符串
            newEvents[yamlKey] = entry.value;
        });
        
        onUpdate({ ...itemData, event: newEvents });
    };

    const removeEvent = (index: number) => {
        const newEntries = eventEntries.filter((_, i) => i !== index);
        
        const newEvents: Record<string, string | string[]> = {};
        newEntries.forEach(entry => {
            const yamlKey = entry.cancelled ? `${entry.key}!!` : entry.key;
            newEvents[yamlKey] = entry.value;
        });
        
        onUpdate({ ...itemData, event: newEvents });
    };

    const addEvent = () => {
        const newKey = 'on_right_click';
        const newEvents = { ...events, [newKey]: '' };
        onUpdate({ ...itemData, event: newEvents });
    };

    return (
        <ScrollArea style={{ flex: 1 }}>
            <Box p="xl">
                <Stack gap="md">
                    <Title order={4}>事件配置</Title>
                    <Text size="sm" c="dimmed">
                        配置物品的事件处理脚本，支持 Kether 脚本。推荐使用多行字符串格式（按回车换行）。
                    </Text>
                    
                    <FormSection>
                        {eventEntries.map((entry, index) => (
                            <Card key={index} mb="md" p="md" withBorder style={{ backgroundColor: 'var(--mantine-color-dark-7)' }}>
                                <Stack gap="sm">
                                    <Group justify="space-between" align="flex-start">
                                        <FormSelect
                                            label="事件类型"
                                            description="选择要配置的事件类型"
                                            data={EVENT_TYPES}
                                            value={entry.key}
                                            onChange={(val) => updateEvent(index, 'key', val || 'on_right_click')}
                                            searchable
                                            creatable
                                            getCreateLabel={(query) => `创建 "${query}"`}
                                            onCreate={(query) => {
                                                return { value: query, label: `${query} (自定义)` };
                                            }}
                                            style={{ flex: 1 }}
                                        />
                                        <Switch
                                            label="取消事件"
                                            description="添加 !! 后缀，取消原事件"
                                            checked={entry.cancelled}
                                            onChange={(e) => updateEvent(index, 'cancelled', e.currentTarget.checked)}
                                            mt={24}
                                        />
                                        <Button
                                            variant="subtle"
                                            color="red"
                                            size="xs"
                                            leftSection={<IconTrash size={14} />}
                                            onClick={() => removeEvent(index)}
                                            mt={24}
                                        >
                                            删除
                                        </Button>
                                    </Group>
                                    <FormTextarea
                                        label="脚本内容"
                                        description="输入 Kether 脚本，支持多行。每行一个命令，推荐使用多行字符串格式。"
                                        value={entry.value}
                                        onChange={(e) => updateEvent(index, 'value', e.target.value)}
                                        minRows={5}
                                        placeholder="tell '你释放了魔法！'\nplayer health to math + [ player health 20 ]"
                                    />
                                    <Text size="xs" c="dimmed">
                                        提示：脚本会被解析为字符串数组，每行一个命令。可以使用条件判断、变量引用等功能。
                                    </Text>
                                </Stack>
                            </Card>
                        ))}
                        
                        <Button
                            variant="light"
                            leftSection={<IconPlus size={14} />}
                            onClick={addEvent}
                        >
                            添加事件
                        </Button>
                    </FormSection>
                </Stack>
            </Box>
        </ScrollArea>
    );
}


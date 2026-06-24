import { Tabs, ScrollArea, Box, Stack, Title, Text, Button, Group, Badge } from '@mantine/core';
import { IconInfoCircle, IconPalette, IconSparkles } from '@tabler/icons-react';
import { useMemo } from 'react';
import { FormInput, FormSection, FormSelect, KeyValueEditor } from '@/components/ui';
import { useProjectStore } from '@/store/useProjectStore';
import { parseYaml } from '@/utils/yaml-utils';
import { IconInput } from './components/IconInput';
import { extractDisplayVariables } from '@/utils/displayVariableExtractor';

interface ItemSettingsProps {
    fileId?: string;
    itemId: string;
    itemData: any;
    onUpdate: (newData: any, newId?: string) => void;
}

export function ItemSettings({ fileId, itemId, itemData, onUpdate }: ItemSettingsProps) {
    const itemFiles = useProjectStore((state) => state.itemFiles);
    const displayFiles = useProjectStore((state) => state.displayFiles);

    // 获取所有展示方案名称
    const displayOptions = useMemo(() => {
        const displays: string[] = [];
        Object.values(displayFiles).forEach(file => {
            try {
                const data = parseYaml(file.content);
                if (data && typeof data === 'object') {
                    Object.keys(data).forEach(key => {
                        if (!displays.includes(key)) {
                            displays.push(key);
                        }
                    });
                }
            } catch (e) {}
        });
        return displays;
    }, [displayFiles]);

    const idError = useMemo(() => {
        if (!fileId) return null;
        let error = null;
        Object.values(itemFiles).forEach(file => {
            if (file.id === fileId) return;
            try {
                const data = parseYaml(file.content);
                if (data && typeof data === 'object') {
                    if (Object.keys(data).includes(itemId)) {
                        error = `ID '${itemId}' 已存在于文件 '${file.name}' 中`;
                    }
                }
            } catch (e) {}
        });
        return error;
    }, [itemFiles, fileId, itemId]);

    // 处理名称变量（Map<String, String>）
    const nameVars = useMemo(() => {
        if (!itemData.name || typeof itemData.name !== 'object') return {};
        return itemData.name;
    }, [itemData.name]);

    // 处理描述变量（Map<String, List<String>>）
    const loreVars = useMemo(() => {
        if (!itemData.lore || typeof itemData.lore !== 'object') return {};
        return itemData.lore;
    }, [itemData.lore]);

    // 获取当前选择的展示方案数据
    const selectedDisplayData = useMemo(() => {
        if (!itemData.display) return null;
        for (const file of Object.values(displayFiles)) {
            try {
                const data = parseYaml(file.content);
                if (data && typeof data === 'object' && data[itemData.display]) {
                    return data[itemData.display];
                }
            } catch (e) {}
        }
        return null;
    }, [itemData.display, displayFiles]);

    // 从展示方案中提取变量
    const displayVariables = useMemo(() => {
        if (!selectedDisplayData) return { nameVars: [], loreVars: [], allVars: [] };
        return extractDisplayVariables(selectedDisplayData);
    }, [selectedDisplayData]);

    // 检查缺失的变量
    const missingNameVars = useMemo(() => {
        return displayVariables.nameVars.filter(v => !nameVars.hasOwnProperty(v));
    }, [displayVariables.nameVars, nameVars]);

    const missingLoreVars = useMemo(() => {
        return displayVariables.loreVars.filter(v => !loreVars.hasOwnProperty(v));
    }, [displayVariables.loreVars, loreVars]);

    const handleNameVarsChange = (newName: Record<string, string>) => {
        onUpdate({ ...itemData, name: newName });
    };

    const handleLoreVarsChange = (newLore: Record<string, string[]>) => {
        onUpdate({ ...itemData, lore: newLore });
    };

    // 自动填充名称变量
    const handleAutoFillNameVars = () => {
        const newName = { ...nameVars };
        missingNameVars.forEach(v => {
            if (!newName[v]) {
                newName[v] = '';
            }
        });
        onUpdate({ ...itemData, name: newName });
    };

    // 自动填充描述变量
    const handleAutoFillLoreVars = () => {
        const newLore = { ...loreVars };
        missingLoreVars.forEach(v => {
            if (!newLore[v]) {
                newLore[v] = [];
            }
        });
        onUpdate({ ...itemData, lore: newLore });
    };

    return (
        <Tabs defaultValue="basic" orientation="vertical" variant="pills" style={{ flex: 1, display: 'flex', height: '100%' }}>
            <Tabs.List w={220} bg="var(--mantine-color-dark-7)" p="xs" style={{ borderRight: '1px solid var(--mantine-color-dark-6)' }}>
                <Tabs.Tab value="basic" leftSection={<IconInfoCircle size={14} />} className="hover:bg-white/5 transition-colors">基本信息</Tabs.Tab>
                <Tabs.Tab value="display" leftSection={<IconPalette size={14} />} className="hover:bg-white/5 transition-colors">显示设置</Tabs.Tab>
            </Tabs.List>

            <ScrollArea style={{ flex: 1 }}>
                <Box p="xl">
                    <Tabs.Panel value="basic">
                        <Stack gap="md">
                            <Title order={4}>基本信息</Title>
                            <FormSection>
                                <FormInput
                                    label="物品 ID"
                                    description="物品的唯一标识符"
                                    value={itemId}
                                    onChange={(e) => onUpdate(itemData, e.target.value)}
                                    error={idError}
                                />
                                <FormSelect
                                    label="展示方案"
                                    description="选择物品使用的展示方案"
                                    value={itemData.display || ''}
                                    onChange={(value) => onUpdate({ ...itemData, display: value || '' })}
                                    data={displayOptions.map(d => ({ value: d, label: d }))}
                                    allowDeselect
                                />
                                <IconInput
                                    label="材质"
                                    description="物品的材质类型"
                                    value={itemData.icon || ''}
                                    onChange={(value) => onUpdate({ ...itemData, icon: value })}
                                />
                            </FormSection>
                        </Stack>
                    </Tabs.Panel>

                    <Tabs.Panel value="display">
                        <Stack gap="md">
                            <Title order={4}>显示设置</Title>
                            <FormSection>
                                <Group justify="space-between" mb="md">
                                    <div>
                                        <Title order={5}>名称变量</Title>
                                        <Text size="sm" c="dimmed">
                                            名称变量用于在展示方案中引用，格式为 Map&lt;String, String&gt;
                                        </Text>
                                    </div>
                                    {missingNameVars.length > 0 && (
                                        <Button
                                            variant="light"
                                            color="blue"
                                            size="xs"
                                            leftSection={<IconSparkles size={14} />}
                                            onClick={handleAutoFillNameVars}
                                        >
                                            自动填充 ({missingNameVars.length})
                                        </Button>
                                    )}
                                </Group>
                                {selectedDisplayData && displayVariables.nameVars.length > 0 && (
                                    <Group gap="xs" mb="md">
                                        <Text size="xs" c="dimmed">展示方案需要的变量：</Text>
                                        {displayVariables.nameVars.map(v => (
                                            <Badge
                                                key={v}
                                                variant={nameVars.hasOwnProperty(v) ? "light" : "outline"}
                                                color={nameVars.hasOwnProperty(v) ? "green" : "blue"}
                                                size="sm"
                                            >
                                                {v}
                                            </Badge>
                                        ))}
                                    </Group>
                                )}
                                <KeyValueEditor
                                    value={nameVars}
                                    onChange={handleNameVarsChange}
                                    valueType="string"
                                    keyPlaceholder="变量名，例如: item_name"
                                    valuePlaceholder="变量值，例如: &7Wooden Sword"
                                    keyLabel="变量名"
                                    valueLabel="变量值"
                                    emptyMessage="暂无名称变量"
                                    suggestedKeys={displayVariables.nameVars}
                                />
                            </FormSection>

                            <FormSection>
                                <Group justify="space-between" mb="md">
                                    <div>
                                        <Title order={5}>描述变量</Title>
                                        <Text size="sm" c="dimmed">
                                            描述变量用于在展示方案中引用，格式为 Map&lt;String, List&lt;String&gt;&gt;
                                        </Text>
                                    </div>
                                    {missingLoreVars.length > 0 && (
                                        <Button
                                            variant="light"
                                            color="blue"
                                            size="xs"
                                            leftSection={<IconSparkles size={14} />}
                                            onClick={handleAutoFillLoreVars}
                                        >
                                            自动填充 ({missingLoreVars.length})
                                        </Button>
                                    )}
                                </Group>
                                {selectedDisplayData && displayVariables.loreVars.length > 0 && (
                                    <Group gap="xs" mb="md">
                                        <Text size="xs" c="dimmed">展示方案需要的变量：</Text>
                                        {displayVariables.loreVars.map(v => (
                                            <Badge
                                                key={v}
                                                variant={loreVars.hasOwnProperty(v) ? "light" : "outline"}
                                                color={loreVars.hasOwnProperty(v) ? "green" : "blue"}
                                                size="sm"
                                            >
                                                {v}
                                            </Badge>
                                        ))}
                                    </Group>
                                )}
                                <KeyValueEditor
                                    value={loreVars}
                                    onChange={handleLoreVarsChange}
                                    valueType="string[]"
                                    keyPlaceholder="变量名，例如: item_type"
                                    valuePlaceholder="变量值，每行一条，例如:&#10;&9Sword&#10;&fCan be bought everywhere."
                                    keyLabel="变量名"
                                    valueLabel="变量值（每行一条）"
                                    emptyMessage="暂无描述变量"
                                    suggestedKeys={displayVariables.loreVars}
                                />
                            </FormSection>
                        </Stack>
                    </Tabs.Panel>
                </Box>
            </ScrollArea>
        </Tabs>
    );
}


import { Stack, Group, ActionIcon, Button, Card, Select, TextInput, Text } from '@mantine/core';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { useState, useEffect } from 'react';
import { FormInput, FormSelect } from '@/components/ui';

interface AttributeEntry {
    slot: string;
    attribute: string;
    value: string;
}

interface AttributeEditorProps {
    value: Record<string, Record<string, string>>;
    onChange: (value: Record<string, Record<string, string>>) => void;
}

const SLOTS = [
    { value: 'mainhand', label: '主手 (mainhand)' },
    { value: 'offhand', label: '副手 (offhand)' },
    { value: 'head', label: '头盔 (head)' },
    { value: 'chest', label: '胸甲 (chest)' },
    { value: 'legs', label: '护腿 (legs)' },
    { value: 'feet', label: '靴子 (feet)' },
    { value: 'all', label: '全部 (all)' }
];

const ATTRIBUTES = [
    { value: 'damage', label: '伤害 (damage)' },
    { value: 'attack_speed', label: '攻击速度 (attack_speed)' },
    { value: 'attack_damage', label: '攻击伤害 (attack_damage)' },
    { value: 'attack_knockback', label: '攻击击退 (attack_knockback)' },
    { value: 'max_health', label: '最大生命值 (max_health)' },
    { value: 'movement_speed', label: '移动速度 (movement_speed)' },
    { value: 'armor', label: '护甲值 (armor)' },
    { value: 'armor_toughness', label: '护甲韧性 (armor_toughness)' },
    { value: 'knockback_resistance', label: '击退抗性 (knockback_resistance)' },
    { value: 'luck', label: '幸运值 (luck)' },
    { value: 'flying_speed', label: '飞行速度 (flying_speed)' }
];

export function AttributeEditor({ value, onChange }: AttributeEditorProps) {
    const [entries, setEntries] = useState<AttributeEntry[]>(() => {
        const result: AttributeEntry[] = [];
        Object.entries(value || {}).forEach(([slot, attrs]) => {
            Object.entries(attrs).forEach(([attr, val]) => {
                result.push({ slot, attribute: attr, value: val });
            });
        });
        return result.length > 0 ? result : [{ slot: 'mainhand', attribute: '', value: '' }];
    });

    useEffect(() => {
        const result: AttributeEntry[] = [];
        Object.entries(value || {}).forEach(([slot, attrs]) => {
            Object.entries(attrs).forEach(([attr, val]) => {
                result.push({ slot, attribute: attr, value: val });
            });
        });
        if (result.length === 0) {
            setEntries([{ slot: 'mainhand', attribute: '', value: '' }]);
        } else {
            setEntries(result);
        }
    }, [value]);

    const handleAdd = () => {
        setEntries([...entries, { slot: 'mainhand', attribute: '', value: '' }]);
    };

    const handleRemove = (index: number) => {
        const newEntries = entries.filter((_, i) => i !== index);
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const handleChange = (index: number, field: keyof AttributeEntry, newValue: string) => {
        const newEntries = [...entries];
        newEntries[index][field] = newValue;
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const updateValue = (newEntries: AttributeEntry[]) => {
        const newValue: Record<string, Record<string, string>> = {};
        newEntries.forEach(entry => {
            if (entry.slot && entry.attribute && entry.value) {
                if (!newValue[entry.slot]) {
                    newValue[entry.slot] = {};
                }
                newValue[entry.slot][entry.attribute] = entry.value;
            }
        });
        onChange(newValue);
    };

    return (
        <Stack gap="sm">
            {entries.map((entry, index) => (
                <Card key={index} p="md" withBorder style={{ backgroundColor: 'var(--mantine-color-dark-7)' }}>
                    <Stack gap="xs">
                        <Group gap="xs" align="flex-start">
                            <FormSelect
                                label="槽位"
                                data={SLOTS}
                                value={entry.slot}
                                onChange={(val) => handleChange(index, 'slot', val || 'mainhand')}
                                style={{ flex: 1 }}
                            />
                            <FormSelect
                                label="属性类型"
                                description="选择要修改的属性"
                                data={ATTRIBUTES}
                                value={entry.attribute}
                                onChange={(val) => handleChange(index, 'attribute', val || '')}
                                searchable
                                creatable
                                getCreateLabel={(query) => `创建 "${query}"`}
                                onCreate={(query) => {
                                    return { value: query, label: `${query} (自定义)` };
                                }}
                                style={{ flex: 1 }}
                            />
                            <FormInput
                                label="值"
                                placeholder="例如: +7 或 +10%"
                                value={entry.value}
                                onChange={(e) => handleChange(index, 'value', e.target.value)}
                                style={{ flex: 1 }}
                            />
                            <ActionIcon
                                color="red"
                                variant="subtle"
                                onClick={() => handleRemove(index)}
                                mt={24}
                            >
                                <IconTrash size={16} />
                            </ActionIcon>
                        </Group>
                        <Text size="xs" c="dimmed">
                            值可以是数字（如 +7）或百分比（如 +10%）
                        </Text>
                    </Stack>
                </Card>
            ))}
            <Button
                variant="light"
                leftSection={<IconPlus size={14} />}
                onClick={handleAdd}
            >
                添加属性修改器
            </Button>
        </Stack>
    );
}


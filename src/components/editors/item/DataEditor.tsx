import { Stack, Group, ActionIcon, Button, Card, Select } from '@mantine/core';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { useState, useEffect } from 'react';
import { FormInput, FormTextarea } from '@/components/ui';
import { NumberInput } from '@mantine/core';

interface DataEditorProps {
    value: Record<string, any>;
    onChange: (value: Record<string, any>) => void;
}

type ValueType = 'string' | 'number' | 'boolean';

export function DataEditor({ value, onChange }: DataEditorProps) {
    const [entries, setEntries] = useState<Array<{ key: string; value: any; type: ValueType }>>(() => {
        return Object.entries(value || {}).map(([k, v]) => ({
            key: k,
            value: v,
            type: inferValueType(v)
        }));
    });

    useEffect(() => {
        setEntries(Object.entries(value || {}).map(([k, v]) => ({
            key: k,
            value: v,
            type: inferValueType(v)
        })));
    }, [value]);

    function inferValueType(v: any): ValueType {
        if (typeof v === 'number') return 'number';
        if (typeof v === 'boolean') return 'boolean';
        return 'string';
    }

    const handleAdd = () => {
        const newKey = `key_${entries.length + 1}`;
        setEntries([...entries, { key: newKey, value: '', type: 'string' }]);
        updateValue([...entries, { key: newKey, value: '', type: 'string' }]);
    };

    const handleRemove = (index: number) => {
        const newEntries = entries.filter((_, i) => i !== index);
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const handleKeyChange = (index: number, newKey: string) => {
        const newEntries = [...entries];
        newEntries[index].key = newKey;
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const handleValueChange = (index: number, newValue: any) => {
        const newEntries = [...entries];
        newEntries[index].value = newValue;
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const handleTypeChange = (index: number, newType: ValueType) => {
        const newEntries = [...entries];
        const currentValue = newEntries[index].value;
        newEntries[index].type = newType;
        
        // 转换值类型
        if (newType === 'number') {
            newEntries[index].value = typeof currentValue === 'number' ? currentValue : (parseFloat(String(currentValue)) || 0);
        } else if (newType === 'boolean') {
            newEntries[index].value = typeof currentValue === 'boolean' ? currentValue : (String(currentValue).toLowerCase() === 'true');
        } else {
            newEntries[index].value = String(currentValue || '');
        }
        
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const updateValue = (newEntries: Array<{ key: string; value: any; type: ValueType }>) => {
        const newValue: Record<string, any> = {};
        newEntries.forEach(entry => {
            if (entry.key.trim()) {
                newValue[entry.key] = entry.value;
            }
        });
        onChange(newValue);
    };

    const renderValueInput = (entry: { key: string; value: any; type: ValueType }, index: number) => {
        switch (entry.type) {
            case 'number':
                return (
                    <NumberInput
                        label="值"
                        placeholder="输入数字"
                        value={typeof entry.value === 'number' ? entry.value : (parseFloat(String(entry.value)) || 0)}
                        onChange={(val) => handleValueChange(index, val || 0)}
                        style={{ flex: 1 }}
                    />
                );
            case 'boolean':
                return (
                    <Select
                        label="值"
                        data={[
                            { value: 'true', label: 'true' },
                            { value: 'false', label: 'false' }
                        ]}
                        value={String(entry.value)}
                        onChange={(val) => handleValueChange(index, val === 'true')}
                        style={{ flex: 1 }}
                    />
                );
            default:
                return (
                    <FormInput
                        label="值"
                        placeholder="输入字符串"
                        value={String(entry.value || '')}
                        onChange={(e) => handleValueChange(index, e.target.value)}
                        style={{ flex: 1 }}
                    />
                );
        }
    };

    return (
        <Stack gap="sm">
            {entries.length === 0 ? (
                <Card p="md" style={{ backgroundColor: 'var(--mantine-color-dark-7)', textAlign: 'center' }}>
                    <FormInput
                        value="暂无数据项"
                        disabled
                        styles={{ input: { textAlign: 'center', color: 'var(--mantine-color-dimmed)' } }}
                    />
                </Card>
            ) : (
                entries.map((entry, index) => (
                    <Card
                        key={index}
                        p="md"
                        withBorder
                        style={{ backgroundColor: 'var(--mantine-color-dark-7)' }}
                    >
                        <Stack gap="xs">
                            <Group gap="xs" align="flex-start">
                                <FormInput
                                    label="键"
                                    placeholder="例如: durability"
                                    value={entry.key}
                                    onChange={(e) => handleKeyChange(index, e.target.value)}
                                    style={{ flex: 1 }}
                                />
                                <Select
                                    label="类型"
                                    data={[
                                        { value: 'string', label: '字符串' },
                                        { value: 'number', label: '数字' },
                                        { value: 'boolean', label: '布尔值' }
                                    ]}
                                    value={entry.type}
                                    onChange={(val) => handleTypeChange(index, val as ValueType)}
                                    style={{ width: 120 }}
                                    mt={24}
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
                            {renderValueInput(entry, index)}
                        </Stack>
                    </Card>
                ))
            )}
            <Button
                variant="light"
                leftSection={<IconPlus size={14} />}
                onClick={handleAdd}
            >
                添加数据项
            </Button>
        </Stack>
    );
}


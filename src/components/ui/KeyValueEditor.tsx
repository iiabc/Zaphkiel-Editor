import { Stack, Group, ActionIcon, Button, Card, TextInput, Textarea, Select } from '@mantine/core';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { useState, useEffect } from 'react';
import { FormInput, FormTextarea } from './index';

interface KeyValueEditorProps {
    value: Record<string, string> | Record<string, string[]>;
    onChange: (value: Record<string, string> | Record<string, string[]>) => void;
    valueType?: 'string' | 'string[]';
    keyPlaceholder?: string;
    valuePlaceholder?: string;
    keyLabel?: string;
    valueLabel?: string;
    emptyMessage?: string;
    suggestedKeys?: string[]; // 建议的键名列表
}

export function KeyValueEditor({
    value,
    onChange,
    valueType = 'string',
    keyPlaceholder = '键名',
    valuePlaceholder = '值',
    keyLabel = '键',
    valueLabel = '值',
    emptyMessage = '暂无键值对',
    suggestedKeys = []
}: KeyValueEditorProps) {
    const [entries, setEntries] = useState<Array<{ key: string; value: string | string[] }>>(() => {
        return Object.entries(value || {}).map(([k, v]) => ({
            key: k,
            value: v
        }));
    });

    useEffect(() => {
        setEntries(Object.entries(value || {}).map(([k, v]) => ({
            key: k,
            value: v
        })));
    }, [value]);

    const handleAdd = () => {
        // 优先使用建议的键名（排除已存在的）
        const existingKeys = new Set(entries.map(e => e.key));
        const availableSuggested = suggestedKeys.filter(k => !existingKeys.has(k));
        const newKey = availableSuggested.length > 0 
            ? availableSuggested[0]
            : `key_${entries.length + 1}`;
        const newValue = valueType === 'string' ? '' : [];
        setEntries([...entries, { key: newKey, value: newValue }]);
        updateValue([...entries, { key: newKey, value: newValue }]);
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

    const handleValueChange = (index: number, newValue: string | string[]) => {
        const newEntries = [...entries];
        newEntries[index].value = newValue;
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const updateValue = (newEntries: Array<{ key: string; value: string | string[] }>) => {
        const newValue: Record<string, string> | Record<string, string[]> = {};
        newEntries.forEach(entry => {
            if (entry.key.trim()) {
                if (valueType === 'string[]') {
                    // 对于字符串数组类型，确保值是数组
                    newValue[entry.key] = Array.isArray(entry.value) ? entry.value : [];
                } else {
                    // 对于字符串类型，确保值是字符串
                    newValue[entry.key] = typeof entry.value === 'string' ? entry.value : '';
                }
            }
        });
        onChange(newValue);
    };

    return (
        <Stack gap="sm">
            {entries.length === 0 ? (
                <Card p="md" style={{ backgroundColor: 'var(--mantine-color-dark-7)', textAlign: 'center' }}>
                    <TextInput
                        value={emptyMessage}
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
                                {suggestedKeys.length > 0 ? (
                                    <Select
                                        label={keyLabel}
                                        placeholder={keyPlaceholder}
                                        value={entry.key}
                                        onChange={(val) => handleKeyChange(index, val || '')}
                                        data={suggestedKeys.map(k => ({ value: k, label: k }))}
                                        searchable
                                        style={{ flex: 1 }}
                                    />
                                ) : (
                                    <FormInput
                                        label={keyLabel}
                                        placeholder={keyPlaceholder}
                                        value={entry.key}
                                        onChange={(e) => handleKeyChange(index, e.target.value)}
                                        style={{ flex: 1 }}
                                    />
                                )}
                                <ActionIcon
                                    color="red"
                                    variant="subtle"
                                    onClick={() => handleRemove(index)}
                                    mt={24}
                                >
                                    <IconTrash size={16} />
                                </ActionIcon>
                            </Group>
                            {valueType === 'string' ? (
                                <FormInput
                                    label={valueLabel}
                                    placeholder={valuePlaceholder}
                                    value={entry.value as string}
                                    onChange={(e) => handleValueChange(index, e.target.value)}
                                />
                            ) : (
                                <FormTextarea
                                    label={valueLabel}
                                    placeholder={valuePlaceholder}
                                    value={Array.isArray(entry.value) ? entry.value.join('\n') : ''}
                                    onChange={(e) => {
                                        const lines = e.target.value.split('\n').filter(l => l.trim() || l === '');
                                        handleValueChange(index, lines);
                                    }}
                                    minRows={3}
                                />
                            )}
                        </Stack>
                    </Card>
                ))
            )}
            <Button
                variant="light"
                leftSection={<IconPlus size={14} />}
                onClick={handleAdd}
            >
                添加键值对
            </Button>
        </Stack>
    );
}


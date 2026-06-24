import { Stack, Group, ActionIcon, Button, Card, Text } from '@mantine/core';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { useState, useEffect } from 'react';
import { FormInput, FormScript } from '@/components/ui';

interface DataMapperEditorProps {
    value: Record<string, string>;
    onChange: (value: Record<string, string>) => void;
}

export function DataMapperEditor({ value, onChange }: DataMapperEditorProps) {
    const [entries, setEntries] = useState<Array<{ key: string; value: string }>>(() => {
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
        const newKey = `mapper_${entries.length + 1}`;
        setEntries([...entries, { key: newKey, value: '' }]);
        updateValue([...entries, { key: newKey, value: '' }]);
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

    const handleValueChange = (index: number, newValue: string) => {
        const newEntries = [...entries];
        newEntries[index].value = newValue || '';
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const updateValue = (newEntries: Array<{ key: string; value: string }>) => {
        const newValue: Record<string, string> = {};
        newEntries.forEach(entry => {
            if (entry.key.trim()) {
                newValue[entry.key] = entry.value || '';
            }
        });
        onChange(newValue);
    };

    return (
        <Stack gap="sm">
            {entries.length === 0 ? (
                <Card p="md" style={{ backgroundColor: 'var(--mantine-color-dark-7)', textAlign: 'center' }}>
                    <Text size="sm" c="dimmed">暂无数据映射</Text>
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
                                    label="映射键"
                                    placeholder="例如: damage"
                                    value={entry.key}
                                    onChange={(e) => handleKeyChange(index, e.target.value)}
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
                            <FormScript
                                label="Kether 脚本"
                                description="数据映射脚本，例如: it 或 case &attack-speed [...]"
                                value={entry.value}
                                onChange={(val) => handleValueChange(index, val || '')}
                                height="150px"
                            />
                        </Stack>
                    </Card>
                ))
            )}
            <Button
                variant="light"
                leftSection={<IconPlus size={14} />}
                onClick={handleAdd}
            >
                添加数据映射
            </Button>
        </Stack>
    );
}


import { Stack, TextInput, Text, Box, Card, Group, Badge, Collapse, ActionIcon } from '@mantine/core';
import { IconSearch, IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import { useState, useMemo, useCallback } from 'react';
import { ComponentDefinition } from '@/store/useApiStore';
import { ItemMetaFields } from './meta/ItemMetaFields';

interface ItemMetaListProps {
    components: ComponentDefinition[];
    data: any;
    onChange: (newData: any) => void;
}

export function ItemMetaList({ components, data, onChange }: ItemMetaListProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [openedCards, setOpenedCards] = useState<Record<string, boolean>>({});

    // 过滤组件
    const filteredComponents = useMemo(() => {
        if (!searchQuery.trim()) return components;
        
        const query = searchQuery.toLowerCase();
        return components.filter(comp => {
            const nameMatch = comp.name.toLowerCase().includes(query);
            const idMatch = comp.id.toLowerCase().includes(query);
            const categoryMatch = comp.category.toLowerCase().includes(query);
            const fieldMatch = comp.fields.some(f => 
                f.name.toLowerCase().includes(query) || 
                f.label.toLowerCase().includes(query)
            );
            return nameMatch || idMatch || categoryMatch || fieldMatch;
        });
    }, [components, searchQuery]);

    const handleItemChange = useCallback((itemId: string, newValue: any) => {
        const newData = { ...data };

        if (newValue === undefined || newValue === null || newValue === '' ||
            (typeof newValue === 'object' && Object.keys(newValue).length === 0)) {
            delete newData[itemId];
        } else {
            newData[itemId] = newValue;
        }

        onChange(newData);
    }, [data, onChange]);

    const toggleCard = (id: string) => {
        setOpenedCards(prev => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <Stack gap="md">
            <TextInput
                placeholder="搜索元数据组件..."
                leftSection={<IconSearch size={16} />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />

            {filteredComponents.length === 0 ? (
                <Box py="xl">
                    <Text c="dimmed" ta="center" size="sm">
                        {searchQuery ? '未找到匹配的组件' : '暂无可用的元数据组件'}
                    </Text>
                </Box>
            ) : (
                <Stack gap="sm">
                    {filteredComponents.map((component) => {
                        const itemData = data?.[component.id];
                        const isOpened = openedCards[component.id] || false;

                        return (
                            <Card
                                key={component.id}
                                shadow="sm"
                                padding="md"
                                radius="md"
                                withBorder
                                style={{
                                    borderColor: isOpened ? 'var(--mantine-color-blue-6)' : 'var(--mantine-color-dark-4)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <Group justify="space-between" wrap="nowrap" onClick={() => toggleCard(component.id)} style={{ cursor: 'pointer' }}>
                                    <Box style={{ flex: 1, minWidth: 0 }}>
                                        <Group gap="xs" wrap="nowrap">
                                            <Text size="sm" fw={600} truncate>
                                                {component.name}
                                            </Text>
                                            <Badge size="xs" variant="light" color="blue">
                                                {component.category}
                                            </Badge>
                                        </Group>
                                    </Box>
                                    <ActionIcon variant="subtle" size="sm">
                                        {isOpened ? <IconChevronUp size={16} /> : <IconChevronDown size={16} />}
                                    </ActionIcon>
                                </Group>

                                <Collapse in={isOpened} transitionDuration={200}>
                                    <Box mt="md" pt="md" style={{ borderTop: '1px solid var(--mantine-color-dark-4)' }}>
                                        <ItemMetaFields
                                            component={component}
                                            value={itemData}
                                            onChange={(val) => handleItemChange(component.id, val)}
                                        />
                                    </Box>
                                </Collapse>
                            </Card>
                        );
                    })}
                </Stack>
            )}
        </Stack>
    );
}


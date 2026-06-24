import { ScrollArea, Box, Stack, Title, Text } from '@mantine/core';
import { DEFAULT_API_DATA } from '@/store/defaultApiData';
import { ItemMetaList } from './ItemMetaList';

interface ItemMetaEditorProps {
    itemId: string;
    itemData: any;
    onUpdate: (newData: any) => void;
}

export function ItemMetaEditor({ itemId, itemData, onUpdate }: ItemMetaEditorProps) {
    const itemMetaComponents = DEFAULT_API_DATA.itemMetaComponents || [];

    const handleMetaChange = (newMeta: any) => {
        onUpdate({ ...itemData, meta: newMeta });
    };

    return (
        <ScrollArea style={{ flex: 1 }}>
            <Box p="xl">
                <Stack gap="md">
                    <Title order={4}>元数据配置</Title>
                    <Text size="sm" c="dimmed">
                        配置物品的元数据，包括属性、附魔、效果等
                    </Text>
                    
                    <ItemMetaList
                        components={itemMetaComponents}
                        data={itemData.meta || {}}
                        onChange={handleMetaChange}
                    />
                </Stack>
            </Box>
        </ScrollArea>
    );
}


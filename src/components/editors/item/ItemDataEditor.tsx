import { ScrollArea, Box, Stack, Title, Text } from '@mantine/core';
import { FormSection } from '@/components/ui';
import { DataMapperEditor } from './DataMapperEditor';
import { DataEditor } from './DataEditor';

interface ItemDataEditorProps {
    itemId: string;
    itemData: any;
    onUpdate: (newData: any) => void;
}

export function ItemDataEditor({ itemId, itemData, onUpdate }: ItemDataEditorProps) {
    const handleDataChange = (data: Record<string, any>) => {
        onUpdate({ ...itemData, data });
    };

    const handleDataMapperChange = (mapper: Record<string, string>) => {
        onUpdate({ ...itemData, 'data-mapper': mapper });
    };

    const data = itemData.data || {};
    const dataMapper = itemData['data-mapper'] || {};

    return (
        <ScrollArea style={{ flex: 1 }}>
            <Box p="xl">
                <Stack gap="md">
                    <Title order={4}>数据配置</Title>
                    
                    <FormSection>
                        <Title order={5}>物品数据 (data)</Title>
                        <Text size="sm" c="dimmed" mb="md">
                            物品数据，用于存储自定义数据，支持字符串、数字、布尔值类型
                        </Text>
                        <DataEditor
                            value={data}
                            onChange={handleDataChange}
                        />
                    </FormSection>

                    <FormSection>
                        <Title order={5}>数据映射 (data-mapper)</Title>
                        <Text size="sm" c="dimmed" mb="md">
                            数据映射，用于将数据字段映射到展示变量，支持 Kether 脚本
                        </Text>
                        <DataMapperEditor
                            value={dataMapper}
                            onChange={handleDataMapperChange}
                        />
                    </FormSection>
                </Stack>
            </Box>
        </ScrollArea>
    );
}


import { Stack, Group, ActionIcon, Button, Card } from '@mantine/core';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { useState, useEffect } from 'react';
import { FormInput, FormTagsInput } from '@/components/ui';

interface BlockListEditorProps {
    value: string[];
    onChange: (value: string[]) => void;
    label?: string;
    description?: string;
}

export function BlockListEditor({ value, onChange, label = '方块列表', description }: BlockListEditorProps) {
    const [blocks, setBlocks] = useState<string[]>(value || []);

    useEffect(() => {
        setBlocks(value || []);
    }, [value]);

    const handleChange = (newBlocks: string[]) => {
        setBlocks(newBlocks);
        onChange(newBlocks);
    };

    return (
        <Stack gap="sm">
            <FormTagsInput
                label={label}
                description={description || '输入方块 ID，如 minecraft:stone'}
                value={blocks}
                onChange={handleChange}
                placeholder="输入方块 ID 后按回车"
            />
        </Stack>
    );
}


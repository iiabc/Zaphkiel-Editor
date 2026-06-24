import { Stack, MultiSelect } from '@mantine/core';

interface ItemFlagEditorProps {
    value: string[];
    onChange: (value: string[]) => void;
}

const ITEM_FLAGS = [
    { value: 'HIDE_ENCHANTS', label: '隐藏附魔 (HIDE_ENCHANTS)' },
    { value: 'HIDE_ATTRIBUTES', label: '隐藏属性 (HIDE_ATTRIBUTES)' },
    { value: 'HIDE_UNBREAKABLE', label: '隐藏不可破坏 (HIDE_UNBREAKABLE)' },
    { value: 'HIDE_DESTROYS', label: '隐藏可破坏 (HIDE_DESTROYS)' },
    { value: 'HIDE_PLACED_ON', label: '隐藏可放置 (HIDE_PLACED_ON)' },
    { value: 'HIDE_POTION_EFFECTS', label: '隐藏药水效果 (HIDE_POTION_EFFECTS)' },
    { value: 'HIDE_ARMOR_TRIM', label: '隐藏盔甲装饰 (HIDE_ARMOR_TRIM)' }
];

export function ItemFlagEditor({ value, onChange }: ItemFlagEditorProps) {
    return (
        <Stack gap="sm">
            <MultiSelect
                label="物品标志"
                description="选择要隐藏的物品标志"
                data={ITEM_FLAGS}
                value={value || []}
                onChange={(val) => onChange(val || [])}
                searchable
            />
        </Stack>
    );
}


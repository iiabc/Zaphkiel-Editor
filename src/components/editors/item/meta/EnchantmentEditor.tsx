import { Stack, Group, ActionIcon, Button, Card, Text } from '@mantine/core';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { useState, useEffect } from 'react';
import { FormInput, FormSelect } from '@/components/ui';

interface EnchantmentEntry {
    enchantment: string;
    level: number;
}

interface EnchantmentEditorProps {
    value: Record<string, number>;
    onChange: (value: Record<string, number>) => void;
}

const ENCHANTMENTS = [
    { value: 'PROTECTION', label: '保护 (PROTECTION)' },
    { value: 'FIRE_PROTECTION', label: '火焰保护 (FIRE_PROTECTION)' },
    { value: 'FEATHER_FALLING', label: '摔落保护 (FEATHER_FALLING)' },
    { value: 'BLAST_PROTECTION', label: '爆炸保护 (BLAST_PROTECTION)' },
    { value: 'PROJECTILE_PROTECTION', label: '弹射物保护 (PROJECTILE_PROTECTION)' },
    { value: 'RESPIRATION', label: '水下呼吸 (RESPIRATION)' },
    { value: 'AQUA_AFFINITY', label: '水下速掘 (AQUA_AFFINITY)' },
    { value: 'THORNS', label: '荆棘 (THORNS)' },
    { value: 'DEPTH_STRIDER', label: '深海探索者 (DEPTH_STRIDER)' },
    { value: 'FROST_WALKER', label: '冰霜行者 (FROST_WALKER)' },
    { value: 'BINDING_CURSE', label: '绑定诅咒 (BINDING_CURSE)' },
    { value: 'SOUL_SPEED', label: '灵魂疾行 (SOUL_SPEED)' },
    { value: 'SHARPNESS', label: '锋利 (SHARPNESS)' },
    { value: 'SMITE', label: '亡灵杀手 (SMITE)' },
    { value: 'BANE_OF_ARTHROPODS', label: '节肢杀手 (BANE_OF_ARTHROPODS)' },
    { value: 'KNOCKBACK', label: '击退 (KNOCKBACK)' },
    { value: 'FIRE_ASPECT', label: '火焰附加 (FIRE_ASPECT)' },
    { value: 'LOOTING', label: '抢夺 (LOOTING)' },
    { value: 'SWEEPING_EDGE', label: '横扫之刃 (SWEEPING_EDGE)' },
    { value: 'EFFICIENCY', label: '效率 (EFFICIENCY)' },
    { value: 'SILK_TOUCH', label: '精准采集 (SILK_TOUCH)' },
    { value: 'UNBREAKING', label: '耐久 (UNBREAKING)' },
    { value: 'FORTUNE', label: '时运 (FORTUNE)' },
    { value: 'POWER', label: '力量 (POWER)' },
    { value: 'PUNCH', label: '冲击 (PUNCH)' },
    { value: 'FLAME', label: '火矢 (FLAME)' },
    { value: 'INFINITY', label: '无限 (INFINITY)' },
    { value: 'LUCK_OF_THE_SEA', label: '海之眷顾 (LUCK_OF_THE_SEA)' },
    { value: 'LURE', label: '饵钓 (LURE)' },
    { value: 'LUCK', label: '幸运 (LUCK)' },
    { value: 'MENDING', label: '经验修补 (MENDING)' },
    { value: 'VANISHING_CURSE', label: '消失诅咒 (VANISHING_CURSE)' }
];

export function EnchantmentEditor({ value, onChange }: EnchantmentEditorProps) {
    const [entries, setEntries] = useState<EnchantmentEntry[]>(() => {
        return Object.entries(value || {}).map(([enchant, level]) => ({
            enchantment: enchant,
            level: typeof level === 'number' ? level : parseInt(String(level)) || 1
        }));
    });

    useEffect(() => {
        const result = Object.entries(value || {}).map(([enchant, level]) => ({
            enchantment: enchant,
            level: typeof level === 'number' ? level : parseInt(String(level)) || 1
        }));
        setEntries(result.length > 0 ? result : [{ enchantment: '', level: 1 }]);
    }, [value]);

    const handleAdd = () => {
        setEntries([...entries, { enchantment: '', level: 1 }]);
    };

    const handleRemove = (index: number) => {
        const newEntries = entries.filter((_, i) => i !== index);
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const handleChange = (index: number, field: keyof EnchantmentEntry, newValue: string | number) => {
        const newEntries = [...entries];
        newEntries[index][field] = newValue as any;
        setEntries(newEntries);
        updateValue(newEntries);
    };

    const updateValue = (newEntries: EnchantmentEntry[]) => {
        const newValue: Record<string, number> = {};
        newEntries.forEach(entry => {
            if (entry.enchantment && entry.level > 0) {
                newValue[entry.enchantment] = entry.level;
            }
        });
        onChange(newValue);
    };

    return (
        <Stack gap="sm">
            {entries.map((entry, index) => (
                <Card key={index} p="md" withBorder style={{ backgroundColor: 'var(--mantine-color-dark-7)' }}>
                    <Group gap="xs" align="flex-start">
                        <FormSelect
                            label="附魔类型"
                            description="选择附魔类型"
                            data={ENCHANTMENTS}
                            value={entry.enchantment}
                            onChange={(val) => handleChange(index, 'enchantment', val || '')}
                            searchable
                            creatable
                            getCreateLabel={(query) => `创建 "${query}"`}
                            onCreate={(query) => {
                                return { value: query, label: `${query} (自定义)` };
                            }}
                            style={{ flex: 1 }}
                        />
                        <FormInput
                            label="等级"
                            type="number"
                            value={entry.level.toString()}
                            onChange={(e) => handleChange(index, 'level', parseInt(e.target.value) || 1)}
                            style={{ width: 100 }}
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
                </Card>
            ))}
            <Button
                variant="light"
                leftSection={<IconPlus size={14} />}
                onClick={handleAdd}
            >
                添加附魔
            </Button>
        </Stack>
    );
}


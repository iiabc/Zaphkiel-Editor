import { ComponentDefinition } from '@/store/useApiStore';
import { AttributeEditor } from './AttributeEditor';
import { EnchantmentEditor } from './EnchantmentEditor';
import { ItemFlagEditor } from './ItemFlagEditor';
import { BlockListEditor } from './BlockListEditor';
import { ColorEditor } from './ColorEditor';
import { DynamicMetaFields } from '../../quest/meta/DynamicMetaFields';
import { Stack, Switch, TextInput } from '@mantine/core';
import { FormInput, FormSwitch, FormTextarea, FormSelect } from '@/components/ui';
import { DebouncedNumberInput } from '@/components/ui/DebouncedInput';

interface ItemMetaFieldsProps {
    component: ComponentDefinition;
    value: any;
    onChange: (value: any) => void;
}

export function ItemMetaFields({ component, value, onChange }: ItemMetaFieldsProps) {
    // 根据不同的 Meta 类型使用专门的编辑器
    switch (component.id) {
        case 'attribute':
            return (
                <AttributeEditor
                    value={value || {}}
                    onChange={onChange}
                />
            );

        case 'enchantment':
            return (
                <EnchantmentEditor
                    value={value || {}}
                    onChange={onChange}
                />
            );

        case 'itemflag':
            return (
                <ItemFlagEditor
                    value={value || []}
                    onChange={onChange}
                />
            );

        case 'can-destroy':
        case 'can-place-on':
            return (
                <BlockListEditor
                    value={value || []}
                    onChange={onChange}
                    label={component.id === 'can-destroy' ? '可破坏方块列表' : '可放置方块列表'}
                    description={`输入方块 ID，如 minecraft:stone`}
                />
            );

        case 'color':
            return (
                <ColorEditor
                    value={value || ''}
                    onChange={onChange}
                />
            );

        case 'unbreakable':
        case 'unique':
        case 'shiny':
            return (
                <FormSwitch
                    label={component.fields[0]?.label || component.name}
                    description={component.fields[0]?.description}
                    checked={value === true}
                    onChange={(e) => onChange(e.currentTarget.checked)}
                />
            );

        case 'data':
        case 'custom-model-data':
            return (
                <DebouncedNumberInput
                    label={component.fields[0]?.label || component.name}
                    description={component.fields[0]?.description}
                    value={value || 0}
                    onChange={(val) => onChange(val || 0)}
                    debounceMs={800}
                />
            );

        case 'item-model':
        case 'tiphareth':
        case 'spawner':
        case 'icon':
            return (
                <FormInput
                    label={component.fields[0]?.label || component.name}
                    description={component.fields[0]?.description}
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                />
            );

        case 'skull':
            // Skull 有多个字段，需要特殊处理
            return (
                <Stack gap="md">
                    <FormInput
                        label="玩家名称 (owner)"
                        description="头颅的玩家名称"
                        value={value?.owner || ''}
                        onChange={(e) => onChange({ ...value, owner: e.target.value })}
                    />
                    <FormInput
                        label="纹理值 (textures.value)"
                        description="自定义头颅纹理值（Base64）"
                        value={value?.['textures']?.['value'] || ''}
                        onChange={(e) => onChange({
                            ...value,
                            textures: {
                                ...value?.textures,
                                value: e.target.value
                            }
                        })}
                    />
                    <FormInput
                        label="纹理 UUID (textures.id)"
                        description="纹理 UUID（可选）"
                        value={value?.['textures']?.['id'] || ''}
                        onChange={(e) => onChange({
                            ...value,
                            textures: {
                                ...value?.textures,
                                id: e.target.value
                            }
                        })}
                    />
                    <FormInput
                        label="HeadDatabase ID (head-database)"
                        description="HeadDatabase 插件中的头颅 ID"
                        value={value?.['head-database'] || ''}
                        onChange={(e) => onChange({ ...value, 'head-database': e.target.value })}
                    />
                </Stack>
            );

        case 'potion':
            // Potion 有 base 和效果列表
            const POTION_BASE_TYPES = [
                { value: 'WATER', label: '水瓶 (WATER)' },
                { value: 'MUNDANE', label: '粗制的药水 (MUNDANE)' },
                { value: 'THICK', label: '浓稠的药水 (THICK)' },
                { value: 'AWKWARD', label: ' awkward 药水 (AWKWARD)' },
                { value: 'NIGHT_VISION', label: '夜视药水 (NIGHT_VISION)' },
                { value: 'INVISIBILITY', label: '隐身药水 (INVISIBILITY)' }
            ];
            return (
                <Stack gap="md">
                    <FormSelect
                        label="基础药水类型 (base)"
                        description="选择基础药水类型"
                        data={POTION_BASE_TYPES}
                        value={value?.base || ''}
                        onChange={(val) => onChange({ ...value, base: val || '' })}
                        searchable
                        creatable
                        getCreateLabel={(query) => `创建 "${query}"`}
                        onCreate={(query) => {
                            return { value: query, label: `${query} (自定义)` };
                        }}
                    />
                    <FormTextarea
                        label="药水效果"
                        description="格式: 效果类型: 持续时间-等级，每行一个。例如: SPEED: 60-1 表示速度效果持续60刻，等级1。常见效果: SPEED(速度), SLOWNESS(缓慢), HASTE(急迫), MINING_FATIGUE(挖掘疲劳), STRENGTH(力量), INSTANT_HEALTH(瞬间治疗), INSTANT_DAMAGE(瞬间伤害), JUMP_BOOST(跳跃提升), NAUSEA(反胃), REGENERATION(生命恢复), RESISTANCE(抗性提升), FIRE_RESISTANCE(防火), WATER_BREATHING(水下呼吸), INVISIBILITY(隐身), BLINDNESS(失明), NIGHT_VISION(夜视), HUNGER(饥饿), WEAKNESS(虚弱), POISON(中毒), WITHER(凋零), HEALTH_BOOST(生命提升), ABSORPTION(伤害吸收), SATURATION(饱和), GLOWING(发光), LEVITATION(飘浮), LUCK(幸运), UNLUCK(霉运), SLOW_FALLING(缓降), CONDUIT_POWER(潮涌能量), DOLPHINS_GRACE(海豚的恩惠), BAD_OMEN(不祥之兆), HERO_OF_THE_VILLAGE(村庄英雄), DARKNESS(黑暗)"
                        value={Object.entries(value || {}).filter(([k]) => k !== 'base').map(([k, v]) => `${k}: ${v}`).join('\n')}
                        onChange={(e) => {
                            const lines = e.target.value.split('\n').filter(l => l.trim());
                            const newValue: any = { ...value };
                            lines.forEach(line => {
                                const [effect, durationLevel] = line.split(':').map(s => s.trim());
                                if (effect && durationLevel) {
                                    newValue[effect] = durationLevel;
                                }
                            });
                            onChange(newValue);
                        }}
                        minRows={5}
                    />
                </Stack>
            );

        default:
            // 对于其他类型，使用通用的 DynamicMetaFields
            const params = component.fields.map(field => ({
                name: field.name,
                type: field.pattern === 'Boolean' ? 'boolean' :
                      field.pattern === 'Number' ? 'number' :
                      field.pattern === 'Section' || field.pattern === 'Array<String>' ? 'section' :
                      'string',
                required: false,
                options: field.options || [],
                description: field.description || field.label
            }));

            const optionType = component.fields.length === 1 && component.fields[0].pattern === 'String'
                ? 'TEXT'
                : component.fields.some(f => f.pattern === 'Section')
                ? 'SECTION'
                : 'ANY';

            return (
                <DynamicMetaFields
                    params={params}
                    optionType={optionType}
                    value={value}
                    onChange={onChange}
                />
            );
    }
}


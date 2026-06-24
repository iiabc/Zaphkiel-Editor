import { Popover, Button, Stack, Text, Group, ActionIcon, Badge, TextInput, Box } from '@mantine/core';
import { IconVariable, IconChevronDown, IconPlus } from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import { useItemVariables } from '@/hooks/useItemVariables';
import { useState } from 'react';

interface VariableSelectorProps {
    onSelect: (variable: string) => void;
    type?: 'name' | 'lore' | 'data-mapper' | 'all';
    position?: 'left' | 'right' | 'bottom' | 'top';
    displayVariables?: string[]; // 展示方案中定义的变量（优先显示）
    onCreateVariable?: (variableName: string) => void; // 创建新变量的回调
    allowCreate?: boolean; // 是否允许创建新变量
}

export function VariableSelector({ 
    onSelect, 
    type = 'all', 
    position = 'bottom', 
    displayVariables = [],
    onCreateVariable,
    allowCreate = false
}: VariableSelectorProps) {
    const [opened, { toggle, close }] = useDisclosure(false);
    const [newVariableName, setNewVariableName] = useState('');
    const { nameVars, loreVars, dataMapperKeys, allVars } = useItemVariables();

    const getVariables = () => {
        switch (type) {
            case 'name':
                return nameVars;
            case 'lore':
                return loreVars;
            case 'data-mapper':
                return dataMapperKeys;
            default:
                return allVars;
        }
    };

    const itemVariables = getVariables();
    // 合并展示方案变量和物品变量，展示方案变量优先
    const allVariables = Array.from(new Set([...displayVariables, ...itemVariables]));
    const hasVariables = allVariables.length > 0;

    const handleSelect = (variable: string) => {
        onSelect(variable);
        close();
    };

    const handleCreateVariable = () => {
        const varName = newVariableName.trim();
        if (varName && !displayVariables.includes(varName) && !allVars.includes(varName)) {
            if (onCreateVariable) {
                onCreateVariable(varName);
            }
            handleSelect(`<${varName}>`);
            setNewVariableName('');
        }
    };

    return (
        <Popover opened={opened} onChange={toggle} position={position} width={300} withArrow>
            <Popover.Target>
                <ActionIcon
                    variant="subtle"
                    color={hasVariables ? "blue" : "gray"}
                    onClick={toggle}
                    title="插入变量"
                >
                    <IconVariable size={16} />
                </ActionIcon>
            </Popover.Target>
            <Popover.Dropdown>
                <Stack gap="xs" style={{ maxHeight: '70vh', display: 'flex', flexDirection: 'column' }}>
                    <Group justify="space-between" style={{ flexShrink: 0 }}>
                        <Text size="sm" fw={500}>可用变量</Text>
                        <Badge size="xs" variant="light">{allVariables.length}</Badge>
                    </Group>
                    {allVariables.length === 0 ? (
                        <Text size="sm" c="dimmed" ta="center" py="md">
                            暂无可用变量
                        </Text>
                    ) : (
                        <Stack gap={4} style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
                            {type === 'all' && (
                                <>
                                    {displayVariables.length > 0 && (
                                        <>
                                            <Text size="xs" fw={600} c="blue" mt="xs">展示方案变量（优先）</Text>
                                            {displayVariables.map(v => (
                                                <Button
                                                    key={v}
                                                    variant="light"
                                                    color="blue"
                                                    size="xs"
                                                    fullWidth
                                                    justify="flex-start"
                                                    onClick={() => handleSelect(`<${v}>`)}
                                                    styles={{
                                                        root: {
                                                            textAlign: 'left',
                                                            height: 'auto',
                                                            padding: '4px 8px'
                                                        },
                                                        label: {
                                                            fontFamily: 'monospace',
                                                            fontSize: '12px'
                                                        }
                                                    }}
                                                >
                                                    &lt;{v}&gt;
                                                </Button>
                                            ))}
                                        </>
                                    )}
                                    {nameVars.length > 0 && (
                                        <>
                                            <Text size="xs" fw={600} c="dimmed" mt="xs">名称变量</Text>
                                            {nameVars.map(v => (
                                                <Button
                                                    key={v}
                                                    variant="subtle"
                                                    size="xs"
                                                    fullWidth
                                                    justify="flex-start"
                                                    onClick={() => handleSelect(`<${v}>`)}
                                                    styles={{
                                                        root: {
                                                            textAlign: 'left',
                                                            height: 'auto',
                                                            padding: '4px 8px'
                                                        },
                                                        label: {
                                                            fontFamily: 'monospace',
                                                            fontSize: '12px'
                                                        }
                                                    }}
                                                >
                                                    &lt;{v}&gt;
                                                </Button>
                                            ))}
                                        </>
                                    )}
                                    {loreVars.length > 0 && (
                                        <>
                                            <Text size="xs" fw={600} c="dimmed" mt="xs">描述变量</Text>
                                            {loreVars.map(v => (
                                                <Button
                                                    key={v}
                                                    variant="subtle"
                                                    size="xs"
                                                    fullWidth
                                                    justify="flex-start"
                                                    onClick={() => handleSelect(`<${v}>`)}
                                                    styles={{
                                                        root: {
                                                            textAlign: 'left',
                                                            height: 'auto',
                                                            padding: '4px 8px'
                                                        },
                                                        label: {
                                                            fontFamily: 'monospace',
                                                            fontSize: '12px'
                                                        }
                                                    }}
                                                >
                                                    &lt;{v}&gt;
                                                </Button>
                                            ))}
                                        </>
                                    )}
                                    {dataMapperKeys.length > 0 && (
                                        <>
                                            <Text size="xs" fw={600} c="dimmed" mt="xs">数据映射</Text>
                                            {dataMapperKeys.map(v => (
                                                <Button
                                                    key={v}
                                                    variant="subtle"
                                                    size="xs"
                                                    fullWidth
                                                    justify="flex-start"
                                                    onClick={() => handleSelect(`<${v}>`)}
                                                    styles={{
                                                        root: {
                                                            textAlign: 'left',
                                                            height: 'auto',
                                                            padding: '4px 8px'
                                                        },
                                                        label: {
                                                            fontFamily: 'monospace',
                                                            fontSize: '12px'
                                                        }
                                                    }}
                                                >
                                                    &lt;{v}&gt;
                                                </Button>
                                            ))}
                                        </>
                                    )}
                                </>
                            )}
                            {type !== 'all' && (
                                <>
                                    {displayVariables.length > 0 && (
                                        <>
                                            <Text size="xs" fw={600} c="blue" mt="xs">展示方案变量</Text>
                                            {displayVariables.map(v => (
                                                <Button
                                                    key={v}
                                                    variant="light"
                                                    color="blue"
                                                    size="xs"
                                                    fullWidth
                                                    justify="flex-start"
                                                    onClick={() => handleSelect(`<${v}>`)}
                                                    styles={{
                                                        root: {
                                                            textAlign: 'left',
                                                            height: 'auto',
                                                            padding: '4px 8px'
                                                        },
                                                        label: {
                                                            fontFamily: 'monospace',
                                                            fontSize: '12px'
                                                        }
                                                    }}
                                                >
                                                    &lt;{v}&gt;
                                                </Button>
                                            ))}
                                        </>
                                    )}
                                    {itemVariables.map(v => (
                                        <Button
                                            key={v}
                                            variant="subtle"
                                            size="xs"
                                            fullWidth
                                            justify="flex-start"
                                            onClick={() => handleSelect(`<${v}>`)}
                                            styles={{
                                                root: {
                                                    textAlign: 'left',
                                                    height: 'auto',
                                                    padding: '4px 8px'
                                                },
                                                label: {
                                                    fontFamily: 'monospace',
                                                    fontSize: '12px'
                                                }
                                            }}
                                        >
                                            &lt;{v}&gt;
                                        </Button>
                                    )                                    )}
                                </>
                            )}
                        </Stack>
                    )}
                    {allowCreate && (
                        <Box style={{ flexShrink: 0, borderTop: '1px solid var(--mantine-color-dark-4)', paddingTop: '8px', marginTop: '4px' }}>
                            <Text size="xs" fw={600} c="dimmed" mb="xs">创建新变量</Text>
                            <Group gap="xs">
                                <TextInput
                                    placeholder="输入变量名（不含 < >）"
                                    value={newVariableName}
                                    onChange={(e) => setNewVariableName(e.target.value)}
                                    size="xs"
                                    style={{ flex: 1 }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleCreateVariable();
                                        }
                                    }}
                                />
                                <Button
                                    size="xs"
                                    leftSection={<IconPlus size={12} />}
                                    onClick={handleCreateVariable}
                                    disabled={!newVariableName.trim() || displayVariables.includes(newVariableName.trim()) || allVars.includes(newVariableName.trim())}
                                >
                                    创建
                                </Button>
                            </Group>
                        </Box>
                    )}
                </Stack>
            </Popover.Dropdown>
        </Popover>
    );
}


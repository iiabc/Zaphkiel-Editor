import { ScrollArea, Box, Stack, Title, Text, Card, Group, Badge, Button, CopyButton } from '@mantine/core';
import { useProjectStore } from '@/store/useProjectStore';
import { parseYaml, toYaml } from '@/utils/yaml-utils';
import { FormSection, FormInput, VariableInput, VariableTextarea } from '@/components/ui';
import { useMemo } from 'react';
import { useDisplayVariables } from '@/hooks/useDisplayVariables';
import { IconCopy, IconCheck } from '@tabler/icons-react';

export default function DisplayForm({ fileId }: { fileId: string }) {
  const file = useProjectStore((state) => state.displayFiles[fileId]);
  const updateFileContent = useProjectStore((state) => state.updateFileContent);

  const parsedData = useMemo(() => {
    return parseYaml(file.content) || {};
  }, [file.content]);

  // 获取第一个展示方案 ID
  const displayId = useMemo(() => {
    const keys = Object.keys(parsedData);
    return keys[0] || 'new_display';
  }, [parsedData]);
  
  const displayData = useMemo(() => parsedData[displayId] || {}, [parsedData, displayId]);

  const handleUpdate = (newData: any, newId?: string) => {
    const idToUse = newId || displayId;
    const newYaml = toYaml({ [idToUse]: newData });
    updateFileContent(fileId, 'display', newYaml);
  };

  // 处理 lore（List<String>）
  const loreText = useMemo(() => {
    if (!displayData.lore || !Array.isArray(displayData.lore)) return '';
    return displayData.lore.join('\n');
  }, [displayData.lore]);

  const handleLoreChange = (text: string) => {
    // 保留所有行，包括空行（用于分隔）
    const lore = text.split('\n');
    handleUpdate({ ...displayData, lore });
  };

  // 提取展示方案中定义的变量
  const { nameVars, loreVars, allVars } = useDisplayVariables(displayData);

  // 处理创建新变量（从输入文本中提取变量）
  const handleCreateVariable = (variableName: string) => {
    // 变量已经通过用户在输入框中输入 <变量名> 的方式创建了
    // 这里只是更新显示，变量会在下次提取时自动识别
    // 不需要额外操作，因为变量是从文本中提取的
  };

  return (
    <ScrollArea style={{ flex: 1, height: '100%' }} type="scroll">
      <Box p="xl" pb="xl">
        <Stack gap="md">
          <Title order={4}>展示方案配置</Title>
          
          <FormSection>
            <FormInput
              label="展示方案 ID"
              description="展示方案的唯一标识符"
              value={displayId}
              onChange={(e) => handleUpdate(displayData, e.target.value)}
            />
            <VariableInput
              label="展示名称"
              description="物品的展示名称，支持变量引用，如 &7&lt;item_name&gt;。点击右侧图标选择变量或创建新变量。"
              value={displayData.name || ''}
              onChange={(e) => handleUpdate({ ...displayData, name: e.target.value })}
              placeholder="&7<item_name>"
              variableType="all"
              displayVariables={allVars}
              onCreateVariable={handleCreateVariable}
              allowCreateVariable={true}
            />
            <VariableTextarea
              label="展示描述"
              description="物品的展示描述列表，每行一条，支持变量引用，如 &9&lt;item_type&gt;。点击右侧图标选择变量或创建新变量。"
              value={loreText}
              onChange={(e) => handleLoreChange(e.target.value)}
              minRows={10}
              autosize={false}
              placeholder="&9<item_type>&#10;&f<item_description...>"
              variableType="all"
              displayVariables={allVars}
              onCreateVariable={handleCreateVariable}
              allowCreateVariable={true}
            />
          </FormSection>

          {allVars.length > 0 && (
            <FormSection>
              <Title order={5} mb="md">已定义的变量</Title>
              <Text size="sm" c="dimmed" mb="md">
                当前展示方案中使用的变量（从名称和描述中自动提取）
              </Text>
              <Stack gap="xs">
                {nameVars.length > 0 && (
                  <Card p="sm" withBorder style={{ backgroundColor: 'var(--mantine-color-dark-7)' }}>
                    <Group justify="space-between" mb="xs">
                      <Text size="sm" fw={500}>名称变量</Text>
                      <Badge size="sm" variant="light">{nameVars.length}</Badge>
                    </Group>
                    <Group gap="xs">
                      {nameVars.map(v => (
                        <CopyButton key={v} value={`<${v}>`} timeout={2000}>
                          {({ copied, copy }) => (
                            <Button
                              variant="subtle"
                              size="xs"
                              leftSection={copied ? <IconCheck size={12} /> : <IconCopy size={12} />}
                              onClick={copy}
                              style={{ fontFamily: 'monospace' }}
                            >
                              &lt;{v}&gt;
                            </Button>
                          )}
                        </CopyButton>
                      ))}
                    </Group>
                  </Card>
                )}
                {loreVars.length > 0 && (
                  <Card p="sm" withBorder style={{ backgroundColor: 'var(--mantine-color-dark-7)' }}>
                    <Group justify="space-between" mb="xs">
                      <Text size="sm" fw={500}>描述变量</Text>
                      <Badge size="sm" variant="light">{loreVars.length}</Badge>
                    </Group>
                    <Group gap="xs">
                      {loreVars.map(v => (
                        <CopyButton key={v} value={`<${v}>`} timeout={2000}>
                          {({ copied, copy }) => (
                            <Button
                              variant="subtle"
                              size="xs"
                              leftSection={copied ? <IconCheck size={12} /> : <IconCopy size={12} />}
                              onClick={copy}
                              style={{ fontFamily: 'monospace' }}
                            >
                              &lt;{v}&gt;
                            </Button>
                          )}
                        </CopyButton>
                      ))}
                    </Group>
                  </Card>
                )}
              </Stack>
            </FormSection>
          )}
        </Stack>
      </Box>
    </ScrollArea>
  );
}


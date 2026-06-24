import { Textarea, TextareaProps, Group, Text, Badge } from '@mantine/core';

export function FormTextarea(props: TextareaProps) {
    const renderLabel = () => {
        if (typeof props.label === 'string') {
            const match = props.label.match(/^(.*?)\s*\((.*?)\)$/);
            if (match) {
                return (
                    <Group gap={8}>
                        <Text component="span" size="sm" fw={500}>{match[1]}</Text>
                        <Badge size="xs" variant="light" color="gray" style={{ textTransform: 'none' }}>
                            {match[2]}
                        </Badge>
                    </Group>
                );
            }
        }
        return props.label;
    };

    // 如果 props 中指定了 minRows，使用它；否则默认 minRows={3}
    // 如果 props 中指定了 autosize，使用它；否则默认 autosize={true}
    // 确保支持换行：设置 resize="vertical" 和适当的样式
    const { minRows = 3, autosize = true, ...restProps } = props;
    
    return (
        <Textarea 
            autosize={autosize} 
            minRows={minRows} 
            maxRows={autosize ? undefined : minRows * 3}
            resize="vertical"
            styles={{
                input: {
                    whiteSpace: 'pre-wrap !important', 
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word',
                    lineHeight: '1.55',
                    overflowY: 'auto'
                }
            }}
            {...restProps} 
            label={props.label ? renderLabel() : undefined} 
        />
    );
}

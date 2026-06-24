import { TextareaProps, Box, Input } from '@mantine/core';
import { VariableSelector } from './VariableSelector';
import { useRef, forwardRef } from 'react';
import { FormTextarea } from './FormTextarea';

interface VariableTextareaProps extends TextareaProps {
    onVariableSelect?: (variable: string) => void;
    variableType?: 'name' | 'lore' | 'data-mapper' | 'all';
    displayVariables?: string[]; // 展示方案变量
    onCreateVariable?: (variableName: string) => void; // 创建新变量
    allowCreateVariable?: boolean; // 是否允许创建新变量
}

export const VariableTextarea = forwardRef<HTMLTextAreaElement, VariableTextareaProps>(
    ({ onVariableSelect, variableType = 'all', displayVariables = [], onCreateVariable, allowCreateVariable = false, ...props }, ref) => {
        const textareaRef = useRef<HTMLTextAreaElement>(null);
        const actualRef = (ref as React.RefObject<HTMLTextAreaElement>) || textareaRef;

        const handleVariableSelect = (variable: string) => {
            const textarea = actualRef.current;
            if (textarea) {
                const start = textarea.selectionStart || 0;
                const end = textarea.selectionEnd || 0;
                const currentValue = (props.value as string) || '';
                const newValue = currentValue.slice(0, start) + variable + currentValue.slice(end);
                
                if (props.onChange) {
                    const event = {
                        target: { value: newValue }
                    } as React.ChangeEvent<HTMLTextAreaElement>;
                    props.onChange(event);
                }

                if (onVariableSelect) {
                    onVariableSelect(variable);
                }

                // 设置光标位置
                setTimeout(() => {
                    textarea.focus();
                    textarea.setSelectionRange(start + variable.length, start + variable.length);
                }, 0);
            }
        };

        // 确保 autosize 被正确处理
        const autosize = props.autosize !== undefined ? props.autosize : true;
        const minRows = props.minRows || 3;
        
        // 提取 label 和 description，用于 Input.Wrapper
        const { label, description, ...textareaProps } = props;
        
        return (
            <Input.Wrapper
                label={label}
                description={description}
                style={{ position: 'relative', width: '100%' }}
                styles={{
                    description: {
                        marginBottom: '8px'
                    }
                }}
            >
                <Box style={{ position: 'relative', width: '100%', marginTop: description ? '4px' : '0' }}>
                    <FormTextarea
                        {...textareaProps}
                        ref={actualRef}
                        autosize={autosize}
                        minRows={minRows}
                        label={undefined}
                        description={undefined}
                        styles={{
                            ...textareaProps.styles,
                            input: {
                                ...textareaProps.styles?.input,
                                paddingRight: '40px', // 为变量选择器按钮留出空间
                                whiteSpace: 'pre-wrap !important',
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word',
                                resize: 'vertical'
                            }
                        }}
                    />
                    <Box 
                        style={{ 
                            position: 'absolute', 
                            top: '8px', 
                            right: '8px', 
                            zIndex: 10,
                            pointerEvents: 'auto',
                            display: 'flex',
                            alignItems: 'flex-start'
                        }}
                    >
                        <VariableSelector
                            onSelect={handleVariableSelect}
                            type={variableType}
                            position="bottom"
                            displayVariables={displayVariables}
                            onCreateVariable={onCreateVariable}
                            allowCreate={allowCreateVariable}
                        />
                    </Box>
                </Box>
            </Input.Wrapper>
        );
    }
);

VariableTextarea.displayName = 'VariableTextarea';


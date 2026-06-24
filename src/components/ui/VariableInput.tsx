import { TextInput, TextInputProps, Group } from '@mantine/core';
import { VariableSelector } from './VariableSelector';
import { useRef, forwardRef } from 'react';
import { FormInput } from './FormInput';

interface VariableInputProps extends TextInputProps {
    onVariableSelect?: (variable: string) => void;
    variableType?: 'name' | 'lore' | 'data-mapper' | 'all';
    displayVariables?: string[]; // 展示方案变量
    onCreateVariable?: (variableName: string) => void; // 创建新变量
    allowCreateVariable?: boolean; // 是否允许创建新变量
}

export const VariableInput = forwardRef<HTMLInputElement, VariableInputProps>(
    ({ onVariableSelect, variableType = 'all', displayVariables = [], onCreateVariable, allowCreateVariable = false, rightSection, ...props }, ref) => {
        const inputRef = useRef<HTMLInputElement>(null);
        const actualRef = (ref as React.RefObject<HTMLInputElement>) || inputRef;

        const handleVariableSelect = (variable: string) => {
            const input = actualRef.current;
            if (input) {
                const start = input.selectionStart || 0;
                const end = input.selectionEnd || 0;
                const currentValue = (props.value as string) || '';
                const newValue = currentValue.slice(0, start) + variable + currentValue.slice(end);
                
                if (props.onChange) {
                    const event = {
                        target: { value: newValue }
                    } as React.ChangeEvent<HTMLInputElement>;
                    props.onChange(event);
                }

                if (onVariableSelect) {
                    onVariableSelect(variable);
                }

                // 设置光标位置
                setTimeout(() => {
                    input.focus();
                    input.setSelectionRange(start + variable.length, start + variable.length);
                }, 0);
            }
        };

        return (
            <FormInput
                {...props}
                ref={actualRef}
                rightSection={
                    <Group gap={4}>
                        {rightSection}
                        <VariableSelector
                            onSelect={handleVariableSelect}
                            type={variableType}
                            position="bottom"
                            displayVariables={displayVariables}
                            onCreateVariable={onCreateVariable}
                            allowCreate={allowCreateVariable}
                        />
                    </Group>
                }
            />
        );
    }
);

VariableInput.displayName = 'VariableInput';


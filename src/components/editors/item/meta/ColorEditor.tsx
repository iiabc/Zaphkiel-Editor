import { Stack, Group, TextInput } from '@mantine/core';
import { FormInput } from '@/components/ui';
import { useState, useEffect } from 'react';

interface ColorEditorProps {
    value: string;
    onChange: (value: string) => void;
}

export function ColorEditor({ value, onChange }: ColorEditorProps) {
    const [rgbValue, setRgbValue] = useState(value || '');
    const [colorValue, setColorValue] = useState<string>('');

    // 解析 R-G-B 格式为颜色值
    useEffect(() => {
        if (rgbValue && rgbValue.includes('-')) {
            const parts = rgbValue.split('-').map(p => parseInt(p.trim()) || 0);
            if (parts.length >= 3) {
                const r = Math.max(0, Math.min(255, parts[0]));
                const g = Math.max(0, Math.min(255, parts[1]));
                const b = Math.max(0, Math.min(255, parts[2]));
                const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
                setColorValue(hex);
            }
        } else if (rgbValue) {
            setColorValue(rgbValue);
        }
    }, [rgbValue]);

    // 从颜色选择器更新 RGB 值
    const handleColorChange = (color: string) => {
        setColorValue(color);
        if (color.startsWith('#')) {
            const r = parseInt(color.slice(1, 3), 16);
            const g = parseInt(color.slice(3, 5), 16);
            const b = parseInt(color.slice(5, 7), 16);
            const rgb = `${r}-${g}-${b}`;
            setRgbValue(rgb);
            onChange(rgb);
        }
    };

    // 从文本输入更新 RGB 值
    const handleRgbChange = (rgb: string) => {
        setRgbValue(rgb);
        onChange(rgb);
    };

    return (
        <Stack gap="sm">
            <FormInput
                label="RGB 值 (color)"
                description="格式: R-G-B (如 255-0-0 表示红色)"
                value={rgbValue}
                onChange={(e) => handleRgbChange(e.target.value)}
                placeholder="255-0-0"
            />
            {colorValue && (
                <Group gap="xs">
                    <TextInput
                        label="预览颜色"
                        value={colorValue}
                        readOnly
                        style={{ flex: 1 }}
                        styles={{
                            input: {
                                backgroundColor: colorValue,
                                color: '#fff',
                                textShadow: '0 0 2px #000'
                            }
                        }}
                    />
                </Group>
            )}
        </Stack>
    );
}


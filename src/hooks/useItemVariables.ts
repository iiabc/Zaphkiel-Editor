import { useMemo } from 'react';
import { useProjectStore } from '@/store/useProjectStore';
import { parseYaml } from '@/utils/yaml-utils';

export function useItemVariables() {
    const itemFiles = useProjectStore((state) => state.itemFiles);

    const variables = useMemo(() => {
        const nameVars = new Set<string>();
        const loreVars = new Set<string>();
        const dataMapperKeys = new Set<string>();

        Object.values(itemFiles).forEach(file => {
            try {
                const data = parseYaml(file.content);
                if (data && typeof data === 'object') {
                    Object.values(data).forEach((item: any) => {
                        if (item && typeof item === 'object') {
                            // 提取 name 变量的键
                            if (item.name && typeof item.name === 'object') {
                                Object.keys(item.name).forEach(key => nameVars.add(key));
                            }

                            // 提取 lore 变量的键
                            if (item.lore && typeof item.lore === 'object') {
                                Object.keys(item.lore).forEach(key => loreVars.add(key));
                            }

                            // 提取 data-mapper 的键
                            if (item['data-mapper'] && typeof item['data-mapper'] === 'object') {
                                Object.keys(item['data-mapper']).forEach(key => dataMapperKeys.add(key));
                            }
                        }
                    });
                }
            } catch (e) {
                // 忽略解析错误
            }
        });

        return {
            nameVars: Array.from(nameVars).sort(),
            loreVars: Array.from(loreVars).sort(),
            dataMapperKeys: Array.from(dataMapperKeys).sort(),
            allVars: Array.from(new Set([...nameVars, ...loreVars, ...dataMapperKeys])).sort()
        };
    }, [itemFiles]);

    return variables;
}


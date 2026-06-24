/**
 * 从展示方案的 name 和 lore 中提取变量
 * 支持格式：<变量名> 和 <变量名...>
 */

const VARIABLE_PATTERN = /<([^<>]+?)>/g;

/**
 * 从字符串中提取变量名
 * @param text 包含变量的文本，例如 "&7<item_name>"
 * @returns 变量名数组，例如 ["item_name"]
 */
export function extractVariablesFromText(text: string): string[] {
    if (!text || typeof text !== 'string') return [];
    
    const variables = new Set<string>();
    const matches = text.matchAll(VARIABLE_PATTERN);
    
    for (const match of matches) {
        const variableName = match[1];
        // 去除 ... 后缀（用于列表展开）
        const cleanName = variableName.replace(/\.\.\.$/, '');
        if (cleanName) {
            variables.add(cleanName);
        }
    }
    
    return Array.from(variables).sort();
}

/**
 * 从展示方案数据中提取所有变量
 * @param displayData 展示方案数据对象，包含 name 和 lore
 * @returns 包含 nameVars, loreVars, allVars 的对象
 */
export function extractDisplayVariables(displayData: any): {
    nameVars: string[];
    loreVars: string[];
    allVars: string[];
} {
    const nameVars: string[] = [];
    const loreVars: string[] = [];
    
    // 从 name 中提取变量
    if (displayData.name && typeof displayData.name === 'string') {
        nameVars.push(...extractVariablesFromText(displayData.name));
    }
    
    // 从 lore 中提取变量
    if (displayData.lore) {
        if (Array.isArray(displayData.lore)) {
            displayData.lore.forEach((line: string) => {
                if (typeof line === 'string') {
                    loreVars.push(...extractVariablesFromText(line));
                }
            });
        } else if (typeof displayData.lore === 'string') {
            loreVars.push(...extractVariablesFromText(displayData.lore));
        }
    }
    
    // 去重并合并
    const allVarsSet = new Set([...nameVars, ...loreVars]);
    const allVars = Array.from(allVarsSet).sort();
    
    return {
        nameVars: Array.from(new Set(nameVars)).sort(),
        loreVars: Array.from(new Set(loreVars)).sort(),
        allVars
    };
}


import { useMemo } from 'react';
import { extractDisplayVariables } from '@/utils/displayVariableExtractor';

/**
 * Hook 用于从展示方案数据中提取变量
 * @param displayData 展示方案数据对象
 */
export function useDisplayVariables(displayData: any) {
    return useMemo(() => {
        return extractDisplayVariables(displayData || {});
    }, [displayData]);
}


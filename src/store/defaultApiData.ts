import { LegacyApiDefinition } from "./useApiStore";

export const DEFAULT_API_DATA: LegacyApiDefinition = {
    // Zaphkiel 物品元数据组件（Item Meta）
    itemMetaComponents: [
        {
            id: "attribute",
            name: "attribute (属性修改器)",
            category: "属性",
            fields: [
                {
                    name: "meta.attribute",
                    label: "属性配置",
                    pattern: "Section",
                    description: "配置物品的属性修改器，支持 mainhand、offhand、head、chest、legs、feet、all 等槽位",
                    default: {}
                }
            ]
                    },
                    {
            id: "native",
            name: "native (自定义 NBT)",
            category: "NBT",
            fields: [
                {
                    name: "meta.native",
                    label: "NBT 数据",
                    pattern: "Section",
                    description: "自定义 NBT 数据，支持任意 NBT 路径",
                    default: {}
                    }
            ]
        },
        {
            id: "can-destroy",
            name: "can-destroy (可破坏方块)",
            category: "限制",
            fields: [
                    {
                    name: "meta.can-destroy",
                    label: "方块列表",
                    pattern: "Array<String>",
                    description: "指定物品可以破坏的方块列表，如 ['minecraft:stone', 'minecraft:dirt']",
                    default: []
                }
            ]
        },
        {
            id: "can-place-on",
            name: "can-place-on (可放置方块)",
            category: "限制",
            fields: [
                {
                    name: "meta.can-place-on",
                    label: "方块列表",
                    pattern: "Array<String>",
                    description: "指定物品可以放置在其上的方块列表",
                    default: []
                }
            ]
        },
        {
            id: "unique",
            name: "unique (唯一物品)",
            category: "特殊",
            fields: [
                {
                    name: "meta.unique",
                    label: "唯一标识",
                    pattern: "Boolean",
                    description: "是否为唯一物品，每个物品实例都会有唯一的 UUID",
                    default: false
                }
            ]
        },
        {
            id: "unbreakable",
            name: "unbreakable (不可破坏)",
            category: "耐久",
            fields: [
                {
                    name: "meta.unbreakable",
                    label: "不可破坏",
                    pattern: "Boolean",
                    description: "物品是否不可破坏",
                    default: false
                }
            ]
        },
        {
            id: "tiphareth",
            name: "tiphareth (Tiphareth 模型)",
            category: "模型",
            fields: [
                {
                    name: "meta.tiphareth",
                    label: "模型名称",
                    pattern: "String",
                    description: "Tiphareth 模型名称",
                    default: ""
                }
            ]
        },
        {
            id: "spawner",
            name: "spawner (刷怪笼)",
            category: "特殊",
            fields: [
                {
                    name: "meta.spawner",
                    label: "实体类型",
                    pattern: "String",
                    description: "刷怪蛋生成的实体类型，如 'ZOMBIE', 'SKELETON'",
                    default: ""
                }
            ]
        },
        {
            id: "skull",
            name: "skull (头颅)",
            category: "特殊",
            fields: [
                {
                    name: "meta.skull.owner",
                    label: "玩家名称",
                    pattern: "String",
                    description: "头颅的玩家名称",
                    default: ""
                },
                {
                    name: "meta.skull.textures.value",
                    label: "纹理值",
                    pattern: "String",
                    description: "自定义头颅纹理值（Base64）",
                    default: ""
                },
                {
                    name: "meta.skull.textures.id",
                    label: "纹理 UUID",
                    pattern: "String",
                    description: "纹理 UUID（可选）",
                    default: ""
                },
                {
                    name: "meta.skull.head-database",
                    label: "HeadDatabase ID",
                    pattern: "String",
                    description: "HeadDatabase 插件中的头颅 ID",
                    default: ""
                }
            ]
        },
        {
            id: "shiny",
            name: "shiny (闪光效果)",
            category: "视觉效果",
            fields: [
                {
                    name: "meta.shiny",
                    label: "闪光",
                    pattern: "Boolean",
                    description: "是否显示闪光效果（附魔光效）",
                    default: false
                }
            ]
        },
        {
            id: "potion",
            name: "potion (药水效果)",
            category: "效果",
            fields: [
                {
                    name: "meta.potion.base",
                    label: "基础药水类型",
                    pattern: "String",
                    description: "基础药水类型，如 'WATER', 'MUNDANE', 'THICK'",
                    default: ""
                },
                {
                    name: "meta.potion",
                    label: "药水效果",
                    pattern: "Section",
                    description: "药水效果配置，键为效果类型，值为 '持续时间-等级'，如 'SPEED: 60-1'",
                    default: {}
                }
            ]
        },
        {
            id: "itemflag",
            name: "itemflag (物品标志)",
            category: "显示",
            fields: [
                {
                    name: "meta.itemflag",
                    label: "标志列表",
                    pattern: "Array<String>",
                    description: "隐藏的物品标志，如 ['HIDE_ENCHANTS', 'HIDE_ATTRIBUTES']",
                    default: []
                }
            ]
        },
        {
            id: "icon",
            name: "icon (图标)",
            category: "显示",
            fields: [
                {
                    name: "meta.icon",
                    label: "材质",
                    pattern: "String",
                    description: "物品材质，如 'DIAMOND_SWORD', 'IRON_INGOT'",
                    default: ""
        }
    ]
        },
        {
            id: "enchantment",
            name: "enchantment (附魔)",
            category: "属性",
            fields: [
                {
                    name: "meta.enchantment",
                    label: "附魔配置",
                    pattern: "Section",
                    description: "附魔配置，键为附魔类型，值为等级，如 'SHARPNESS: 5'",
                    default: {}
                }
            ]
        },
        {
            id: "data",
            name: "data (数据值)",
            category: "基础",
            fields: [
                {
                    name: "meta.data",
                    label: "数据值",
                    pattern: "Number",
                    description: "物品的数据值（Damage/Data）",
                    default: 0
                }
            ]
        },
        {
            id: "custom-model-data",
            name: "custom-model-data (自定义模型数据)",
            category: "模型",
            fields: [
                {
                    name: "meta.custom-model-data",
                    label: "模型数据",
                    pattern: "Number",
                    description: "自定义模型数据值",
                    default: 0
                }
            ]
        },
        {
            id: "color",
            name: "color (颜色)",
            category: "视觉效果",
            fields: [
                {
                    name: "meta.color",
                    label: "RGB 颜色",
                    pattern: "String",
                    description: "颜色值，格式为 'R-G-B'，如 '255-0-0' 表示红色",
                    default: ""
                }
            ]
        },
        {
            id: "item-model",
            name: "item-model (物品模型)",
            category: "模型",
            fields: [
                {
                    name: "meta.item-model",
                    label: "模型名称",
                    pattern: "String",
                    description: "物品模型名称",
                    default: ""
                }
            ]
        }
    ],

    // Zaphkiel 物品事件类型
    itemEventTypes: [
        {
            id: "on_click",
            name: "点击事件",
            description: "玩家点击物品时触发"
        },
        {
            id: "on_right_click",
            name: "右键点击",
            description: "玩家右键点击物品时触发"
        },
        {
            id: "on_left_click",
            name: "左键点击",
            description: "玩家左键点击物品时触发"
        },
        {
            id: "on_damage",
            name: "伤害事件",
            description: "物品造成伤害时触发"
        },
        {
            id: "on_take_damage",
            name: "受到伤害",
            description: "物品持有者受到伤害时触发"
        },
        {
            id: "on_break",
            name: "破坏事件",
            description: "使用物品破坏方块时触发"
        },
        {
            id: "on_place",
            name: "放置事件",
            description: "使用物品放置方块时触发"
        },
        {
            id: "on_consume",
            name: "消耗事件",
            description: "消耗物品时触发（如食物、药水）"
        },
        {
            id: "on_interact_entity",
            name: "交互实体",
            description: "使用物品与实体交互时触发"
        },
        {
            id: "on_inventory_click",
            name: "背包点击",
            description: "在背包中点击物品时触发"
        }
    ],

    // 保留空数组以兼容旧 API 结构
    objectives: {},
    questMetaComponents: [],
    questAddonComponents: [],
    taskMetaComponents: [],
    taskAddonComponents: []
};

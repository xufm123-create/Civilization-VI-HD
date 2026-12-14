window.HD_PROMOTION_TREES = {
  "2.0": [
    {
      "id": "PROMOTION_SENTRY",
      "name": "哨兵",
      "description": "+1视野范围，视野能穿过地貌。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_SPYGLASS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_sentry/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_GUERRILLA",
      "name": "游击队",
      "description": "攻击后可移动，攻击时+5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_guerrilla/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SPYGLASS",
      "name": "望远镜",
      "description": "+1视野范围，显示视野范围内的隐形单位。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_spyglass/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_AMBUSH",
      "name": "埋伏",
      "description": "在所有情况下+5 [ICON_Strength] 战斗力，只有相邻敌军单位才能发现该单位。",
      "level": 3,
      "column": 2,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_RECON_TRAVEL_LIGHT",
        "PROMOTION_SENTRY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_ambush/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BATTLECRY",
      "name": "战嚎",
      "description": "攻击近战、抗骑兵和远程单位时+7 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_battlecry/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_TORTOISE",
      "name": "龟形盾",
      "description": "防御远程攻击时+10   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_tortoise/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_COMMANDO",
      "name": "突击队",
      "description": "+1   移动力。可攀登悬崖。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_BATTLECRY",
        "PROMOTION_ZWEIHANDER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_commando/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ZWEIHANDER",
      "name": "双手剑",
      "description": "遭夹击时+7 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_COMMANDO",
        "PROMOTION_TORTOISE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_zweihander/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_URBAN_WARFARE",
      "name": "城镇战",
      "description": "在区域内进行近距离战斗时，+10 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_COMMANDO",
        "PROMOTION_ZWEIHANDER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_urban_warfare/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ELITE_GUARD",
      "name": "精英卫队",
      "description": "如果   移动力允许，每回合+1额外攻击。可在攻击后移动。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_LONG_MARCH",
        "PROMOTION_URBAN_WARFARE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_elite_guard/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_VOLLEY",
      "name": "齐射",
      "description": "与陆地单位战斗时+5   远程攻击力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_volley/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_GARRISON",
      "name": "驻军",
      "description": "占领一个区域或一个提供   防御力的改良设施时+10   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_garrison/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ARROW_STORM",
      "name": "风暴之箭",
      "description": "攻击时+7 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_SUPPRESSION"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_arrow_storm/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SUPPRESSION",
      "name": "压制",
      "description": "学会区域控制，攻击受伤单位+5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 2,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_GARRISON",
        "PROMOTION_VOLLEY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_suppression/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_EMPLACEMENT",
      "name": "炮台",
      "description": "防御远程攻击时+10 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_SUPPRESSION"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_emplacement/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_EXPERT_MARKSMAN",
      "name": "神枪手",
      "description": "如果单位没有移动，每回合+1额外攻击。",
      "level": 4,
      "column": 3,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_EMPLACEMENT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_expert_marksman/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_GRAPE_SHOT",
      "name": "霰弹",
      "description": "与陆地单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_grape_shot/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CREW_WEAPONS",
      "name": "重武器",
      "description": "防御时+7   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_crew_weapons/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SHRAPNEL",
      "name": "榴霰弹",
      "description": "与陆地单位战斗时+10   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_GRAPE_SHOT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_shrapnel/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SHELLS",
      "name": "炮弹",
      "description": "与区域防御战斗时+10 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_CREW_WEAPONS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_shells/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ADVANCED_RANGEFINDING",
      "name": "先进测距",
      "description": "与海军单位战斗时+10   战斗力。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_SHELLS",
        "PROMOTION_SHRAPNEL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_advanced_rangefinding/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_EXPERT_CREW",
      "name": "专家组",
      "description": "+1 [ICON_Movement] 移动力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_SHELLS",
        "PROMOTION_SHRAPNEL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_expert_crew/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_FORWARD_OBSERVERS",
      "name": "前方观察员",
      "description": "+1   射程。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_ADVANCED_RANGEFINDING",
        "PROMOTION_EXPERT_CREW"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_forward_observers/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ECHELON",
      "name": "梯队",
      "description": "与骑兵单位战斗时+5   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_echelon/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_THRUST",
      "name": "突袭",
      "description": "攻击时+5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_thrust/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SQUARE",
      "name": "方阵",
      "description": "双倍支援加成。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_ECHELON"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_square/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_REDEPLOY",
      "name": "重新部署",
      "description": "+1   移动力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_THRUST"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_redeploy/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CHOKE_POINTS",
      "name": "咽喉要道",
      "description": "在树林、丛林、丘陵或沼泽时+7 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_REDEPLOY",
        "PROMOTION_SQUARE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_choke_points/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_DEPREDATION",
      "name": "掠夺",
      "description": "在敌方领土内时 +5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_depredation/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_DOUBLE_ENVELOPMENT",
      "name": "两翼包围",
      "description": "两倍夹击加成。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_double_envelopment/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_PURSUIT",
      "name": "追击",
      "description": "攻击受伤单位时+7 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_LIGHTC_MILITANT",
        "PROMOTION_LIGHTC_SHOCK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_pursuit/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ESCORT_MOBILITY",
      "name": "护卫队机动性",
      "description": "编队时，所有编队单位将继承护卫队的 [ICON_Movement] 移动力并+7 [ICON_Strength] 战斗力。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_LIGHTC_MOBILE_WARFARE",
        "PROMOTION_PURSUIT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_escort_mobility/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_CHARGE",
      "name": "冲锋",
      "description": "与驻扎的单位战斗时+10   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_charge/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_BARDING",
      "name": "战马铠甲",
      "description": "防御远程攻击时+7 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_barding/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_MARAUDING",
      "name": "抢劫",
      "description": "进攻区域或进攻区域上的单位时，+7 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_BARDING",
        "PROMOTION_HEAVYC_SHOCK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_marauding/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ARMOR_PIERCING",
      "name": "穿透护甲",
      "description": "攻击单位时+5 [ICON_Strength] 战斗力。若基础战斗力不低于对方单位，则攻击时额外 +5 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_HEAVYC_SHOCK",
        "PROMOTION_MARAUDING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_armor_piercing/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_REACTIVE_ARMOR",
      "name": "将领卫队",
      "description": "在一个单元格以内，为所有陆地单位+2 [ICON_STRENGTH] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_HEAVYC_SHOCK",
        "PROMOTION_MARAUDING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_reactive_armor/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BREAKTHROUGH",
      "name": "突破",
      "description": "如果   移动力允许，每回合+1额外攻击。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_ARMOR_PIERCING",
        "PROMOTION_REACTIVE_ARMOR"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_breakthrough/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_DOGFIGHTING",
      "name": "空中缠斗",
      "description": "与战斗机系单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_dogfighting/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_COCKPIT_ARMOR",
      "name": "座舱护甲",
      "description": "防御防空攻击时+7   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_cockpit_armor/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_INTERCEPTOR",
      "name": "拦截机",
      "description": "与轰炸机单位战斗时+7   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_DOGFIGHTING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_interceptor/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_STRAFE",
      "name": "扫射",
      "description": "与非骑兵单位战斗时+17   战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_COCKPIT_ARMOR"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_strafe/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_GROUND_CREWS",
      "name": "地勤人员",
      "description": "巡逻或部署时可恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_INTERCEPTOR"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_ground_crews/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_TANK_BUSTER",
      "name": "坦克克星",
      "description": "与骑兵单位战斗时+17   战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_STRAFE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_tank_buster/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_DROP_TANKS",
      "name": "副油箱",
      "description": "+2   射程。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_GROUND_CREWS",
        "PROMOTION_TANK_BUSTER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_drop_tanks/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_BOX_FORMATION",
      "name": "方阵形式",
      "description": "防御战斗机系单位时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_box_formation/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_EVASIVE_MANEUVERS",
      "name": "机动规避",
      "description": "防御防空攻击时+7   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_evasive_maneuvers/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_TORPEDO_BOMBER",
      "name": "鱼雷轰炸机",
      "description": "与海军单位战斗时+17   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_BOX_FORMATION",
        "PROMOTION_EVASIVE_MANEUVERS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_torpedo_bomber/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CLOSE_AIR_SUPPORT",
      "name": "近距空中支援",
      "description": "与陆地单位战斗时+12   战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_BOX_FORMATION",
        "PROMOTION_EVASIVE_MANEUVERS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_close_air_support/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_TACTICAL_MAINTENANCE",
      "name": "战术维护",
      "description": "攻击后可恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_TORPEDO_BOMBER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_tactical_maintenance/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_LONG_RANGE",
      "name": "远程",
      "description": "+2   射程。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_CLOSE_AIR_SUPPORT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_long_range/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SUPERFORTRESS",
      "name": "超级堡垒",
      "description": "空中掠夺没有最低生命值要求。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_LONG_RANGE",
        "PROMOTION_TACTICAL_MAINTENANCE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_superfortress/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_EMBOLON",
      "name": "楔形阵",
      "description": "与海军单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_embolon/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_HELMSMAN",
      "name": "舵手",
      "description": "+1   移动力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_helmsman/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_REINFORCED_HULL",
      "name": "加固船壳",
      "description": "防御远程攻击时+10   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_EMBOLON"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_reinforced_hull/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_AUXILIARY_SHIPS",
      "name": "辅助船",
      "description": "可在友军领土之外恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_CREEPING_ATTACK",
        "PROMOTION_REINFORCED_HULL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_auxiliary_ships/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CONVOY",
      "name": "护航队",
      "description": "位于一个编队内时+10   战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_CREEPING_ATTACK",
        "PROMOTION_REINFORCED_HULL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_convoy/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CREEPING_ATTACK",
      "name": "匍匐攻击",
      "description": "与海军袭击者单位战斗时+12 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_HELMSMAN"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_creeping_attack/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LINE_OF_BATTLE",
      "name": "战斗队形",
      "description": "与海军单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_line_of_battle/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_BOMBARDMENT",
      "name": "轰炸",
      "description": "攻击区域防御时+7 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_bombardment/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_PREPARATORY_FIRE",
      "name": "火力准备",
      "description": "与陆地单位战斗时+7   战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_BOMBARDMENT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_preparatory_fire/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ROLLING_BARRAGE",
      "name": "徐进弹",
      "description": "攻击区域防御时+12 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_LINE_OF_BATTLE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_rolling_barrage/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SUPPLY_FLEET",
      "name": "船舰补给 ",
      "description": "在友军领土之外恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_PREPARATORY_FIRE",
        "PROMOTION_ROLLING_BARRAGE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_supply_fleet/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_COINCIDENCE_RANGEFINDING",
      "name": "测距一致",
      "description": "+1   射程。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_BULB_BOW",
        "PROMOTION_SUPPLY_FLEET"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_coincidence_rangefinding/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_FLIGHT_DECK",
      "name": "飞行甲板",
      "description": "+1额外飞机槽位。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_flight_deck/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_HANGAR_DECK",
      "name": "机库甲板",
      "description": "+1额外飞机槽位。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_FLIGHT_DECK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_hangar_deck/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_FOLDING_WINGS",
      "name": "折翼",
      "description": "+1额外飞机槽位。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_HANGAR_DECK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_folding_wings/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SCOUT_PLANES",
      "name": "侦察飞机",
      "description": "+1视野范围。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_scout_planes/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ADVANCED_ENGINES",
      "name": "先进发动机",
      "description": "+1   移动力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_HANGAR_DECK",
        "PROMOTION_SCOUT_PLANES"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_advanced_engines/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_DECK_CREWS",
      "name": "甲板专员",
      "description": "在攻击后可恢复。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_ADVANCED_ENGINES",
        "PROMOTION_FOLDING_WINGS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_deck_crews/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SUPER_CARRIER",
      "name": "超级航空母舰",
      "description": "在友军领土之外恢复。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_DECK_CREWS",
        "PROMOTION_FOLDING_WINGS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_super_carrier/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_LOOT",
      "name": "破交作战",
      "description": "海岸扫荡获得的 [ICON_Gold] 金币+100。掠夺海上 [ICON_TradeRoute] 贸易路线的收益+100%。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_DAMAGE_CONTROL",
        "PROMOTION_SILENT_RUNNING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_loot/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SWIFT_KEEL",
      "name": "龙骨改良",
      "description": "+1 [ICON_Movement] 移动力并+1 视野范围。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_swift_keel/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SILENT_RUNNING",
      "name": "无声运行",
      "description": "攻击后可移动。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_BOARDING_ACTION"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_silent_running/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_WOLFPACK",
      "name": "狼群战术",
      "description": "为相邻的友方海军袭击者单位+2 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_DAMAGE_CONTROL",
        "PROMOTION_SILENT_RUNNING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_wolfpack/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_MONK_SHADOW_STRIKE",
      "name": "无影拳",
      "description": "两倍夹击加成。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_shadow_strike/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_TWILIGHT_VEIL",
      "name": "迷魂幕",
      "description": "只有相邻的敌方单位才能发现该单位。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_twilight_veil/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_EXPLODING_PALMS",
      "name": "穿心掌",
      "description": "在所有情况下+10   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_SHADOW_STRIKE",
        "PROMOTION_MONK_TWILIGHT_VEIL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_exploding_palms/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_DISCIPLES",
      "name": "弟子",
      "description": "此单位会在击败敌方单位后将其宗教传播到附近的城市中。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_SHADOW_STRIKE",
        "PROMOTION_MONK_TWILIGHT_VEIL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_disciples/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_SWEEPING_WIND",
      "name": "风舞拳",
      "description": "如果   移动力允许，每回合+1额外攻击。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_DISCIPLES",
        "PROMOTION_MONK_EXPLODING_PALMS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_sweeping_wind/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_DANCING_CRANE",
      "name": "白鹤拳",
      "description": "+1   移动力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_DISCIPLES",
        "PROMOTION_MONK_EXPLODING_PALMS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_dancing_crane/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_COBRA_STRIKE",
      "name": "蛇形拳",
      "description": "在所有情况下+15   战斗力。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_DANCING_CRANE",
        "PROMOTION_MONK_SWEEPING_WIND"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_cobra_strike/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_FLANKED_BONUS",
      "name": "弯剑",
      "description": "遭夹击时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_flanked_bonus/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_FAITH_FOR_VICTORIES",
      "name": "三叉戟",
      "description": "击杀敌方单位后，获得等同于该单位基础   战斗力50%的   信仰值（标准速度下）。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_faith_for_victories/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_MOVEMENT_BONUS",
      "name": "铁头战靴",
      "description": "+1   移动力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [
        "PROMOTION_NIHANG_FLANKED_BONUS",
        "PROMOTION_NIHANG_NO_WOUNDED_PENALTY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_movement_bonus/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_NO_WOUNDED_PENALTY",
      "name": "锁子甲",
      "description": "受伤不减战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [
        "PROMOTION_NIHANG_FAITH_FOR_VICTORIES",
        "PROMOTION_NIHANG_MOVEMENT_BONUS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_no_wounded_penalty/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_SUZERAIN_COMBAT_BONUS",
      "name": "铁护腕",
      "description": "作为拉合尔的宗主国时+10   战斗力。",
      "level": 3,
      "column": 2,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [
        "PROMOTION_NIHANG_MOVEMENT_BONUS",
        "PROMOTION_NIHANG_NO_WOUNDED_PENALTY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_suzerain_combat_bonus/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_LONG_MARCH",
      "name": "长途行军",
      "description": "在每回合结束时（甚至是在移动或攻击后），自动恢复生命值。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_COMMANDO",
        "PROMOTION_ZWEIHANDER"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SNIPER",
      "name": "狙击",
      "description": "+1 [ICON_Range] 射程。",
      "level": 4,
      "column": 1,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_ARROW_STORM"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LOGISTICS_SUPPLY",
      "name": "后勤补给",
      "description": "驻防时+15生命值恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_REDEPLOY",
        "PROMOTION_SQUARE"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SPRINT_HD",
      "name": "冲刺",
      "description": "每点未使用的 [ICON_Movement] 移动力提供+3 [ICON_Strength] 战斗力。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_CHOKE_POINTS",
        "PROMOTION_LOGISTICS_SUPPLY"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BATTERING_RAM_TACTICS",
      "name": "冲撞战术",
      "description": "如果移动力 [ICON_Movement] 允许，每回合攻击次数+1",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_AUXILIARY_SHIPS",
        "PROMOTION_CONVOY"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BULB_BOW",
      "name": "球鼻艏",
      "description": "+1 [ICON_Movement] 移动力并+1 视野范围。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_PREPARATORY_FIRE",
        "PROMOTION_ROLLING_BARRAGE"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BOARDING_ACTION",
      "name": "跳帮",
      "description": "进攻时+5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_DAMAGE_CONTROL",
      "name": "损害管制",
      "description": "可在友军领土之外回复。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_SWIFT_KEEL"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_AUTO_SOLICITATION",
      "name": "自动索敌",
      "description": "每回合+1额外攻击。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_LOOT",
        "PROMOTION_WOLFPACK"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_RECON_TRAVEL_LIGHT",
      "name": "轻装",
      "description": "+1 [ICON_Movement] 移动力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_GUERRILLA"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_RECON_RAPID_FIRE",
      "name": "速射",
      "description": "如果 [ICON_Movement] 移动力允许，每回合+1额外攻击。",
      "level": 4,
      "column": 1,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_AMBUSH"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_RECON_ACCURATE",
      "name": "精准",
      "description": "+1 [ICON_Range] 射程。",
      "level": 4,
      "column": 3,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_AMBUSH"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_HEAVYC_SHOCK",
      "name": "冲击",
      "description": "在没有雨林、树林、沼泽地貌的平坦地形作战时+5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_CHARGE",
        "PROMOTION_MARAUDING"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LIGHTC_MILITANT",
      "name": "好战",
      "description": "在敌方领土内时 +5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_DEPREDATION"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LIGHTC_SHOCK",
      "name": "冲击",
      "description": "在没有雨林、树林、沼泽地貌的平坦地形作战时+5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_DOUBLE_ENVELOPMENT"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LIGHTC_MOBILE_WARFARE",
      "name": "运动战",
      "description": "+1 [ICON_Movement] 移动力，攻击后可移动。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_LIGHTC_MILITANT",
        "PROMOTION_LIGHTC_SHOCK"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/373ddc4503e31c578ec17699c0ff79ade7b398f3/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_GDR_SIEGE_LASER",
      "name": "粒子束攻城巨炮",
      "description": "对城市和军营进行远程攻击的效率为100%，+30   远程攻击力。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_siege_laser/"
    },
    {
      "id": "PROMOTION_GDR_ARMOR_UPGRADE",
      "name": "强力装甲",
      "description": "防御陆地与海军单位的攻击时+10   战斗力。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_armor_upgrade/"
    },
    {
      "id": "PROMOTION_GDR_AA_DEFENSE",
      "name": "无人机防空",
      "description": "对空防御力增至130点。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_aa_defense/"
    },
    {
      "id": "PROMOTION_GDR_BONUS_MOVEMENT",
      "name": "增强机动",
      "description": "+3   移动力。可进行1次跳跃，跨过山脉地貌。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_bonus_movement/"
    }
  ],
  "2.1": [
    {
      "id": "PROMOTION_SENTRY",
      "name": "哨兵",
      "description": "+1视野范围，视野能穿过地貌。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_SPYGLASS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_sentry/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_GUERRILLA",
      "name": "游击队",
      "description": "攻击后可移动，攻击时+5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_guerrilla/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SPYGLASS",
      "name": "望远镜",
      "description": "+1视野范围，显示视野范围内的隐形单位。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_spyglass/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_AMBUSH",
      "name": "埋伏",
      "description": "在所有情况下+5 [ICON_Strength] 战斗力，只有相邻敌军单位才能发现该单位。",
      "level": 3,
      "column": 2,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_RECON_TRAVEL_LIGHT",
        "PROMOTION_SENTRY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_ambush/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BATTLECRY",
      "name": "战嚎",
      "description": "攻击近战、抗骑兵和远程单位时+7 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_battlecry/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_TORTOISE",
      "name": "龟形盾",
      "description": "防御远程攻击时+10   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_tortoise/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_COMMANDO",
      "name": "突击队",
      "description": "+1   移动力。可攀登悬崖。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_BATTLECRY",
        "PROMOTION_ZWEIHANDER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_commando/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ZWEIHANDER",
      "name": "双手剑",
      "description": "遭夹击时+7 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_COMMANDO",
        "PROMOTION_TORTOISE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_zweihander/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_URBAN_WARFARE",
      "name": "城镇战",
      "description": "在区域内进行近距离战斗时，+10 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_COMMANDO",
        "PROMOTION_ZWEIHANDER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_urban_warfare/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ELITE_GUARD",
      "name": "精英卫队",
      "description": "如果   移动力允许，每回合+1额外攻击。可在攻击后移动。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_LONG_MARCH",
        "PROMOTION_URBAN_WARFARE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_elite_guard/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_VOLLEY",
      "name": "齐射",
      "description": "与陆地单位战斗时+5   远程攻击力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_volley/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_GARRISON",
      "name": "驻军",
      "description": "占领一个区域或一个提供   防御力的改良设施时+10   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_garrison/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ARROW_STORM",
      "name": "风暴之箭",
      "description": "攻击时+7 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_SUPPRESSION"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_arrow_storm/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SUPPRESSION",
      "name": "压制",
      "description": "学会区域控制，攻击受伤单位+5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 2,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_GARRISON",
        "PROMOTION_VOLLEY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_suppression/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_EMPLACEMENT",
      "name": "炮台",
      "description": "防御远程攻击时+10 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_SUPPRESSION"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_emplacement/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_EXPERT_MARKSMAN",
      "name": "神枪手",
      "description": "如果单位没有移动，每回合+1额外攻击。",
      "level": 4,
      "column": 3,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_EMPLACEMENT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_expert_marksman/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_GRAPE_SHOT",
      "name": "霰弹",
      "description": "与陆地单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_grape_shot/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CREW_WEAPONS",
      "name": "重武器",
      "description": "防御时+7   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_crew_weapons/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SHRAPNEL",
      "name": "榴霰弹",
      "description": "与陆地单位战斗时+10   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_GRAPE_SHOT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_shrapnel/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SHELLS",
      "name": "炮弹",
      "description": "与区域防御战斗时+10 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_CREW_WEAPONS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_shells/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ADVANCED_RANGEFINDING",
      "name": "先进测距",
      "description": "与海军单位战斗时+10   战斗力。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_SHELLS",
        "PROMOTION_SHRAPNEL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_advanced_rangefinding/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_EXPERT_CREW",
      "name": "专家组",
      "description": "+1 [ICON_Movement] 移动力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_SHELLS",
        "PROMOTION_SHRAPNEL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_expert_crew/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_FORWARD_OBSERVERS",
      "name": "前方观察员",
      "description": "+1   射程。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_ADVANCED_RANGEFINDING",
        "PROMOTION_EXPERT_CREW"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_forward_observers/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ECHELON",
      "name": "梯队",
      "description": "与骑兵单位战斗时+5   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_echelon/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_THRUST",
      "name": "突袭",
      "description": "攻击时+5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_thrust/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SQUARE",
      "name": "方阵",
      "description": "双倍支援加成。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_ECHELON"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_square/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_REDEPLOY",
      "name": "重新部署",
      "description": "+1   移动力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_THRUST"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_redeploy/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CHOKE_POINTS",
      "name": "咽喉要道",
      "description": "在树林、丛林、丘陵或沼泽时+7 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_REDEPLOY",
        "PROMOTION_SQUARE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_choke_points/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_DEPREDATION",
      "name": "掠夺",
      "description": "在敌方领土内时 +5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_depredation/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_DOUBLE_ENVELOPMENT",
      "name": "两翼包围",
      "description": "两倍夹击加成。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_double_envelopment/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_PURSUIT",
      "name": "追击",
      "description": "攻击受伤单位时+7 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_LIGHTC_MILITANT",
        "PROMOTION_LIGHTC_SHOCK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_pursuit/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ESCORT_MOBILITY",
      "name": "护卫队机动性",
      "description": "编队时，所有编队单位将继承护卫队的 [ICON_Movement] 移动力并+7 [ICON_Strength] 战斗力。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_LIGHTC_MOBILE_WARFARE",
        "PROMOTION_PURSUIT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_escort_mobility/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_CHARGE",
      "name": "冲锋",
      "description": "与驻扎的单位战斗时+10   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_charge/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_BARDING",
      "name": "战马铠甲",
      "description": "防御远程攻击时+7 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_barding/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_MARAUDING",
      "name": "抢劫",
      "description": "进攻区域或进攻区域上的单位时，+7 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_BARDING",
        "PROMOTION_HEAVYC_SHOCK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_marauding/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ARMOR_PIERCING",
      "name": "穿透护甲",
      "description": "攻击单位时+5 [ICON_Strength] 战斗力。若基础战斗力不低于对方单位，则攻击时额外 +5 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_HEAVYC_SHOCK",
        "PROMOTION_MARAUDING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_armor_piercing/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_REACTIVE_ARMOR",
      "name": "将领卫队",
      "description": "在一个单元格以内，为所有陆地单位+2 [ICON_STRENGTH] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_HEAVYC_SHOCK",
        "PROMOTION_MARAUDING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_reactive_armor/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BREAKTHROUGH",
      "name": "突破",
      "description": "如果   移动力允许，每回合+1额外攻击。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_ARMOR_PIERCING",
        "PROMOTION_REACTIVE_ARMOR"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_breakthrough/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_DOGFIGHTING",
      "name": "空中缠斗",
      "description": "与战斗机系单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_dogfighting/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_COCKPIT_ARMOR",
      "name": "座舱护甲",
      "description": "防御防空攻击时+7   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_cockpit_armor/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_INTERCEPTOR",
      "name": "拦截机",
      "description": "与轰炸机单位战斗时+7   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_DOGFIGHTING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_interceptor/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_STRAFE",
      "name": "扫射",
      "description": "与非骑兵单位战斗时+17   战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_COCKPIT_ARMOR"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_strafe/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_GROUND_CREWS",
      "name": "地勤人员",
      "description": "巡逻或部署时可恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_INTERCEPTOR"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_ground_crews/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_TANK_BUSTER",
      "name": "坦克克星",
      "description": "与骑兵单位战斗时+17   战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_STRAFE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_tank_buster/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_DROP_TANKS",
      "name": "副油箱",
      "description": "+2   射程。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_GROUND_CREWS",
        "PROMOTION_TANK_BUSTER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_drop_tanks/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_BOX_FORMATION",
      "name": "方阵形式",
      "description": "防御战斗机系单位时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_box_formation/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_EVASIVE_MANEUVERS",
      "name": "机动规避",
      "description": "防御防空攻击时+7   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_evasive_maneuvers/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_TORPEDO_BOMBER",
      "name": "鱼雷轰炸机",
      "description": "与海军单位战斗时+17   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_BOX_FORMATION",
        "PROMOTION_EVASIVE_MANEUVERS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_torpedo_bomber/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CLOSE_AIR_SUPPORT",
      "name": "近距空中支援",
      "description": "与陆地单位战斗时+12   战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_BOX_FORMATION",
        "PROMOTION_EVASIVE_MANEUVERS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_close_air_support/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_TACTICAL_MAINTENANCE",
      "name": "战术维护",
      "description": "攻击后可恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_TORPEDO_BOMBER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_tactical_maintenance/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_LONG_RANGE",
      "name": "远程",
      "description": "+2   射程。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_CLOSE_AIR_SUPPORT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_long_range/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SUPERFORTRESS",
      "name": "超级堡垒",
      "description": "空中掠夺没有最低生命值要求。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_LONG_RANGE",
        "PROMOTION_TACTICAL_MAINTENANCE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_superfortress/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_EMBOLON",
      "name": "楔形阵",
      "description": "与海军单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_embolon/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_HELMSMAN",
      "name": "舵手",
      "description": "+1   移动力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_helmsman/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_REINFORCED_HULL",
      "name": "加固船壳",
      "description": "防御远程攻击时+10   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_EMBOLON"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_reinforced_hull/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_AUXILIARY_SHIPS",
      "name": "辅助船",
      "description": "可在友军领土之外恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_CREEPING_ATTACK",
        "PROMOTION_REINFORCED_HULL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_auxiliary_ships/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CONVOY",
      "name": "护航队",
      "description": "位于一个编队内时+10   战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_CREEPING_ATTACK",
        "PROMOTION_REINFORCED_HULL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_convoy/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CREEPING_ATTACK",
      "name": "匍匐攻击",
      "description": "与海军袭击者单位战斗时+12 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_HELMSMAN"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_creeping_attack/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LINE_OF_BATTLE",
      "name": "战斗队形",
      "description": "与海军单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_line_of_battle/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_BOMBARDMENT",
      "name": "轰炸",
      "description": "攻击区域防御时+7 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_bombardment/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_PREPARATORY_FIRE",
      "name": "火力准备",
      "description": "与陆地单位战斗时+7   战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_BOMBARDMENT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_preparatory_fire/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ROLLING_BARRAGE",
      "name": "徐进弹",
      "description": "攻击区域防御时+12 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_LINE_OF_BATTLE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_rolling_barrage/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SUPPLY_FLEET",
      "name": "船舰补给 ",
      "description": "在友军领土之外恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_PREPARATORY_FIRE",
        "PROMOTION_ROLLING_BARRAGE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_supply_fleet/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_COINCIDENCE_RANGEFINDING",
      "name": "测距一致",
      "description": "+1   射程。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_BULB_BOW",
        "PROMOTION_SUPPLY_FLEET"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_coincidence_rangefinding/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_FLIGHT_DECK",
      "name": "飞行甲板",
      "description": "+1额外飞机槽位。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_flight_deck/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_HANGAR_DECK",
      "name": "机库甲板",
      "description": "+1额外飞机槽位。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_FLIGHT_DECK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_hangar_deck/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_FOLDING_WINGS",
      "name": "折翼",
      "description": "+1额外飞机槽位。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_HANGAR_DECK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_folding_wings/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SCOUT_PLANES",
      "name": "侦察飞机",
      "description": "+1视野范围。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_scout_planes/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ADVANCED_ENGINES",
      "name": "先进发动机",
      "description": "+1   移动力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_HANGAR_DECK",
        "PROMOTION_SCOUT_PLANES"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_advanced_engines/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_DECK_CREWS",
      "name": "甲板专员",
      "description": "在攻击后可恢复。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_ADVANCED_ENGINES",
        "PROMOTION_FOLDING_WINGS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_deck_crews/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SUPER_CARRIER",
      "name": "超级航空母舰",
      "description": "在友军领土之外恢复。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_DECK_CREWS",
        "PROMOTION_FOLDING_WINGS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_super_carrier/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_LOOT",
      "name": "破交作战",
      "description": "海岸扫荡获得的 [ICON_Gold] 金币+100。掠夺海上 [ICON_TradeRoute] 贸易路线的收益+100%。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_DAMAGE_CONTROL",
        "PROMOTION_SILENT_RUNNING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_loot/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SWIFT_KEEL",
      "name": "龙骨改良",
      "description": "+1 [ICON_Movement] 移动力并+1 视野范围。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_swift_keel/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SILENT_RUNNING",
      "name": "无声运行",
      "description": "攻击后可移动。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_BOARDING_ACTION"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_silent_running/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_WOLFPACK",
      "name": "狼群战术",
      "description": "为相邻的友方海军袭击者单位+2 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_DAMAGE_CONTROL",
        "PROMOTION_SILENT_RUNNING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_wolfpack/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_MONK_SHADOW_STRIKE",
      "name": "无影拳",
      "description": "两倍夹击加成。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_shadow_strike/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_TWILIGHT_VEIL",
      "name": "迷魂幕",
      "description": "只有相邻的敌方单位才能发现该单位。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_twilight_veil/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_EXPLODING_PALMS",
      "name": "穿心掌",
      "description": "在所有情况下+10   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_SHADOW_STRIKE",
        "PROMOTION_MONK_TWILIGHT_VEIL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_exploding_palms/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_DISCIPLES",
      "name": "弟子",
      "description": "此单位会在击败敌方单位后将其宗教传播到附近的城市中。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_SHADOW_STRIKE",
        "PROMOTION_MONK_TWILIGHT_VEIL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_disciples/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_SWEEPING_WIND",
      "name": "风舞拳",
      "description": "如果   移动力允许，每回合+1额外攻击。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_DISCIPLES",
        "PROMOTION_MONK_EXPLODING_PALMS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_sweeping_wind/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_DANCING_CRANE",
      "name": "白鹤拳",
      "description": "+1   移动力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_DISCIPLES",
        "PROMOTION_MONK_EXPLODING_PALMS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_dancing_crane/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_COBRA_STRIKE",
      "name": "蛇形拳",
      "description": "在所有情况下+15   战斗力。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_DANCING_CRANE",
        "PROMOTION_MONK_SWEEPING_WIND"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_cobra_strike/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_FLANKED_BONUS",
      "name": "弯剑",
      "description": "遭夹击时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_flanked_bonus/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_FAITH_FOR_VICTORIES",
      "name": "三叉戟",
      "description": "击杀敌方单位后，获得等同于该单位基础   战斗力50%的   信仰值（标准速度下）。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_faith_for_victories/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_MOVEMENT_BONUS",
      "name": "铁头战靴",
      "description": "+1   移动力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [
        "PROMOTION_NIHANG_FLANKED_BONUS",
        "PROMOTION_NIHANG_NO_WOUNDED_PENALTY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_movement_bonus/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_NO_WOUNDED_PENALTY",
      "name": "锁子甲",
      "description": "受伤不减战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [
        "PROMOTION_NIHANG_FAITH_FOR_VICTORIES",
        "PROMOTION_NIHANG_MOVEMENT_BONUS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_no_wounded_penalty/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_SUZERAIN_COMBAT_BONUS",
      "name": "铁护腕",
      "description": "作为拉合尔的宗主国时+10   战斗力。",
      "level": 3,
      "column": 2,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [
        "PROMOTION_NIHANG_MOVEMENT_BONUS",
        "PROMOTION_NIHANG_NO_WOUNDED_PENALTY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_suzerain_combat_bonus/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_LONG_MARCH",
      "name": "长途行军",
      "description": "在每回合结束时（甚至是在移动或攻击后），自动恢复生命值。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_COMMANDO",
        "PROMOTION_ZWEIHANDER"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SNIPER",
      "name": "狙击",
      "description": "+1 [ICON_Range] 射程。",
      "level": 4,
      "column": 1,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_ARROW_STORM"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LOGISTICS_SUPPLY",
      "name": "后勤补给",
      "description": "驻防时+15生命值恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_REDEPLOY",
        "PROMOTION_SQUARE"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SPRINT_HD",
      "name": "冲刺",
      "description": "每点未使用的 [ICON_Movement] 移动力提供+3 [ICON_Strength] 战斗力。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_CHOKE_POINTS",
        "PROMOTION_LOGISTICS_SUPPLY"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BATTERING_RAM_TACTICS",
      "name": "冲撞战术",
      "description": "如果移动力 [ICON_Movement] 允许，每回合攻击次数+1",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_AUXILIARY_SHIPS",
        "PROMOTION_CONVOY"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BULB_BOW",
      "name": "球鼻艏",
      "description": "+1 [ICON_Movement] 移动力并+1 视野范围。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_PREPARATORY_FIRE",
        "PROMOTION_ROLLING_BARRAGE"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BOARDING_ACTION",
      "name": "跳帮",
      "description": "进攻时+5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_DAMAGE_CONTROL",
      "name": "损害管制",
      "description": "可在友军领土之外回复。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_SWIFT_KEEL"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_AUTO_SOLICITATION",
      "name": "自动索敌",
      "description": "每回合+1额外攻击。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_LOOT",
        "PROMOTION_WOLFPACK"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_RECON_TRAVEL_LIGHT",
      "name": "轻装",
      "description": "+1 [ICON_Movement] 移动力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_GUERRILLA"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_RECON_RAPID_FIRE",
      "name": "速射",
      "description": "如果 [ICON_Movement] 移动力允许，每回合+1额外攻击。",
      "level": 4,
      "column": 1,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_AMBUSH"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_RECON_ACCURATE",
      "name": "精准",
      "description": "+1 [ICON_Range] 射程。",
      "level": 4,
      "column": 3,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_AMBUSH"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_HEAVYC_SHOCK",
      "name": "冲击",
      "description": "在没有雨林、树林、沼泽地貌的平坦地形作战时+5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_CHARGE",
        "PROMOTION_MARAUDING"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LIGHTC_MILITANT",
      "name": "好战",
      "description": "在敌方领土内时 +5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_DEPREDATION"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LIGHTC_SHOCK",
      "name": "冲击",
      "description": "在没有雨林、树林、沼泽地貌的平坦地形作战时+5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_DOUBLE_ENVELOPMENT"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LIGHTC_MOBILE_WARFARE",
      "name": "运动战",
      "description": "+1 [ICON_Movement] 移动力，攻击后可移动。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_LIGHTC_MILITANT",
        "PROMOTION_LIGHTC_SHOCK"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/93d8cafac0735cb58d53a47633f297c9ab403a4f/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_GDR_SIEGE_LASER",
      "name": "粒子束攻城巨炮",
      "description": "对城市和军营进行远程攻击的效率为100%，+30   远程攻击力。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_siege_laser/"
    },
    {
      "id": "PROMOTION_GDR_ARMOR_UPGRADE",
      "name": "强力装甲",
      "description": "防御陆地与海军单位的攻击时+10   战斗力。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_armor_upgrade/"
    },
    {
      "id": "PROMOTION_GDR_AA_DEFENSE",
      "name": "无人机防空",
      "description": "对空防御力增至130点。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_aa_defense/"
    },
    {
      "id": "PROMOTION_GDR_BONUS_MOVEMENT",
      "name": "增强机动",
      "description": "+3   移动力。可进行1次跳跃，跨过山脉地貌。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_bonus_movement/"
    }
  ],
  "2.2": [
    {
      "id": "PROMOTION_SENTRY",
      "name": "哨兵",
      "description": "+1视野范围，视野能穿过地貌。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_SPYGLASS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_sentry/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_GUERRILLA",
      "name": "游击队",
      "description": "攻击后可移动，攻击时+5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_guerrilla/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SPYGLASS",
      "name": "望远镜",
      "description": "+1视野范围，显示视野范围内的隐形单位。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_spyglass/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_AMBUSH",
      "name": "埋伏",
      "description": "在所有情况下+5 [ICON_Strength] 战斗力，只有相邻敌军单位才能发现该单位。",
      "level": 3,
      "column": 2,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_RECON_TRAVEL_LIGHT",
        "PROMOTION_SENTRY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_ambush/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BATTLECRY",
      "name": "战嚎",
      "description": "攻击近战、抗骑兵和远程单位时+7 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_battlecry/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_TORTOISE",
      "name": "龟形盾",
      "description": "防御远程攻击时+10   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_tortoise/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_COMMANDO",
      "name": "突击队",
      "description": "+1   移动力。可攀登悬崖。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_BATTLECRY",
        "PROMOTION_ZWEIHANDER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_commando/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ZWEIHANDER",
      "name": "双手剑",
      "description": "遭夹击时+7 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_COMMANDO",
        "PROMOTION_TORTOISE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_zweihander/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_URBAN_WARFARE",
      "name": "城镇战",
      "description": "在区域内进行近距离战斗时，+10 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_COMMANDO",
        "PROMOTION_ZWEIHANDER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_urban_warfare/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ELITE_GUARD",
      "name": "精英卫队",
      "description": "如果   移动力允许，每回合+1额外攻击。可在攻击后移动。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_LONG_MARCH",
        "PROMOTION_URBAN_WARFARE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_elite_guard/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_VOLLEY",
      "name": "齐射",
      "description": "与陆地单位战斗时+5   远程攻击力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_volley/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_GARRISON",
      "name": "驻军",
      "description": "占领一个区域或一个提供   防御力的改良设施时+10   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_garrison/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ARROW_STORM",
      "name": "风暴之箭",
      "description": "攻击时+7 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_SUPPRESSION"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_arrow_storm/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SUPPRESSION",
      "name": "压制",
      "description": "学会区域控制，攻击受伤单位+5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 2,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_GARRISON",
        "PROMOTION_VOLLEY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_suppression/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_EMPLACEMENT",
      "name": "炮台",
      "description": "防御远程攻击时+10 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_SUPPRESSION"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_emplacement/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_EXPERT_MARKSMAN",
      "name": "神枪手",
      "description": "如果单位没有移动，每回合+1额外攻击。",
      "level": 4,
      "column": 3,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_EMPLACEMENT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_expert_marksman/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_GRAPE_SHOT",
      "name": "霰弹",
      "description": "与陆地单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_grape_shot/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CREW_WEAPONS",
      "name": "重武器",
      "description": "防御时+7   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_crew_weapons/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SHRAPNEL",
      "name": "榴霰弹",
      "description": "与陆地单位战斗时+10   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_GRAPE_SHOT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_shrapnel/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SHELLS",
      "name": "炮弹",
      "description": "与区域防御战斗时+10 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_CREW_WEAPONS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_shells/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ADVANCED_RANGEFINDING",
      "name": "先进测距",
      "description": "与海军单位战斗时+10   战斗力。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_SHELLS",
        "PROMOTION_SHRAPNEL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_advanced_rangefinding/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_EXPERT_CREW",
      "name": "专家组",
      "description": "+1 [ICON_Movement] 移动力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_SHELLS",
        "PROMOTION_SHRAPNEL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_expert_crew/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_FORWARD_OBSERVERS",
      "name": "前方观察员",
      "description": "+1   射程。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_SIEGE",
      "prereq": [
        "PROMOTION_ADVANCED_RANGEFINDING",
        "PROMOTION_EXPERT_CREW"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_forward_observers/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ECHELON",
      "name": "梯队",
      "description": "与骑兵单位战斗时+5   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_echelon/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_THRUST",
      "name": "突袭",
      "description": "攻击时+5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_thrust/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SQUARE",
      "name": "方阵",
      "description": "双倍支援加成。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_ECHELON"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_square/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_REDEPLOY",
      "name": "重新部署",
      "description": "+1   移动力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_THRUST"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_redeploy/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CHOKE_POINTS",
      "name": "咽喉要道",
      "description": "在树林、丛林、丘陵或沼泽时+7 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_REDEPLOY",
        "PROMOTION_SQUARE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_choke_points/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_DEPREDATION",
      "name": "掠夺",
      "description": "在敌方领土内时 +5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_depredation/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_DOUBLE_ENVELOPMENT",
      "name": "两翼包围",
      "description": "两倍夹击加成。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_double_envelopment/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_PURSUIT",
      "name": "追击",
      "description": "攻击受伤单位时+7 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_LIGHTC_MILITANT",
        "PROMOTION_LIGHTC_SHOCK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_pursuit/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ESCORT_MOBILITY",
      "name": "护卫队机动性",
      "description": "编队时，所有编队单位将继承护卫队的 [ICON_Movement] 移动力并+7 [ICON_Strength] 战斗力。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_LIGHTC_MOBILE_WARFARE",
        "PROMOTION_PURSUIT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_escort_mobility/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_CHARGE",
      "name": "冲锋",
      "description": "与驻扎的单位战斗时+10   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_charge/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_BARDING",
      "name": "战马铠甲",
      "description": "防御远程攻击时+7 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_barding/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_MARAUDING",
      "name": "抢劫",
      "description": "进攻区域或进攻区域上的单位时，+7 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_BARDING",
        "PROMOTION_HEAVYC_SHOCK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_marauding/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_ARMOR_PIERCING",
      "name": "穿透护甲",
      "description": "攻击单位时+5 [ICON_Strength] 战斗力。若基础战斗力不低于对方单位，则攻击时额外 +5 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_HEAVYC_SHOCK",
        "PROMOTION_MARAUDING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_armor_piercing/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_REACTIVE_ARMOR",
      "name": "将领卫队",
      "description": "在一个单元格以内，为所有陆地单位+2 [ICON_STRENGTH] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_HEAVYC_SHOCK",
        "PROMOTION_MARAUDING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_reactive_armor/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BREAKTHROUGH",
      "name": "突破",
      "description": "如果   移动力允许，每回合+1额外攻击。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_ARMOR_PIERCING",
        "PROMOTION_REACTIVE_ARMOR"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_breakthrough/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_DOGFIGHTING",
      "name": "空中缠斗",
      "description": "与战斗机系单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_dogfighting/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_COCKPIT_ARMOR",
      "name": "座舱护甲",
      "description": "防御防空攻击时+7   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_cockpit_armor/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_INTERCEPTOR",
      "name": "拦截机",
      "description": "与轰炸机单位战斗时+7   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_DOGFIGHTING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_interceptor/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_STRAFE",
      "name": "扫射",
      "description": "与非骑兵单位战斗时+17   战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_COCKPIT_ARMOR"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_strafe/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_GROUND_CREWS",
      "name": "地勤人员",
      "description": "巡逻或部署时可恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_INTERCEPTOR"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_ground_crews/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_TANK_BUSTER",
      "name": "坦克克星",
      "description": "与骑兵单位战斗时+17   战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_STRAFE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_tank_buster/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_DROP_TANKS",
      "name": "副油箱",
      "description": "+2   射程。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_AIR_FIGHTER",
      "prereq": [
        "PROMOTION_GROUND_CREWS",
        "PROMOTION_TANK_BUSTER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_drop_tanks/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_BOX_FORMATION",
      "name": "方阵形式",
      "description": "防御战斗机系单位时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_box_formation/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_EVASIVE_MANEUVERS",
      "name": "机动规避",
      "description": "防御防空攻击时+7   战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_evasive_maneuvers/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_TORPEDO_BOMBER",
      "name": "鱼雷轰炸机",
      "description": "与海军单位战斗时+17   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_BOX_FORMATION",
        "PROMOTION_EVASIVE_MANEUVERS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_torpedo_bomber/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CLOSE_AIR_SUPPORT",
      "name": "近距空中支援",
      "description": "与陆地单位战斗时+12   战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_BOX_FORMATION",
        "PROMOTION_EVASIVE_MANEUVERS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_close_air_support/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_TACTICAL_MAINTENANCE",
      "name": "战术维护",
      "description": "攻击后可恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_TORPEDO_BOMBER"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_tactical_maintenance/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_LONG_RANGE",
      "name": "远程",
      "description": "+2   射程。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_CLOSE_AIR_SUPPORT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_long_range/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SUPERFORTRESS",
      "name": "超级堡垒",
      "description": "空中掠夺没有最低生命值要求。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_AIR_BOMBER",
      "prereq": [
        "PROMOTION_LONG_RANGE",
        "PROMOTION_TACTICAL_MAINTENANCE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_superfortress/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_EMBOLON",
      "name": "楔形阵",
      "description": "与海军单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_embolon/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_HELMSMAN",
      "name": "舵手",
      "description": "+1   移动力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_helmsman/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_REINFORCED_HULL",
      "name": "加固船壳",
      "description": "防御远程攻击时+10   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_EMBOLON"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_reinforced_hull/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_AUXILIARY_SHIPS",
      "name": "辅助船",
      "description": "可在友军领土之外恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_CREEPING_ATTACK",
        "PROMOTION_REINFORCED_HULL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_auxiliary_ships/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CONVOY",
      "name": "护航队",
      "description": "位于一个编队内时+10   战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_CREEPING_ATTACK",
        "PROMOTION_REINFORCED_HULL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_convoy/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_CREEPING_ATTACK",
      "name": "匍匐攻击",
      "description": "与海军袭击者单位战斗时+12 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_HELMSMAN"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_creeping_attack/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LINE_OF_BATTLE",
      "name": "战斗队形",
      "description": "与海军单位战斗时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_line_of_battle/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_BOMBARDMENT",
      "name": "轰炸",
      "description": "攻击区域防御时+7 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_bombardment/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_PREPARATORY_FIRE",
      "name": "火力准备",
      "description": "与陆地单位战斗时+7   战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_BOMBARDMENT"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_preparatory_fire/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ROLLING_BARRAGE",
      "name": "徐进弹",
      "description": "攻击区域防御时+12 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_LINE_OF_BATTLE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_rolling_barrage/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SUPPLY_FLEET",
      "name": "船舰补给 ",
      "description": "在友军领土之外恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_PREPARATORY_FIRE",
        "PROMOTION_ROLLING_BARRAGE"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_supply_fleet/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_COINCIDENCE_RANGEFINDING",
      "name": "测距一致",
      "description": "+1   射程。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_BULB_BOW",
        "PROMOTION_SUPPLY_FLEET"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_coincidence_rangefinding/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_FLIGHT_DECK",
      "name": "飞行甲板",
      "description": "+1额外飞机槽位。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_flight_deck/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_HANGAR_DECK",
      "name": "机库甲板",
      "description": "+1额外飞机槽位。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_FLIGHT_DECK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_hangar_deck/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_FOLDING_WINGS",
      "name": "折翼",
      "description": "+1额外飞机槽位。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_HANGAR_DECK"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_folding_wings/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SCOUT_PLANES",
      "name": "侦察飞机",
      "description": "+1视野范围。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_scout_planes/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_ADVANCED_ENGINES",
      "name": "先进发动机",
      "description": "+1   移动力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_HANGAR_DECK",
        "PROMOTION_SCOUT_PLANES"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_advanced_engines/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_DECK_CREWS",
      "name": "甲板专员",
      "description": "在攻击后可恢复。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_ADVANCED_ENGINES",
        "PROMOTION_FOLDING_WINGS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_deck_crews/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_SUPER_CARRIER",
      "name": "超级航空母舰",
      "description": "在友军领土之外恢复。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_CARRIER",
      "prereq": [
        "PROMOTION_DECK_CREWS",
        "PROMOTION_FOLDING_WINGS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_super_carrier/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_LOOT",
      "name": "破交作战",
      "description": "海岸扫荡获得的 [ICON_Gold] 金币+100。掠夺海上 [ICON_TradeRoute] 贸易路线的收益+100%。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_DAMAGE_CONTROL",
        "PROMOTION_SILENT_RUNNING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_loot/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SWIFT_KEEL",
      "name": "龙骨改良",
      "description": "+1 [ICON_Movement] 移动力并+1 视野范围。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_swift_keel/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SILENT_RUNNING",
      "name": "无声运行",
      "description": "攻击后可移动。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_BOARDING_ACTION"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_silent_running/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_WOLFPACK",
      "name": "狼群战术",
      "description": "为相邻的友方海军袭击者单位+2 [ICON_Strength] 战斗力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_DAMAGE_CONTROL",
        "PROMOTION_SILENT_RUNNING"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_wolfpack/",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_MONK_SHADOW_STRIKE",
      "name": "无影拳",
      "description": "两倍夹击加成。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_shadow_strike/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_TWILIGHT_VEIL",
      "name": "迷魂幕",
      "description": "只有相邻的敌方单位才能发现该单位。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_twilight_veil/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_EXPLODING_PALMS",
      "name": "穿心掌",
      "description": "在所有情况下+10   战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_SHADOW_STRIKE",
        "PROMOTION_MONK_TWILIGHT_VEIL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_exploding_palms/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_DISCIPLES",
      "name": "弟子",
      "description": "此单位会在击败敌方单位后将其宗教传播到附近的城市中。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_SHADOW_STRIKE",
        "PROMOTION_MONK_TWILIGHT_VEIL"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_disciples/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_SWEEPING_WIND",
      "name": "风舞拳",
      "description": "如果   移动力允许，每回合+1额外攻击。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_DISCIPLES",
        "PROMOTION_MONK_EXPLODING_PALMS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_sweeping_wind/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_DANCING_CRANE",
      "name": "白鹤拳",
      "description": "+1   移动力。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_DISCIPLES",
        "PROMOTION_MONK_EXPLODING_PALMS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_dancing_crane/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_MONK_COBRA_STRIKE",
      "name": "蛇形拳",
      "description": "在所有情况下+15   战斗力。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_MONK",
      "prereq": [
        "PROMOTION_MONK_DANCING_CRANE",
        "PROMOTION_MONK_SWEEPING_WIND"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_monk_cobra_strike/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_FLANKED_BONUS",
      "name": "弯剑",
      "description": "遭夹击时+7   战斗力。",
      "level": 1,
      "column": 1,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_flanked_bonus/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_FAITH_FOR_VICTORIES",
      "name": "三叉戟",
      "description": "击杀敌方单位后，获得等同于该单位基础   战斗力50%的   信仰值（标准速度下）。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_faith_for_victories/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_MOVEMENT_BONUS",
      "name": "铁头战靴",
      "description": "+1   移动力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [
        "PROMOTION_NIHANG_FLANKED_BONUS",
        "PROMOTION_NIHANG_NO_WOUNDED_PENALTY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_movement_bonus/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_NO_WOUNDED_PENALTY",
      "name": "锁子甲",
      "description": "受伤不减战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [
        "PROMOTION_NIHANG_FAITH_FOR_VICTORIES",
        "PROMOTION_NIHANG_MOVEMENT_BONUS"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_no_wounded_penalty/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_NIHANG_SUZERAIN_COMBAT_BONUS",
      "name": "铁护腕",
      "description": "作为拉合尔的宗主国时+10   战斗力。",
      "level": 3,
      "column": 2,
      "cls": "PROMOTION_CLASS_NIHANG",
      "prereq": [
        "PROMOTION_NIHANG_MOVEMENT_BONUS",
        "PROMOTION_NIHANG_NO_WOUNDED_PENALTY"
      ],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_nihang_suzerain_combat_bonus/",
      "hdSource": null
    },
    {
      "id": "PROMOTION_LONG_MARCH",
      "name": "长途行军",
      "description": "在每回合结束时（甚至是在移动或攻击后），自动恢复生命值。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_MELEE",
      "prereq": [
        "PROMOTION_COMMANDO",
        "PROMOTION_ZWEIHANDER"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SNIPER",
      "name": "狙击",
      "description": "+1 [ICON_Range] 射程。",
      "level": 4,
      "column": 1,
      "cls": "PROMOTION_CLASS_RANGED",
      "prereq": [
        "PROMOTION_ARROW_STORM"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LOGISTICS_SUPPLY",
      "name": "后勤补给",
      "description": "驻防时+15生命值恢复。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_REDEPLOY",
        "PROMOTION_SQUARE"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_SPRINT_HD",
      "name": "冲刺",
      "description": "每点未使用的 [ICON_Movement] 移动力提供+3 [ICON_Strength] 战斗力。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_ANTI_CAVALRY",
      "prereq": [
        "PROMOTION_CHOKE_POINTS",
        "PROMOTION_LOGISTICS_SUPPLY"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BATTERING_RAM_TACTICS",
      "name": "冲撞战术",
      "description": "如果移动力 [ICON_Movement] 允许，每回合攻击次数+1",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_MELEE",
      "prereq": [
        "PROMOTION_AUXILIARY_SHIPS",
        "PROMOTION_CONVOY"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BULB_BOW",
      "name": "球鼻艏",
      "description": "+1 [ICON_Movement] 移动力并+1 视野范围。",
      "level": 3,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RANGED",
      "prereq": [
        "PROMOTION_PREPARATORY_FIRE",
        "PROMOTION_ROLLING_BARRAGE"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_BOARDING_ACTION",
      "name": "跳帮",
      "description": "进攻时+5 [ICON_Strength] 战斗力。",
      "level": 1,
      "column": 3,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_DAMAGE_CONTROL",
      "name": "损害管制",
      "description": "可在友军领土之外回复。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_SWIFT_KEEL"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_AUTO_SOLICITATION",
      "name": "自动索敌",
      "description": "每回合+1额外攻击。",
      "level": 4,
      "column": 2,
      "cls": "PROMOTION_CLASS_NAVAL_RAIDER",
      "prereq": [
        "PROMOTION_LOOT",
        "PROMOTION_WOLFPACK"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_RECON_TRAVEL_LIGHT",
      "name": "轻装",
      "description": "+1 [ICON_Movement] 移动力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_GUERRILLA"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_RECON_RAPID_FIRE",
      "name": "速射",
      "description": "如果 [ICON_Movement] 移动力允许，每回合+1额外攻击。",
      "level": 4,
      "column": 1,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_AMBUSH"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_RECON_ACCURATE",
      "name": "精准",
      "description": "+1 [ICON_Range] 射程。",
      "level": 4,
      "column": 3,
      "cls": "PROMOTION_CLASS_RECON",
      "prereq": [
        "PROMOTION_AMBUSH"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_HEAVYC_SHOCK",
      "name": "冲击",
      "description": "在没有雨林、树林、沼泽地貌的平坦地形作战时+5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_HEAVY_CAVALRY",
      "prereq": [
        "PROMOTION_CHARGE",
        "PROMOTION_MARAUDING"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LIGHTC_MILITANT",
      "name": "好战",
      "description": "在敌方领土内时 +5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 1,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_DEPREDATION"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LIGHTC_SHOCK",
      "name": "冲击",
      "description": "在没有雨林、树林、沼泽地貌的平坦地形作战时+5 [ICON_Strength] 战斗力。",
      "level": 2,
      "column": 3,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_DOUBLE_ENVELOPMENT"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_LIGHTC_MOBILE_WARFARE",
      "name": "运动战",
      "description": "+1 [ICON_Movement] 移动力，攻击后可移动。",
      "level": 3,
      "column": 1,
      "cls": "PROMOTION_CLASS_LIGHT_CAVALRY",
      "prereq": [
        "PROMOTION_LIGHTC_MILITANT",
        "PROMOTION_LIGHTC_SHOCK"
      ],
      "source": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql",
      "hdSource": "https://github.com/XHH-Coco/Civ6HarmonyInDiversity/blob/8ea4318b90b80ea127f181766a39dd55c4a7fa36/Texts/HD_Text_UnitPromotions.sql"
    },
    {
      "id": "PROMOTION_GDR_SIEGE_LASER",
      "name": "粒子束攻城巨炮",
      "description": "对城市和军营进行远程攻击的效率为100%，+30   远程攻击力。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_siege_laser/"
    },
    {
      "id": "PROMOTION_GDR_ARMOR_UPGRADE",
      "name": "强力装甲",
      "description": "防御陆地与海军单位的攻击时+10   战斗力。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_armor_upgrade/"
    },
    {
      "id": "PROMOTION_GDR_AA_DEFENSE",
      "name": "无人机防空",
      "description": "对空防御力增至130点。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_aa_defense/"
    },
    {
      "id": "PROMOTION_GDR_BONUS_MOVEMENT",
      "name": "增强机动",
      "description": "+3   移动力。可进行1次跳跃，跨过山脉地貌。",
      "level": 0,
      "column": 0,
      "cls": "PROMOTION_CLASS_GIANT_DEATH_ROBOT",
      "prereq": [],
      "source": "https://www.civilopedia.net/zh-CN/gathering-storm/unitpromotions/promotion_gdr_bonus_movement/"
    }
  ]
};

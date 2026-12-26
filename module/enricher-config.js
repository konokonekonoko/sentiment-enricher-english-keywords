const rgx = (regex, ...classes) => [
    regex, {
        classes,
        strFormat: {
            case: "title",
        },
    },
];

// Like rgx, but the term also takes a following ACTION / ACTIONS into the same match
const rgxAction = (regex, ...classes) => rgx(
    new RegExp(regex.source.replace(/\\b$/, "") + String.raw`(?: (ACTIONS?|actions?))?\b`, regex.flags),
    ...classes,
);

// Official statuses: highlighted with a tooltip of their rule
const status = (regex, name, tooltip) => [
    regex, {
        classes: ["status", `status-${name}`],
        strFormat: {
            case: "title",
        },
        tooltip,
    },
];

const statuses = [
    status(/\bHUNKER(S|ED|ING)? DOWN\b/g, "hunkerdown", String.raw`Ranged attacks against you are made vs 20 until your next turn. Costs your next Action (an Exhaust in a bunker or trench).\<br\>Heavy bonus: needs Cover.`),
    status(/\bPRONE\b/g, "prone", String.raw`Spend half your movement standing up.\<br\>Light penalty.`),
    status(/\bBLIND(S|ED|ING)?\b/g, "blinded", String.raw`You can only target adjacent spaces.\<br\>Light penalty: Blinded for 1 turn.`),
    status(/\bSLOW(S|ED|ING)?\b/g, "slowed", String.raw`Your Speed is halved, rounding down.\<br\>Medium penalty: Slowed for 1 turn.`),
    status(/\bIMMOBILI[SZ](E|ES|ED|ING)\b/g, "immobilized", String.raw`You cannot Move.\<br\>Heavy penalty: Immobilized for 1 turn.`),
    status(/\bSTUN(S|NED|NING)?\b/g, "stunned", String.raw`You cannot take an Action or a Move.\<br\>Extra penalty (GM only): Stunned for 1 turn.`),
];

// Color word after ASPECT:
const aspectColor = (name) => {
    const title = name[0].toUpperCase() + name.slice(1);
    const regex = new RegExp(String.raw`(?<=\b(ASPECT|AFFINITY): ?)(${name.toUpperCase()}|${title}|${name})\b`, "g");
    return rgx(regex, "aspectcolor", `color-${name}`);
};

const aspectColors = [
    "red", "blue", "yellow",
    "purple", "orange", "green",
    "white", "black", "steel",
];

// Multi-word phrases come before the single words they contain
// (e.g. TAG A PROP before TAG and PROP, BREATHE ACTION before ACTION).
const patterns = [
    // Aspect colors (before ASPECT, see aspectColor)
    ...aspectColors.map(aspectColor),

    // Multi-word terms
    rgx(/\bRoll(s|ed|ing)? to Do\b/gi, "rolltodo", "icon", "icon-fa"),
    rgx(/\bRoll(s|ed|ing)? to Dye\b/gi, "rolltodye", "icon", "icon-fa"),
    rgx(/\bRoll(s|ed|ing)? to Recover\b/gi, "rolltorecover", "icon", "icon-fa"),
    rgx(/\bRoll(s|ed|ing)? to Reflect\b/gi, "rolltoreflect", "icon", "icon-fa"),
    rgxAction(/\bSEIZ(E|ES|ED|ING) THE MOMENT\b/g, "seize"),
    rgx(/\b(LEAV(E|ES|ING)|LEFT) THE SCENE\b/g, "leavescene"),
    rgxAction(/\bTAG(S|GED|GING)? A PROP\b/g, "tag"),
    rgx(/\bPLAYER SHADE\b/g, "playershade"),

    // Levels
    rgx(/(level|lvl?) ?\d+/gi, "numbers"),

    // Stats
    rgx(/HEALTH|HP/gi, "stat"),
    rgx(/SPEED/gi, "stat"),

    // Core rolls and states
    rgx(/\bSWINGS?\b/g, "swing", "icon", "icon-fa"),
    rgx(/\bDYED\b/g, "dyed"),
    rgx(/\bWILD\b/g, "wild"),
    rgx(/\bCRITICALS?\b/g, "critical"),

    // Conflict structure
    rgx(/\bCONFLICTS?\b/g, "conflict"),
    rgx(/\bINITIATIVE\b/g, "initiative"),
    rgx(/\bACTS?\b/g, "act"),
    rgx(/\b(ATTACKER|DEFENDER)S?\b/g, "clashrole"),
    rgxAction(/\bATTACK(S|ED|ING)?\b/g, "attack"),
    rgx(/\bMOV(ES|ED|ING)?\b/g, "move"),
    rgxAction(/\bREAD(Y|IES|IED|YING)\b/g, "ready"),
    rgxAction(/\bCLASH(ES|ED|ING)?\b/g, "clash", "icon", "icon-fa"),
    rgxAction(/\bSUPPORT(S|ED|ING)?\b/g, "support"),
    rgx(/\b(the |THE )?TARGET(ING|S|ED)?\b/g, "target"),

    // Ignite and its effects
    rgxAction(/\bIGNIT(E|ES|ED|ING)\b/g, "ignite", "icon", "icon-fa"),
    rgxAction(/\bPUSH(ES|ED|ING)?\b/g, "push"),
    rgxAction(/\b(BREAK(S|ING)?|BROKEN?)\b/g, "break"),
    rgxAction(/\bBLOCK(S|ED|ING)?\b/g, "block"),
    rgxAction(/\bMULTIPL(Y|IES|IED|YING)\b/g, "multiply"),

    // Lock and its effects
    rgxAction(/\b(UN)?LOCK(S|ED|ING)?( ?OUT)?\b/g, "lock", "icon", "icon-d6"),
    rgxAction(/\bSPRINT(S|ED|ING)?\b/g, "sprint"),
    rgxAction(/\bTAG(S|GED|GING)?\b/g, "tag"),
    rgx(/\bPROPS?\b/g, "prop"),

    // Exhaustion, wounds and recovery
    rgxAction(/\bEXHAUST(S|ED|ING|ION)?\b/g, "exhaust", "icon", "icon-d6"),
    rgxAction(/\b(UN)?WOUND(S|ED|ING)?\b/g, "wound", "icon", "icon-d6"),
    rgxAction(/\bBREATH(E|ES|ED|ING)\b/g, "breathe"),
    rgxAction(/\bREST(S|ED|ING)?\b/g, "rest"),

    // Gifts and ability keywords
    rgx(/\bGIFT\b/g, "gift"),
    rgx(/\bPRIMARY\b/g, "primary"),
    rgx(/\bLINK(S|ED)?\b/g, "link"),
    rgx(/\bPASSIVE\b/g, "passive"),
    rgx(/\bAFFINIT(Y|IES)\b/g, "affinity"),
    rgx(/\bASPECTS?\b/g, "aspect"),
    rgxAction(/\bFREE\b/g, "free"),
    rgx(/\bANYTIME\b/g, "anytime"),
    rgx(/\bRANGE\b/g, "range"),
    rgx(/\bWEAPONS?\b/g, "weapon"),
    rgxAction(/\bBURN(S|ED|ING)?\b/g, "burn"),
    rgx(/\bATTRIBUTE'?S?( (DIE|DICE|die|dice|COLORS?|colors?))?\b/g, "attribute", "icon", "icon-d6"),

    // Official statuses
    ...statuses,

    // NPC rules
    rgx(/\bVULNERABILIT(Y|IES)\b/g, "vulnerability"),
    rgxAction(/\bKNOCKBACK\b/g, "knockback"),

    // ACTION goes last
    rgx(/\bACTIONS?\b/g, "action"),
];

const output = {
    displayName: "English Keywords",
    patterns
};
export default output;
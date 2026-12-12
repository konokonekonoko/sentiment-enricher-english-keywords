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
    new RegExp(regex.source.replace(/\\b$/, "") + String.raw`(?: ACTIONS?)?\b`, regex.flags),
    ...classes,
);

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
    rgx(/\bRoll(s|ed|ing)? to Do\b/gi, "rolltodo"),
    rgx(/\bRoll(s|ed|ing)? to Dye\b/gi, "rolltodye"),
    rgx(/\bRoll(s|ed|ing)? to Recover\b/gi, "rolltorecover"),
    rgx(/\bRoll(s|ed|ing)? to Reflect\b/gi, "rolltoreflect"),
    rgxAction(/\bSEIZ(E|ES|ED|ING) THE MOMENT\b/g, "seize"),
    rgx(/\b(LEAV(E|ES|ING)|LEFT) THE SCENE\b/g, "leavescene"),
    rgxAction(/\bTAG(S|GED|GING)? A PROP\b/g, "tag"),
    rgx(/\bPLAYER SHADE\b/g, "playershade"),

    // Levels
    plain(/(level|lvl?) ?\d+/gi, "numbers"),

    // Core rolls and states
    rgx(/\bSWINGS?\b/g, "swing"),
    rgx(/\bDYED\b/g, "dyed"),
    rgx(/\bWILD\b/g, "wild"),
    rgx(/\bCRITICALS?\b/g, "critical"),

    // Conflict structure
    rgx(/\bCONFLICTS?\b/g, "conflict"),
    rgx(/\bINITIATIVE\b/g, "initiative"),
    rgx(/\bACTS?\b/g, "act"),
    rgx(/\b(ATTACKER|DEFENDER)S?\b/g, "clashrole"),
    rgxAction(/\bATTACK(S|ED|ING)?\b/g, "attack"),
    rgx(/\bMOVE(S|D)?\b/g, "move"),
    rgxAction(/\bREAD(Y|IES|IED|YING)\b/g, "ready"),
    rgxAction(/\bCLASH(ES|ED|ING)?\b/g, "clash"),
    rgxAction(/\bSUPPORT(S|ED|ING)?\b/g, "support"),
    rgx(/\b(the |THE )?TARGET(ING|S|ED)?\b/g, "target"),

    // Ignite and its effects
    rgxAction(/\bIGNIT(E|ES|ED|ING)\b/g, "ignite"),
    rgxAction(/\bPUSH(ES|ED|ING)?\b/g, "push"),
    rgxAction(/\b(BREAK(S|ING)?|BROKEN?)\b/g, "break"),
    rgxAction(/\bBLOCK(S|ED|ING)?\b/g, "block"),
    rgxAction(/\bMULTIPL(Y|IES|IED|YING)\b/g, "multiply"),

    // Lock and its effects
    rgxAction(/\b(UN)?LOCK(S|ED|ING)?( ?OUT)?\b/g, "lock"),
    rgxAction(/\bSPRINT(S|ED|ING)?\b/g, "sprint"),
    rgxAction(/\bTAG(S|GED|GING)?\b/g, "tag"),
    rgx(/\bPROPS?\b/g, "prop"),

    // Exhaustion, wounds and recovery
    rgxAction(/\bEXHAUST(S|ED|ING|ION)?\b/g, "exhaust"),
    rgxAction(/\b(UN)?WOUND(S|ED|ING)?\b/g, "wound"),
    rgxAction(/\bBREATH(E|ES|ED|ING)\b/g, "breathe"),
    rgxAction(/\bREST(S|ED|ING)?\b/g, "rest"),

    // Gifts and ability keywords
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
    rgx(/\bATTRIBUTES?\b/g, "attribute"),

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
const caps = (regex, ...classes) => [
    regex, {
        classes,
        strFormat: {
            case: "title",
        },
    },
];

const plain = (regex, ...classes) => [
    regex, {
        classes,
    },
];

// Multi-word phrases come before the single words they contain
// (e.g. TAG A PROP before TAG and PROP).
const patterns = [
    // Multi-word terms
    plain(/\bRoll(s|ed|ing)? to Do\b/gi, "rolltodo"),
    plain(/\bRoll(s|ed|ing)? to Dye\b/gi, "rolltodye"),
    plain(/\bRoll(s|ed|ing)? to Recover\b/gi, "rolltorecover"),
    plain(/\bRoll(s|ed|ing)? to Reflect\b/gi, "rolltoreflect"),
    caps(/\bSEIZ(E|ES|ED|ING) THE MOMENT\b/g, "seize"),
    caps(/\b(LEAV(E|ES|ING)|LEFT) THE SCENE\b/g, "leavescene"),
    caps(/\bTAG(S|GED|GING)? A PROP\b/g, "tag"),
    caps(/\bPLAYER SHADE\b/g, "playershade"),

    // Levels
    plain(/(level|lvl?) ?\d+/gi, "numbers"),

    // Core rolls and states
    caps(/\bSWINGS?\b/g, "swing"),
    caps(/\bDYED\b/g, "dyed"),
    caps(/\bWILD\b/g, "wild"),
    caps(/\bCRITICALS?\b/g, "critical"),

    // Conflict structure
    caps(/\bCONFLICTS?\b/g, "conflict"),
    caps(/\bINITIATIVE\b/g, "initiative"),
    caps(/\bACTS?\b/g, "act"),
    caps(/\bACTIONS?\b/g, "action"),
    caps(/\b(ATTACKER|DEFENDER)S?\b/g, "clashrole"),
    caps(/\bATTACK(S|ED|ING)?\b/g, "attack"),
    caps(/\bMOVE(S|D)?\b/g, "move"),
    caps(/\bREAD(Y|IES|IED|YING)\b/g, "ready"),
    caps(/\bCLASH(ES|ED|ING)?\b/g, "clash"),
    caps(/\bSUPPORT(S|ED|ING)?\b/g, "support"),

    // Ignite and its effects
    caps(/\bIGNIT(E|ES|ED|ING)\b/g, "ignite"),
    caps(/\bPUSH(ES|ED|ING)?\b/g, "push"),
    caps(/\b(BREAK(S|ING)?|BROKEN?)\b/g, "break"),
    caps(/\bBLOCK(S|ED|ING)?\b/g, "block"),
    caps(/\bMULTIPL(Y|IES|IED|YING)\b/g, "multiply"),

    // Lock and its effects
    caps(/\b(UN)?LOCK(S|ED|ING)?( ?OUT)?\b/g, "lock"),
    caps(/\bSPRINT(S|ED|ING)?\b/g, "sprint"),
    caps(/\bTAG(S|GED|GING)?\b/g, "tag"),
    caps(/\bPROPS?\b/g, "prop"),

    // Exhaustion, wounds and recovery
    caps(/\bEXHAUST(S|ED|ING|ION)?\b/g, "exhaust"),
    caps(/\b(UN)?WOUND(S|ED|ING)?\b/g, "wound"),
    caps(/\bBREATH(E|ES|ED|ING)\b/g, "breathe"),
    caps(/\bREST(S|ED|ING)?\b/g, "rest"),

    // Gifts and ability keywords
    caps(/\bPRIMARY\b/g, "primary"),
    caps(/\bLINK(S|ED)?\b/g, "link"),
    caps(/\bAFFINIT(Y|IES)\b/g, "affinity"),
    caps(/\bASPECTS?\b/g, "aspect"),
    caps(/\bFREE\b/g, "free"),
    caps(/\bANYTIME\b/g, "anytime"),
    caps(/\bRANGE\b/g, "range"),
    caps(/\bWEAPONS?\b/g, "weapon"),
    caps(/\bBURN(S|ED|ING)?\b/g, "burn"),
    caps(/\bATTRIBUTES?\b/g, "attribute"),

    // NPC rules
    caps(/\bVULNERABILIT(Y|IES)\b/g, "vulnerability"),
    caps(/\bKNOCKBACK\b/g, "knockback"),
];

const output = {
    displayName: "English Keywords",
    patterns
};
export default output;
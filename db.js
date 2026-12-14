const KING_WEN_LOOKUP = {
    "111111": 1, "000000": 2, "100010": 3, "010001": 4, "111010": 5, "010111": 6,
    "010000": 7, "000010": 8, "111011": 9, "110111": 10, "111000": 11, "000111": 12,
    "101111": 13, "111101": 14, "001000": 15, "000100": 16, "100110": 17, "011001": 18,
    "110000": 19, "000011": 20, "100101": 21, "101001": 22, "000001": 23, "100000": 24,
    "100111": 25, "111001": 26, "100001": 27, "011110": 28, "010010": 29, "101101": 30,
    "011100": 31, "001110": 32, "001111": 33, "111100": 34, "000101": 35, "101000": 36,
    "101011": 37, "110101": 38, "010100": 39, "001010": 40, "110001": 41, "100011": 42,
    "111110": 43, "011111": 44, "000110": 45, "011000": 46, "010110": 47, "011010": 48,
    "101110": 49, "011101": 50, "100100": 51, "001001": 52, "001011": 53, "110100": 54,
    "101100": 55, "001101": 56, "011011": 57, "110110": 58, "010011": 59, "110010": 60,
    "110011": 61, "011001": 62, "101010": 63, "010101": 64
};

const TRIGRAM_NAMES = {
    "111": "Heaven", "000": "Earth", "100": "Thunder", "010": "Water",
    "001": "Mountain", "011": "Wind", "101": "Fire", "110": "Lake"
};

function getTrigramTitle(binaryKey) {
    if (!binaryKey || binaryKey.length !== 6) return "Trigram Dynamics";
    const lower = binaryKey.substring(0, 3);
    const upper = binaryKey.substring(3, 6);
    const lowerName = TRIGRAM_NAMES[lower] || "Unknown";
    const upperName = TRIGRAM_NAMES[upper] || "Unknown";
    return `${upperName} over ${lowerName}`;
}

const HEXAGRAM_DATA = {
    1: {
        name: "Ch'ien", title: "The Creative",
        judgment: "Great is the Origination of Ch'ien! All things depend on it for life and start. It permeates all under Heaven, bringing harmony to every part.",
        lines: {
            1: "The dragon lurks: it is no time to act.",
            2: "The dragon's in the field: now make thy pact.",
            3: "Be active, watchful, using care and tact.",
            4: "The dragon leaps; a bursting cataract.",
            5: "The dragon ploughs the sky with pace exact.",
            6: "Exceed not, dragon; Lest thy force react."
        }
    },
    2: {
        name: "K'un", title: "The Receptive",
        judgment: "K'un shows capacity, docile, huge, and grand. Straight, square and great, advantage springs to aye.",
        lines: {
            1: "Tread on the hoar-frost: ice will follow fast.",
            2: "Straight, square and great, advantage springs to aye.",
            3: "Maintain, but boast not virtue's majesty.",
            4: "Here is a sack made safe by skillful tie.",
            5: "Behold the yellow skirt; ill fortune fly.",
            6: "Dragons at war: Gold, blood and porphyry."
        }
    },
    3: {
        name: "Chun", title: "Initial Difficulty",
        judgment: "Great progress and success, arising from firm correctness; yet take no fresh move, but raise up lords to aid.",
        lines: {
            1: "Halt at the threshold; constancy will aid.",
            2: "Hindrances press, but stay thy heart, O maid.",
            3: "Chasing the deer without a guide astray.",
            4: "Seek for union; progress clears the way.",
            5: "Small favours granted; hold thy purpose tight.",
            6: "Weep tears of blood; the path turns dark as night."
        }
    },
    4: {
        name: "Mêng", title: "Youthful Inexperience",
        judgment: "Inexperience; let them see the sage. One gains his smile; twice will excite his rage. Correct him once to free; twice? Let him go!",
        lines: {
            1: "Treat fools and women kindly, they've their uses.",
            2: "Wed not loose women, only that they know.",
            3: "Chains bind the ignorant, and sorrows flow.",
            4: "Yet - the great fool! Simplicity's good glow!",
            5: "Protect the ignorant from all abuses!",
            6: "Correct him once to free; twice? Let him go!"
        }
    },
    5: {
        name: "Hsü", title: "Waiting",
        judgment: "Sincerity is shown in waiting. Constant firmness brings good fortune and success. Advantage comes from crossing the great stream.",
        lines: {
            1: "Wait in the borderland; maintain thy state.",
            2: "Wait on the sand; speech censured by the great.",
            3: "Wait in the mud; the enemy lies in wait.",
            4: "Wait amidst blood; exit from cavern's gate.",
            5: "Wait at the feast; firm correctness wins state.",
            6: "Wait in the pit; unexpected guests arrive late."
        }
    },
    6: {
        name: "Sung", title: "Strife",
        judgment: "Strife: be cautious; seek not the extreme. Seek help from friends, and do not cross the stream.",
        lines: {
            1: "Perpetuate not strife, though slandered thou.",
            2: "O'ermatched, retire, concealment be thy friend!",
            3: "Maintain thy place, but claim no glory now.",
            4: "O'ermatched, the study of heaven's law perpend.",
            5: "Now with great fortune on thy side contend!",
            6: "Victorious, the fruit's bitter in the end."
        }
    },
    7: {
        name: "Sze", title: "The Army",
        judgment: "The Army requires firmness and an experienced leader. Good fortune without error.",
        lines: {
            1: "The army sets forth under rigid rule; lack of order brings disaster.",
            2: "In the center of the army lies good fortune; the king bestows triple honors.",
            3: "The army carries corpses in the wagon; ill fortune.",
            4: "The army retreats and encamps in safety; no error.",
            5: "Wild game in the field; let the eldest command, the younger brings defeat.",
            6: "The great prince issues mandates, founds states, appoints lords; employ not inferior men."
        }
    },
    8: {
        name: "Pi", title: "Holding Together",
        judgment: "Holding together brings good fortune. Inquire of the oracle again whether thou hast sincerity and constancy.",
        lines: {
            1: "Sincerity is like a full earthen bowl; unexpected good fortune arrives.",
            2: "Hold together internally; perseverance brings good fortune.",
            3: "Hold together with unsuitable people; sorrow follows.",
            4: "Hold together externally with the noble; perseverance brings success.",
            5: "Manifesting union: the king loses three sides of game, takes only what approaches.",
            6: "Holding together without a head; ill fortune."
        }
    },
    9: {
        name: "Hsiao Ch'u", title: "Small Restraining",
        judgment: "Small Restraining has success. Dense clouds, no rain, from our western borders.",
        lines: {
            1: "Return to thine own path; how could there be blame? Good fortune.",
            2: "Drawn back to the right path; good fortune.",
            3: "Spokes burst from wagon wheels; husband and wife roll their eyes.",
            4: "Sincerity removes fear; blood disappears and anxiety vanishes.",
            5: "Sincerity ties bonds; rich in neighbors and mutual trust.",
            6: "Rain falls, rest is achieved; full virtue brings restraint."
        }
    },
    10: {
        name: "Lü", title: "Treading",
        judgment: "Treading upon the tail of the tiger; it does not bite the man. Success.",
        lines: {
            1: "Simple conduct; proceeding straightforwardly brings no blame.",
            2: "Walking a smooth, quiet path; the quiet man perseveres.",
            3: "A one-eyed man can see, a lame man can walk; treading the tiger's tail brings a bite.",
            4: "Treading on the tiger's tail; extreme caution brings good fortune in the end.",
            5: "Resolute conduct; perseverance with awareness of danger.",
            6: "Look to thy conduct and examine the signs; complete good fortune."
        }
    },
    11: {
        name: "T'ai", title: "Peace",
        judgment: "Peace. The small departs, the great approaches. Good fortune and success.",
        lines: {
            1: "Uprooting grass draws others with it; advance brings good fortune.",
            2: "Bear with the uncultivated, cross the river, neglect not the distant.",
            3: "No plain without a slope, no departure without return; stay firm in hardship.",
            4: "Fluttering down, not boasting of wealth, bound in sincerity.",
            5: "Sovereign I gives his daughter in marriage; supreme good fortune.",
            6: "The wall falls back into the moat; use not force, proclaim commands."
        }
    },
    12: {
        name: "P'i", title: "Standstill / Stagnation",
        judgment: "Standstill. Inferior men flourish; the noble man's perseverance is hindered. The great departs, the small approaches.",
        lines: {
            1: "Uprooting grass; perseverance brings good fortune and success.",
            2: "Endure and support; good fortune for inferior men, success for the great.",
            3: "They bear shame and conceal their hidden unworthiness.",
            4: "He acts upon command of Heaven; no blame, companions share the blessing.",
            5: "Standstill ends! Good fortune for the great man. 'What if it fails?' Tied to mulberry trees.",
            6: "The standstill comes to an end; overthrow brings joy after grief."
        }
    },
    13: {
        name: "T'ung Jen", title: "Fellowship with Men",
        judgment: "Fellowship with men in the open. Success. Advantage in crossing the great stream.",
        lines: {
            1: "Fellowship at the gate; no blame.",
            2: "Fellowship within the clan; humiliation.",
            3: "Hiding arms in the thicket, climbing the high hill; three years no movement.",
            4: "Climbing the wall, unable to attack; good fortune comes from restraint.",
            5: "Fellowship first weeps, then laughs; great forces meet and conquer.",
            6: "Fellowship in the suburbs; no regret."
        }
    },
    14: {
        name: "Ta Yu", title: "Possession in Great Measure",
        judgment: "Possession in Great Measure. Supreme success.",
        lines: {
            1: "No relationship with harmful influence; no blame if difficulty is recognized.",
            2: "A big wagon for carrying goods; undertake action without error.",
            3: "A prince offers gifts to the Son of Heaven; a lesser man cannot.",
            4: "Distinguishing between oneself and others; no blame.",
            5: "Sincerity meets sincerity; dignity brings good fortune.",
            6: "Blessed by Heaven; good fortune in every way."
        }
    },
    15: {
        name: "Ch'ien", title: "Modesty",
        judgment: "Modesty creates success. The noble man carries things through to completion.",
        lines: {
            1: "A modest man of modesty; crossing the great stream brings good fortune.",
            2: "Modesty expressing itself; perseverance brings good fortune.",
            3: "A man of merit and modesty; completes his work with good fortune.",
            4: "Nothing that does not advance modesty; exercise it freely.",
            5: "Not boasting of wealth before neighbors; use force if necessary to correct.",
            6: "Modesty expressed; advance to discipline one's own city and state."
        }
    },
    16: {
        name: "Yü", title: "Enthusiasm",
        judgment: "Enthusiasm. Advantage in appointing helpers and setting armies in motion.",
        lines: {
            1: "Proclaiming enthusiasm brings ill fortune.",
            2: "Firm as a rock, not lasting a full day; perseverance brings good fortune.",
            3: "Looking up in enthusiasm brings regret; delay brings further regret.",
            4: "The source of enthusiasm; great results achieved, friends gather.",
            5: "Chronically ill yet enduring; death does not overtake.",
            6: "Deluded enthusiasm; change after completion brings no error."
        }
    },
    17: {
        name: "Sui", title: "Following",
        judgment: "Following has great success. Firmness brings advantage. No error.",
        lines: {
            1: "Standard shifts; perseverance brings good fortune, going out yields deeds.",
            2: "Cleaving to the little boy loses the mature man.",
            3: "Cleaving to the mature man lets go the little boy; following yields gain.",
            4: "Following brings followers and success; perseverance brings evil, sincerity clear.",
            5: "Sincere in excellence; good fortune.",
            6: "Bound and held fast; the king offers sacrifices on the Western Mountain."
        }
    },
    18: {
        name: "Ku", title: "Work on What Has Been Spoiled",
        judgment: "Work on what has been spoiled has supreme success. Advantage in crossing the great stream. Three days before, three days after.",
        lines: {
            1: "Remedying what was spoiled by the father; no blame if the son takes care.",
            2: "Remedying what was spoiled by the mother; do not be overly rigid.",
            3: "Remedying father's decay; some remorse, but no great blame.",
            4: "Tolerating father's decay; continuation brings humiliation.",
            5: "Remedying father's decay; praised and rewarded.",
            6: "Serving neither king nor lord; setting oneself higher goals."
        }
    },
    19: {
        name: "Lin", title: "Approach",
        judgment: "Approach has supreme success. Firmness brings advantage. In the eighth month, disaster.",
        lines: {
            1: "Joint approach; perseverance brings good fortune.",
            2: "Joint approach with authority; good fortune, everything advantageous.",
            3: "Comfortable approach; nothing advantageous, but regret brings no blame.",
            4: "Complete approach; no blame.",
            5: "Wise approach suitable for a sovereign; good fortune.",
            6: "Magnanimous approach; good fortune, no blame."
        }
    },
    20: {
        name: "Kuan", title: "Contemplation / View",
        judgment: "Contemplation. The ablution made, but not the offering. Full of trust they look up to him.",
        lines: {
            1: "Boyish contemplation; no blame for lesser men, humiliation for the noble.",
            2: "Contemplation through the crack of a door; advantageous for a woman.",
            3: "Contemplating one's own life; decides advance or retreat.",
            4: "Contemplating the light of the realm; advantageous to be a guest of the king.",
            5: "Contemplating one's own life; the noble man incurs no blame.",
            6: "Contemplating the life of others; the noble man incurs no blame."
        }
    },
    21: {
        name: "Shih Ho", title: "Biting Through",
        judgment: "Biting Through has success. Advantage in letting justice be administered.",
        lines: {
            1: "Feet locked in stocks, toes disappear; no blame.",
            2: "Biting through tender meat, nose disappears; no blame.",
            3: "Biting dry meat, striking poison; minor humiliation, no blame.",
            4: "Biting dried meat on bone, gaining golden arrows; perseverance brings fortune.",
            5: "Biting dried lean meat, gaining yellow gold; danger, but no blame.",
            6: "Neck locked in wooden collar, ears disappear; ill fortune."
        }
    },
    22: {
        name: "Pi", title: "Grace / Adornment",
        judgment: "Grace has success. In small matters, advantage in undertaking something.",
        lines: {
            1: "Adorning his toes, leaving the carriage to walk; grace in simplicity.",
            2: "Adorning his beard; moving with the chin.",
            3: "Graceful and moist; enduring perseverance brings good fortune.",
            4: "Grace or simplicity? White winged horse; not a robber, courts a match.",
            5: "Grace in hills and gardens; roll of silk small and frugal, good fortune.",
            6: "Simple white grace; no blame."
        }
    },
    23: {
        name: "Po", title: "Splitting Apart",
        judgment: "Splitting Apart. It does not pay to go anywhere.",
        lines: {
            1: "The bed is split at the legs; destruction of perseverance brings ill fortune.",
            2: "The bed is split at the frame; destruction brings ill fortune.",
            3: "Splitting away from them; no blame.",
            4: "The bed is split to the skin; severe ill fortune.",
            5: "A shoal of fishes; favor comes through palace ladies, everything advantageous.",
            6: "A large fruit remains uneaten; noble man gains carriage, lesser man's house ruined."
        }
    },
    24: {
        name: "Fu", title: "Return / Turning Point",
        judgment: "Return. Success. Going out and coming in without error. Friends come without blame. Seven days brings return.",
        lines: {
            1: "Return from short distance; no need for remorse, supreme good fortune.",
            2: "Quiet return; good fortune.",
            3: "Repeated return; danger, but no blame.",
            4: "Walking amid others, returning alone.",
            5: "Noble return; no remorse.",
            6: "Deluded return; ill fortune, calamity and error, five years no recovery."
        }
    },
    25: {
        name: "Wu Wang", title: "Innocence / Unexpected",
        judgment: "Innocence. Supreme success. Firmness brings advantage. If someone is not right, he has misfortune.",
        lines: {
            1: "Innocent action brings good fortune.",
            2: "If one does not count on harvest while plowing; advantageous to undertake.",
            3: "Unexpected calamity; cow tethered by someone taken by passerby.",
            4: "He who can preserve innocence remains free of blame.",
            5: "Innocent illness; take no medicine, it cures itself.",
            6: "Innocent action when time is wrong brings error; pause."
        }
    },
    26: {
        name: "Ta Ch'u", title: "Great Restraining",
        judgment: "Great Restraining. Firmness brings advantage. Not eating at home brings good fortune. Advantage in crossing stream.",
        lines: {
            1: "Danger at hand; advantageous to desist.",
            2: "Axletrees removed from carriage; forced pause.",
            3: "A fine horse for pursuit; daily practice in defense, advantageous to advance.",
            4: "Headboard on young bull's horns; great good fortune.",
            5: "Tusk of gelded boar; good fortune.",
            6: "Way of Heaven opens; great progress."
        }
    },
    27: {
        name: "I", title: "Nourishment / Swallowing",
        judgment: "Nourishment. Perseverance brings good fortune. Pay attention to the providing of nourishment.",
        lines: {
            1: "Letting magic tortoise go, watching my jaw drop; ill fortune.",
            2: "Turning to the hill for nourishment; deviation brings ill fortune.",
            3: "Turning away from nourishment; ten years useless, do not act.",
            4: "Seeking nourishment from above; tiger eyeing prey, no blame.",
            5: "Deviating from path, stay persevering; do not cross great stream.",
            6: "Source of nourishment; awareness of danger brings good fortune, cross great stream."
        }
    },
    28: {
        name: "Ta Kuo", title: "Preponderance of the Great",
        judgment: "Preponderance of the Great. The ridgepole sags. Advantage in going anywhere. Success.",
        lines: {
            1: "Placing mats of white rushes beneath; no blame.",
            2: "Dry willow sprouts a shoot; old man takes young wife, everything advantageous.",
            3: "Ridgepole sags to breaking point; ill fortune.",
            4: "Ridgepole braced up; good fortune, if ulterior motives exist, humiliation.",
            5: "Dry willow sprouts flowers; old woman takes young husband, no blame no praise.",
            6: "Wading through water above head; calamity, but no blame."
        }
    },
    29: {
        name: "K'an", title: "The Abysmal / Water",
        judgment: "The Abysmal repeated. Sincerity yields success in heart. Actions bring esteem.",
        lines: {
            1: "Accustomed to abyss, falls into pit; ill fortune.",
            2: "Abyss holds danger; strive only for small gains.",
            3: "Forward, backward, abyss on abyss; do not act here.",
            4: "A jug of wine, two bowls of rice through window; no blame.",
            5: "Abyss not filled over, level achieved; no blame.",
            6: "Bound with cords, placed in thorny prison; three years no success, ill fortune."
        }
    },
    30: {
        name: "Li", title: "The Clinging / Fire",
        judgment: "The Clinging. Perseverance brings success. Care of the cow brings good fortune.",
        lines: {
            1: "Early steps crisscross; reverence prevents blame.",
            2: "Yellow light of sun; supreme good fortune.",
            3: "Light of setting sun; beating pot and singing or lamenting, ill fortune.",
            4: "Sudden flare, consumed, thrown away.",
            5: "Tears in torrents, sighing in grief; good fortune.",
            6: "King uses leader to discipline; executes chief, spares followers, no blame."
        }
    },
    31: {
        name: "Hsien", title: "Influence / Wooing",
        judgment: "Influence. Success. Perseverance brings advantage. Taking a maiden to wife brings good fortune.",
                                            

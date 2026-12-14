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
        lines: {
            1: "Influence in the big toe.",
            2: "Influence in calves; ill fortune if moving, waiting brings good fortune.",
            3: "Influence in thighs; holding onto what follows brings humiliation.",
            4: "Perseverance brings good fortune; restless thoughts bring only friends to follow.",
            5: "Influence in the back; no remorse.",
            6: "Influence in jaws, cheeks, and tongue; hollow talk."
        }
    },
    32: {
        name: "Hêng", title: "Duration / Constancy",
        judgment: "Duration. Success. No blame. Perseverance brings advantage. Advantage in having anywhere to go.",
        lines: {
            1: "Seeking duration too hastily brings ill fortune.",
            2: "Remorse vanishes.",
            3: "He who does not give duration to his character meets disgrace.",
            4: "No game in the field; searching in wrong place.",
            5: "Enduring virtue through perseverance; good fortune for woman, ill for man.",
            6: "Restless duration; ill fortune."
        }
    },
    33: {
        name: "Tun", title: "Retreat",
        judgment: "Retreat. Success. In small things, perseverance brings advantage.",
        lines: {
            1: "Retreat at the tail; perilous, do not undertake.",
            2: "Held fast with yellow ox hide; none can tear loose.",
            3: "Halted retreat; illness and danger, keeping servants brings fortune.",
            4: "Voluntary retreat; good fortune for noble man, downfall for inferior.",
            5: "Admirable retreat; perseverance brings good fortune.",
            6: "Noble retreat; everything advantageous."
        }
    },
    34: {
        name: "Ta Chuang", title: "Great Power",
        judgment: "Great Power. Perseverance brings advantage.",
        lines: {
            1: "Power in toes; advancing brings ill fortune.",
            2: "Perseverance brings good fortune.",
            3: "Lesser man uses power, noble man does not; goat butts hedge, horns entangled.",
            4: "Perseverance brings good fortune; hedge opens, no entanglement.",
            5: "Loses goat easily; no remorse.",
            6: "Goat butts hedge, cannot move back or forward; difficulty, but hardship brings fortune."
        }
    },
    35: {
        name: "Chin", title: "Progress",
        judgment: "Progress. The prince is honored with horses in large numbers. In a single day granted audience three times.",
        lines: {
            1: "Progressing, yet halted; perseverance brings fortune, stay generous if untrusted.",
            2: "Progressing in sorrow; perseverance brings fortune from ancestral mother.",
            3: "All are in accord; remorse vanishes.",
            4: "Progress like a hamster; perseverance brings danger.",
            5: "Remorse vanishes; take not gain or loss to heart, advance brings fortune.",
            6: "Progress with horns; used only to punish one's own city, danger but fortune."
        }
    },
    36: {
        name: "Ming I", title: "Darkening of the Light",
        judgment: "Darkening of the Light. Advantage in being persevering in adversity.",
        lines: {
            1: "Darkening of light in flight; drooping wings, host talks.",
            2: "Light injured in left thigh; rescued with horse strength, good fortune.",
            3: "Light darkened during hunting in south; captures great leader, no haste.",
            4: "Penetrates left side of belly; uncovers dark heart, leaves gate.",
            5: "Darkening of light as Prince Chi; perseverance brings advantage.",
            6: "Not light, but darkness; climbed heaven, plunged into earth."
        }
    },
    37: {
        name: "Chia Jen", title: "The Family",
        judgment: "The Family. The perseverance of the woman brings advantage.",
        lines: {
            1: "Firm rules within the family; remorse vanishes.",
            2: "Focus on preparing food within; perseverance brings good fortune.",
            3: "When family tempers flare, severity brings fortune; weakness brings regret.",
            4: "Enriching the house; great good fortune.",
            5: "King approaches his family; no fear, good fortune.",
            6: "His work commands respect; good fortune in the end."
        }
    },
    38: {
        name: "K'uei", title: "Opposition",
        judgment: "Opposition. In small matters, good fortune.",
        lines: {
            1: "Remorse vanishes; lost horse returns on its own, avoid bad men.",
            2: "Meets master in narrow alley; no blame.",
            3: "Wagon dragged, oxen halted, hair and nose cut; end brings fortune.",
            4: "Isolated in opposition; meets companion of same mind, no blame.",
            5: "Remorse vanishes; companion bites through wrapper, advance brings fortune.",
            6: "Sees pig covered in mud, cart of devils; draws bow, then unbends—rain falls, fortune."
        }
    },
    39: {
        name: "Chien", title: "Obstruction",
        judgment: "Obstruction. Southwest brings advantage, Northeast does not. Advantage in seeing the great man.",
        lines: {
            1: "Going brings obstruction, coming brings praise.",
            2: "King's servant harassed by obstruction upon obstruction; not his fault.",
            3: "Going brings obstruction; returning to own fold.",
            4: "Going brings obstruction, coming brings union.",
            5: "In midst of great obstruction, friends come.",
            6: "Going brings obstruction, coming brings great success; see great man."
        }
    },
    40: {
        name: "Hsieh", title: "Deliverance",
        judgment: "Deliverance. Southwest brings advantage. If no further place to go, return brings fortune. If action needed, haste brings fortune.",
        lines: {
            1: "Without blame.",
            2: "Three foxes caught in field, gaining yellow arrows; perseverance brings fortune.",
            3: "Carrying load on back yet riding carriage invites robbers; humiliation.",
            4: "Deliver yourself from your big toe; companion comes in trust.",
            5: "Noble man deliver himself; good fortune, proves sincerity to lesser men.",
            6: "Prince shoots hawk on high wall, hits it; everything advantageous."
        }
    },
    41: {
        name: "Sun", title: "Decrease",
        judgment: "Decrease combined with sincerity brings supreme success without error. Advantage in undertaking something.",
        lines: {
            1: "Going quickly after duties done; no blame, but consider decrease.",
            2: "Perseverance brings advantage; undertaking brings ill, decrease without self-loss.",
            3: "When three walk, one leaves; when one walks, finds companion.",
            4: "Decreasing one's affliction makes other come joyfully; no blame.",
            5: "Enriched by ten pairs of tortoises, nothing can oppose; supreme fortune.",
            6: "Increasing without decreasing others; no blame, perseverance fortune, gains servants."
        }
    },
    42: {
        name: "I", title: "Increase",
        judgment: "Increase. Advantage in undertaking something. Advantage in crossing the great stream.",
        lines: {
            1: "Advantageous to accomplish great deeds; supreme good fortune, no blame.",
            2: "Enriched by ten pairs of tortoises; constant perseverance brings fortune.",
            3: "Enriched through unfortunate events; no blame if sincere, acting with central authority.",
            4: "Moves in middle, advises prince; followed in moving capital.",
            5: "Sincere heart asking no questions; supreme good fortune, kindness recognized.",
            6: "Brings increase to none, struck by others; unstable heart brings ill fortune."
        }
    },
    43: {
        name: "Kuai", title: "Breakthrough / Resolution",
        judgment: "Breakthrough. One must resolutely make the matter known at court. Danger. Advantage in undertaking something.",
        lines: {
            1: "Mighty in forward toes; advancing without strength brings error.",
            2: "Cry of alarm, weapons drawn at night; fear not.",
            3: "Mighty in cheekbones; ill fortune. Noble man walks alone in rain, bespattered, no blame.",
            4: "Skin stripped from thighs, walks with difficulty; led like sheep, regret vanishes.",
            5: "Weeds resolutely uprooted; middle path brings no blame.",
            6: "No call; in the end ill fortune comes."
        }
    },
    44: {
        name: "Kou", title: "Coming to Meet",
        judgment: "Coming to Meet. The maiden is powerful. One should not marry such a maiden.",
        lines: {
            1: "Brake tied to bronze brake wheel; perseverance brings fortune, letting go brings ill.",
            2: "Fish in kitchen bag; no blame, keep away from guests.",
            3: "Skin stripped from thighs, walks with difficulty; danger, no great error.",
            4: "No fish in kitchen bag; gives rise to ill fortune.",
            5: "Melon covered with willow leaves; concealed lines drop from Heaven.",
            6: "Coming to meet with horns; humiliation, but no blame."
        }
    },
    45: {
        name: "Ts'ui", title: "Gathering Together",
        judgment: "Gathering Together. Success. The king approaches his temple. Advantage in seeing great man. Great sacrifices bring fortune.",
        lines: {
            1: "Sincere but confused; cries then laughs, one grasp brings fortune.",
            2: "Drawn into gathering; good fortune, small offering sincere.",
            3: "Gathering with sighs; no advantage, advance brings slight humiliation, no blame.",
            4: "Great good fortune; no blame.",
            5: "Gathering in high position; no blame, if unpersuaded, lasting perseverance needed.",
            6: "Lamenting and weeping tears; no blame."
        }
    },
    46: {
        name: "Sheng", title: "Pushing Upward",
        judgment: "Pushing Upward has supreme success. One must see the great man. Fear not. Southward brings fortune.",
        lines: {
            1: "Pushing upward with great confidence brings good fortune.",
            2: "Small offering accepted with sincerity; no blame.",
            3: "Pushing upward into an empty city.",
            4: "King offers sacrifices on Mount Ch'i; good fortune, no blame.",
            5: "Perseverance brings good fortune; ascending steps.",
            6: "Pushing upward in darkness; unremitting perseverance advantageous."
        }
    },
    47: {
        name: "K'un", title: "Oppression / Exhaustion",
        judgment: "Oppression. Success. Trial brings advantage. The great man brings good fortune. Words are not believed.",
        lines: {
            1: "Oppressed under bare tree, wanders into dark valley; three years sees nothing.",
            2: "Oppressed over food and drink; man in scarlet robes comes, sacrifice brings fortune.",
            3: "Oppressed by stone, leaning on thorns; enters house, sees not wife, ill fortune.",
            4: "Arrives slowly, oppressed in golden carriage; humiliation, but end reached.",
            5: "Nose and feet cut off, oppressed by scarlet robes; joy comes slowly, sacrifice fortune.",
            6: "Oppressed by vines, moving brings remorse; repenting brings advance and fortune."
        }
    },
    48: {
        name: "Ching", title: "The Well",
        judgment: "The Well. Town may change, well does not. No loss, no gain. Rope breaks before rope reaches water: ill fortune.",
        lines: {
            1: "Muddy well water, no one drinks; old well receives no birds.",
            2: "Well hole shoots fish; jug broken and leaks.",
            3: "Well cleaned, but not drunk from; heart grieves, king's clarity brings shared blessing.",
            4: "Well is being lined; no blame.",
            5: "Clear cool spring well; drunk freely.",
            6: "Well uncovered for all; supreme good fortune, great sincerity."
        }
    },
    49: {
        name: "Ko", title: "Revolution / Change",
        judgment: "Revolution. On specified day, belief. Supreme success. Perseverance brings advantage. Regret vanishes.",
        lines: {
            1: "Bound tightly with yellow ox hide.",
            2: "When the day comes, revolutionize; advance brings fortune, no blame.",
            3: "Starting revolution brings ill; talk three times before acting.",
            4: "Remorse vanishes; change brings good fortune.",
            5: "Great man changes like a tiger; belief before oracle consulted.",
            6: "Noble man changes like leopard, lesser man changes face; advance ill, stay persistent."
        }
    },
    50: {
        name: "Ting", title: "The Cauldron",
        judgment: "The Cauldron. Supreme good fortune. Success.",
        lines: {
            1: "Cauldron overturned to clear old waste; taking concubine for son, no blame.",
            2: "Cauldron full of food; my enemies envy me, cannot harm.",
            3: "Handle of cauldron altered, pheasant fat un-eaten; rain falls, regret ends.",
            4: "Leg of cauldron breaks, prince's meal spilled; face soiled, ill fortune.",
            5: "Cauldron with yellow handles and golden rings; perseverance brings fortune.",
            6: "Cauldron with jade rings; great fortune, everything advantageous."
        }
    },
    51: {
        name: "Chen", title: "The Arousing / Thunder",
        judgment: "Thunder brings shock and fear. Laughing words follow. Thunder terrifies a hundred miles; he does not drop sacrificial spoon.",
        lines: {
            1: "Thunder comes with shock, then joyous laughter; good fortune.",
            2: "Thunder brings danger; loses treasures, climbs nine hills—do not pursue, seven days returns.",
            3: "Thunder revives; action free of error.",
            4: "Thunder stuck in mud.",
            5: "Thunder goes and comes in danger; lose nothing, affairs attended.",
            6: "Thunder brings terror, looking around in alarm; advance ill, hit neighbors first—no blame."
        }
    },
    52: {
        name: "Kân", title: "Keeping Still",
        judgment: "Earth; keep silence like thy spine! See none about thee! Thus the silk of wisdom's spun.",
        lines: {
            1: "Plant firm thy feet; repose be now thy law.",
            2: "Thy legs - 'twere ill to advance them or withdraw.",
            3: "If loins move, the heart's liable to riot.",
            4: "Keep still thy body's fidgets, Johnny raw,",
            5: "And, for the love of heaven hold thy jaw!",
            6: "Fortune attends who persevere in quiet."
        }
    },
    53: {
        name: "Chien", title: "Development / Gradual Progress",
        judgment: "Gradual Progress. Maiden given in marriage. Good fortune. Perseverance brings advantage.",
        lines: {
            1: "Wild goose advances to the shore; young officer in danger, talk, no blame.",
            2: "Wild goose advances to the cliff; eating and drinking in peace, good fortune.",
            3: "Wild goose advances to dry land; husband goes, returns not, wife pregnant un-nested, ill fortune.",
            4: "Wild goose advances to tree; finds flat branch, no blame.",
            5: "Wild goose advances to high peak; woman three years childless, end brings fortune.",
            6: "Wild goose advances to clouds; feathers used in sacred dance, supreme fortune."
        }
    },
    54: {
        name: "Kuei Mei", title: "The Marrying Maiden",
        judgment: "The Marrying Maiden. Undertakings bring ill fortune. Nothing that would bring advantage.",
        lines: {
            1: "Marrying maiden as concubine; lame man can walk, advance brings fortune.",
            2: "One-eyed man can see; perseverance of solitary person brings fortune.",
            3: "Marrying maiden as slave; returns to marry as concubine.",
            4: "Marrying maiden delays wedding; time comes for marriage.",
            5: "Sovereign I's sleeves not as fine as concubine's; moon nearly full, fortune.",
            6: "Woman holds basket with no fruit, man slaughters sheep with no blood; no advantage."
        }
    },
    55: {
        name: "Fêng", title: "Abundance",
        judgment: "Abundance has success. The king attains abundance. Be not sad; be like sun at midday.",
        lines: {
            1: "Meets ruler of same rank; ten days no blame, advance yields gain.",
            2: "Curtain so thick stars seen at noon; advance brings suspicion, truth brings fortune.",
            3: "Screen so dense small stars seen; right arm broken, no blame.",
            4: "Curtain screens noon sun; meets ruler of same rank, good fortune.",
            5: "Lines of brilliant men arrive; blessing and praise come, good fortune.",
            6: "House in abundance, screens his family; peeks through gate, empty three years, ill fortune."
        }
    },
    56: {
        name: "Lü", title: "The Wanderer",
        judgment: "The Wanderer. Success in small matters. Perseverance brings good fortune to wanderer.",
        lines: {
            1: "Wanderer busies with trifles; draws calamity upon self.",
            2: "Wanderer comes to inn, retains property, gains young servant; good fortune.",
            3: "Wanderer's inn burns down, loses servant; danger, humiliation.",
            4: "Wanderer rests in shelter, gains property and axe; heart not at peace.",
            5: "Shoots pheasant, loses arrow; end brings praise and office.",
            6: "Bird's nest burns; wanderer laughs first, then weeps, loses cow—ill fortune."
        }
    },
    57: {
        name: "Sun", title: "The Gentle / Wind",
        judgment: "The Gentle. Small success. Advantage in having somewhere to go. Advantage in seeing great man.",
        lines: {
            1: "Advancing and retreating; military firmness advantageous.",
            2: "Penetrating beneath bed; priests and magicians used in numbers, fortune.",
            3: "Repeated penetration; humiliation.",
            4: "Remorse vanishes; three kinds of game caught in field.",
            5: "Perseverance fortune, remorse vanishes; three days before, three days after.",
            6: "Penetrating beneath bed, loses property and axe; danger, ill fortune."
        }
    },
    58: {
        name: "Tui", title: "The Joyous / Lake",
        judgment: "The Joyous. Success. Perseverance brings advantage.",
        lines: {
            1: "Harmonious joy; good fortune.",
            2: "Sincere joy; good fortune, remorse vanishes.",
            3: "Coming joy; ill fortune.",
            4: "Joy weighed, not yet at peace; refining faults brings joy.",
            5: "Sincerity in disintegrating influences; danger.",
            6: "Seductive joy."
        }
    },
    59: {
        name: "Huan", title: "Dispersion",
        judgment: "Dispersion. Success. King approaches temple. Advantage in crossing great stream. Perseverance.",
        lines: {
            1: "Help arrives with horse strength; good fortune.",
            2: "At dispersion, rushes to support; remorse vanishes.",
            3: "Disperses self; no remorse.",
            4: "Disperses his group; supreme good fortune, accumulates hills.",
            5: "Loud cries at dispersion, king disperses storehouses; no blame.",
            6: "Dispersing blood; departure to distance brings freedom from blame."
        }
    },
    60: {
        name: "Chieh", title: "Limitation",
        judgment: "Limitation. Success. Bitter limitation must not be persevered in.",
        lines: {
            1: "Not going out of door or courtyard; no blame.",
            2: "Not going out of inner gate or courtyard; ill fortune.",
            3: "He who knows no limitation will lament; no blame to others.",
            4: "Contented limitation; success.",
            5: "Sweet limitation; good fortune, advance brings praise.",
            6: "Bitter limitation; perseverance brings ill fortune, repentance ends blame."
        }
    },
    61: {
        name: "Chung Fu", title: "Inner Truth",
        judgment: "Inner Truth. Pigs and fishes bring good fortune. Advantage in crossing great stream. Perseverance.",
        lines: {
            1: "Preparedness brings good fortune; secret motives bring unrest.",
            2: "Crane calling in shade, young answers; I have a fine goblet, share with thee.",
            3: "Finds a companion; beats drum, stops, weeps, sings.",
            4: "Moon nearly full; horse goes astray, no blame.",
            5: "Possesses truth that binds together; no blame.",
            6: "Cock's crow climbing to heaven; perseverance brings ill fortune."
        }
    },
    62: {
        name: "Hsiao Kuo", title: "Preponderance of the Small",
        judgment: "Preponderance of the Small. Success. Perseverance advantage. Small things may be done, not great. Flying bird brings message.",
        lines: {
            1: "Bird in flight brings ill fortune.",
            2: "Passes ancestor, meets ancestress; meets prince, no blame.",
            3: "Taking no precaution, struck from behind; ill fortune.",
            4: "No blame, meets requirement without excess; going brings danger, beware.",
            5: "Dense clouds, no rain from western borders; prince shoots arrow, hits in cave.",
            6: "Passing without meeting; flying bird caught, calamity and error."
        }
    },
    63: {
        name: "Chi Chi", title: "After Completion",
        judgment: "After Completion; small success is gained. Correct persistence keeps what is attained.",
        lines: {
            1: "Brake thy wheels; wet not thy tail in vain.",
            2: "Illustrated virtue without stain.",
            3: "Do not pursue; six days bring back again.",
            4: "Be cautious; let not armed force constrain.",
            5: "Small offerings win what lavish gifts disdain.",
            6: "Wet head in stream: position lost through pain."
        }
    },
    64: {
        name: "Wei Chi", title: "Before Completion",
        judgment: "Before Completion; watch the stream. The little fox gets wet; ruin the scheme!",
        lines: {
            1: "The little fox gets his tail wet: humiliation.",
            2: "Braking wheels: constancy brings liberation.",
            3: "Crossing incomplete: advance brings degradation.",
            4: "Firmness prevails; away goes hesitation.",
            5: "Glorious light shines forth in manifestation.",
            6: "Drinking wine in trust: but wet your head and lose position."
        }
    }
}

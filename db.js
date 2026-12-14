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
        judgment: "Initial Difficulty: success and progress near; but constancy is needed. Undertake no movement; let thy lords appear.",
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
        judgment: "The Army needs a veteran in command. Good fortune; faultless; strength securely planned.",
        lines: {
            1: "The army needs good order, lest it fail.",
            2: "In the mid-host, let triple gifts prevail.",
            3: "Corpses in wains! The bitter hours assail.",
            4: "Retreat in order; safety hides the trail.",
            5: "Elder in charge brings fortune; younger fails.",
            6: "The King gives states; let mean men naught avail."
        }
    },
    8: {
        name: "Pi", title: "Holding Together",
        judgment: "Union brings fortune; but consult anew. Is truth within thee? Art thou firm and true?",
        lines: {
            1: "Sincerity fills full the earthen bowl.",
            2: "Union from inward grace uplifts the soul.",
            3: "To join with wrong is bitterness and dole.",
            4: "External union with the wise is goal.",
            5: "The king takes three sides only; none control.",
            6: "No head for union! Ruin whelms the whole."
        }
    },
    9: {
        name: "Hsiao Ch'u", title: "Small Restraining",
        judgment: "Small Restraining: clouds are dense, but rain delays from our western borders.",
        lines: {
            1: "Return to thine own path, untouched by blame.",
            2: "Drawn back to duty, fortune heaps acclaim.",
            3: "Spokes burst; discordant spouses hide their shame.",
            4: "Sincerity casts out the blood-red flame.",
            5: "Bound in close ties, rich neighbours share thy aim.",
            6: "Rain falls, rest comes; virtue restrains the game."
        }
    },
    10: {
        name: "Lü", title: "Treading",
        judgment: "Treading the tiger's tail! He doth not bite. Success, though perilous the path and height.",
        lines: {
            1: "Simple and straight thy path; no error here.",
            2: "A quiet, even path for pioneer.",
            3: "One-eyed, lame, treading on the tiger: fear!",
            4: "Tread on the tail; extreme is caution near.",
            5: "Resolute conduct; watch with constant fear.",
            6: "Examine well the signs; success is clear."
        }
    },
    11: {
        name: "T'ai", title: "Peace",
        judgment: "Peace: small goes, great comes. Good fortune, grand success.",
        lines: {
            1: "Pull up the grass; roots follow to success.",
            2: "Bear with the rough, cross rivers, none distress.",
            3: "No slope without return; bear sore distress.",
            4: "Unboastful wealth, bound in sincerity's dress.",
            5: "The king gives daughter; fortune doth impress.",
            6: "Walls sink to moats; command, do not oppress."
        }
    },
    12: {
        name: "P'i", title: "Standstill / Stagnation",
        judgment: "Standstill: bad men prosper; virtue is denied. The great depart, the petty souls deride.",
        lines: {
            1: "Uproot the grass; success is justified.",
            2: "Endure and prop the state; let great subside.",
            3: "They hide their shame and guilt on every side.",
            4: "Heaven's will is done; no blame, allies confide.",
            5: "Standstill is ended! Great man is allied.",
            6: "The standstill breaks; joy follows grief and pride."
        }
    },
    13: {
        name: "T'ung Jen", title: "Fellowship with Men",
        judgment: "Men in fellowship abroad: success. Great stream to cross; bright virtue doth impress.",
        lines: {
            1: "Fellowship at the gate; no blame confessed.",
            2: "Fellowship in the clan; by grief oppressed.",
            3: "Arms in the thicket; three years unexpressed.",
            4: "Climb walls, attack not; safety makes it best.",
            5: "Weep first, then laugh; great hosts are vanquished, pressed.",
            6: "Fellowship in the suburbs; minds at rest."
        }
    },
    14: {
        name: "Ta Yu", title: "Possession in Great Measure",
        judgment: "Possession in Great Measure: supreme success.",
        lines: {
            1: "No ties with evil: that is free from blame.",
            2: "A mighty wagon, load it just the same!",
            3: "A prince to heaven's son a gift displays; a lesser man would founder in the haze.",
            4: "Distinguish well thy path, avoiding blame.",
            5: "Sincerity meets truth; majestic fame!",
            6: "From heaven blessed; good fortune and acclaim."
        }
    },
    15: {
        name: "Ch'ien", title: "Modesty",
        judgment: "Modesty creates success. The noble man carries things through to completion.",
        lines: {
            1: "Modest and humble; cross the stream's abyss.",
            2: "Modesty proved; persistence brings us bliss.",
            3: "Merit with modesty completes his kiss.",
            4: "Modesty in all things; nought goes amiss.",
            5: "Boast not of wealth; correct with force, I wis.",
            6: "Modesty acts; chastise thy state and bliss."
        }
    },
    16: {
        name: "Yü", title: "Enthusiasm",
        judgment: "Enthusiasm: set the hosts in motion; appoint helpers.",
        lines: {
            1: "Proclaim enthusiasm? Fatal notion!",
            2: "Firm as a rock; short day's devotion.",
            3: "Look up in joy? Regret and slow emotion.",
            4: "Source of enthusiasm; friends in ocean.",
            5: "Chronically ill, yet life avoids commotion.",
            6: "Deluded zeal; complete with no promotion."
        }
    },
    17: {
        name: "Sui", title: "Following",
        judgment: "Following has great success. Firmness brings advantage. No error.",
        lines: {
            1: "The standard shifts; persistence brings us gain.",
            2: "Cleave to the boy; the elder man is slain.",
            3: "Cleave to the elder; youth is cast in vain.",
            4: "Following brings success; sincerity makes plain.",
            5: "Sincere in excellence; success retain.",
            6: "Bound fast; the king ascends the mountain fane."
        }
    },
    18: {
        name: "Ku", title: "Work on What Has Been Spoiled",
        judgment: "Work on the spoiled has grand success. Cross streams. Three days before and after bless.",
        lines: {
            1: "Mending paternal faults; no blame, success.",
            2: "Mending maternal faults; avoid excess.",
            3: "Mending paternal faults; slight grief, no stress.",
            4: "Tolerating decay; humiliation's dress.",
            5: "Mending paternal faults; praise and success.",
            6: "Serving no king, but higher goals possess."
        }
    },
    19: {
        name: "Lin", title: "Approach",
        judgment: "Approach: supreme success. Firmness is blest. Eighth month brings ruin to the golden west.",
        lines: {
            1: "Joint approach; persistence brings success.",
            2: "Authoritative approach; all things impress.",
            3: "Comfortable approach; regret, but no distress.",
            4: "Complete approach; no blame, no less.",
            5: "Sovereign approach; good fortune and redress.",
            6: "Magnanimous approach; good fortune and success."
        }
    },
    20: {
        name: "Kuan", title: "Contemplation / View",
        judgment: "Contemplation: ablution made, but no oblation paid. Full of trust they look.",
        lines: {
            1: "Boyish contemplation; dull and put in nook.",
            2: "Peeping through cracks; fit for a woman's look.",
            3: "Contemplating life; retreat or forward book.",
            4: "Contemplating realm's light; king's guest, o'er-look.",
            5: "Contemplating own life; noble, un-rebuked.",
            6: "Contemplating others' lives; by noble brook."
        }
    },
    21: {
        name: "Shih Ho", title: "Biting Through",
        judgment: "Biting Through has success. Advantage in letting justice be administered.",
        lines: {
            1: "Feet in the stocks; toes gone, no blame to brook.",
            2: "Biting soft meat; nose gone, no oversight.",
            3: "Biting dry meat, meets poison; slight dismay.",
            4: "Biting hard bone; gold arrows light the way.",
            5: "Biting dried lean meat; gold rewards the fray.",
            6: "Neck in the wooden collar; ears away."
        }
    },
    22: {
        name: "Pi", title: "Grace / Adornment",
        judgment: "Grace has success. In small matters, advantage in undertaking something.",
        lines: {
            1: "Adorn the toes; leave carriage, walk away.",
            2: "Adorn the beard; move with the chin's display.",
            3: "Graceful and moist; persistence wins the day.",
            4: "White winged horse; a courtly match to play.",
            5: "Grace in wild hills; frugal silk brings ray.",
            6: "Simple white grace; no blame nor disarray."
        }
    },
    23: {
        name: "Po", title: "Splitting Apart",
        judgment: "Splitting Apart. It does not pay to go anywhere.",
        lines: {
            1: "Bed split at legs; destruction brings dismay.",
            2: "Bed split at frame; destruction holds its sway.",
            3: "Split from them all; no blame for disarray.",
            4: "Bed split to skin; disaster on the way.",
            5: "Shoal of fishes; palace ladies grace the fray.",
            6: "Uneaten fruit; noble gets carriage, base laid clay."
        }
    },
    24: {
        name: "Fu", title: "Return / Turning Point",
        judgment: "Return: success. Go, come without alloy. Friends come, no blame. Seven days brings back our joy.",
        lines: {
            1: "Quick return; no need for grief, bring joy.",
            2: "Quiet return; good fortune without alloy.",
            3: "Repeated return; danger, but no annoy.",
            4: "Walking with others, lonely steps employ.",
            5: "Noble return; no grief can thee destroy.",
            6: "Deluded return; five years of dark annoy."
        }
    },
    25: {
        name: "Wu Wang", title: "Innocence / Unexpected",
        judgment: "Innocence: supreme success. Firmness is blest. Wrong paths bring ruin and unkind unrest.",
        lines: {
            1: "Innocent action; fortune manifest.",
            2: "Plow not for harvest; venture with the best.",
            3: "Unexpected blow; a straying beast, unblessed.",
            4: "True innocence remains by blame unpressed.",
            5: "Innocent sickness needs no healing quest.",
            6: "Innocent action wrongly timed; desist."
        }
    },
    26: {
        name: "Ta Ch'u", title: "Great Restraining",
        judgment: "Great Restraining. Firmness brings advantage. Not eating at home brings good fortune. Advantage in crossing stream.",
        lines: {
            1: "Danger at hand; halt and desist.",
            2: "Axles removed; forced pause persist.",
            3: "Fine horse for chase; defense is true and tryst.",
            4: "Board on young bull's horns; grand joy unmissed.",
            5: "Tusk of the gelded boar; successist.",
            6: "Way of heaven opens; grand success ist."
        }
    },
    27: {
        name: "I", title: "Nourishment / Swallowing",
        judgment: "Nourishment: persistence brings success. Watch how ye feed, and guard thy jaws from stress.",
        lines: {
            1: "Lose magic tortoise, gaze in blank distress.",
            2: "Turn to the hill for food; wrong paths distress.",
            3: "Turn from all food; ten years uselessness.",
            4: "Seeking high food; tiger eyes hungriness.",
            5: "Stay on true path; cross not stream's duress.",
            6: "Source of food; danger brings safety's dress."
        }
    },
    28: {
        name: "Ta Kuo", title: "Preponderance of the Great",
        judgment: "Preponderance of the Great: the ridgepole sags. Go forward; triumph crowns our flags.",
        lines: {
            1: "White rushes placed beneath; no blame flags.",
            2: "Dry willow shoots; old man weds youngags.",
            3: "Ridgepole breaks down; disaster drags.",
            4: "Ridgepole braced up; success if motive lags.",
            5: "Dry willow blooms; old dame young husband tags.",
            6: "Wading o'er head; calamity, but no gags."
        }
    },
    29: {
        name: "K'an", title: "The Abysmal / Water",
        judgment: "The Abysmal repeated: sincerity in heart yields success. Action brings esteem.",
        lines: {
            1: "Into the pit; ill fortune is the theme.",
            2: "Abyss holds peril; seek small gains supreme.",
            3: "Abyss on abyss; halt, do not redeem.",
            4: "Wine and plain rice through window gleam.",
            5: "Abyss half filled; level achieved, no stream.",
            6: "Bound in thorn prison; three years dark dream."
        }
    },
    30: {
        name: "Li", title: "The Clinging / Fire",
        judgment: "The Clinging: persistence brings success. Care for the cow, and banish all distress.",
        lines: {
            1: "Footsteps crisscross; reverence checks distress.",
            2: "Yellow sun shines; supreme success express.",
            3: "Setting sun's light; beat pot and plain distress.",
            4: "Sudden flare up; thrown out, no less.",
            5: "Tears fall in torrents; joy comes to bless.",
            6: "King disciplines chiefs; spares crowds, no stress."
        }
    },
    31: {
        name: "Hsien", title: "Influence / Wooing",
        judgment: "Influence: success. Persistence brings success. To take a wife brings fortune and redress.",
        lines: {
            1: "Influence in the toe's caress.",
            2: "Influence in calves; halt, fear distress.",
            3: "Influence in thighs; follow shame's stress.",
            4: "Restless thoughts bring friends to press.",
            5: "Influence in the back; no remorse, no less.",
            6: "Influence in jaws and tongue; hollow address."
        }
    },
    32: {
        name: "Hêng", title: "Duration / Constancy",
        judgment: "Duration: success. No blame. Persistence brings advantage. Go where ye aim.",
        lines: {
            1: "Seeking duration too fast brings shame.",
            2: "Remorse departs; enduring flame.",
            3: "Failing to give duration brings disgrace's aim.",
            4: "No game in fields; wrong place to claim.",
            5: "Enduring virtue; woman wins, man takes blame.",
            6: "Restless duration; ill fortune's game."
        }
    },
    33: {
        name: "Tun", title: "Retreat",
        judgment: "Retreat: success. In small things, perseverance brings 

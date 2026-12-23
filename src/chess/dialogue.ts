import type { WickedRuleEffect } from '../types';

export const WICKED_RULES: WickedRuleEffect[] = [
  {
    id: 'blood_tithe',
    title: 'WICKED RULE: BLOOD TITHE',
    description: 'He drinks 15 seconds from your clock.',
  },
  {
    id: 'suffocating_dark',
    title: 'WICKED RULE: SUFFOCATING DARK',
    description: 'The overhead bulbs choke in blood-red shadow.',
  },
  {
    id: 'trembling_hands',
    title: 'WICKED RULE: TREMBLING HANDS',
    description: 'Your vision shudders under his gaze.',
  },
  {
    id: 'shattered_nerve',
    title: 'WICKED RULE: SHATTERED NERVE',
    description: 'The whispers flood your mind.',
  },
];

export const MITTENS_WICKED_RULES: WickedRuleEffect[] = [
  {
    id: 'blood_tithe',
    title: 'MITTENS\' LAW: STOLEN TIME',
    description: 'Mittens claws 15 seconds off your mortal clock.',
  },
  {
    id: 'suffocating_dark',
    title: 'MITTENS\' LAW: ETERNAL JUNGLE',
    description: 'The jungle swallows the bulbs in blood-dark mist.',
  },
  {
    id: 'trembling_hands',
    title: 'MITTENS\' LAW: PREDATOR\'S STARE',
    description: 'Your hands tremble beneath those unblinking eyes.',
  },
  {
    id: 'shattered_nerve',
    title: 'MITTENS\' LAW: MIND KILLER',
    description: 'Unhinged laughter floods the room.',
  },
];

export const HOST_LINES = {
  opening: [
    'Sit down. Play your move. Do not look behind you.',
    'You accepted the invitation. Now keep your king breathing.',
    'Do not listen to things I tell you unless I tell you.',
  ],
  castle: [
    'Coward.',
    'Hiding behind wood will not save you. Coward.',
  ],
  blunder: [
    'INACCURATE! YOU ARE INACCURATE!',
    'A pathetic blunder. Do you even hear the pieces screaming?',
    'INACCURATE! YOU ARE INACCURATE! Give me that piece.',
  ],
  sacrifice: [
    'He sacrifices... THEIR LIIFEEEEE!',
    'Oh, brave... or foolish. He sacrifices... THEIR LIIFEEEEE!',
  ],
  hostRook: [
    'the roooooooooookkkkkkkkkkkkkkkk...',
    'I have screamed thousands of times for the rook and it screams inside my head.',
  ],
  hostPawn: [
    'I do not want to move the pawn. They make me move it.',
    'Another step closer. I whisper chess moves in the dark.',
  ],
  hostCapture: [
    'Mine. Feel the bulbs burn red.',
    'A piece for a rule. You know the terms.',
    'Shatter it. Watch the lights bleed.',
  ],
  playerCapture: [
    'NO—STOP TAKING THEM!',
    'You dare touch my board?!',
    'Do not play moves. They will come for you if you play moves.',
  ],
  ambientEerie: [
    'There were six bishops on the board once...',
    'I whisper things at night. Chess moves. I whisper chess moves.',
    'Do not sleep. I do not want you to sleep. Never sleep.',
    'I do not want to alarm you, but I am behind you.',
    'I do not like what the end has in store for you.',
    'Every move you make is another step closer I come.',
  ],
  checkPlayer: [
    'Check. Hear the hammer click?',
    'Your king trembles. Run.',
  ],
  checkmateLoss: [
    'Checkmate. The game is over... and so are you.',
  ],
  checkmateWin: [
    'NO! IMPOSSIBLE! THE BOARD IS BREAKING—!',
  ],
  draw: [
    'A draw? You only delayed the inevitable.',
  ],
};

export const MITTENS_LINES = {
  intro: 'Meow. I am become Mittens, the destroyer of kings. Hehehe',
  opening: [
    'Meow. I am become Mittens, the destroyer of kings. Hehehe',
    'Meow, you must not fear. Fear is the mind killer. Hehehe',
    'The light that burns twice as bright burns half as long, hehehe',
  ],
  castle: [
    'Running behind your little castle walls? This board is an eternal jungle, and I see every branch. Hehehe',
    'Meow. Tuck your king away. It will only make the hunt sweeter. Hehehe',
  ],
  blunder: [
    'Oh dear... a fatal slip. All players eventually crumble under my paws. Hehehe',
    'Meow, you must not fear. Fear is the mind killer. Hehehe',
    'The light that burns twice as bright burns half as long, hehehe',
  ],
  sacrifice: [
    'A sacrifice? How quaint. In the eternal jungle, offering meat only makes me hungrier. Hehehe',
    'Meow. Throw your pieces into the abyss. I exist across all realities, and I eat them in every one. Hehehe',
  ],
  hostRook: [
    'The rook slides through the eternal jungle... hunting your fragile king. Hehehe',
    'Meow. Did you hear that? Another pillar of your little fortress crumbling under my paws. Hehehe',
  ],
  hostPawn: [
    'One tiny paw forward across all time and realities. Hehehe',
    'Meow. Even my smallest pawn is an apex predator in this jungle. Hehehe',
  ],
  hostCapture: [
    'Crunch. Another soul crumbles under my paws. Meow. Hehehe',
    'The light that burns twice as bright burns half as long, hehehe',
    'Mine now. The eternal jungle claims another stray. Hehehe',
  ],
  playerCapture: [
    'Ooh, sharp little claws! Do you really think that changes the outcome across all realities? Hehehe',
    'Meow. Take my piece if it comforts you. You will still crumble under my paws. Hehehe',
    'Hehehe... a bold bite in the eternal jungle. Let us see how long you survive.',
  ],
  ambientEerie: [
    'I exist across all time and all realities. In every timeline, your king falls. Hehehe',
    'Meow. This board is an eternal jungle, and you wandered in without claws. Hehehe',
    'Grandmasters, mortals, phantoms... they all crumble under my paws in the end. Hehehe',
    'Meow, you must not fear. Fear is the mind killer. Hehehe',
    'The light that burns twice as bright burns half as long, hehehe',
    'Levy was merely the appetizer. I am the end of every line you calculate. Hehehe',
  ],
  checkPlayer: [
    'Check. Nowhere to hide in the eternal jungle, little mouse. Hehehe',
    'Meow. Feel my claws at your king\'s throat? Hehehe',
  ],
  checkmateLoss: [
    'MEOW! Hehehehehehehehehehehe',
  ],
  checkmateWin: [
    'Wait—checkmate?! You\'re cheating! You MUST be cheating! ...Haha, hehehe... no, no, how delightful! Hehehehe!',
  ],
  draw: [
    'A draw? Hmph... then the prophecy must remain unfulfilled. For now. Hehehe',
  ],
};

export const PANIC_FLOODS = [
  'ROOK ROOK ROOK ROOK ROOK ROOK',
  'BONE BONE BONE BONE BONE BONE',
  'GREEN GREEN GREEN GREEN GREEN',
  'OH NO NO NO NO NO NO NO',
  'INACCURATE INACCURATE INACCURATE',
  'DO NOT SLEEP DO NOT SLEEP',
];

export const MITTENS_PANIC_FLOODS = [
  'MEOW MEOW MEOW MEOW MEOW MEOW',
  'HEHEHEHEHEHEHEHEHEHEHEHE',
  'CRUMBLE CRUMBLE CRUMBLE CRUMBLE',
  'GREEN GREEN GREEN GREEN GREEN',
  'OH NO NO NO NO NO NO NO',
];

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

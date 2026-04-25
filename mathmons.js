const MATHMONS = {
    'grass_1': {
        id: 'grass_1',
        name: 'Bulbasoma',
        type: 'soma',
        rarity: 'common',
        sprite: 'assets/sprites/grass_mon.png',
        lvl: 1,
        hp: 20,
        maxHp: 20,
        nextEvo: 'grass_2',
        evoLvl: 10
    },
    'grass_2': {
        id: 'grass_2',
        name: 'Somonzão',
        type: 'soma',
        rarity: 'rare',
        sprite: 'assets/sprites/grass_mon.png', // In a real game, this would be a different sprite
        lvl: 10,
        hp: 50,
        maxHp: 50,
        nextEvo: null
    },
    'fire_1': {
        id: 'fire_1',
        name: 'Charmasub',
        type: 'subtracao',
        rarity: 'common',
        sprite: 'assets/sprites/fire_mon.png',
        lvl: 1,
        hp: 18,
        maxHp: 18,
        nextEvo: 'fire_2',
        evoLvl: 10
    },
    'water_1': {
        id: 'water_1',
        name: 'Squirdiv',
        type: 'divisao',
        rarity: 'common',
        sprite: 'assets/sprites/water_mon.png',
        lvl: 1,
        hp: 22,
        maxHp: 22,
        nextEvo: null
    },
    'electric_1': {
        id: 'electric_1',
        name: 'Pikamulti',
        type: 'multiplicacao',
        rarity: 'common',
        sprite: 'assets/sprites/electric_mon.png',
        lvl: 1,
        hp: 20,
        maxHp: 20,
        nextEvo: 'electric_2',
        evoLvl: 10
    },
    'electric_2': {
        id: 'electric_2',
        name: 'Megamulti',
        type: 'multiplicacao',
        rarity: 'rare',
        sprite: 'assets/sprites/electric_mon.png',
        lvl: 10,
        hp: 55,
        maxHp: 55,
        nextEvo: null
    },
    'electric_3': {
        id: 'electric_3',
        name: 'Calculon',
        type: 'multiplicacao',
        rarity: 'common',
        sprite: 'assets/sprites/electric_mon.png',
        lvl: 3,
        hp: 25,
        maxHp: 25,
        nextEvo: null
    },
    'electric_4': {
        id: 'electric_4',
        name: 'Tabuadrix',
        type: 'multiplicacao',
        rarity: 'legendary',
        sprite: 'assets/sprites/electric_mon.png',
        lvl: 15,
        hp: 100,
        maxHp: 100,
        nextEvo: null
    }
};

const WORLDS = {
    1: { id: 1, name: 'Campo da Multiplicação', operation: 'multiplicacao', range: [0, 10], boss: 'electric_2' },
    2: { id: 2, name: 'Vulcão da Subtração', operation: 'subtracao', range: [1, 15], boss: 'fire_2' },
    3: { id: 3, name: 'Templo da Soma', operation: 'soma', range: [1, 10], boss: 'grass_2' },
    4: { id: 4, name: 'Ilha da Divisão', operation: 'divisao', range: [1, 20], boss: 'water_2' }
};

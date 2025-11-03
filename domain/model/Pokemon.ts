export interface PokemonModel {
    pokedexNumber: number;   // ID
    name: string;            // name
    type1: string;           // primary type
    type2?: string;          // secondary type (optional)
    abilities: string[];     // abilities
    height: number;          // height in decimeters
    weight: number;          // weight in hectograms
    sprite2d: string;        // front_default 2D sprite
    sprite3d?: string;       // other.home.front_default 3D sprite (optional)
    description?: string;    // Pokédex description

    evolutionsPrev?: PokemonModel[];
    evolutionsNext?: PokemonModel[];

    stats: {
        hp: number;
        attack: number;
        defense: number;
        specialAttack: number;
        specialDefense: number;
        speed: number;
    };

    moves?: {
        name: string;
        url: string;
    }[];
}
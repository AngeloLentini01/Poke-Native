export enum PokemonTypes {
    Normal = "normal",
    Fire = "fire",
    Water = "water",
    Electric = "electric",
    Grass = "grass",
    Ice = "ice",
    Fighting = "fighting",
    Poison = "poison",
    Ground = "ground",
    Flying = "flying",
    Psychic = "psychic",
    Bug = "bug",
    Rock = "rock",
    Ghost = "ghost",
    Dragon = "dragon",
    Dark = "dark",
    Steel = "steel",
    Fairy = "fairy",
}

export interface TypeColorGradient {
    color: string;
    gradient: string[];
}

export const PokemonTypeColors: Record<PokemonTypes, TypeColorGradient> = {
    [PokemonTypes.Normal]: { color: "#A8A77A", gradient: ["#C6C6A7", "#A8A77A"] },
    [PokemonTypes.Fire]: { color: "#EE8130", gradient: ["#FF9C54", "#EE8130"] },
    [PokemonTypes.Water]: { color: "#6390F0", gradient: ["#77B6FF", "#6390F0"] },
    [PokemonTypes.Electric]: { color: "#F7D02C", gradient: ["#FFF170", "#F7D02C"] },
    [PokemonTypes.Grass]: { color: "#7AC74C", gradient: ["#98FB98", "#7AC74C"] },
    [PokemonTypes.Ice]: { color: "#96D9D6", gradient: ["#B2F2F0", "#96D9D6"] },
    [PokemonTypes.Fighting]: { color: "#C22E28", gradient: ["#E04B49", "#C22E28"] },
    [PokemonTypes.Poison]: { color: "#A33EA1", gradient: ["#C081C9", "#A33EA1"] },
    [PokemonTypes.Ground]: { color: "#E2BF65", gradient: ["#F0D9A5", "#E2BF65"] },
    [PokemonTypes.Flying]: { color: "#A98FF3", gradient: ["#C0B7F8", "#A98FF3"] },
    [PokemonTypes.Psychic]: { color: "#F95587", gradient: ["#FF90B0", "#F95587"] },
    [PokemonTypes.Bug]: { color: "#A6B91A", gradient: ["#C6D16A", "#A6B91A"] },
    [PokemonTypes.Rock]: { color: "#B6A136", gradient: ["#D5C67A", "#B6A136"] },
    [PokemonTypes.Ghost]: { color: "#735797", gradient: ["#A292BC", "#735797"] },
    [PokemonTypes.Dragon]: { color: "#6F35FC", gradient: ["#A27DFA", "#6F35FC"] },
    [PokemonTypes.Dark]: { color: "#705746", gradient: ["#9C8576", "#705746"] },
    [PokemonTypes.Steel]: { color: "#B7B7CE", gradient: ["#D1D1E0", "#B7B7CE"] },
    [PokemonTypes.Fairy]: { color: "#D685AD", gradient: ["#F1A7C1", "#D685AD"] },
};

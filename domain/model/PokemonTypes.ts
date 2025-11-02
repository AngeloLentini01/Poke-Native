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
    blurEffect: any;
}

export const PokemonTypeColors: Record<PokemonTypes, TypeColorGradient> = {
    [PokemonTypes.Normal]: { color: "#A8A77A", gradient: ["#B8B78A", "#989770"], blurEffect: require("../../assets/effects/blur/normal-blur.png") },
    [PokemonTypes.Fire]: { color: "#EE8130", gradient: ["#F89540", "#DE7120"], blurEffect: require("../../assets/effects/blur/fire-blur.png") },
    [PokemonTypes.Water]: { color: "#6390F0", gradient: ["#7BA0F5", "#5380E0"], blurEffect: require("../../assets/effects/blur/water-blur.png") },
    [PokemonTypes.Electric]: { color: "#F7D02C", gradient: ["#F0C040", "#D6B01C"], blurEffect: require("../../assets/effects/blur/electric-blur.png") },
    [PokemonTypes.Grass]: { color: "#7AC74C", gradient: ["#85D157", "#6AB73C"], blurEffect: require("../../assets/effects/blur/grass-blur.png") },
    [PokemonTypes.Ice]: { color: "#96D9D6", gradient: ["#A5E0DD", "#86C9C6"], blurEffect: require("../../assets/effects/blur/ice-blur.png") },
    [PokemonTypes.Fighting]: { color: "#C22E28", gradient: ["#D43E38", "#B21E18"], blurEffect: require("../../assets/effects/blur/fightling-blur.png") },
    [PokemonTypes.Poison]: { color: "#A33EA1", gradient: ["#B84FB1", "#932E91"], blurEffect: require("../../assets/effects/blur/poison-blur.png") },
    [PokemonTypes.Ground]: { color: "#E2BF65", gradient: ["#E8C975", "#D2AF55"], blurEffect: require("../../assets/effects/blur/ground-blur.png") },
    [PokemonTypes.Flying]: { color: "#A98FF3", gradient: ["#B59FF8", "#997FE3"], blurEffect: require("../../assets/effects/blur/flying-blur.png") },
    [PokemonTypes.Psychic]: { color: "#F95587", gradient: ["#FA6597", "#E94577"], blurEffect: require("../../assets/effects/blur/psychic-blur.png") },
    [PokemonTypes.Bug]: { color: "#A6B91A", gradient: ["#B5C92A", "#96A90A"], blurEffect: require("../../assets/effects/blur/bug-blur.png") },
    [PokemonTypes.Rock]: { color: "#B6A136", gradient: ["#C5B146", "#A69126"], blurEffect: require("../../assets/effects/blur/rock-blur.png") },
    [PokemonTypes.Ghost]: { color: "#735797", gradient: ["#8367A7", "#634787"], blurEffect: require("../../assets/effects/blur/normal-blur.png") },
    [PokemonTypes.Dragon]: { color: "#6F35FC", gradient: ["#7F45FC", "#5F25EC"], blurEffect: require("../../assets/effects/blur/dragon-blur.png") },
    [PokemonTypes.Dark]: { color: "#705746", gradient: ["#806756", "#604736"], blurEffect: require("../../assets/effects/blur/dark-blur.png") },
    [PokemonTypes.Steel]: { color: "#B7B7CE", gradient: ["#C2C2D4", "#A7A7BE"], blurEffect: require("../../assets/effects/blur/steel-blur.png") },
    [PokemonTypes.Fairy]: { color: "#D685AD", gradient: ["#DD95BD", "#C6759D"], blurEffect: require("../../assets/effects/blur/fairy-blur.png") },
};
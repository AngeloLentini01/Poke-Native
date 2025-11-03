import axiosInstance from "./axiosInstance";
import { PokemonModel } from "../../domain/model/Pokemon";

const extractIdFromUrl = (url: string): number => {
    const parts = url.split("/").filter(Boolean);
    return parseInt(parts[parts.length - 1]);
};

export const fetchPokemonById = async (id: number): Promise<PokemonModel> => {
    try {
        const [pokemonResponse, speciesResponse] = await Promise.all([
            axiosInstance.get(`pokemon/${id}`),
            axiosInstance.get(`pokemon-species/${id}`),
        ]);

        const pokemonData = pokemonResponse.data;
        const speciesData = speciesResponse.data;

        const type1 = pokemonData.types[0]?.type.name;
        const type2 = pokemonData.types[1]?.type.name || "unknown";

        const descriptionEntry = speciesData.flavor_text_entries.find(
            (entry: any) => entry.language.name === "en"
        );
        const description = descriptionEntry ? descriptionEntry.flavor_text.replace(/[\f\n\r]/g, " ") : "";

        return {
            pokedexNumber: pokemonData.id,
            name: pokemonData.name,
            type1,
            type2,
            abilities: pokemonData.abilities.map((abilityInfo: any) => abilityInfo.ability.name),
            height: pokemonData.height,
            weight: pokemonData.weight,
            sprite2d: pokemonData.sprites.front_default,
            sprite3d: pokemonData.sprites.other?.home?.front_default,
            description,
            stats: {
                hp: pokemonData.stats.find((s: any) => s.stat.name === "hp")?.base_stat || 0,
                attack: pokemonData.stats.find((s: any) => s.stat.name === "attack")?.base_stat || 0,
                defense: pokemonData.stats.find((s: any) => s.stat.name === "defense")?.base_stat || 0,
                specialAttack: pokemonData.stats.find((s: any) => s.stat.name === "special-attack")?.base_stat || 0,
                specialDefense: pokemonData.stats.find((s: any) => s.stat.name === "special-defense")?.base_stat || 0,
                speed: pokemonData.stats.find((s: any) => s.stat.name === "speed")?.base_stat || 0,
            },
            moves: (pokemonData.moves || []).map((moveInfo: any) => ({
                name: moveInfo.move.name,
                url: moveInfo.move.url,
            })),
        };
    } catch (error) {
        console.error("Error fetching Pokémon data:", error);
        throw error;
    }
};

export const fetchPokemonList = async (limit: number, offset: number): Promise<PokemonModel[]> => {
    try {
        const response = await axiosInstance.get(`pokemon?limit=${limit}&offset=${offset}`);
        const results: { name: string; url: string }[] = response.data.results;

        const idList = results.map((pokemon) => extractIdFromUrl(pokemon.url));

        const detailed = await Promise.all(
            idList.map((id) => fetchPokemonById(id))
        );

        return detailed;
    } catch (error) {
        console.error("Error fetching Pokémon list:", error);
        throw error;
    }
};
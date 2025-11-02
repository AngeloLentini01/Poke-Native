import { PokemonModel } from '../../domain/model/Pokemon';
import { fetchPokemonById } from './pokemonService';
import axiosInstance from './axiosInstance';

export const fetchEvolutionLine = async (pokemonName: string): Promise<{ previous: PokemonModel[]; next: PokemonModel[] }> => {
    // 1️⃣ Ottieni species per evolution chain
    const speciesRes = await axiosInstance.get(`pokemon-species/${pokemonName.toLowerCase()}`);
    const speciesData = speciesRes.data;
    const evolutionUrl = speciesData.evolution_chain.url;

    // 2️⃣ Ottieni evolution chain
    const evoRes = await axiosInstance.get(evolutionUrl);
    const evoData = evoRes.data;

    const previous: PokemonModel[] = [];
    const next: PokemonModel[] = [];

    // Funzione ricorsiva per cercare il Pokémon nella catena
    const traverse = async (chain: any, prevs: PokemonModel[] = []): Promise<boolean> => {
        if (chain.species.name === pokemonName.toLowerCase()) {
            previous.push(...prevs);

            // evoluzioni successive - TUTTE ricorsivamente
            const getAllNextEvolutions = async (currentChain: any): Promise<void> => {
                for (let evo of currentChain.evolves_to) {
                    const evoPokemon = await fetchPokemonById(parseInt(evo.species.url.split('/').slice(-2, -1)[0]));
                    next.push(evoPokemon);

                    // Continua ricorsivamente per le evoluzioni successive
                    await getAllNextEvolutions(evo);
                }
            };

            await getAllNextEvolutions(chain);
            return true;
        }

        for (let evo of chain.evolves_to) {
            const chainPokemon = await fetchPokemonById(parseInt(chain.species.url.split('/').slice(-2, -1)[0]));
            const found = await traverse(evo, [...prevs, chainPokemon]);
            if (found) return true;
        }

        return false;
    };

    await traverse(evoData.chain);

    return { previous, next };
};

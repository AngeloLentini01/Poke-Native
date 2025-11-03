import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { PokemonModel } from "../../../domain/model/Pokemon";
import { textStyles } from "../../theme/textStyles";
import { useTheme } from "../../theme/themeContext";
import { Strings } from "../../../constants/strings";
import { fetchEvolutionLine } from "../../../data/api/evolutionService";
import PokemonCard from "../../components/PokemonCard";

interface DetailFragmentProps {
    pokemon: PokemonModel;
}

export default function DetailFragment({ pokemon }: DetailFragmentProps) {
    const { colors } = useTheme();
    const [evolutionLine, setEvolutionLine] = useState<{ previous: PokemonModel[]; next: PokemonModel[] } | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadEvolutionLine = async () => {
            try {
                setLoading(true);
                const evolutions = await fetchEvolutionLine(pokemon.name);
                setEvolutionLine(evolutions);
            } catch (err) {
                console.error('Error loading evolution line:', err);
                setError('Error loading evolution data');
            } finally {
                setLoading(false);
            }
        };

        loadEvolutionLine();
    }, [pokemon.name]);

    // Crea l'array completo della catena evolutiva in ordine
    const getFullEvolutionChain = (): PokemonModel[] => {
        if (!evolutionLine) return [pokemon];

        const chain: PokemonModel[] = [];

        // Aggiungi le pre-evoluzioni
        chain.push(...evolutionLine.previous);

        // Aggiungi il Pokemon corrente
        chain.push(pokemon);

        // Aggiungi le evoluzioni successive
        chain.push(...evolutionLine.next);

        return chain;
    };

    return (
        <ScrollView style={{ flex: 1, backgroundColor: colors.background, paddingTop: 16 }}>
            <Text style={[textStyles.h2, { color: colors.text }]}>{Strings.details.detailsTab.description}</Text>
            <Text style={[textStyles.bodySmall, { color: colors.text, padding: 8, paddingBottom: 16 }]}>
                {pokemon.description}
            </Text>

            <Text style={[textStyles.h2, { color: colors.text, marginBottom: 16 }]}>{Strings.abilities}</Text>

            <Text style={[textStyles.bodySmall, { color: colors.text, padding: 8, paddingBottom: 16 }]}>
                {pokemon.abilities.map(ability => ability.charAt(0).toUpperCase() + ability.slice(1)).join(", ")}
            </Text>

            <Text style={[textStyles.h2, { color: colors.text, marginBottom: 16 }]}>{Strings.evolution}</Text>

            {loading ? (
                <View style={{ alignItems: 'center', padding: 20 }}>
                    <ActivityIndicator size="large" color={colors.primary} />
                    <Text style={[textStyles.bodySmall, { color: colors.text, marginTop: 8 }]}>
                        Loading evolution data...
                    </Text>
                </View>
            ) : error ? (
                <View style={{ alignItems: 'center', padding: 20 }}>
                    <Text style={[textStyles.bodySmall, { color: colors.text }]}>
                        {error}
                    </Text>
                </View>
            ) : (
                <View>
                    {getFullEvolutionChain().map((evolutionPokemon, index) => (
                        <PokemonCard
                            key={`${evolutionPokemon.pokedexNumber}-${index}`}
                            pokemon={evolutionPokemon}
                        />
                    ))}
                </View>
            )}
        </ScrollView>
    );
}
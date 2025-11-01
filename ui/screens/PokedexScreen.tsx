import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../theme/themeContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppBar from '../components/appBar';
import { Strings } from '../../constants/strings';
import { fetchPokemonList } from '../../data/api/pokemonService';
import { PokemonModel } from '../../domain/model/Pokemon';
import { textStyles } from '../theme/textStyles';
import PokemonCard from '../components/PokemonCard';

export default function PokedexScreen() {
    const { colors } = useTheme();
    const [pokemonList, setPokemonList] = useState<PokemonModel[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {
        try {
            setLoading(true);
            setError(null);
            const pokemon = await fetchPokemonList(1025, 0);
            setPokemonList(pokemon);
        } catch (err) {
            setError('Errore nel caricamento dei Pokémon');
            console.error('Error loading Pokemon:', err);
        } finally {
            setLoading(false);
        }
    };

    const renderPokemonItem = ({ item }: { item: PokemonModel }) => (
        <PokemonCard pokemon={item} />
    );

    return (
        <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
            <View style={styles.container}>
                <AppBar showBackButton title={Strings.pokedexScreenTitle} />

                {loading ? (
                    <View style={styles.centerContainer}>
                        <ActivityIndicator size="large" color={colors.primary} />
                        <Text style={[textStyles.bodySmall, { color: colors.text, marginTop: 16 }]}>
                            Caricamento Pokédex...
                        </Text>
                    </View>
                ) : error ? (
                    <View style={styles.centerContainer}>
                        <Text style={[textStyles.h2, { color: colors.text }]}>
                            {error}
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={pokemonList}
                        renderItem={renderPokemonItem}
                        keyExtractor={(item) => item.pokedexNumber.toString()}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        removeClippedSubviews
                        updateCellsBatchingPeriod={50}
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        paddingBottom: 0,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContainer: {
        paddingTop: 16,
        paddingBottom: 20,
    },
});
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp } from '@react-navigation/native';
import AppBar from '../components/appBar';
import { useTheme } from '../theme/themeContext';
import { HomeStackParamList } from '../navigation/HomeStackNavigator';
import { PokemonTypeColors, PokemonTypes } from '../../domain/model/PokemonTypes';
import { PokemonModel } from '../../domain/model/Pokemon';
import { textStyles } from '../theme/textStyles';
import { TypeCard } from '../components/TypeCard';

type PokemonDetailRouteProp = RouteProp<HomeStackParamList, 'PokemonDetail'>;

export default function PokemonDetailScreen() {
    const route = useRoute<PokemonDetailRouteProp>();
    const { colors } = useTheme();
    const { pokemon } = route.params;

    const pokemonTitle = `#${pokemon.pokedexNumber.toString().padStart(3, '0')}`;
    const pokemonType = pokemon.type1 as PokemonTypes;
    const blurEffect = PokemonTypeColors[pokemonType]?.blurEffect || PokemonTypeColors[PokemonTypes.Normal].blurEffect;

    return (
        <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
            <View style={styles.container}>
                <AppBar showBackButton title={pokemonTitle} />

                <View style={styles.content}>
                    {/* Immagine 3D del Pokemon */}
                    <View style={styles.pokemonImageContainer}>
                        {/* Effetto blur dietro l'immagine */}
                        <Image
                            source={blurEffect}
                            style={styles.blurEffect}
                            resizeMode="contain"
                        />

                        {/* Immagine 3D del Pokemon */}
                        <Image
                            source={{ uri: pokemon.sprite3d || pokemon.sprite2d }}
                            style={styles.pokemonImage}
                            resizeMode="contain"
                        />
                    </View>

                    {/* Nome del Pokemon */}
                    <View style={styles.nameContainer}>
                        <Text style={[textStyles.h1, {
                            color: colors.text,
                            fontSize: 64,
                            position: 'absolute',
                            alignSelf: 'center',
                            opacity: 0.1,
                            top: -50,
                            width: '200%',
                            textAlign: 'center',
                        }]}>
                            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                        </Text>
                        <Text style={[textStyles.h1, { color: colors.text, position: 'absolute', alignSelf: 'center' }]}>
                            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                        </Text>
                    </View>

                    {/* Tipo del Pokemon */}
                    <View style={styles.typesContainer}>
                        <TypeCard type={pokemon.type1 as PokemonTypes} />
                        {pokemon.type2 && pokemon.type2 !== 'unknown' && (
                            <TypeCard type={pokemon.type2 as PokemonTypes} />
                        )}
                    </View>
                </View>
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
    content: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        paddingTop: 24,
    },
    pokemonImageContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        position: 'relative',
    },
    blurEffect: {
        position: 'absolute',
        width: 400,
        height: 400,
        zIndex: -1,
        opacity: 0.8,
    },
    pokemonImage: {
        width: 200,
        height: 200,
        zIndex: 1,
    },
    nameContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        marginTop: 24,
    },
    typesContainer: {
        flexDirection: 'row',
        marginTop: 32,
        gap: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
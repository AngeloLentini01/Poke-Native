import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { PokemonModel } from "../../domain/model/Pokemon";
import { useTheme } from "../theme/themeContext";
import { textStyles } from "../theme/textStyles";
import { LinearGradient } from "expo-linear-gradient";
import { PokemonTypeColors, PokemonTypes } from "../../domain/model/PokemonTypes";
import { Ionicons } from '@expo/vector-icons';
import { TypeCard } from './TypeCard';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/HomeStackNavigator';

interface PokemonCardProps {
    pokemon: PokemonModel;
}

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Pokedex'>;

export default function PokemonCard({ pokemon }: PokemonCardProps) {
    const { colors } = useTheme();
    const navigation = useNavigation<NavigationProp>();

    // Usa il tipo principale del Pokemon per il gradiente
    const pokemonTypeColor = PokemonTypeColors[pokemon.type1 as PokemonTypes]?.color || PokemonTypeColors[PokemonTypes.Normal].color;
    const gradientColors: [string, string] = ['#050B1B', pokemonTypeColor];

    const handlePress = () => {
        navigation.navigate('PokemonDetail', { pokemon });
    };

    return (
        <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
            <LinearGradient
                colors={gradientColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
            >
                {/* Background PNG con 10% opacità */}
                <Image
                    source={require('../../assets/images/pokedex-card-background.png')}
                    style={styles.backgroundImage}
                    resizeMode="cover"
                />

                <View style={styles.cardContent}>
                    {/* Sprite a sinistra */}
                    <View style={styles.pokemonImageContainer}>
                        <Image
                            source={{ uri: pokemon.sprite2d }}
                            style={styles.pokemonImage}
                            resizeMode="contain"
                        />
                    </View>

                    {/* Informazioni al centro */}
                    <View style={styles.pokemonInfo}>
                        {/* Nome Pokémon con buttonText style */}
                        <Text style={[textStyles.buttonText, { color: colors.text, textTransform: 'capitalize' }]}>
                            {pokemon.name}
                        </Text>

                        {/* Tipi con TypeCard */}
                        <View style={styles.typesContainer}>
                            <TypeCard type={pokemon.type1 as PokemonTypes} />
                            {pokemon.type2 && pokemon.type2 !== 'unknown' && (
                                <TypeCard type={pokemon.type2 as PokemonTypes} />
                            )}
                        </View>

                        {/* Peso e Altezza in row con icone */}
                        <View style={styles.statsContainer}>
                            <View style={styles.statItem}>
                                <Ionicons name="resize-outline" size={14} color={colors.text} style={{ opacity: 0.7 }} />
                                <Text style={[textStyles.microtext, { color: colors.text, opacity: 0.7, marginLeft: 4 }]}>
                                    {(pokemon.height / 10).toFixed(1)} m
                                </Text>
                            </View>
                            <View style={[styles.statItem, { marginLeft: 12 }]}>
                                <Ionicons name="scale-outline" size={14} color={colors.text} style={{ opacity: 0.7 }} />
                                <Text style={[textStyles.microtext, { color: colors.text, opacity: 0.7, marginLeft: 4 }]}>
                                    {(pokemon.weight / 10).toFixed(1)} kg
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Numero Pokédex in alto a destra */}
                    <View style={styles.pokedexNumberContainer}>
                        <Text style={[textStyles.h3, { color: colors.text, opacity: 0.9 }]}>
                            #{pokemon.pokedexNumber.toString().padStart(3, '0')}
                        </Text>
                    </View>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 20,
        padding: 16,
        marginBottom: 12,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        overflow: 'hidden',
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        position: 'relative',
    },
    pokemonInfo: {
        flex: 1,
        paddingTop: 8,
    },
    pokemonImageContainer: {
        marginRight: 16,
    },
    pokemonImage: {
        width: 80,
        height: 80,
    },
    pokedexNumberContainer: {
        position: 'absolute',
        top: 0,
        right: 0,
    },
    backgroundImage: {
        position: 'absolute',
        top: -8,
        right: -30,
        opacity: 0.1,
    },
    statsContainer: {
        flexDirection: 'row',
        marginTop: 4,
        paddingRight: 20,
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    typesContainer: {
        flexDirection: 'row',
        marginTop: 6,
        gap: 8,
    },
});
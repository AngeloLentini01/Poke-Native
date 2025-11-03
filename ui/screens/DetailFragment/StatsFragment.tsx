import { View, Text } from "react-native";
import { PokemonModel } from "../../../domain/model/Pokemon";
import { textStyles } from "../../theme/textStyles";
import { useTheme } from "../../theme/themeContext";
import StatProgress from "../../components/ProgressBar";
import { PokemonTypeColors, PokemonTypes } from "../../../domain/model/PokemonTypes";

interface StatsFragmentProps {
    pokemon: PokemonModel;
}

export default function StatsFragment({ pokemon }: StatsFragmentProps) {
    const { colors } = useTheme();

    // Ottieni il gradiente del primo tipo del Pokemon
    const getPrimaryTypeGradient = (): [string, string] => {
        const type1 = pokemon.type1 as PokemonTypes;
        const typeColors = PokemonTypeColors[type1];
        return typeColors?.gradient as [string, string] || ["#AF6A4C", "#D4956F"];
    };

    const primaryTypeGradient = getPrimaryTypeGradient();

    return (
        <View style={{
            flex: 1,
            backgroundColor: colors.background,
            paddingVertical: 16,
            paddingHorizontal: 8
        }}>
            <StatProgress label="HP" value={pokemon.stats.hp} gradientColors={primaryTypeGradient} />
            <StatProgress label="Attack" value={pokemon.stats.attack} gradientColors={primaryTypeGradient} />
            <StatProgress label="Defense" value={pokemon.stats.defense} gradientColors={primaryTypeGradient} />
            <StatProgress label="Sp. Atk" value={pokemon.stats.specialAttack} gradientColors={primaryTypeGradient} />
            <StatProgress label="Sp. Def" value={pokemon.stats.specialDefense} gradientColors={primaryTypeGradient} />
            <StatProgress label="Speed" value={pokemon.stats.speed} gradientColors={primaryTypeGradient} />
        </View>
    );
}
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

    // Ottieni il colore del primo tipo del Pokemon
    const getPrimaryTypeColor = (): string => {
        const type1 = pokemon.type1 as PokemonTypes;
        return PokemonTypeColors[type1]?.color || "#AF6A4C";
    };

    const primaryTypeColor = getPrimaryTypeColor();

    return (
        <View style={{
            flex: 1,
            backgroundColor: colors.background,
            paddingVertical: 16,
            paddingHorizontal: 8
        }}>
            <StatProgress label="HP" value={pokemon.stats.hp} barColor={primaryTypeColor} />
            <StatProgress label="Attack" value={pokemon.stats.attack} barColor={primaryTypeColor} />
            <StatProgress label="Defense" value={pokemon.stats.defense} barColor={primaryTypeColor} />
            <StatProgress label="Sp. Atk" value={pokemon.stats.specialAttack} barColor={primaryTypeColor} />
            <StatProgress label="Sp. Def" value={pokemon.stats.specialDefense} barColor={primaryTypeColor} />
            <StatProgress label="Speed" value={pokemon.stats.speed} barColor={primaryTypeColor} />
        </View>
    );
}
import { View, Text, FlatList } from "react-native";
import { PokemonModel } from "../../../domain/model/Pokemon";
import { textStyles } from "../../theme/textStyles";
import { themeColors } from "../../theme/colors";

interface MovesFragmentProps {
    pokemon: PokemonModel;
}

export default function MovesFragment({ pokemon }: MovesFragmentProps) {
    return (
        <View style={{ flex: 1, backgroundColor: themeColors.background }}>
            <FlatList
                data={pokemon.moves}
                keyExtractor={(item, index) => (typeof item === "string" ? item : item.name) + index}
                renderItem={({ item }) => {
                    const name = typeof item === "string" ? item : item.name;
                    return <Text style={[styles.moveItem, textStyles.bodySmall, { color: themeColors.text }]}>{name.charAt(0).toUpperCase() + name.slice(1)}</Text>;
                }}
                contentContainerStyle={{ paddingBottom: 24 }}
            />
        </View>
    );
}

const styles = {
    moveItem: {
        padding: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
};
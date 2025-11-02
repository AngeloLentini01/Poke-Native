import { View, Text } from "react-native";
import { PokemonModel } from "../../../domain/model/Pokemon";

interface StatsFragmentProps {
    pokemon: PokemonModel;
}

export default function StatsFragment({ pokemon }: StatsFragmentProps) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
            <Text>Stats Fragment Content</Text>
            <Text>Pokemon: {pokemon.name}</Text>
        </View>
    );
}
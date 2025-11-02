import { View, Text } from "react-native";
import { PokemonModel } from "../../../domain/model/Pokemon";

interface MovesFragmentProps {
    pokemon: PokemonModel;
}

export default function MovesFragment({ pokemon }: MovesFragmentProps) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
            <Text>Moves Fragment Content</Text>
            <Text>Pokemon: {pokemon.name}</Text>
        </View>
    );
}
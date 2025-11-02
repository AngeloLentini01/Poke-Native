import { View, Text } from "react-native";
import { PokemonModel } from "../../../domain/model/Pokemon";
import { textStyles } from "../../theme/textStyles";
import { useTheme } from "@react-navigation/native";
import { themeColors } from "../../theme/colors";
import { Strings } from "../../../constants/strings";

interface DetailFragmentProps {
    pokemon: PokemonModel;
}

export default function DetailFragment({ pokemon }: DetailFragmentProps) {
    return (
        <View style={{ flex: 1, backgroundColor: themeColors.background, paddingTop: 16 }}>
            <Text style={[textStyles.h2, { color: themeColors.text }]}>{Strings.details.detailsTab.description}</Text>
            <Text style={[textStyles.body, { color: themeColors.text, padding: 8, paddingBottom: 16 }]}>{pokemon.description}</Text>
            <Text style={[textStyles.h2, { color: themeColors.text }]}>{Strings.evolution}</Text>
        </View>
    );
}
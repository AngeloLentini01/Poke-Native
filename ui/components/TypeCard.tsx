import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PokemonTypes, PokemonTypeColors } from '../../domain/model/PokemonTypes';
import { textStyles } from '../theme/textStyles';
import { useTheme } from '../theme/themeContext';

interface TypeCardProps {
    type: PokemonTypes;
}

export const TypeCard: React.FC<TypeCardProps> = ({ type }) => {
    const { colors } = useTheme();
    const typeColor = PokemonTypeColors[type];

    const typeName = type.charAt(0).toUpperCase() + type.slice(1);

    return (
        <LinearGradient
            colors={typeColor.gradient as [string, string]}
            style={styles.typeCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
        >
            <Text style={[textStyles.microtext, { color: colors.text }]}>{typeName}</Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    typeCard: {
        borderRadius: 12,
        paddingVertical: 4,
        paddingHorizontal: 8,
        alignItems: 'center',
        justifyContent: 'center',
        width: 65,
        minHeight: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
    },
});

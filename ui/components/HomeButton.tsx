import React from 'react';
import { TouchableOpacity, Text, Image, ImageSourcePropType, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/themeContext';
import { textStyles } from '../theme/textStyles';
import { useWindowDimensions } from 'react-native';

type ButtonType = 'Pokedex' | 'Collection' | 'Nuzlocke' | 'News';

interface HomeButtonProps {
    title: string;
    icon: ImageSourcePropType;
    shadow?: ImageSourcePropType;
    buttonType: ButtonType;
    onPress: () => void;
}

export default function HomeButton({ title, icon, shadow, buttonType, onPress }: HomeButtonProps) {
    const { colors } = useTheme();
    const { width } = useWindowDimensions();

    const buttonWidth = (width - 24 * 2 - 12) / 2;
    const iconSize = buttonWidth * 0.35;
    const shadowSize = iconSize * 1.6;

    const getGradientColors = (type: ButtonType): [string, string] => {
        switch (type) {
            case 'Pokedex':
                return ['#F13839', '#8B2021'];
            case 'Collection':
                return ['#EFA429', '#C95A12'];
            case 'Nuzlocke':
                return ['#27AA7E', '#104432'];
            case 'News':
                return ['#3C7ECD', '#1E3F67'];
            default:
                return [colors.primary, colors.primary];
        }
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.button,
                { width: buttonWidth, zIndex: 1 }
            ]}
            activeOpacity={0.8}
        >
            <LinearGradient
                colors={getGradientColors(buttonType)}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradient}
            >
                <Text style={[textStyles.buttonText, { color: colors.text }]}>{title}</Text>

                <View
                    style={{
                        position: 'absolute',
                        right: 12,
                        top: '50%',
                        transform: [{ translateY: -iconSize / 2 }],
                        alignItems: 'center',
                    }}
                >
                    {shadow && (
                        <Image
                            source={shadow}
                            style={{
                                position: 'absolute',
                                top: iconSize / 4,
                                width: shadowSize,
                                height: shadowSize,
                            }}
                            resizeMode="contain"
                        />
                    )}

                    <Image
                        source={icon}
                        style={{
                            width: iconSize,
                            height: iconSize,
                        }}
                        resizeMode="contain"
                    />
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 12,
        marginBottom: 24,
        position: 'relative',
        overflow: 'visible', // Per far uscire le icone dai bordi
        minHeight: 60,
    },
    gradient: {
        padding: 16,
        justifyContent: 'center',
        borderRadius: 12,
        minHeight: 60,
        width: '100%',
    },
});
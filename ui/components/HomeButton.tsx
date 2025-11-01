import React from 'react';
import { TouchableOpacity, Text, Image, ImageSourcePropType, StyleSheet } from 'react-native';
import { useTheme } from '../theme/themeContext';
import { textStyles } from '../theme/textStyles';
import { useWindowDimensions } from 'react-native';

interface HomeButtonProps {
    title: string;
    icon: ImageSourcePropType;
    shadow?: ImageSourcePropType;
    onPress: () => void;
}

export default function HomeButton({ title, icon, shadow, onPress }: HomeButtonProps) {
    const { colors } = useTheme();
    const { width } = useWindowDimensions();

    const buttonWidth = (width - 24 * 2 - 12) / 2;
    const iconSize = buttonWidth * 0.35;
    const shadowSize = iconSize * 1.6;

    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.button,
                { width: buttonWidth, backgroundColor: colors.primary }
            ]}
            activeOpacity={0.8}
        >
            <Text style={[textStyles.buttonText, { color: colors.text }]}>{title}</Text>

            {shadow && (
                <Image
                    source={shadow}
                    style={{
                        position: 'absolute',
                        right: 12 - (shadowSize - iconSize) / 2,
                        top: '50%',
                        transform: [{ translateY: -shadowSize / 2 + iconSize / 2 }],
                        width: shadowSize,
                        height: shadowSize,
                        zIndex: -1,
                    }}
                    resizeMode="contain"
                />
            )}

            <Image
                source={icon}
                style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: [{ translateY: -iconSize / 2 }],
                    width: iconSize,
                    height: iconSize,
                    zIndex: 1,
                }}
                resizeMode="contain"
            />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 24,
        justifyContent: 'center',
        position: 'relative',
        overflow: 'visible',
    },
});
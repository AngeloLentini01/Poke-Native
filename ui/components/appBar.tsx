import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "../theme/themeContext";
import { textStyles } from "../theme/textStyles";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

type AppBarProps = {
    showBackButton?: boolean;
    title?: string;
    rightButton?: React.ReactNode;
};

const AppBar = ({ showBackButton, title, rightButton }: AppBarProps) => {
    const { colors } = useTheme();
    const navigation = useNavigation();

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {showBackButton && (
                <TouchableOpacity onPress={navigation.goBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={32} color={colors.text} style={{ zIndex: 10 }} />
                </TouchableOpacity>
            )}
            <Text style={[textStyles.hero, { color: colors.text, zIndex: 10 }, styles.title]}>
                {title || "PokéNative"}
            </Text>
            {rightButton && (
                <View style={[styles.rightButton, { zIndex: 10 }]}>
                    {rightButton}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        elevation: 4,
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative',
        zIndex: -1,
    },
    backButton: {
        position: 'absolute',
        padding: 8,
        zIndex: 10,
        minWidth: 48,
        minHeight: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        flex: 1,
        textAlign: 'center',
        zIndex: 10,
    },
    rightButton: {
        position: 'absolute',
        right: 0,
        zIndex: 10,
    },
});

export default AppBar;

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
        <View style={[styles.container, { backgroundColor: colors.transparent }]}>
            {showBackButton && (
                <TouchableOpacity onPress={navigation.goBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={32} color={colors.text} />
                </TouchableOpacity>
            )}
            <Text style={[textStyles.hero, { color: colors.text }, styles.title]}>
                {title || "PokéNative"}
            </Text>
            {rightButton && (
                <View style={styles.rightButton}>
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
        zIndex: 10,
    },
    backButton: {
        position: 'absolute',
        padding: 8,
        zIndex: 20,
        minWidth: 48,
        minHeight: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        flex: 1,
        textAlign: 'center',
    },
    rightButton: {
        position: 'absolute',
        right: 0,
    },
});

export default AppBar;

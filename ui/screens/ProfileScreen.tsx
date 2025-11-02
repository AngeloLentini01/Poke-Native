import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppBar from '../components/appBar';
import { useTheme } from '../theme/themeContext';
import { Strings } from "../../constants/strings";

export default function ProfileScreen() {
    const { colors } = useTheme();

    return (
        <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
            <View style={{ flex: 1, backgroundColor: colors.background, padding: 24 }}>
                <AppBar title={Strings.profileScreenTitle} />
            </View>
        </SafeAreaView>
    );
}
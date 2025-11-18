import React from "react";
import { View, Text, StyleSheet, ActivityIndicator, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppBar from '../components/appBar';
import { useTheme } from '../theme/themeContext';
import { Strings } from "../../constants/strings";
import { useAuth } from "../../auth/AuthContext";
import { textStyles } from "../theme/textStyles";
import { themeColors } from "../theme/colors";

export default function ProfileScreen() {
    const { colors } = useTheme();
    const { user, isLoading, logoutUser } = useAuth();

    if (isLoading) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color={colors.primary} />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView edges={["top"]} style={[styles.container, { backgroundColor: colors.background }]}>
            <AppBar title={Strings.profileScreenTitle} />

            <View style={styles.content}>
                {user ? (
                    <>
                        <Text style={[textStyles.body, { color: colors.text }]}>👤 {user.email}</Text>
                        <Text style={[textStyles.body, { color: colors.text }]}>ID: {user.id}</Text>

                        <Button title="Logout" onPress={logoutUser} color={colors.primary} />
                    </>
                ) : (
                    <Text style={[textStyles.body, { color: colors.text }]}>Nessun utente loggato</Text>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
    },
});
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { textStyles } from "../theme/textStyles";
import { useTheme } from "../theme/themeContext";

interface StatProgressProps {
    label: string;
    value: number;
    maxValue?: number;
    barColor?: string;
}

const StatProgress: React.FC<StatProgressProps> = ({
    label,
    value,
    maxValue = 255,
    barColor = "#af6a4cff",
}) => {
    const { colors } = useTheme();
    const progress = Math.min(value / maxValue, 1);

    return (
        <View style={styles.container}>
            <Text style={[textStyles.h3, { color: colors.text }, styles.label]}>{label}</Text>
            <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
            <View style={[styles.barBackground, { backgroundColor: colors.SearchBar }]}>
                <View style={[styles.barFill, { flex: progress, backgroundColor: barColor }]} />
                <View style={{ flex: 1 - progress }} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 8,
        paddingHorizontal: 16,
    },
    label: {
        width: 100,
        fontWeight: "bold",
    },
    value: {
        width: 50,
        textAlign: "right",
        marginRight: 16,
        fontWeight: "bold",
    },
    barBackground: {
        flex: 1,
        flexDirection: "row",
        height: 12,
        backgroundColor: "#eee",
        borderRadius: 6,
        overflow: "hidden",
    },
    barFill: {
        height: "100%",
        borderRadius: 6,
    },
});

export default StatProgress;

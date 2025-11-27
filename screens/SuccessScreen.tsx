import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SuccessScreen({ navigation }: any) {
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.popToTop();
        }, 2000);
        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <View style={styles.screen}>
            <View style={styles.circle}>
                <Text style={styles.check}>✓</Text>
            </View>
            <Text style={styles.title}>Phone Number Verified</Text>
            <Text style={styles.caption}>You will be redirected to the main page in a few moments</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#111111",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 32,
    },
    circle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: "#34C759",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 24,
    },
    check: {
        color: "#FFFFFF",
        fontSize: 60,
    },
    title: {
        color: "#FFFFFF",
        fontSize: 22,
        fontWeight: "700",
        marginBottom: 8,
    },
    caption: {
        color: "#D1D1D6",
        fontSize: 14,
        textAlign: "center",
    },
});
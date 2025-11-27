import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { sendOtp } from "./api";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
    const [mobile, setMobile] = useState("");
    const [error, setError] = useState("");

    const onSubmit = async () => {
        if (mobile.trim().length !== 10) {
            setError("Enter a valid 10 digit number");
            return;
        }

        try {
            setError("");
            await sendOtp(mobile.trim());
            navigation.navigate("Otp", { mobile: mobile.trim() });
        } catch {
            setError("Unable to send OTP. Try again.");
        }
    };

    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Login to Your Account</Text>

            <View style={styles.fieldWrapper}>
                <View style={styles.prefixBox}>
                    <Text style={styles.prefixText}>+91</Text>
                </View>
                <TextInput
                    value={mobile}
                    onChangeText={setMobile}
                    style={styles.input}
                    placeholder="Enter mobile number"
                    placeholderTextColor="#8D8D93"
                    keyboardType="number-pad"
                    maxLength={10}
                />
            </View>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <TouchableOpacity style={styles.button} onPress={onSubmit}>
                <Text style={styles.buttonLabel}>Send OTP</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>
                Don’t have an account? <Text style={styles.linkText}>Create Account</Text>
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#111111",
        paddingHorizontal: 24,
        paddingTop: 80,
    },
    title: {
        color: "#FFFFFF",
        fontSize: 26,
        fontWeight: "600",
        marginBottom: 40,
    },
    fieldWrapper: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1C1C1E",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#3A3A3C",
        paddingHorizontal: 12,
        height: 56,
    },
    prefixBox: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        backgroundColor: "#2C2C2E",
        justifyContent: "center",
        alignItems: "center",
    },
    prefixText: {
        color: "#FFFFFF",
        fontSize: 16,
    },
    input: {
        flex: 1,
        marginLeft: 10,
        color: "#FFFFFF",
        fontSize: 16,
    },
    button: {
        marginTop: 24,
        height: 56,
        borderRadius: 12,
        backgroundColor: "#0A84FF",
        justifyContent: "center",
        alignItems: "center",
    },
    buttonLabel: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "600",
    },
    footerText: {
        marginTop: 18,
        color: "#D1D1D6",
        fontSize: 14,
        textAlign: "center",
    },
    linkText: {
        color: "#0A84FF",
        fontWeight: "500",
    },
    error: {
        marginTop: 8,
        color: "#FF453A",
        fontSize: 13,
    },
});
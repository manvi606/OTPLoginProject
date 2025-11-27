import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { verifyOtp, resendOtp } from "./api";

export default function OtpScreen({ route, navigation }: any) {
    const { mobile } = route.params;

    const [otp, setOtp] = useState(["", "", "", ""]);
    const [timer, setTimer] = useState(60);
    const [error, setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const refs = [
        useRef<TextInput>(null),
        useRef<TextInput>(null),
        useRef<TextInput>(null),
        useRef<TextInput>(null),
    ];

    useEffect(() => {
        refs[0].current?.focus();
    }, []);

    useEffect(() => {
        if (timer === 0) return;
        const t = setTimeout(() => setTimer(timer - 1), 1000);
        return () => clearTimeout(t);
    }, [timer]);

    const handleInput = (value: string, index: number) => {
        setError(false);
        setErrorMessage("");

        const updated = [...otp];
        updated[index] = value;
        setOtp(updated);

        if (value && index < 3) {
            refs[index + 1].current?.focus();
        }

        if (index === 3 && value) {
            submitOtp(updated.join(""));
        }
    };

    const submitOtp = async (code: string) => {
        try {
            await verifyOtp(mobile, code);
            navigation.navigate("Success");
        } catch {
            setError(true);
            setErrorMessage("Invalid OTP. Please try again.");
        }
    };

    const handleResend = async () => {
        if (timer > 0) return;

        try {
            await resendOtp(mobile);
            setOtp(["", "", "", ""]);
            setError(false);
            setErrorMessage("");
            setTimer(60);
            refs[0].current?.focus();
        } catch {
            setError(true);
            setErrorMessage("Unable to resend OTP. Try again.");
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <Text style={styles.heading}>Phone Verification</Text>
            <Text style={styles.subText}>Enter 4 digit OTP sent to your phone number</Text>

            <View style={styles.otpRow}>
                {otp.map((digit, index) => (
                    <TextInput
                        key={index}
                        ref={refs[index]}
                        value={digit}
                        onChangeText={(val) => handleInput(val, index)}
                        maxLength={1}
                        keyboardType="number-pad"
                        style={[styles.otpCell, error && styles.otpCellError]}
                    />
                ))}
            </View>

            {error && <Text style={styles.errorText}>{errorMessage}</Text>}

            <TouchableOpacity onPress={handleResend} disabled={timer > 0}>
                <Text
                    style={[
                        styles.resendText,
                        { color: timer > 0 ? "#5F9DF7AA" : "#5F9DF7" },
                    ]}
                >
                    {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8 }}>
                <Text style={styles.changeNumber}>Change Number</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121212",
        paddingHorizontal: 24,
        justifyContent: "center",
    },
    heading: {
        color: "#FFFFFF",
        fontSize: 22,
        marginBottom: 6,
        textAlign: "center",
    },
    subText: {
        color: "#BBBBBB",
        fontSize: 15,
        marginBottom: 28,
        textAlign: "center",
    },
    otpRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 12,
    },
    otpCell: {
        width: 60,
        height: 60,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: "#444",
        backgroundColor: "#1E1E1E",
        textAlign: "center",
        color: "#FFFFFF",
        fontSize: 22,
    },
    otpCellError: {
        borderColor: "#FF4E4E",
    },
    errorText: {
        color: "#FF4E4E",
        marginTop: 10,
        marginBottom: 6,
        textAlign: "center",
    },
    resendText: {
        fontSize: 15,
        textAlign: "center",
        marginTop: 12,
    },
    changeNumber: {
        color: "#FF4E4E",
        textAlign: "center",
        fontSize: 15,
    },
    backButton: {
        position: "absolute",
        top: 40,
        left: 20,
        zIndex: 10,
    },

    backArrow: {
        color: "#FFFFFF",
        fontSize: 30,
        fontWeight: "300",
    },
});
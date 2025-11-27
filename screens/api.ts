import axios from "axios";

const client = axios.create({
    baseURL: "https://stapubox.com/trial",
    headers: {
        "Content-Type": "application/json",
        "X-Api-Token": "trial_78420641_3582e049d1323b36910c41aabef44e67",
    },
});

export const sendOtp = (mobile: string) => {
    return client.post("/sendOtp", { mobile });
};

export const resendOtp = (mobile: string) => {
    return client.post(`/resendOtp?mobile=${mobile}`);
};

export const verifyOtp = (mobile: string, otp: string) => {
    return client.post(`/verifyOtp?mobile=${mobile}&otp=${otp}`);
};
OTP Login App – React Native

> This is a small React Native project that implements mobile number login using OTP (One-Time Password). The app has three screens: entering the phone number, entering the OTP, and a success screen. The OTP is sent and verified using an external API.

> What the app does---

1. The user enters their 10-digit mobile number.
2. The app calls the Send OTP API.
3. The user receives a 4-digit OTP.
4. The OTP screen opens with four input boxes.
5. Inputs auto-focus as the user types.
6. If the OTP is wrong, an error message is shown.
7. A “Resend OTP” option appears with a 60-second countdown.
8. After verifying the OTP, a success screen is shown.


> The UI is built in dark mode as per the design requirement.

Technologies used-
.React Native (CLI)
.TypeScript
.React Navigation
.Axios
.Android Emulator


> How to run the project-

1. Clone the repository
git clone https://github.com/manvi606/OTPLoginProject.git

2. Go to the project folder
cd OTPLoginScreens

3. Install the dependencies
npm install

4. Start the Metro bundler
npx react-native start

5. Open another terminal and run the Android app
npx react-native run-android

I make sure that Android emulator is running before i execute the above command.



> API calls-

.Send OTP
.Called from the Login screen when the user enters a valid mobile number.
.Verify OTP
.Called from the OTP screen after all four digits are filled.

> The API token provided by the company is used in the headers.

> Project structure---
screens/ → Login, OTP, and Success screens
api.ts/ → API functions for sending, resending and verifying OTP
App.tsx → Navigation setup


> What is working---

.Phone number validation
.Sending OTP
.Verifying OTP
.Wrong OTP error
.Resend OTP timer
.Auto-focus between OTP inputs
.Navigation between screens
.Dark UI matching the sample design


> How to generate APK (for submission process)

1. Go to the android folder
cd android

2. Generate the release APK
./gradlew assembleRelease

The APK will be created here: android/app/build/outputs/apk/release/

you can download and install the APK from the link below:

https://drive.google.com/file/d/1w_te2riKrjP1UdzvJxJM8bZn-YeNgsaj/view?usp=drivesdk

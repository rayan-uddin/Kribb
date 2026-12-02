// rayanu1432@gmail.com Hyderabad@14321
import { useAuth, useSignUp } from "@clerk/expo";
import { Link, Redirect, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SignUp(){

    const { signUp, errors, fetchStatus} = useSignUp();
    const {isSignedIn} = useAuth()

    const router = useRouter();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [code, setcode] = useState("");

    const isLoading = fetchStatus == "fetching"

    if (isSignedIn) {
        return <Redirect href="/" />;
    }

    const onSignUp = async () => {
        const { error} = await signUp.password({
            emailAddress:email,
            password,
            firstName,
            lastName
        });

        if (error) {
            alert(error.message)
            return
        }

        if (!error) await signUp.verifications.sendEmailCode();
    };

    const onVerifyPress = async () => {
        const{error} = await signUp.verifications.verifyEmailCode({code});

        if(error){
            alert(error.message);
            return
        }

        await signUp.finalize({
                navigate: () => {
                    router.replace("/");
                }
            });
    };

if (
  signUp?.status === "missing_requirements" &&
  signUp.unverifiedFields.includes("email_address") &&
  signUp.missingFields.length === 0
) {
    return (<View className="flex-1 justify-center px-6 py-12">   
        <Image 
        source={require("../../../assets/images/kribb.png")}
        className="w-32 h-12 mb-8"
        resizeMode="contain"/>
        <Text className="text-3xl font-bold text-gray-800 mb-2">Verify Your Account</Text>
        <Text className="text-gray-500 mb-8">We sent a code to {email}</Text>

            <TextInput
                className="w-full border gray-300 rounded-xl px-4 py-3 mb-4"
                placeholder="Enter Verificatioin Code"
                value={code}
                onChangeText={setcode}
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                />
            
            {errors.fields.code && (
                <Text className="text-red-500 mb-4">
                    {errors.fields.code.message}
                </Text>
            )}

            <TouchableOpacity 
                onPress={onVerifyPress}
                disabled = {isLoading}
                className="w-full bg-blue-500 py-4 rounded-xl items-center mb-4">
                    {isLoading ? (
                        <ActivityIndicator color='white'/>
                    ) : (
                        <Text className="text-white font-bold text-base">Verify</Text>
                    )}
            </TouchableOpacity>

            
            <TouchableOpacity 
                onPress={() => signUp.verifications.sendEmailCode()}
                className="py-2">
                    <Text className="text-blue-600">Re-send The Code</Text>
            </TouchableOpacity>

        </View>
    );
}

    return(
        <ScrollView contentContainerStyle={{ flexGrow: 1}}
        className="bg-white"
        keyboardShouldPersistTaps="handled">
            <View className="flex-1 justify-center px-6 py-12">
                {/* LOGO AND QUOTE */}
                <Image 
                    source={require("../../../assets/images/kribb.png")}
                    className="w-32 h-12 mb-8"
                    resizeMode="contain"/>
                <Text className="text-3xl font-bold text-gray-800 mb-2">Create Account</Text>
                <Text className="text-gray-500 mb-8">Find Your Dream Home</Text>

                {/* SIGN UP DIALOG BOX */}
                <View className="flex-row gap-3 mb-4">
                
                    <TextInput
                        className="flex-1 border gray-300 rounded-xl px-4 py-3"
                        placeholder="First Name"
                        value={firstName}
                        onChangeText={setFirstName}
                        placeholderTextColor="#9CA3AF"
                        autoCapitalize="words"
                    />
                
                    <TextInput
                        className="flex-1 border gray-300 rounded-xl px-4 py-3"
                        placeholder="Last Name"
                        value={lastName}
                        onChangeText={setLastName}
                        placeholderTextColor="#9CA3AF"
                        autoCapitalize="words"
                    />
                </View>

                    {/* EMAIL ADDRESS */}
                    <TextInput
                        className="w-full border gray-300 rounded-xl px-4 py-3 mb-4"
                        placeholder="Email"
                        value={email}
                        onChangeText={setemail}
                        placeholderTextColor="#9CA3AF"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    
                    {/* If ANY ERROR DURING EMAIL SIGNUP */}
                    {errors.fields.emailAddress &&(
                        <Text className="text-red-500 mb-4">
                            {errors.fields.emailAddress.message}
                        </Text>
                    )}

                    {/* PASSWORD */}
                    <TextInput
                        className="w-full-border border gray-300 rounded-xl px-4 py-3 mb-6"
                        placeholder="Password"
                        value={password}
                        onChangeText={setpassword}
                        placeholderTextColor="#9CA3AF"
                        secureTextEntry
                        />

                    {/* IF ANY ERROR DURING PASSWORD SETTING */}
                    
                    {errors.fields.password &&(
                        <Text className="text-red-500 mb-4">
                            {errors.fields.password.message}
                        </Text>
                    )}

                <TouchableOpacity 
                onPress={onSignUp}
                disabled={isLoading}
                className="w-full bg-blue-500 py-4 rounded-xl items-center mb-4">
                    {isLoading ? (
                        <ActivityIndicator color='white'/>
                    ) : (
                        <Text className="text-white font-bold text-base">Sign Up</Text>
                    )}
                </TouchableOpacity>

                <View className="flex-row justify-center">
                    <Text className="text-grey-500">Already Have An Account? </Text>
                    <Link href="/sign-in">
                        <Text className="text-blue-500 font-semibold">Sign In</Text>
                    </Link>
                </View>

                <View nativeID="clerk-captcha"/>
            </View>
        </ScrollView>
    );
}
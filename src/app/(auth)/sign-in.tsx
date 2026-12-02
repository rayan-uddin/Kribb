import { useAuth, useSignIn } from "@clerk/expo";
import { Link, Redirect, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SignIn() {
    const { signIn, errors, fetchStatus } = useSignIn();
    const { isSignedIn } = useAuth();

    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const isLoading = fetchStatus === "fetching";

    if (isSignedIn) {
        return <Redirect href="/" />;
    }

    const onSignIn = async () => {
        const { error } = await signIn.password({
            emailAddress: email,
            password,
        });

        if (error) {
            alert(error.message);
            return;
        }

        await signIn.finalize({
            navigate: () => {
                router.replace("/");
            },
        });
    };

    return (
        <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            className="bg-white"
            keyboardShouldPersistTaps="handled"
        >
            <View className="flex-1 justify-center px-6 py-12">
                {/* LOGO AND QUOTE */}
                <Image
                    source={require("../../../assets/images/kribb.png")}
                    className="w-32 h-12 mb-8"
                    resizeMode="contain"
                />
                <Text className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</Text>
                <Text className="text-gray-500 mb-8">Sign in to your Dream Home account</Text>

                {/* EMAIL ADDRESS */}
                <TextInput
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4"
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    placeholderTextColor="#9CA3AF"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                {/* EMAIL ERROR */}
                {errors.fields.identifier && (
                    <Text className="text-red-500 mb-4">
                        {errors.fields.identifier.message}
                    </Text>
                )}

                {/* PASSWORD */}
                <TextInput
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-6"
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry
                />

                {/* PASSWORD ERROR */}
                {errors.fields.password && (
                    <Text className="text-red-500 mb-4">
                        {errors.fields.password.message}
                    </Text>
                )}

                <TouchableOpacity
                    onPress={onSignIn}
                    disabled={isLoading}
                    className="w-full bg-blue-500 py-4 rounded-xl items-center mb-4"
                >
                    {isLoading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className="text-white font-bold text-base">Sign In</Text>
                    )}
                </TouchableOpacity>

                <View className="flex-row justify-center">
                    <Text className="text-gray-500">Don't Have An Account? </Text>
                    <Link href="/sign-up">
                        <Text className="text-blue-500 font-semibold">Sign Up</Text>
                    </Link>
                </View>
            </View>
        </ScrollView>
    );
}
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Create(){
    return(
        <SafeAreaView className="bg-gray-50 flex-1">
        <View>
            <Text>Add Property</Text>
        </View>
        </SafeAreaView>
    )

}
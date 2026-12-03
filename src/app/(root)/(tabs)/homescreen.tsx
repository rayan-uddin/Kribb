import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FeaturedCard from "../../../../components/FeaturedCard";
import PropertyCard from "../../../../components/PropertyCard";
import { supabase } from "../../../../lib/supabase";
import { Property } from "../../../../types";

export default function HomeScreen() {
  // Get the current authenticated user from Clerk and the Expo Router instance
  const { user } = useUser();
  const router = useRouter();

  // State to store featured properties, recommended properties, loading, and fetch errors
  const [Featured, setFeatured] = useState<Property[]>([]);
  const [Recommended, setRecommended] = useState<Property[]>([]);
  const [Loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch both featured and recommended properties from Supabase
  const fetchproperties = useCallback(async (isCancelled?: () => boolean) => {
    setLoading(true);
    setError(null);

    const [
      { data: featuredData, error: featuredError },
      { data: recommendedData, error: recommendedError },
    ] = await Promise.all([
      // Fetch only properties marked as featured, sorted by newest first
      supabase
        .from("properties")
        .select("*")
        .eq("is_featured", true)
        .order("created_at", { ascending: false }),

      // Fetch all properties for the recommended list, sorted by newest first
      supabase
        .from("properties")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

    if (isCancelled?.()) return;

    // Preserve previously loaded listings if either query fails
    if (featuredError || recommendedError) {
      setError("Failed to load properties. Please try again.");
      setLoading(false);
      return;
    }

    // Update state only when both queries succeed
    setFeatured(featuredData ?? []);
    setRecommended(recommendedData ?? []);
    setLoading(false);
  }, []);

  // Re-fetch properties whenever the Home screen comes into focus
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      fetchproperties(() => cancelled);

      return () => {
        cancelled = true;
      };
    }, [fetchproperties])
  );

  return (
    <SafeAreaView className="bg-gray-50 flex-1">
      <View className="flex-1">
        {/* Main vertical FlatList for Recommended properties */}
        <FlatList
          // Pass an empty array while loading so ListEmptyComponent displays the spinner
          data={Loading ? [] : Recommended}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          // Top scrollable section containing Header, Search Bar, Featured list, and Recommended title
          ListHeaderComponent={
            <View>
              {/* Header: App Logo on the left, User Greeting on the right */}
              <View className="flex-row items-center justify-between px-3 pt-3 pb-5">
                <Image
                  source={require("../../../../assets/images/kribb.png")}
                  style={{ width: 80, height: 35 }}
                  resizeMode="contain"
                />

                <View className="items-end">
                  <Text>Welcome!! 👋 </Text>
                  <Text className="text-grey-900 text-base px-3 font-bold">
                    {user?.firstName ?? "User"}
                  </Text>
                </View>
              </View>

              {/* Search Bar: Navigates to the Search tab when tapped */}
              <TouchableOpacity
                onPress={() => router.push('/(root)/(tabs)/search')}
                className="mx-5 mb-6 flex-row items-center bg-white rounded-2xl px-4 py-3 gap-3"
                style={{
                  shadowColor: "#0f172a",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.08,
                  shadowRadius: 12,
                  elevation: 4,
                }}
              >
                <Ionicons name="search-outline" size={25} color="#9CA3AF" />
                <Text className="text-grey-400 text-sm flex-1">
                  Search Properties, cities
                </Text>

                {/* Filter Button: Opens the Search tab with the filter modal/drawer triggered */}
                <TouchableOpacity
                  onPress={() => router.push('/(root)/(tabs)/search?openFilters=true')}
                  className="w-8 h-8 bg-blue-300 rounded-xl items-center justify-center"
                >
                  <Ionicons name="options-outline" size={15} color="white" />
                </TouchableOpacity>
              </TouchableOpacity>

              {/* Error Banner with Retry */}
              {error && (
                <View className="mx-5 mb-6 bg-red-50 border border-red-200 rounded-2xl p-4 items-center">
                  <Text className="text-red-600 text-sm mb-2">{error}</Text>
                  <TouchableOpacity
                    onPress={() => fetchproperties()}
                    className="bg-blue-600 px-4 py-2 rounded-xl"
                  >
                    <Text className="text-white text-xs font-semibold">Retry</Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* Featured Collection: Horizontal scrollable list of featured properties */}
              <View className="mb-6 ">
                <Text className="text-grey-900 text-lg font-bold px-6 mb-4">
                  Featured
                </Text>
                {Loading ? (
                  <ActivityIndicator size="small" color="#2563EB" className="py-10" />
                ) : (
                  <FlatList
                    data={Featured}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <FeaturedCard property={item} />}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 20 }}
                  />
                )}
              </View>

              {/* Recommended Section Title */}
              <Text className="text-gray-800 text-lg font-bold px-5 mb-4">
                Recommended
              </Text>
            </View>
          }
          // Render each recommended property item
          renderItem={({ item }) => (
            <View className="px-5">
              <PropertyCard property={item} />
            </View>
          )}
          // Display a loading spinner while fetching, or an empty state message when no data is returned
          ListEmptyComponent={
            Loading ? (
              <ActivityIndicator size="small" color="#2563EB" className="py-10" />
            ) : error ? null : (
              <View className="items-center py-10">
                <Text className="text-gray-400">No Properties found</Text>
              </View>
            )
          }
        />
      </View>
    </SafeAreaView>
  );
}
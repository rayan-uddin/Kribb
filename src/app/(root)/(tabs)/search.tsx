import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PropertyCard from "../../../../components/PropertyCard";
import { supabase } from "../../../../lib/supabase";
import { useFilterStore } from "../../../../store/FilterStore";
import { Property, PropertyType } from "../../../../types";

const PROPERTY_TYPES: { label: string; value: PropertyType }[] = [
  { label: "All", value: "all" },
  { label: "House", value: "house" },
  { label: "Apartment", value: "apartment" },
  { label: "Villa", value: "villa" },
  { label: "Condo", value: "condo" },
  { label: "Townhouse", value: "townhouse" },
];

const BEDROOM_OPTIONS: { label: string; value: number | null }[] = [
  { label: "Any", value: null },
  { label: "1+", value: 1 },
  { label: "2+", value: 2 },
  { label: "3+", value: 3 },
  { label: "4+", value: 4 },
  { label: "5+", value: 5 },
];

function parsePriceInput(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, "");
  if (!cleaned) return null;
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export default function Search() {
  const router = useRouter();
  const { openFilters } = useLocalSearchParams<{ openFilters?: string }>();

  const {
    search,
    type,
    bedrooms,
    minPrice,
    maxPrice,
    setSearch,
    setType,
    setBedrooms,
    setMinPrice,
    setMaxPrice,
    resetFilter,
  } = useFilterStore();

  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  const [minPriceInput, setMinPriceInput] = useState(
    minPrice !== null ? String(minPrice) : ""
  );
  const [maxPriceInput, setMaxPriceInput] = useState(
    maxPrice !== null ? String(maxPrice) : ""
  );

  // Tracks the latest active request across both debounced filter changes and Retry
  const requestIdRef = useRef(0);

  // Open filter modal automatically if navigated with ?openFilters=true
  useEffect(() => {
    if (openFilters === "true") {
      setFilterModalVisible(true);
      router.setParams({ openFilters: undefined });
    }
  }, [openFilters, router]);

  // Keep modal price inputs synced when store resets externally
  useEffect(() => {
    setMinPriceInput(minPrice !== null ? String(minPrice) : "");
    setMaxPriceInput(maxPrice !== null ? String(maxPrice) : "");
  }, [minPrice, maxPrice]);

  const hasActiveFilters =
    type !== "all" || bedrooms !== null || minPrice !== null || maxPrice !== null;

  const fetchFilteredProperties = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    setError(null);

    let query = supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false });

    const trimmedSearch = search.trim();
    if (trimmedSearch) {
      const escapedSearch = trimmedSearch
        .replace(/\\/g, "\\\\")
        .replace(/"/g, '\\"');
      const pattern = `"%${escapedSearch}%"`;
      const orFilter = [
        `title.ilike.${pattern}`,
        `city.ilike.${pattern}`,
        `address.ilike.${pattern}`,
      ].join(",");
      query = query.or(orFilter);
    }

    if (type && type !== "all") {
      query = query.eq("type", type);
    }

    if (bedrooms !== null) {
      query = query.gte("bedrooms", bedrooms);
    }

    if (minPrice !== null) {
      query = query.gte("price", minPrice);
    }

    if (maxPrice !== null) {
      query = query.lte("price", maxPrice);
    }

    const { data, error: fetchError } = await query;

    // Discard stale responses if a newer filter change or Retry has started
    if (requestId !== requestIdRef.current) return;

    if (fetchError) {
      setError("Failed to load properties. Please try again.");
      setLoading(false);
      return;
    }

    setProperties(data ?? []);
    setLoading(false);
  }, [search, type, bedrooms, minPrice, maxPrice]);

  // Debounce search typing while invalidating any in-flight request on filter changes
  useEffect(() => {
    const requestId = ++requestIdRef.current;
    setLoading(true);

    const timer = setTimeout(() => {
      if (requestId === requestIdRef.current) {
        fetchFilteredProperties();
      }
    }, 250);

    return () => {
      clearTimeout(timer);
    };
  }, [fetchFilteredProperties]);

  const handleApplyFilters = () => {
    setMinPrice(parsePriceInput(minPriceInput));
    setMaxPrice(parsePriceInput(maxPriceInput));
    setFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    resetFilter();
    setMinPriceInput("");
    setMaxPriceInput("");
  };

  return (
    <SafeAreaView className="bg-gray-50 flex-1">
      <View className="flex-1">
        {/* Top Header + Search Bar */}
        <View className="px-5 pt-3 pb-4">
          <Text className="text-xl font-bold text-gray-900 mb-3">
            Explore Properties
          </Text>

          <View
            className="flex-row items-center bg-white rounded-2xl px-4 py-2.5 gap-3"
            style={{
              shadowColor: "#0f172a",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.08,
              shadowRadius: 12,
              elevation: 4,
            }}
          >
            <Ionicons name="search-outline" size={22} color="#9CA3AF" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search properties, cities..."
              placeholderTextColor="#9CA3AF"
              className="flex-1 text-sm text-gray-800"
              returnKeyType="search"
            />

            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch("")}>
                <Ionicons name="close-circle" size={18} color="#9CA3AF" />
              </TouchableOpacity>
            )}

            {/* Filter Modal Trigger */}
            <TouchableOpacity
              onPress={() => setFilterModalVisible(true)}
              className="w-9 h-9 bg-blue-600 rounded-xl items-center justify-center relative"
            >
              <Ionicons name="options-outline" size={18} color="white" />
              {hasActiveFilters && (
                <View className="w-2.5 h-2.5 rounded-full bg-red-500 absolute -top-0.5 -right-0.5 border border-white" />
              )}
            </TouchableOpacity>
          </View>

          {/* Quick Property Type Pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-4"
            contentContainerStyle={{ gap: 8 }}
          >
            {PROPERTY_TYPES.map((item) => {
              const selected = type === item.value;
              return (
                <TouchableOpacity
                  key={item.value}
                  onPress={() => setType(item.value)}
                  className={`px-4 py-2 rounded-full border ${
                    selected
                      ? "bg-blue-600 border-blue-600"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <Text
                    className={`text-xs font-semibold ${
                      selected ? "text-white" : "text-gray-600"
                    }`}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Error Banner */}
        {error && (
          <View className="mx-5 mb-4 bg-red-50 border border-red-200 rounded-2xl p-4 items-center">
            <Text className="text-red-600 text-sm mb-2">{error}</Text>
            <TouchableOpacity
              onPress={fetchFilteredProperties}
              className="bg-blue-600 px-4 py-2 rounded-xl"
            >
              <Text className="text-white text-xs font-semibold">Retry</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Filtered Results List */}
        <FlatList
          data={loading ? [] : properties}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
          ListHeaderComponent={
            !loading && !error ? (
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-sm font-semibold text-gray-600">
                  {properties.length}{" "}
                  {properties.length === 1 ? "property" : "properties"} found
                </Text>
                {(hasActiveFilters || search.trim().length > 0) && (
                  <TouchableOpacity onPress={handleResetFilters}>
                    <Text className="text-xs font-semibold text-blue-600">
                      Clear all
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            ) : undefined
          }
          renderItem={({ item }) => (
            <PropertyCard property={item} showSave={false} />
          )}
          ListEmptyComponent={
            loading ? (
              <ActivityIndicator size="small" color="#2563EB" className="py-16" />
            ) : error ? undefined : (
              <View className="items-center py-16">
                <Ionicons name="search-outline" size={40} color="#9CA3AF" />
                <Text className="text-gray-500 font-semibold mt-3">
                  No matching properties
                </Text>
                <Text className="text-gray-400 text-xs mt-1">
                  Try adjusting your search or filter criteria
                </Text>
              </View>
            )
          }
        />

        {/* Filter Bottom Sheet Modal */}
        <Modal
          visible={filterModalVisible}
          animationType="slide"
          transparent
          onRequestClose={() => setFilterModalVisible(false)}
        >
          <View className="flex-1 justify-end bg-black/40">
            <View className="bg-white rounded-t-3xl p-6">
              {/* Modal Header */}
              <View className="flex-row items-center justify-between mb-5">
                <Text className="text-lg font-bold text-gray-900">Filters</Text>
                <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
                  <Ionicons name="close" size={24} color="#374151" />
                </TouchableOpacity>
              </View>

              {/* Property Type Section */}
              <Text className="text-sm font-bold text-gray-800 mb-2.5">
                Property Type
              </Text>
              <View className="flex-row flex-wrap gap-2 mb-5">
                {PROPERTY_TYPES.map((item) => {
                  const selected = type === item.value;
                  return (
                    <TouchableOpacity
                      key={item.value}
                      onPress={() => setType(item.value)}
                      className={`px-4 py-2 rounded-full border ${
                        selected
                          ? "bg-blue-600 border-blue-600"
                          : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          selected ? "text-white" : "text-gray-700"
                        }`}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Bedrooms Section */}
              <Text className="text-sm font-bold text-gray-800 mb-2.5">
                Bedrooms
              </Text>
              <View className="flex-row flex-wrap gap-2 mb-5">
                {BEDROOM_OPTIONS.map((item) => {
                  const selected = bedrooms === item.value;
                  return (
                    <TouchableOpacity
                      key={item.label}
                      onPress={() => setBedrooms(item.value)}
                      className={`px-4 py-2 rounded-full border ${
                        selected
                          ? "bg-blue-600 border-blue-600"
                          : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          selected ? "text-white" : "text-gray-700"
                        }`}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Price Range Section */}
              <Text className="text-sm font-bold text-gray-800 mb-2.5">
                Price Range
              </Text>
              <View className="flex-row items-center gap-3 mb-6">
                <TextInput
                  value={minPriceInput}
                  onChangeText={setMinPriceInput}
                  placeholder="Min Price"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800"
                />
                <Text className="text-gray-400 font-bold">-</Text>
                <TextInput
                  value={maxPriceInput}
                  onChangeText={setMaxPriceInput}
                  placeholder="Max Price"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800"
                />
              </View>

              {/* Modal Actions */}
              <View className="flex-row gap-3">
                <TouchableOpacity
                  onPress={handleResetFilters}
                  className="flex-1 py-3.5 rounded-2xl border border-gray-300 items-center"
                >
                  <Text className="text-sm font-bold text-gray-700">Reset</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleApplyFilters}
                  className="flex-1 py-3.5 rounded-2xl bg-blue-600 items-center"
                >
                  <Text className="text-sm font-bold text-white">
                    Apply Filters
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}
// // import { Ionicons } from '@expo/vector-icons';
// // import { useRouter } from 'expo-router';
// // import { Image, Text, TouchableOpacity, View } from 'react-native';
// // import { formatPrice } from '../lib/utils';
// // import { Property } from '../types';

 
// // {
// //   const router = useRouter();

// //   return (
// //     // Layout of the Images to be inserted
// //     // Images are inserted as buttons
// //     <TouchableOpacity
// //       className='w-full mb-4 rounded-2xl overflow-hidden bg-white'
// //       activeOpacity={0.9}
// //       style={{
// //         shadowColor: "#000",
// //         shadowOffset: { width: 0, height: 2 },
// //         shadowOpacity: 0.08,
// //         shadowRadius: 8,
// //         elevation: 3,
// //         opacity: property.is_sold ? 0.4 : 1
// //       }}
// //       // What happens when clicked on button
// //       onPress={() => router.push(`/(root)/property/${property.id}`)}
// //     >
// //       <Image
// //         source={{ uri: property.images?.[0] }}
// //         className="w-full h-44"
// //         resizeMode="cover"
// //       />

// //       {/* PROPERTY TYPE ON TOP LEFT */}
// //       <View className='absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full'>
// //         <Text className='text-xs font-semibold text-blue-600 capitalize'>
// //           {property.type}
// //         </Text>
// //       </View>

// //       {/* PROPERTY SALE STATUS */}
// //       {property.is_sold && (
// //         <View className='absolute top-3 right-3 bg-red-500 px-3 py-1 rounded-full'>
// //           <Text className='text-xs font-semibold text-white'>Sold</Text>
// //         </View>
// //       )}

// //       {/* PROPERTY TITLE */}
// //       <View className='p-2'>
// //         <Text
// //           className='text-base font-bold text-grey-800 mb-1'
// //           numberOfLines={1}
// //         >
// //           {property.title}
// //         </Text>
// //       </View>

// //       {/* Location of Property */}
// //       <View className='flex-row items-center gap-1 px-2 mb-2'>
// //         <Ionicons name='location-sharp' size={12} color={"#6B7280"} />
// //         <Text className='text-xs text-grey-500 flex-1' numberOfLines={1}>
// //           {property.address}, {property.city}
// //         </Text>
// //       </View>

// //       {/* Price, Bedrooms, and Bathrooms */}
// //       <View className='flex-row items-center justify-between px-3 pb-3'>
// //         <Text className='text-blue-600 font-bold text-base'>
// //           {formatPrice(property.price)}
// //         </Text>

// //         {/* Bedrooms and Bathrooms */}
// //         <View className='flex-row items-center gap-3'>
// //           <View className='flex-row items-center gap-1'>
// //             <Ionicons name='bed-outline' size={13} color='#6B7280' />
// //             <Text className='text-xs text-grey-500'>{property.bedrooms}</Text>
// //           </View>

// //           <View className='flex-row items-center gap-1'>
// //             <Ionicons name='water-outline' size={13} color='#6B7280' />
// //             <Text className='text-xs text-grey-500'>{property.bathrooms}</Text>
// //           </View>
// //         </View>
// //       </View>
// //     </TouchableOpacity>
// //   );
// // }

// import { Ionicons } from '@expo/vector-icons';
// import { useRouter } from 'expo-router';
// import { Image, Text, TouchableOpacity, View } from 'react-native';
// import { formatPrice } from '../lib/utils';
// import { Property } from '../types';

// export default function PropertyCard({ property, onUnSave, showSave=false }:
//     { 
//       property: Property; 
//       onUnSave?:() => void; 
//       showSave? : boolean;
//     }
//   ){
//   const router = useRouter();
//   const isSaved = true;

//   return (
//     // Layout of the Recommended Property Card (Horizontal Row)
//     <TouchableOpacity
//       className='w-full mb-4 rounded-2xl overflow-hidden bg-white flex-row'
//       activeOpacity={0.9}
//       style={{
//         shadowColor: "#000",
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.08,
//         shadowRadius: 8,
//         elevation: 3,
//         opacity: property.is_sold ? 0.4 : 1
//       }}
//       // What happens when clicked on button
//       onPress={() => router.push(`/(root)/property/${property.id}`)}
//     >
//       {/* Left Side: Property Image */}
//       <View className='relative'>
//         <Image
//           source={{ uri: property.images?.[0] }}
//           className="w-28 h-28"
//           resizeMode="cover"
//         />

//         {/* PROPERTY SALE STATUS */}
//         {property.is_sold && (
//           <View className='absolute top-2 left-2 bg-red-500 px-2 py-0.5 rounded-full'>
//             <Text className='text-[10px] font-semibold text-white'>Sold</Text>
//           </View>
//         )}
//       </View>

//       {/* Right Side: Title, City, Price, and Bedrooms/Bathrooms */}
//       <View className='flex-1 p-3 justify-between'>
//         {/* Top Info: Title and City */}
//         <View>
//           <Text
//             className='text-base font-bold text-gray-800 mb-1'
//             numberOfLines={1}
//           >
//             {property.title}
//           </Text>

//           {/* Location of Property */}
//           <View className='flex-row items-center gap-1'>
//             <Ionicons name='location-outline' size={13} color={"#9CA3AF"} />
//             <Text className='text-xs text-gray-400 flex-1' numberOfLines={1}>
//               {property.city}
//             </Text>
//           </View>
//         </View>

//         {/* Bottom Info: Price, Bedrooms, and Bathrooms */}
//         <View className='flex-row items-center justify-between mt-2'>
//           <Text className='text-blue-600 font-bold text-sm'>
//             {formatPrice(property.price)}
//           </Text>

//           {/* Bedrooms and Area */}
//           <View className='flex-row items-center gap-1'>
//             <View className='flex-row items-center gap-1'>
//               <Ionicons name='bed-outline' size={13} color='#6B7280' />
//               <Text className='text-xs text-gray-500'>{property.bedrooms}</Text>
//             </View>

//             <View className='flex-row items-center gap-1'>
//               <Ionicons name='expand-sharp' size={13} color='#6B7280' />
//               <Text className='text-xs text-gray-500'>{property.area_sqft} ft²</Text>
//             </View>
//           </View>
//         </View>
//       </View>

//       {/* Saved Property */}
//       <TouchableOpacity className='w-10 items-center pt-3'>
//         <Ionicons
//           name={isSaved ? 'heart' : 'heart-outline'}
//           size = {18}
//           color={isSaved ? '#EF4444' : "#9CA3AF"}
//         />
//       </TouchableOpacity>
//     </TouchableOpacity>
//   );
// }

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { formatPrice } from '../lib/utils';
import { Property } from '../types';

export default function PropertyCard({
  property,
  onUnSave,
  showSave = true,
  isSaved,
}: {
  property: Property;
  onUnSave?: () => void;
  showSave?: boolean;
  isSaved?: boolean;
}) {
  const router = useRouter();
  const savedState = isSaved ?? Boolean(onUnSave);

  return (
    // Layout of the Recommended Property Card (Horizontal Row)
    <TouchableOpacity
      className='w-full mb-4 rounded-2xl overflow-hidden bg-white flex-row'
      activeOpacity={0.9}
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
        opacity: property.is_sold ? 0.4 : 1,
      }}
      // What happens when clicked on button
      onPress={() => router.push(`/(root)/property/${property.id}`)}
    >
      {/* Left Side: Property Image */}
      <View className='relative'>
        {property.images?.[0] ? (
          <Image
            source={{ uri: property.images[0] }}
            className="w-28 h-28"
            resizeMode="cover"
          />
        ) : (
          <View className="w-28 h-28 bg-gray-200 items-center justify-center">
            <Ionicons name="home-outline" size={24} color="#9CA3AF" />
          </View>
        )}

        {/* PROPERTY SALE STATUS */}
        {property.is_sold && (
          <View className='absolute top-2 left-2 bg-red-500 px-2 py-0.5 rounded-full'>
            <Text className='text-[10px] font-semibold text-white'>Sold</Text>
          </View>
        )}
      </View>

      {/* Right Side: Title, City, Price, and Bedrooms/Area */}
      <View className='flex-1 p-3 justify-between'>
        {/* Top Info: Title and City */}
        <View>
          <Text
            className='text-base font-bold text-gray-800 mb-1'
            numberOfLines={1}
          >
            {property.title}
          </Text>

          {/* Location of Property */}
          <View className='flex-row items-center gap-1'>
            <Ionicons name='location-outline' size={13} color={"#9CA3AF"} />
            <Text className='text-xs text-gray-400 flex-1' numberOfLines={1}>
              {property.city}
            </Text>
          </View>
        </View>

        {/* Bottom Info: Price, Bedrooms, and Area */}
        <View className='flex-row items-center justify-between mt-2'>
          <Text className='text-blue-600 font-bold text-sm'>
            {formatPrice(property.price)}
          </Text>

          {/* Bedrooms and Area */}
          <View className='flex-row items-center gap-2'>
            <View className='flex-row items-center gap-1'>
              <Ionicons name='bed-outline' size={13} color='#6B7280' />
              <Text className='text-xs text-gray-500'>{property.bedrooms}</Text>
            </View>

            <View className='flex-row items-center gap-1'>
              <Ionicons name='expand-sharp' size={13} color='#6B7280' />
              <Text className='text-xs text-gray-500'>{property.area_sqft} ft²</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Saved Property */}
      {showSave && (
        <TouchableOpacity
          className='w-10 items-center pt-3'
          onPress={(e) => {
            e.stopPropagation();
            onUnSave?.();
          }}
        >
          <Ionicons
            name={savedState ? 'heart' : 'heart-outline'}
            size={18}
            color={savedState ? '#EF4444' : "#9CA3AF"}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}
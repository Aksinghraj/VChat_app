import { Stack } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { Search, MapPin, Star, Navigation } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { mockLocalBusinesses } from '@/mocks/data';
import { LocalBusiness } from '@/types';

export default function CommerceScreen() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [businesses] = useState<LocalBusiness[]>(mockLocalBusinesses);

  const filteredBusinesses = businesses.filter(business =>
    business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    business.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [
    { id: 'all', name: 'All', icon: '🏪' },
    { id: 'food', name: 'Food', icon: '🍔' },
    { id: 'groceries', name: 'Groceries', icon: '🛒' },
    { id: 'fashion', name: 'Fashion', icon: '👗' },
    { id: 'services', name: 'Services', icon: '🔧' },
  ];

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Local Commerce',
          headerStyle: {
            backgroundColor: Colors.light.card,
          },
          headerTitleStyle: {
            fontWeight: '700' as const,
            fontSize: 20,
          },
        }}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerSection}>
          <View style={styles.locationContainer}>
            <MapPin size={20} color={Colors.light.primary} />
            <Text style={styles.locationText}>Bangalore, Karnataka</Text>
          </View>

          <View style={styles.searchContainer}>
            <Search size={20} color={Colors.light.secondaryText} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search local businesses..."
              placeholderTextColor={Colors.light.secondaryText}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map(category => (
            <TouchableOpacity key={category.id} style={styles.categoryChip}>
              <Text style={styles.categoryEmoji}>{category.icon}</Text>
              <Text style={styles.categoryChipText}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.businessesSection}>
          <Text style={styles.sectionTitle}>
            Businesses near you ({filteredBusinesses.length})
          </Text>

          {filteredBusinesses.map(business => (
            <TouchableOpacity key={business.id} style={styles.businessCard}>
              <Image source={{ uri: business.image }} style={styles.businessImage} />
              <View style={styles.businessInfo}>
                <View style={styles.businessHeader}>
                  <Text style={styles.businessName}>{business.name}</Text>
                  <View style={styles.ratingContainer}>
                    <Star size={14} color="#F59E0B" fill="#F59E0B" />
                    <Text style={styles.ratingText}>{business.rating}</Text>
                  </View>
                </View>
                <Text style={styles.businessCategory}>{business.category}</Text>
                <Text style={styles.businessDescription} numberOfLines={2}>
                  {business.description}
                </Text>
                <View style={styles.businessFooter}>
                  <View style={styles.distanceContainer}>
                    <Navigation size={14} color={Colors.light.primary} />
                    <Text style={styles.distanceText}>{business.distance}</Text>
                  </View>
                  <TouchableOpacity style={styles.visitButton}>
                    <Text style={styles.visitButtonText}>Visit Store</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.promoBanner}>
          <Text style={styles.promoTitle}>🎉 Support Local Businesses</Text>
          <Text style={styles.promoText}>
            Shop locally and earn vChat rewards! Get 5% cashback on all local purchases.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  headerSection: {
    backgroundColor: Colors.light.card,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  locationContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
    marginBottom: 16,
  },
  locationText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  searchContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.text,
  },
  categoriesContainer: {
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  categoryChip: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: Colors.light.card,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginHorizontal: 4,
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  categoryEmoji: {
    fontSize: 16,
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  businessesSection: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 16,
  },
  businessCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden' as const,
  },
  businessImage: {
    width: '100%',
    height: 180,
    backgroundColor: Colors.light.border,
  },
  businessInfo: {
    padding: 16,
  },
  businessHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'flex-start' as const,
    marginBottom: 4,
  },
  businessName: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.light.text,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 4,
    backgroundColor: Colors.light.background,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  businessCategory: {
    fontSize: 14,
    color: Colors.light.primary,
    fontWeight: '600' as const,
    marginBottom: 6,
  },
  businessDescription: {
    fontSize: 14,
    color: Colors.light.secondaryText,
    lineHeight: 20,
    marginBottom: 12,
  },
  businessFooter: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  distanceContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 4,
  },
  distanceText: {
    fontSize: 14,
    color: Colors.light.secondaryText,
    fontWeight: '600' as const,
  },
  visitButton: {
    backgroundColor: Colors.light.primary,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  visitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700' as const,
  },
  promoBanner: {
    backgroundColor: Colors.light.card,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 24,
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.light.primary,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 8,
  },
  promoText: {
    fontSize: 14,
    color: Colors.light.secondaryText,
    lineHeight: 20,
  },
});

import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Search, Bot, Store } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { mockMiniPrograms, categories } from '@/mocks/data';
import { MiniProgram } from '@/types';

export default function DiscoverScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [programs] = useState<MiniProgram[]>(mockMiniPrograms);

  const filteredPrograms = programs.filter(prog =>
    prog.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Discover',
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
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color={Colors.light.secondaryText} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search mini-programs..."
              placeholderTextColor={Colors.light.secondaryText}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.aiCard} onPress={() => router.push('/mitra')}>
          <View style={styles.aiIconContainer}>
            <Bot size={32} color="#FFFFFF" />
          </View>
          <View style={styles.aiContent}>
            <Text style={styles.aiTitle}>Mitra AI Assistant</Text>
            <Text style={styles.aiSubtitle}>
              Your personal AI assistant for all tasks
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.commerceCard} onPress={() => router.push('/commerce')}>
          <View style={styles.commerceIconContainer}>
            <Store size={32} color="#FFFFFF" />
          </View>
          <View style={styles.commerceContent}>
            <Text style={styles.commerceTitle}>Local Commerce</Text>
            <Text style={styles.commerceSubtitle}>
              Discover and shop from nearby businesses
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesGrid}>
            {categories.map(category => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryCard,
                  { backgroundColor: category.color + '20' },
                ]}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Mini-Programs</Text>
          <View style={styles.programsGrid}>
            {filteredPrograms.map(program => (
              <TouchableOpacity key={program.id} style={styles.programCard}>
                <View style={styles.programIconContainer}>
                  <Text style={styles.programIcon}>{program.icon}</Text>
                </View>
                <Text style={styles.programName} numberOfLines={1}>
                  {program.name}
                </Text>
                <Text style={styles.programCategory} numberOfLines={1}>
                  {program.category}
                </Text>
                <View style={styles.programStats}>
                  <Text style={styles.programRating}>⭐ {program.rating}</Text>
                  <Text style={styles.programDownloads}>
                    {(program.downloads / 1000).toFixed(0)}K
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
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
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.light.card,
  },
  searchBar: {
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
  aiCard: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: Colors.light.primary,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 16,
  },
  aiIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginRight: 16,
  },
  aiContent: {
    flex: 1,
  },
  aiTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  aiSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  commerceCard: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: '#6366F1',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
  },
  commerceIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginRight: 16,
  },
  commerceContent: {
    flex: 1,
  },
  commerceTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  commerceSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  section: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.light.text,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    paddingHorizontal: 12,
  },
  categoryCard: {
    width: '46%',
    margin: '2%',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center' as const,
  },
  categoryIcon: {
    fontSize: 36,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.text,
    textAlign: 'center' as const,
  },
  programsGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    paddingHorizontal: 12,
  },
  programCard: {
    width: '29%',
    margin: '2%',
    backgroundColor: Colors.light.card,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center' as const,
  },
  programIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: Colors.light.primaryLight,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginBottom: 8,
  },
  programIcon: {
    fontSize: 28,
  },
  programName: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.light.text,
    textAlign: 'center' as const,
    marginBottom: 2,
  },
  programCategory: {
    fontSize: 11,
    color: Colors.light.secondaryText,
    textAlign: 'center' as const,
    marginBottom: 4,
  },
  programStats: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
  },
  programRating: {
    fontSize: 11,
    color: Colors.light.text,
    fontWeight: '600' as const,
  },
  programDownloads: {
    fontSize: 11,
    color: Colors.light.secondaryText,
  },
});

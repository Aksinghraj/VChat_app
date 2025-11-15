import { Stack } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, Heart, MessageCircle, Share2 } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { mockMoments } from '@/mocks/data';
import { Moment } from '@/types';

const { width } = Dimensions.get('window');

export default function MomentsScreen() {
  const [moments, setMoments] = useState<Moment[]>(mockMoments);

  const formatTime = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const handleLike = (momentId: string) => {
    setMoments(prev =>
      prev.map(moment =>
        moment.id === momentId
          ? {
              ...moment,
              isLiked: !moment.isLiked,
              likes: moment.isLiked ? moment.likes - 1 : moment.likes + 1,
            }
          : moment
      )
    );
  };

  const renderMoment = ({ item }: { item: Moment }) => (
    <View style={styles.momentCard}>
      <View style={styles.momentHeader}>
        <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.user.name}</Text>
          <Text style={styles.timestamp}>{formatTime(item.timestamp)}</Text>
        </View>
      </View>

      <Text style={styles.content}>{item.content}</Text>

      {item.images && item.images.length > 0 && (
        <View style={styles.imagesContainer}>
          {item.images.map((imageUri, index) => (
            <Image
              key={index}
              source={{ uri: imageUri }}
              style={[
                styles.momentImage,
                item.images!.length === 1 && styles.singleImage,
                item.images!.length === 2 && styles.doubleImage,
              ]}
              resizeMode="cover"
            />
          ))}
        </View>
      )}

      <View style={styles.actionsBar}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleLike(item.id)}
        >
          <Heart
            size={22}
            color={item.isLiked ? Colors.light.danger : Colors.light.secondaryText}
            fill={item.isLiked ? Colors.light.danger : 'transparent'}
          />
          <Text
            style={[
              styles.actionText,
              item.isLiked && styles.actionTextActive,
            ]}
          >
            {item.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <MessageCircle size={22} color={Colors.light.secondaryText} />
          <Text style={styles.actionText}>{item.comments}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Share2 size={22} color={Colors.light.secondaryText} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Moments',
          headerStyle: {
            backgroundColor: Colors.light.card,
          },
          headerTitleStyle: {
            fontWeight: '700' as const,
            fontSize: 20,
          },
          headerRight: () => (
            <TouchableOpacity style={styles.headerButton}>
              <Camera size={24} color={Colors.light.text} />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={moments}
        renderItem={renderMoment}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  headerButton: {
    marginRight: 16,
  },
  listContent: {
    paddingVertical: 8,
  },
  momentCard: {
    backgroundColor: Colors.light.card,
    marginBottom: 8,
    paddingVertical: 16,
  },
  momentHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 2,
  },
  timestamp: {
    fontSize: 13,
    color: Colors.light.secondaryText,
  },
  content: {
    fontSize: 15,
    lineHeight: 22,
    color: Colors.light.text,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  imagesContainer: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: 2,
  },
  momentImage: {
    backgroundColor: Colors.light.border,
  },
  singleImage: {
    width: width,
    height: width * 0.75,
  },
  doubleImage: {
    width: width / 2 - 1,
    height: width / 2,
  },
  actionsBar: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 16,
    marginTop: 12,
    gap: 24,
  },
  actionButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    color: Colors.light.secondaryText,
    fontWeight: '600' as const,
  },
  actionTextActive: {
    color: Colors.light.danger,
  },
});

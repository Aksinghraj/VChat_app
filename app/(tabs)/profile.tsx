import { Stack } from 'expo-router';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
} from 'react-native';
import {
  User as UserIcon,
  Settings,
  Bell,
  Lock,
  HelpCircle,
  Globe,
  Moon,
  ChevronRight,
  LogOut,
  Shield,
  FileText,
} from 'lucide-react-native';
import Colors from '@/constants/colors';

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState<boolean>(true);
  const [darkMode, setDarkMode] = React.useState<boolean>(false);

  const user = {
    name: 'Your Name',
    phone: '+91 98765 43210',
    avatar: 'https://i.pravatar.cc/150?img=68',
    vChatId: 'vchat_user123',
  };

  const menuSections = [
    {
      title: 'Account',
      items: [
        { id: 'profile', icon: UserIcon, label: 'Edit Profile', hasChevron: true },
        { id: 'wallet', icon: Shield, label: 'BharatPay Settings', hasChevron: true },
        { id: 'privacy', icon: Lock, label: 'Privacy & Security', hasChevron: true },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          id: 'notifications',
          icon: Bell,
          label: 'Notifications',
          hasSwitch: true,
          value: notificationsEnabled,
          onValueChange: setNotificationsEnabled,
        },
        { id: 'language', icon: Globe, label: 'Language', subtitle: 'English', hasChevron: true },
        {
          id: 'darkmode',
          icon: Moon,
          label: 'Dark Mode',
          hasSwitch: true,
          value: darkMode,
          onValueChange: setDarkMode,
        },
      ],
    },
    {
      title: 'Support',
      items: [
        { id: 'help', icon: HelpCircle, label: 'Help Center', hasChevron: true },
        { id: 'about', icon: FileText, label: 'About vChat', hasChevron: true },
        { id: 'settings', icon: Settings, label: 'App Settings', hasChevron: true },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Profile',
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
        <View style={styles.profileSection}>
          <Image source={{ uri: user.avatar }} style={styles.profileAvatar} />
          <Text style={styles.profileName}>{user.name}</Text>
          <Text style={styles.profilePhone}>{user.phone}</Text>
          <View style={styles.vChatIdBadge}>
            <Text style={styles.vChatIdText}>vChat ID: {user.vChatId}</Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>156</Text>
            <Text style={styles.statLabel}>Friends</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>23</Text>
            <Text style={styles.statLabel}>Moments</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Mini-Programs</Text>
          </View>
        </View>

        {menuSections.map((section, sectionIndex) => (
          <View key={section.title} style={styles.menuSection}>
            <Text style={styles.menuSectionTitle}>{section.title}</Text>
            <View style={styles.menuCard}>
              {section.items.map((item, itemIndex) => (
                <View key={item.id}>
                  <TouchableOpacity
                    style={styles.menuItem}
                    disabled={item.hasSwitch}
                  >
                    <View style={styles.menuItemLeft}>
                      <View style={styles.menuIconContainer}>
                        <item.icon size={22} color={Colors.light.primary} />
                      </View>
                      <View>
                        <Text style={styles.menuItemLabel}>{item.label}</Text>
                        {item.subtitle && (
                          <Text style={styles.menuItemSubtitle}>
                            {item.subtitle}
                          </Text>
                        )}
                      </View>
                    </View>
                    {item.hasChevron && (
                      <ChevronRight
                        size={20}
                        color={Colors.light.secondaryText}
                      />
                    )}
                    {item.hasSwitch && (
                      <Switch
                        value={item.value}
                        onValueChange={item.onValueChange}
                        trackColor={{
                          false: Colors.light.border,
                          true: Colors.light.primary,
                        }}
                        thumbColor="#FFFFFF"
                      />
                    )}
                  </TouchableOpacity>
                  {itemIndex < section.items.length - 1 && (
                    <View style={styles.menuItemDivider} />
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.logoutButton}>
          <LogOut size={20} color={Colors.light.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>vChat v1.0.0</Text>
          <Text style={styles.versionSubtext}>
            Made with 💚 for India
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
  profileSection: {
    backgroundColor: Colors.light.card,
    alignItems: 'center' as const,
    paddingVertical: 32,
    marginBottom: 16,
  },
  profileAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 4,
    borderColor: Colors.light.primary,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  profilePhone: {
    fontSize: 15,
    color: Colors.light.secondaryText,
    marginBottom: 12,
  },
  vChatIdBadge: {
    backgroundColor: Colors.light.primaryLight,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
  },
  vChatIdText: {
    fontSize: 13,
    color: Colors.light.primary,
    fontWeight: '600' as const,
  },
  statsContainer: {
    flexDirection: 'row' as const,
    backgroundColor: Colors.light.card,
    marginHorizontal: 16,
    marginBottom: 24,
    paddingVertical: 20,
    borderRadius: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center' as const,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: Colors.light.secondaryText,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.light.border,
  },
  menuSection: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  menuSectionTitle: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.light.secondaryText,
    marginBottom: 12,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  menuCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    overflow: 'hidden' as const,
  },
  menuItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  menuItemLeft: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    flex: 1,
    gap: 12,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.primaryLight,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  menuItemLabel: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  menuItemSubtitle: {
    fontSize: 13,
    color: Colors.light.secondaryText,
    marginTop: 2,
  },
  menuItemDivider: {
    height: 1,
    backgroundColor: Colors.light.border,
    marginLeft: 68,
  },
  logoutButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: 8,
    backgroundColor: Colors.light.card,
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.light.danger,
  },
  versionContainer: {
    alignItems: 'center' as const,
    paddingBottom: 32,
  },
  versionText: {
    fontSize: 13,
    color: Colors.light.secondaryText,
    marginBottom: 4,
  },
  versionSubtext: {
    fontSize: 12,
    color: Colors.light.secondaryText,
  },
});

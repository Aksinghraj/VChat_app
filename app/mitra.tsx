import { Stack, useRouter } from 'expo-router';
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Send, Bot, User } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useRorkAgent, createRorkTool } from '@rork-ai/toolkit-sdk';
import { z } from 'zod';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function MitraAIScreen() {
  const router = useRouter();
  const [input, setInput] = useState<string>('');
  const flatListRef = useRef<FlatList>(null);

  const { messages, sendMessage } = useRorkAgent({
    tools: {
      searchLocalBusiness: createRorkTool({
        description: 'Search for local businesses near user location',
        zodSchema: z.object({
          category: z.string().describe('Business category (e.g., restaurants, shops)'),
          query: z.string().describe('Search query'),
        }),
        execute(input) {
          console.log('Searching local businesses:', input);
          return { success: true, results: 5, message: 'Found 5 nearby businesses' };
        },
      }),
      openMiniProgram: createRorkTool({
        description: 'Open a mini-program within vChat',
        zodSchema: z.object({
          programName: z.string().describe('Name of the mini-program to open'),
        }),
        execute(input) {
          console.log('Opening mini-program:', input.programName);
          return { success: true, message: `Opening ${input.programName}...` };
        },
      }),
      sendMoney: createRorkTool({
        description: 'Send money to a contact using BharatPay',
        zodSchema: z.object({
          recipient: z.string().describe('Recipient name or UPI ID'),
          amount: z.number().describe('Amount to send'),
        }),
        execute(input) {
          console.log('Sending money:', input);
          return { success: true, message: `Preparing to send ₹${input.amount} to ${input.recipient}` };
        },
      }),
    },
  });

  const handleSend = () => {
    if (!input.trim()) return;
    
    sendMessage(input);
    setInput('');
  };

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const renderMessage = ({ item }: { item: any }) => {
    const isUser = item.role === 'user';
    
    return (
      <View style={[styles.messageContainer, isUser ? styles.userMessage : styles.assistantMessage]}>
        <View style={[styles.messageIcon, isUser ? styles.userIcon : styles.assistantIcon]}>
          {isUser ? (
            <User size={16} color="#FFFFFF" />
          ) : (
            <Bot size={16} color="#FFFFFF" />
          )}
        </View>
        <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.assistantBubble]}>
          {item.parts.map((part: any, index: number) => {
            if (part.type === 'text') {
              return (
                <Text key={index} style={[styles.messageText, isUser ? styles.userText : styles.assistantText]}>
                  {part.text}
                </Text>
              );
            }
            if (part.type === 'tool') {
              return (
                <View key={index} style={styles.toolCallContainer}>
                  <Text style={styles.toolCallText}>
                    🛠️ {part.toolName}
                  </Text>
                  {part.state === 'output-available' && part.output && (
                    <Text style={styles.toolResultText}>
                      {part.output.message || JSON.stringify(part.output)}
                    </Text>
                  )}
                </View>
              );
            }
            return null;
          })}
        </View>
      </View>
    );
  };

  const suggestions = [
    '🍔 Find restaurants near me',
    '💸 Send ₹500 to Priya',
    '🚗 Book a ride',
    '📄 Access my DigiLocker',
  ];

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Mitra AI Assistant',
          headerStyle: {
            backgroundColor: Colors.light.primary,
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: '700' as const,
            fontSize: 20,
          },
        }}
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {messages.length === 0 ? (
          <View style={styles.welcomeContainer}>
            <View style={styles.welcomeIcon}>
              <Bot size={48} color={Colors.light.primary} />
            </View>
            <Text style={styles.welcomeTitle}>Hello! I'm Mitra 👋</Text>
            <Text style={styles.welcomeSubtitle}>
              Your AI assistant for everything on vChat
            </Text>
            <View style={styles.suggestionsContainer}>
              <Text style={styles.suggestionsTitle}>Try asking me to:</Text>
              {suggestions.map((suggestion, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionChip}
                  onPress={() => setInput(suggestion.substring(2))}
                >
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderMessage}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.messagesList}
            showsVerticalScrollIndicator={false}
          />
        )}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ask Mitra anything..."
            placeholderTextColor={Colors.light.secondaryText}
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendButton, !input.trim() && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!input.trim()}
          >
            <Send size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 32,
  },
  welcomeIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.light.primaryLight,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginBottom: 24,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 8,
    textAlign: 'center' as const,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: Colors.light.secondaryText,
    textAlign: 'center' as const,
    marginBottom: 32,
  },
  suggestionsContainer: {
    width: '100%',
  },
  suggestionsTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.secondaryText,
    marginBottom: 12,
  },
  suggestionChip: {
    backgroundColor: Colors.light.card,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  suggestionText: {
    fontSize: 15,
    color: Colors.light.text,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  messageContainer: {
    flexDirection: 'row' as const,
    marginBottom: 16,
    alignItems: 'flex-start' as const,
  },
  userMessage: {
    justifyContent: 'flex-end' as const,
  },
  assistantMessage: {
    justifyContent: 'flex-start' as const,
  },
  messageIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  userIcon: {
    backgroundColor: Colors.light.secondaryText,
    marginLeft: 8,
  },
  assistantIcon: {
    backgroundColor: Colors.light.primary,
    marginRight: 8,
  },
  messageBubble: {
    maxWidth: '75%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
  },
  userBubble: {
    backgroundColor: Colors.light.primary,
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    backgroundColor: Colors.light.card,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  userText: {
    color: '#FFFFFF',
  },
  assistantText: {
    color: Colors.light.text,
  },
  toolCallContainer: {
    marginTop: 8,
    padding: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 8,
  },
  toolCallText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  toolResultText: {
    fontSize: 12,
    color: Colors.light.secondaryText,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row' as const,
    alignItems: 'flex-end' as const,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.light.card,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.light.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    color: Colors.light.text,
    maxHeight: 100,
    marginRight: 8,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
});

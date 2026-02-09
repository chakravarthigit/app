import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors } from '../theme';
import { GlassCard, LiquidBackground, CustomIcon } from '../components';

const CircleChat: React.FC = () => {
  return (
    <View style={styles.container}>
      <LiquidBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.backBtn}>
              <CustomIcon name="arrow-back-ios" size={20} color={Colors.textLight} />
            </TouchableOpacity>
            <View>
              <Text style={styles.headerTitle}>FailSync Mastermind</Text>
              <View style={styles.activeCont}>
                <View style={styles.onlineDot} />
                <Text style={styles.activeText}>12 members active</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerRight}>
            <View style={styles.headerAvatars}>
               <View style={styles.avatarMini} />
               <View style={[styles.avatarMini, { marginLeft: -12 }]} />
            </View>
            <TouchableOpacity style={styles.backBtn}>
              <CustomIcon name="info-outline" size={24} color={Colors.textLight} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.chatFeed} showsVerticalScrollIndicator={false}>
          <View style={styles.dateDivider}>
            <GlassCard style={styles.dateBadge}>
              <Text style={styles.dateText}>TODAY</Text>
            </GlassCard>
          </View>

          <View style={styles.incomingMsg}>
            <View style={styles.msgAvatar} />
            <View style={styles.msgContent}>
              <Text style={styles.senderName}>Alex Rivera</Text>
              <GlassCard style={styles.msgBubble}>
                <Text style={styles.msgText}>
                  Just posted my weekly failure log. The glassmorphism project took way longer than expected. 🫠
                </Text>
              </GlassCard>
              <Text style={styles.msgTime}>09:41 AM</Text>
            </View>
          </View>

          <View style={styles.incomingMsg}>
            <View style={styles.msgAvatar} />
            <View style={styles.msgContent}>
              <Text style={styles.senderName}>Jordan Lee</Text>
              <GlassCard style={styles.msgBubble}>
                <Text style={styles.msgText}>
                  No worries! Accountability is what matters. Checking your log now. The progress on those translucent layers is looking sharp.
                </Text>
              </GlassCard>
              <Text style={styles.msgTime}>09:43 AM</Text>
            </View>
          </View>

          <View style={styles.outgoingMsg}>
            <View style={styles.outgoingContent}>
              <Text style={styles.senderNameYou}>You</Text>
              <GlassCard style={styles.msgBubbleYou}>
                <Text style={styles.msgTextYou}>
                  Thanks guys. Liquid Glass aesthetic is finally coming together! On to the next goal! 🚀
                </Text>
              </GlassCard>
              <View style={styles.msgTimeCont}>
                <Text style={styles.msgTime}>09:45 AM</Text>
                <CustomIcon name="done-all" size={12} color={Colors.primaryBlue} />
              </View>
            </View>
            <View style={styles.msgAvatar} />
          </View>

          <View style={styles.reactionsCont}>
            <GlassCard style={styles.reactionChip}>
              <Text style={styles.reactionText}>🔥 4</Text>
            </GlassCard>
            <GlassCard style={styles.reactionChip}>
              <Text style={styles.reactionText}>💎 2</Text>
            </GlassCard>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <View style={styles.inputArea}>
            <GlassCard style={styles.inputCont}>
              <TouchableOpacity style={styles.plusBtn}>
                <CustomIcon name="add" size={24} color={Colors.slate500} />
              </TouchableOpacity>
              <TextInput
                placeholder="Share your log..."
                placeholderTextColor={Colors.slate500 + '80'}
                style={styles.input}
              />
              <TouchableOpacity style={styles.sendBtn}>
                <CustomIcon name="send" size={20} color="#fff" />
              </TouchableOpacity>
            </GlassCard>

            <GlassCard style={styles.bottomNavStrip}>
               <CustomIcon name="chat-bubble" size={24} color={Colors.primaryBlue} />
               <CustomIcon name="group" size={24} color={Colors.slate500} />
               <View style={styles.centerFab}>
                  <CustomIcon name="history-edu" size={20} color={Colors.primaryBlue} />
               </View>
               <CustomIcon name="analytics" size={24} color={Colors.slate500} />
               <CustomIcon name="settings" size={24} color={Colors.slate500} />
            </GlassCard>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.4)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  activeCont: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.emerald500,
  },
  activeText: {
    fontSize: 10,
    color: Colors.slate500,
    fontWeight: '500',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerAvatars: {
    flexDirection: 'row',
  },
  avatarMini: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.slate300,
    borderWidth: 2,
    borderColor: '#fff',
  },
  chatFeed: {
    padding: 16,
  },
  dateDivider: {
    alignItems: 'center',
    marginVertical: 20,
  },
  dateBadge: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 20,
  },
  dateText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.slate500,
    letterSpacing: 1,
  },
  incomingMsg: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 20,
    maxWidth: '85%',
  },
  msgAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.slate300,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#fff',
  },
  msgContent: {
    flex: 1,
  },
  senderName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.slate500,
    marginLeft: 10,
    marginBottom: 4,
  },
  msgBubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomLeftRadius: 0,
  },
  msgText: {
    fontSize: 15,
    color: Colors.textLight,
    lineHeight: 22,
  },
  msgTime: {
    fontSize: 10,
    color: Colors.slate400,
    marginTop: 4,
    marginLeft: 10,
  },
  outgoingMsg: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    alignSelf: 'flex-end',
    marginBottom: 20,
    maxWidth: '85%',
  },
  outgoingContent: {
    flex: 1,
    alignItems: 'flex-end',
    marginRight: 10,
  },
  senderNameYou: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.primaryBlue,
    marginRight: 10,
    marginBottom: 4,
  },
  msgBubbleYou: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomRightRadius: 0,
    backgroundColor: Colors.primaryBlue + '20',
    borderColor: Colors.primaryBlue + '30',
  },
  msgTextYou: {
    fontSize: 15,
    color: Colors.textLight,
    lineHeight: 22,
  },
  msgTimeCont: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginRight: 10,
    marginTop: 4,
  },
  reactionsCont: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    marginRight: 50,
    marginTop: -30,
    gap: 8,
  },
  reactionChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15,
    transform: [{ scale: 0.9 }],
  },
  reactionText: {
    fontSize: 13,
  },
  inputArea: {
    padding: 16,
    backgroundColor: 'transparent',
  },
  inputCont: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
    borderRadius: 30,
  },
  plusBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 15,
    color: Colors.textLight,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primaryBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  bottomNavStrip: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 56,
    borderRadius: 28,
    marginTop: 15,
    paddingHorizontal: 10,
  },
  centerFab: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryBlue + '10',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CircleChat;

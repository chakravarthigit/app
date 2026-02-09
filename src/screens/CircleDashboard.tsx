import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Colors } from '../theme';
import { GlassCard, LiquidBackground, CustomIcon } from '../components';

const CircleDashboard: React.FC = () => {
  return (
    <View style={styles.container}>
      <LiquidBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.backBtn}>
              <CustomIcon name="arrow-back" size={24} color={Colors.slate700} />
            </TouchableOpacity>
            <View style={styles.headerTitleCont}>
              <Text style={styles.headerTitle}>Productivity Squad</Text>
              <Text style={styles.headerStatus}>ACTIVE NOW</Text>
            </View>
            <TouchableOpacity style={styles.backBtn}>
              <CustomIcon name="more-horiz" size={24} color={Colors.slate700} />
            </TouchableOpacity>
          </View>
          <View style={styles.memberAvatars}>
            {[1, 2, 3, 4].map((i) => (
              <View key={i} style={[styles.avatarMini, { marginLeft: i > 1 ? -12 : 0 }]} />
            ))}
            <View style={[styles.avatarMini, styles.avatarCount, { marginLeft: -12 }]}>
              <Text style={styles.avatarCountText}>+12</Text>
            </View>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <GlassCard style={styles.goalCard}>
            <View style={styles.goalHeader}>
              <View>
                <Text style={styles.goalTag}>GROUP GOAL • DAY 12</Text>
                <Text style={styles.goalTitle}>4 Hours of Deep Work</Text>
              </View>
              <View style={styles.goalIconCont}>
                <CustomIcon name="target" type="community" size={20} color={Colors.primary} />
              </View>
            </View>
            <View style={styles.progressSection}>
              <View style={styles.progressInfo}>
                <Text style={styles.progressLabel}>Squad Progress</Text>
                <Text style={styles.progressValue}>68%</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '68%' }]} />
              </View>
            </View>
            <View style={styles.goalActions}>
              <TouchableOpacity style={styles.checkInBtn}>
                <Text style={styles.checkInText}>Check-in Goal</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.shareBtn}>
                <CustomIcon name="share" size={20} color={Colors.slate500} />
              </TouchableOpacity>
            </View>
          </GlassCard>

          <View style={styles.feedHeaderRow}>
            <Text style={styles.sectionTitle}>Activity Feed</Text>
            <Text style={styles.liveUpdate}>Live Updates</Text>
          </View>

          <View style={styles.feedList}>
            <GlassCard style={styles.feedItem}>
              <View style={styles.feedAvatarCont}>
                <View style={styles.feedAvatar} />
                <View style={styles.onlineStatus} />
              </View>
              <View style={styles.feedBody}>
                <View style={styles.feedTop}>
                  <View>
                    <Text style={styles.feedName}>Alex Rivera</Text>
                    <Text style={styles.feedTime}>2 hours ago</Text>
                  </View>
                  <View style={styles.streakBadge}>
                    <CustomIcon name="local-fire-department" size={14} color={Colors.primary} />
                    <Text style={styles.streakText}>5 DAY STREAK</Text>
                  </View>
                </View>
                <Text style={styles.feedText}>
                  Completed a 2-hour deep work session on the mobile dashboard. Feeling productive! 🚀
                </Text>
                <View style={styles.feedActions}>
                  <View style={styles.actionItem}>
                    <CustomIcon name="favorite-border" size={16} color={Colors.slate400} />
                    <Text style={styles.actionText}>12</Text>
                  </View>
                  <View style={styles.actionItem}>
                    <CustomIcon name="chat-bubble-outline" size={16} color={Colors.slate400} />
                    <Text style={styles.actionText}>4</Text>
                  </View>
                </View>
              </View>
            </GlassCard>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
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
    paddingVertical: 15,
    backgroundColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleCont: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerStatus: {
    fontSize: 10,
    color: Colors.primary,
    fontWeight: 'bold',
    marginTop: 2,
  },
  memberAvatars: {
    flexDirection: 'row',
    marginTop: 15,
  },
  avatarMini: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.slate300,
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarCount: {
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
  },
  goalCard: {
    padding: 24,
    marginBottom: 25,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  goalTag: {
    fontSize: 11,
    fontWeight: 'bold',
    color: Colors.primary,
    letterSpacing: 1,
  },
  goalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },
  goalIconCont: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.primary + '20',
  },
  progressSection: {
    marginTop: 20,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 13,
    color: Colors.slate500,
  },
  progressValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  progressBarBg: {
    height: 12,
    backgroundColor: Colors.slate100,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 6,
  },
  goalActions: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },
  checkInBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  checkInText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  shareBtn: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: Colors.slate100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  liveUpdate: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.slate400,
  },
  feedList: {
    gap: 15,
  },
  feedItem: {
    flexDirection: 'row',
    padding: 16,
  },
  feedAvatarCont: {
    position: 'relative',
    marginRight: 12,
  },
  feedAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.slate300,
  },
  onlineStatus: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.emerald500,
    borderWidth: 2,
    borderColor: '#fff',
  },
  feedBody: {
    flex: 1,
  },
  feedTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  feedName: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  feedTime: {
    fontSize: 12,
    color: Colors.slate500,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary + '10',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  streakText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  feedText: {
    fontSize: 14,
    color: Colors.slate700,
    marginTop: 8,
    lineHeight: 20,
  },
  feedActions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 15,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 12,
    color: Colors.slate400,
  },
});

export default CircleDashboard;

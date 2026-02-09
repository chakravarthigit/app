import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { Colors } from '../theme';
import { GlassCard, LiquidBackground, CustomIcon } from '../components';

const Profile: React.FC = () => {
  return (
    <View style={styles.container}>
      <LiquidBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn}>
            <CustomIcon name="arrow-back-ios" size={20} color={Colors.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
          <TouchableOpacity style={styles.headerBtn}>
            <View style={styles.shareBtnCont}>
              <CustomIcon name="share" size={20} color={Colors.textLight} />
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarCont}>
              <View style={styles.avatarGlow}>
                <Image
                  source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJCSU-TgAFuG9sWcofPEAv4v4hHvT580MHEmtXZutLASNOD0AnobFNWDdAfvvS7G5BeCX1rYLDp_KcufLRtEXg7XP0UmBktjvr0tcRW4gduEgpfqQToaQu5HfvyEN-P4EYZakBr-E2HtiZmXArH3PByrcKNUsngGMsZkfOld7bEwXwM1MdNqrF8msjspmpfn5ctHeoIZARE_7BAxr87bXWoDVQX0bfxA-JMmlx8eMfMRWpwjwqMIOt1qR931zuw4ITmOeVT86x3O4' }}
                  style={styles.avatar}
                />
              </View>
              <View style={styles.onlineStatus} />
            </View>
            <Text style={styles.userName}>Alex Thompson</Text>
            <Text style={styles.userRole}>Consistency Enthusiast</Text>
            <Text style={styles.userMeta}>San Francisco, CA • Joined Oct 2023</Text>
          </View>

          <View style={styles.statsGrid}>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>DAY STREAK</Text>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={[styles.statValue, { color: Colors.textLight }]}>4</Text>
              <Text style={styles.statLabel}>FAILS</Text>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>92%</Text>
              <Text style={styles.statLabel}>RELIABILITY</Text>
            </GlassCard>
          </View>

          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>ACCOUNTABILITY</Text>
            <GlassCard style={styles.settingsGroup}>
              <TouchableOpacity style={styles.settingsItem}>
                <View style={[styles.itemIconCont, { backgroundColor: Colors.primary + '15' }]}>
                  <CustomIcon name="group" size={20} color={Colors.primary} />
                </View>
                <View style={styles.itemContent}>
                  <Text style={styles.itemTitle}>Partners</Text>
                  <Text style={styles.itemSub}>Manage 3 active partners</Text>
                </View>
                <CustomIcon name="chevron-right" size={20} color={Colors.slate400} />
              </TouchableOpacity>
              <View style={styles.separator} />
              <TouchableOpacity style={styles.settingsItem}>
                <View style={[styles.itemIconCont, { backgroundColor: Colors.primary + '15' }]}>
                  <CustomIcon name="shield" size={20} color={Colors.primary} />
                </View>
                <View style={styles.itemContent}>
                  <Text style={styles.itemTitle}>Sync Integrity</Text>
                  <Text style={styles.itemSub}>Verified 88% of tasks</Text>
                </View>
                <CustomIcon name="chevron-right" size={20} color={Colors.slate400} />
              </TouchableOpacity>
            </GlassCard>
          </View>

          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>PREFERENCES</Text>
            <GlassCard style={styles.settingsGroup}>
              <TouchableOpacity style={styles.settingsItem}>
                <View style={[styles.itemIconCont, { backgroundColor: Colors.primary + '15' }]}>
                  <CustomIcon name="notifications" size={20} color={Colors.primary} />
                </View>
                <View style={styles.itemContent}>
                  <Text style={styles.itemTitle}>Notifications</Text>
                </View>
                <CustomIcon name="chevron-right" size={20} color={Colors.slate400} />
              </TouchableOpacity>
              <View style={styles.separator} />
              <TouchableOpacity style={styles.settingsItem}>
                <View style={[styles.itemIconCont, { backgroundColor: Colors.primary + '15' }]}>
                  <CustomIcon name="palette" size={20} color={Colors.primary} />
                </View>
                <View style={styles.itemContent}>
                  <Text style={styles.itemTitle}>Display & Theme</Text>
                </View>
                <View style={styles.itemRightCont}>
                   <Text style={styles.rightValue}>Light</Text>
                   <CustomIcon name="chevron-right" size={20} color={Colors.slate400} />
                </View>
              </TouchableOpacity>
            </GlassCard>
          </View>

          <TouchableOpacity style={styles.logoutBtn}>
             <CustomIcon name="logout" size={20} color={Colors.slate500} />
             <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>

          <Text style={styles.versionText}>FAILSYNC V2.4.0 (LIQUID GLASS)</Text>

          <View style={{ height: 120 }} />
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  shareBtnCont: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 20,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  avatarCont: {
    position: 'relative',
    marginBottom: 20,
  },
  avatarGlow: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#fff',
  },
  onlineStatus: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4ade80',
    borderWidth: 4,
    borderColor: '#fff',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  userRole: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '500',
    marginTop: 4,
  },
  userMeta: {
    fontSize: 13,
    color: Colors.slate500,
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 25,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.slate500,
    marginTop: 4,
    letterSpacing: 1,
  },
  settingsSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: Colors.slate500,
    letterSpacing: 2,
    marginLeft: 8,
    marginBottom: 10,
  },
  settingsGroup: {
    borderRadius: 16,
    overflow: 'hidden',
    padding: 0,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  itemIconCont: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textLight,
  },
  itemSub: {
    fontSize: 12,
    color: Colors.slate500,
    marginTop: 2,
  },
  itemRightCont: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rightValue: {
    fontSize: 12,
    color: Colors.slate500,
    fontWeight: '500',
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginLeft: 70,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.05)',
    gap: 10,
    marginTop: 10,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Colors.slate700,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 10,
    color: Colors.slate400,
    fontWeight: 'bold',
    marginTop: 30,
    letterSpacing: 2,
  },
});

export default Profile;

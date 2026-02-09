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
import LinearGradient from 'react-native-linear-gradient';
import { Svg, Circle } from 'react-native-svg';

const Dashboard: React.FC = () => {
  return (
    <View style={styles.container}>
      <LiquidBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9tcgRrXXoXrOF531NY5sP4jcToq93I_CgS74MT3OF4olxA-T7t79xRyIg4HSjvh03QTZUbH73uJm-XGQciNF6ko43FCXN59cn6DMU9aQ3LZU7TsP66y5DaoGQ3rOyVg-1YxpeMV33TXiPL24j5Cf-OfVhS1OjqnrO3YVZXUhAIzI-NIayb1x_ZhFohUWpC_NPgm6FzJ-bJaUwzgUGULAKkZpNdhySsiFA7xh9xaP0_hJvOswTDzpyctWCB1RmWnTjlrFLw8JAGXA' }}
            style={styles.profilePic}
          />
          <View style={styles.headerTitleContainer}>
            <Text style={styles.subTitle}>FAILSYNC</Text>
            <Text style={styles.title}>Liquid Glass</Text>
          </View>
          <TouchableOpacity style={styles.notificationBtn}>
            <CustomIcon name="notifications" size={22} color={Colors.primary} />
            <View style={styles.dot} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.greetingSection}>
            <Text style={styles.greetingText}>Morning, Alex</Text>
            <View style={styles.chipsContainer}>
              <View style={[styles.chip, { backgroundColor: Colors.primary + '20', borderColor: Colors.primary + '30' }]}>
                <CustomIcon name="local-fire-department" size={14} color={Colors.primary} />
                <Text style={[styles.chipText, { color: Colors.primary }]}>15 DAY STREAK</Text>
              </View>
              <View style={[styles.chip, { backgroundColor: Colors.emerald500 + '10', borderColor: Colors.emerald500 + '20' }]}>
                <Text style={[styles.chipText, { color: Colors.emerald500 }]}>SCORE: 92</Text>
              </View>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statLabel}>SUCCESS RATE</Text>
              <Text style={styles.statValue}>88%</Text>
              <View style={styles.trendContainer}>
                <CustomIcon name="trending-up" size={14} color={Colors.emerald500} />
                <Text style={styles.trendText}>+5.2%</Text>
              </View>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statLabel}>TOTAL FAILS</Text>
              <Text style={styles.statValue}>12</Text>
              <View style={styles.trendContainer}>
                <CustomIcon name="remove-circle-outline" size={14} color={Colors.slate400} />
                <Text style={[styles.trendText, { color: Colors.slate400 }]}>On track</Text>
              </View>
            </GlassCard>
          </View>

          <GlassCard style={styles.chartCard}>
            <View style={styles.chartHeader}>
              <Text style={styles.chartTitle}>Weekly Commitment</Text>
              <CustomIcon name="more-horiz" size={20} color={Colors.slate400} />
            </View>
            <View style={styles.barChart}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                <View key={day} style={styles.barContainer}>
                  <View style={styles.barBackground}>
                    <View style={[styles.barFill, { height: (index + 1) * 10 + 20, backgroundColor: index === 5 ? Colors.primary + '20' : Colors.primary }]} />
                  </View>
                  <Text style={[styles.barLabel, index === 5 && { color: Colors.primary }]}>{day}</Text>
                </View>
              ))}
            </View>
          </GlassCard>

          <View style={styles.feedSection}>
            <Text style={styles.sectionTitle}>Accountability Feed</Text>
            <GlassCard style={styles.feedItem}>
              <View style={styles.feedIconContainer}>
                <CustomIcon name="check-circle" size={24} color={Colors.emerald500} />
              </View>
              <View style={styles.feedContent}>
                <View style={styles.feedHeader}>
                  <Text style={styles.feedTitle}>Deep Focus Session</Text>
                  <Text style={styles.feedTime}>2h ago</Text>
                </View>
                <Text style={styles.feedText}>Completed 3 hours of focused UI design work without distractions.</Text>
              </View>
            </GlassCard>
          </View>

          <LinearGradient colors={[Colors.primary, '#5cd1f7']} style={styles.goalCard}>
            <View style={styles.goalInfo}>
              <Text style={styles.goalTitle}>Daily Goal</Text>
              <Text style={styles.goalSub}>You're 12 mins away from your focus goal!</Text>
              <TouchableOpacity style={styles.goalBtn}>
                <Text style={styles.goalBtnText}>KEEP GOING</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.progressRing}>
              <Svg height="80" width="80" viewBox="0 0 80 80">
                <Circle
                  cx="40"
                  cy="40"
                  r="34"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="8"
                  fill="transparent"
                />
                <Circle
                  cx="40"
                  cy="40"
                  r="34"
                  stroke="#fff"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 34}`}
                  strokeDashoffset={`${2 * Math.PI * 34 * (1 - 0.8)}`}
                  strokeLinecap="round"
                  transform="rotate(-90 40 40)"
                />
              </Svg>
              <Text style={styles.progressText}>80%</Text>
            </View>
          </LinearGradient>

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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.primary + '40',
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  subTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.slate400,
    letterSpacing: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  notificationBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  dot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'red',
    borderWidth: 1,
    borderColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  greetingSection: {
    paddingTop: 30,
    paddingBottom: 20,
  },
  greetingText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  chipsContainer: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 15,
    paddingVertical: 15,
  },
  statCard: {
    flex: 1,
    padding: 20,
    height: 140,
    justifyContent: 'space-between',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.slate500,
    letterSpacing: 1,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.emerald500,
    marginLeft: 4,
  },
  chartCard: {
    padding: 20,
    marginVertical: 15,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.slate500,
  },
  barChart: {
    flexDirection: 'row',
    height: 120,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barBackground: {
    width: '60%',
    height: 100,
    backgroundColor: Colors.primary + '10',
    borderRadius: 10,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 10,
  },
  barLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.slate400,
    marginTop: 8,
  },
  feedSection: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  feedItem: {
    flexDirection: 'row',
    padding: 15,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  feedIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.emerald500 + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  feedContent: {
    flex: 1,
  },
  feedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  feedTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  feedTime: {
    fontSize: 10,
    color: Colors.slate400,
  },
  feedText: {
    fontSize: 12,
    color: Colors.slate500,
    marginTop: 4,
  },
  goalCard: {
    flexDirection: 'row',
    padding: 24,
    borderRadius: 20,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  goalInfo: {
    flex: 1,
  },
  goalTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  goalSub: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginTop: 4,
  },
  goalBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 15,
    alignSelf: 'flex-start',
  },
  goalBtnText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    position: 'absolute',
  },
});

export default Dashboard;

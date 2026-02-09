import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  Image,
} from 'react-native';
import { Colors } from '../theme';
import { GlassCard, LiquidBackground, CustomIcon } from '../components';

const CirclesDiscovery: React.FC = () => {
  return (
    <View style={styles.container}>
      <LiquidBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={styles.topRow}>
            <View style={styles.titleContainer}>
              <View style={styles.logoIcon}>
                <CustomIcon name="hub" size={20} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.title}>Circles</Text>
                <Text style={styles.subTitle}>FailSync Community</Text>
              </View>
            </View>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.iconBtn}>
                <CustomIcon name="notifications" size={24} color={Colors.slate500} />
              </TouchableOpacity>
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjfALfBY73nBqmLHrLAEtkE641R8S_4Drna941mSgQ5VP5dDeeh6ftXtkH_IKuMX4LHVfMdI5tcLgcAxJOKrPB7Bn7Vzee1v2WCHkaZZtteplPqp_bEuoAolTv__cuWHzB4KPTIZLLJhTgujV_Qu4rMrcGNK74oJhOPnSzg0Mc0bRrw4Mts_G_wVlA6Pv4OM_ApeflCyUo6a0M1o-475CwbjxYICivFwuzK1eDv1FnDs-N0pJyBe-DP4DKxmHRQdv-JyEOj1RsL-g' }}
                style={styles.avatar}
              />
            </View>
          </View>

          <View style={styles.searchContainer}>
            <CustomIcon name="search" size={20} color={Colors.slate400} style={styles.searchIcon} />
            <TextInput
              placeholder="Search by industry or interest"
              placeholderTextColor={Colors.slate400}
              style={styles.searchInput}
            />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll} contentContainerStyle={styles.filtersContent}>
            <TouchableOpacity style={[styles.filterChip, styles.activeFilter]}>
              <Text style={styles.activeFilterText}>Explore All</Text>
            </TouchableOpacity>
            {['Productivity', 'Founders', 'Creative'].map(filter => (
              <TouchableOpacity key={filter} style={styles.filterChip}>
                <Text style={styles.filterText}>{filter}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Recommended for You</Text>

          <GlassCard style={styles.featuredCard}>
            <ImageBackground
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDV8fPQXVWOwBm5dWBMn_7ra_dJePhURphOnGKXEfdtHpsWZtAWeAO0ajt2oRW2IkoFSTOyVylQ86EV0usMXAuErShtA7aXU_k8ieiuNMRN5UrZojzfX6-CzygFIhQdvWNyLOb2sxdHg6K9bYhsg3FD0lo04X2VtQJvUhP5CGNs5zK_TmRVAt6bXUA_OdjG1gl1eomeBB5VHlFTs__XgeFddR5meWCbxkfwQPZsebnlchokZca7CJShWkSJyabXk-Vt6PrXdVhvIlA' }}
              style={styles.featuredImg}
            >
              <View style={styles.featuredBadge}>
                <Text style={styles.featuredBadgeText}>FEATURED</Text>
              </View>
            </ImageBackground>
            <View style={styles.featuredInfo}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.categoryText}>ENTREPRENEURSHIP</Text>
                  <Text style={styles.cardTitle}>SaaS Founders UK</Text>
                </View>
                <View style={styles.memberAvatars}>
                  <View style={styles.avatarMini} />
                  <View style={[styles.avatarMini, { marginLeft: -8 }]} />
                  <View style={[styles.avatarMini, styles.avatarCount, { marginLeft: -8 }]}>
                    <Text style={styles.avatarCountText}>+12</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.cardDesc} numberOfLines={2}>
                Weekly accountability for early-stage B2B founders building in public. Shared goals and failure analysis.
              </Text>
              <View style={styles.cardFooter}>
                <View style={styles.memberStats}>
                  <View style={styles.onlineDot} />
                  <Text style={styles.statsText}>1.2k members • 8 active</Text>
                </View>
                <TouchableOpacity style={styles.joinBtn}>
                  <Text style={styles.joinBtnText}>Join Circle</Text>
                </TouchableOpacity>
              </View>
            </View>
          </GlassCard>

          <GlassCard style={styles.listCard}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkkvsLiMiCR3KJ74i79xX60Fg5kdGAnrcWv4RsMuYnGjzmfwSJgwCpdTcluUtbI-jPT89Wlh41_WPMiTiTG_3DZJFj-s4Ns5fbDJ6D3JcTqqvsIYQt1A33-NJz6oX_GAQrdFOeQsEpaYT6J63-m3Edj2IV_Khtd4ADwOYMzfur3kxgv_Nx8Qrbkpcl0Q3nKh4CbO_nxbt93JWfeEQIk3x9tGjn2e5c8JHQU0RE80prVovRQWTHtlGIRrfWXEZA1G2jFz_Sv902XYY' }}
              style={styles.listImg}
            />
            <View style={styles.listInfo}>
              <Text style={styles.categoryText}>WELLNESS</Text>
              <Text style={styles.listTitle}>5AM Club Runners</Text>
              <Text style={styles.listSub} numberOfLines={1}>High-performance morning routines and tracking.</Text>
              <Text style={styles.statsText}>840 members</Text>
            </View>
            <TouchableOpacity style={styles.joinBtnSmall}>
              <Text style={styles.joinBtnSmallText}>Join</Text>
            </TouchableOpacity>
          </GlassCard>

          <View style={styles.trendingSection}>
            <Text style={styles.sectionTitle}>Trending Tags</Text>
            <View style={styles.tagsContainer}>
              {['#BuildInPublic', '#NoCode', '#MentalHealth', '#SaaS', '#Fitness'].map(tag => (
                <GlassCard key={tag} style={styles.tagCard}>
                  <Text style={styles.tagText}>{tag}</Text>
                </GlassCard>
              ))}
            </View>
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
    paddingTop: 10,
    paddingBottom: 5,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 15,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  subTitle: {
    fontSize: 10,
    color: Colors.slate500,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.primary + '40',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginHorizontal: 16,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 45,
    fontSize: 14,
  },
  filtersScroll: {
    marginTop: 15,
  },
  filtersContent: {
    paddingHorizontal: 16,
    gap: 10,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  activeFilter: {
    backgroundColor: Colors.primary,
  },
  activeFilterText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  filterText: {
    color: Colors.slate700,
    fontWeight: '500',
    fontSize: 13,
  },
  scrollContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 15,
  },
  featuredCard: {
    overflow: 'hidden',
    marginBottom: 20,
  },
  featuredImg: {
    height: 150,
    width: '100%',
  },
  featuredBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  featuredBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  featuredInfo: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.primary,
    letterSpacing: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  memberAvatars: {
    flexDirection: 'row',
  },
  avatarMini: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.slate300,
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarCount: {
    backgroundColor: Colors.slate200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCountText: {
    fontSize: 8,
    fontWeight: 'bold',
  },
  cardDesc: {
    fontSize: 14,
    color: Colors.slate500,
    lineHeight: 20,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  memberStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.emerald500,
    marginRight: 6,
  },
  statsText: {
    fontSize: 12,
    color: Colors.slate500,
  },
  joinBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  joinBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  listCard: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
    marginBottom: 15,
  },
  listImg: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  listInfo: {
    flex: 1,
    marginLeft: 15,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  listSub: {
    fontSize: 12,
    color: Colors.slate500,
    marginTop: 2,
  },
  joinBtnSmall: {
    backgroundColor: Colors.primary + '10',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.primary + '20',
  },
  joinBtnSmallText: {
    color: Colors.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },
  trendingSection: {
    marginTop: 10,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tagCard: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.slate700,
  },
});

export default CirclesDiscovery;

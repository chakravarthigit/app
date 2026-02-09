import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  Image,
} from 'react-native';
import { Colors } from '../theme';
import { GlassCard, CustomIcon } from '../components';

const CreatePost: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.backdrop} />
      <SafeAreaView style={styles.safeArea}>
        <View style={{ flex: 1 }} />
        <GlassCard style={styles.sheet}>
          <View style={styles.handleContainer}>
            <View style={styles.handle} />
          </View>

          <View style={styles.header}>
            <TouchableOpacity>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Create Post</Text>
            <TouchableOpacity style={styles.postBtn}>
              <Text style={styles.postBtnText}>Post</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content}>
            <View style={styles.userInfo}>
              <View style={styles.avatarCont}>
                <Image
                  source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3RFm0QC3ozoi1LWuB2ivDltHeT72lz6nbV8ESpy6tWOyz2O8J1Bi61dwfwqycwPedWK4_xTT2KThFXos46nSN05CKDTAyucRkDkDi91glbaVftd2SCVzYlwmvq3fXWXXOwkw2GKURVKRi9YXEXMXhMA8aTCbfkJ8eyo7zbv4GXHnvwTzSm4mElwdWjW6jtkCDuqhsMT2zg6HhwayEz-VqXGhD_qZecrLhto118SIFStForcc-RE5t1ruqKLKSYj-CpoVi0_otP1M' }}
                  style={styles.avatar}
                />
              </View>
              <View>
                <Text style={styles.userName}>Alex Rivers</Text>
                <View style={styles.groupBadge}>
                  <CustomIcon name="group" size={14} color={Colors.slate500} />
                  <Text style={styles.groupText}>Product Design Group</Text>
                  <CustomIcon name="expand-more" size={14} color={Colors.slate500} />
                </View>
              </View>
            </View>

            <TextInput
              style={styles.input}
              placeholder="What's your progress today?"
              placeholderTextColor={Colors.slate400}
              multiline
              autoFocus
            />

            <TouchableOpacity style={styles.mediaPlaceholder}>
              <View style={styles.mediaIconCont}>
                <CustomIcon name="add-photo-alternate" size={32} color={Colors.primary} />
              </View>
              <Text style={styles.mediaText}>Add accountability proof (photo/video)</Text>
            </TouchableOpacity>

            <View style={styles.actionBar}>
              <View style={styles.actionButtons}>
                {['image', 'checklist', 'description', 'more-horiz'].map(icon => (
                  <TouchableOpacity key={icon} style={styles.actionBtn}>
                    <CustomIcon name={icon} size={20} color={Colors.primary} />
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.privacyBtn}>
                <CustomIcon name="public" size={16} color={Colors.slate500} />
                <Text style={styles.privacyText}>Public</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
          <View style={{ height: 40 }} />
        </GlassCard>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  safeArea: {
    flex: 1,
  },
  sheet: {
    backgroundColor: Colors.glassWhite,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    flex: 0,
    maxHeight: '90%',
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  handle: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  cancelText: {
    fontSize: 16,
    color: Colors.slate500,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  postBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  postBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  content: {
    padding: 24,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  avatarCont: {
    padding: 2,
    borderWidth: 2,
    borderColor: Colors.primary + '40',
    borderRadius: 24,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  groupBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary + '10',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
    gap: 4,
  },
  groupText: {
    fontSize: 12,
    color: Colors.slate500,
    fontWeight: '600',
  },
  input: {
    fontSize: 20,
    color: Colors.textLight,
    minHeight: 150,
    textAlignVertical: 'top',
  },
  mediaPlaceholder: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: Colors.primary + '05',
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 24,
    gap: 10,
  },
  mediaIconCont: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  mediaText: {
    fontSize: 13,
    color: Colors.slate500,
    fontWeight: '500',
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  privacyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.slate200,
    gap: 6,
  },
  privacyText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.slate500,
  },
});

export default CreatePost;

import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Alert,
  Text,
  TextInput,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { API } from '../services/api';
import UserCard from '../components/UserCard';
import {
  getFavourites,
  removeFavourite,
  saveFavourite,
} from '../utils/storage';
import { scale, verticalScale, moderateScale } from '../utils/scale';
import LoadingAnimation from '../components/Loading';
import { COLORS } from '../utils/colors';
import { FONTS } from '../utils/fonts';
import { useIsFocused } from '@react-navigation/native';
import GradientWrapper from '../components/GradientWrapper';

const AddressBookScreen: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const isFocussed = useIsFocused();

  useEffect(() => {
    if (isFocussed) {
      const getUsers = async () => {
        try {
          setLoading(true);
          const res = await API.getUsers();
          const favs = await getFavourites();
          const users = res[0].users.map((user: any) => ({
            ...user,
            isFavourite: favs.some((fav: any) => fav.id === user.id),
          }));

          setUsers(users);
        } catch (err) {
          console.log('err', err);
          Alert.alert('Error', 'Failed to fetch users');
        } finally {
          setLoading(false);
        }
      };
      getUsers();
    }
  }, [isFocussed]);

  const filtered = users.filter(u =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.toLowerCase()),
  );

  const handleFavourite = async (user: any) => {
    if (user.isFavourite) {
      await removeFavourite(user.id);
    } else {
      await saveFavourite(user);
    }
    const updated = await getFavourites();
    setUsers(
      users.map((u: any) => ({
        ...u,
        isFavourite: updated.some((fav: any) => fav.id === u.id),
      })),
    );
  };

  return (
    <GradientWrapper colors={[COLORS.Primary, COLORS.Theme, COLORS.OffWhite]}>
      <View style={styles.container}>
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>Address Book</Text>
          <Text style={styles.headerSubtitle}>
            {filtered.length} {filtered.length === 1 ? 'Contact' : 'Contacts'}
          </Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchIconContainer}>
            <LinearGradient
              colors={[COLORS.Primary, COLORS.Theme]}
              style={styles.searchIconGradient}
            >
              <Icon
                name="magnify"
                size={moderateScale(20)}
                color={COLORS.White}
              />
            </LinearGradient>
          </View>
          <TextInput
            style={styles.searchInput}
            placeholder="Search contacts..."
            placeholderTextColor={COLORS.TextGrey}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Icon
              name="close-circle"
              size={moderateScale(20)}
              color={COLORS.TextGrey}
              onPress={() => setSearch('')}
              style={styles.clearIcon}
            />
          )}
        </View>

        {/* Users List */}
        <FlatList
          data={filtered}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <UserCard user={item} onFavourite={() => handleFavourite(item)} />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            !loading ? (
              <View style={styles.emptyContainer}>
                <Icon
                  name="account-search"
                  size={moderateScale(80)}
                  color={COLORS.White}
                />
                <Text style={styles.emptyText}>No contacts found</Text>
              </View>
            ) : null
          }
        />
        {loading && <LoadingAnimation />}
      </View>
    </GradientWrapper>
  );
};

export default AddressBookScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerSection: {
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(20),
    paddingHorizontal: scale(20),
  },
  headerTitle: {
    fontSize: moderateScale(32),
    fontFamily: FONTS.Bold,
    color: COLORS.White,
    marginBottom: verticalScale(4),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  headerSubtitle: {
    fontSize: moderateScale(14),
    fontFamily: FONTS.Medium,
    color: COLORS.White,
    opacity: 0.9,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.White,
    marginHorizontal: scale(16),
    marginBottom: verticalScale(16),
    borderRadius: moderateScale(16),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    ...Platform.select({
      ios: {
        shadowColor: COLORS.Black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  searchIconContainer: {
    marginRight: scale(10),
  },
  searchIconGradient: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: moderateScale(15),
    fontFamily: FONTS.Medium,
    color: COLORS.Text,
    paddingVertical: verticalScale(8),
  },
  clearIcon: {
    padding: scale(4),
  },
  listContent: {
    paddingBottom: verticalScale(20),
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: verticalScale(60),
    paddingHorizontal: scale(40),
  },
  emptyText: {
    fontSize: moderateScale(20),
    fontFamily: FONTS.Bold,
    color: COLORS.White,
    marginTop: verticalScale(20),
    marginBottom: verticalScale(8),
  },
  emptySubtext: {
    fontSize: moderateScale(14),
    fontFamily: FONTS.Medium,
    color: COLORS.White,
    textAlign: 'center',
  },
});

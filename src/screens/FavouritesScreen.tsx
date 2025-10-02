import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import UserCard from '../components/UserCard';
import { getFavourites, removeFavourite } from '../utils/storage';
import { scale, verticalScale, moderateScale } from '../utils/scale';
import { FONTS } from '../utils/fonts';
import { useIsFocused } from '@react-navigation/native';
import GradientWrapper from '../components/GradientWrapper';
import { COLORS } from '../utils/colors';

const FavouritesScreen: React.FC = () => {
  const [favourites, setFavourites] = useState<any[]>([]);
  const isFocussed = useIsFocused();

  useEffect(() => {
    if (isFocussed) {
      const fetchFavourites = async () => {
        const favs = await getFavourites();
        const users = favs.map((fav: any) => ({
          ...fav,
          isFavourite: true,
        }));
        setFavourites(users);
      };
      fetchFavourites();
    }
  }, [isFocussed]);

  const handleRemove = async (userId: number) => {
    await removeFavourite(userId);
    const updated = await getFavourites();
    const users = updated.map((fav: any) => ({
      ...fav,
      isFavourite: true,
    }));
    setFavourites(users);
  };

  return (
    <GradientWrapper colors={[COLORS.Orange, COLORS.Pink, COLORS.OffWhite]}>
      <View style={styles.container}>
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>Favourites</Text>
          <Text style={styles.headerSubtitle}>
            {favourites.length}{' '}
            {favourites.length === 1 ? 'Favourite' : 'Favourites'}
          </Text>
        </View>

        {/* Favourites List */}
        {favourites.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Icon
              name="star-outline"
              size={moderateScale(100)}
              color={COLORS.White}
            />
            <Text style={styles.emptyText}>No Favourites Yet</Text>
            <Text style={styles.emptySubtext}>
              Start adding your favorite contacts from the address book
            </Text>
          </View>
        ) : (
          <FlatList
            data={favourites}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <UserCard user={item} onFavourite={() => handleRemove(item.id)} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </GradientWrapper>
  );
};

export default FavouritesScreen;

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
  listContent: {
    paddingBottom: verticalScale(20),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(40),
  },
  emptyText: {
    fontSize: moderateScale(24),
    fontFamily: FONTS.Bold,
    color: COLORS.White,
    marginTop: verticalScale(24),
    marginBottom: verticalScale(12),
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: moderateScale(15),
    fontFamily: FONTS.Medium,
    color: COLORS.White,
    textAlign: 'center',
    lineHeight: moderateScale(22),
  },
});

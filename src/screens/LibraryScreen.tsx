/**
 * Library Screen
 * Grid view of all RAW photos with filtering and selection
 */

import React, {useEffect} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Text,
  Dimensions,
} from 'react-native';
import {Thumbnail, Button} from '@components';
import {useLibraryStore} from '@store';
import {lightTheme, spacing, LAYOUT} from '@theme';
import {Asset} from '@types';

const {width} = Dimensions.get('window');
const numColumns = LAYOUT.gridColumns;
const itemSize = (width - spacing.sm * (numColumns + 1)) / numColumns;

export const LibraryScreen: React.FC<{navigation: any}> = ({navigation}) => {
  const {
    assets,
    selectedAssetIds,
    toggleSelection,
    clearSelection,
    getFilteredAssets,
    flaggedOnly,
    setFlaggedOnly,
    minRating,
    setMinRating,
  } = useLibraryStore();

  const filteredAssets = getFilteredAssets();

  const renderThumbnail = ({item}: {item: Asset}) => (
    <View style={styles.thumbnailContainer}>
      <Thumbnail
        asset={item}
        selected={selectedAssetIds.includes(item.id)}
        onPress={asset => {
          if (selectedAssetIds.length > 0) {
            toggleSelection(asset.id);
          } else {
            navigation.navigate('Editor', {assetId: asset.id});
          }
        }}
        onLongPress={asset => toggleSelection(asset.id)}
        size={itemSize}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Library</Text>
        <Text style={styles.count}>
          {filteredAssets.length} {filteredAssets.length === 1 ? 'photo' : 'photos'}
        </Text>
      </View>

      {/* Filter bar */}
      <View style={styles.filterBar}>
        <Button
          title={flaggedOnly ? 'Show All' : 'Flagged Only'}
          onPress={() => setFlaggedOnly(!flaggedOnly)}
          variant="outline"
          size="small"
        />
        <Button
          title={`★ ${minRating}+`}
          onPress={() => setMinRating(minRating < 5 ? minRating + 1 : 0)}
          variant="outline"
          size="small"
        />
      </View>

      {/* Selection toolbar */}
      {selectedAssetIds.length > 0 && (
        <View style={styles.selectionBar}>
          <Text style={styles.selectionCount}>{selectedAssetIds.length} selected</Text>
          <View style={styles.selectionActions}>
            <Button title="Batch Export" onPress={() => {}} size="small" />
            <Button title="Clear" onPress={clearSelection} variant="ghost" size="small" />
          </View>
        </View>
      )}

      {/* Grid */}
      <FlatList
        data={filteredAssets}
        renderItem={renderThumbnail}
        keyExtractor={item => item.id}
        numColumns={numColumns}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.colors.background,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  title: {
    ...lightTheme.typography.largeTitle,
    color: lightTheme.colors.text,
  },
  count: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.textSecondary,
    marginTop: spacing.xs,
  },
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  selectionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: lightTheme.colors.primary,
  },
  selectionCount: {
    ...lightTheme.typography.headline,
    color: '#FFFFFF',
  },
  selectionActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  grid: {
    padding: spacing.sm,
  },
  thumbnailContainer: {
    padding: spacing.xs,
  },
});

export default LibraryScreen;

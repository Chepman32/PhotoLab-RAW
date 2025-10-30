/**
 * AssetList Component
 * Grid list of photo assets with selection support
 */

import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {spacing} from '@theme';
import {Thumbnail} from '../photo/Thumbnail';

export interface Asset {
  id: string;
  uri: string;
  filename: string;
  rating?: number;
  flagged?: boolean;
  selected?: boolean;
}

interface AssetListProps {
  assets: Asset[];
  numColumns?: number;
  onAssetPress: (asset: Asset) => void;
  onAssetLongPress?: (asset: Asset) => void;
  selectionMode?: boolean;
}

export const AssetList: React.FC<AssetListProps> = ({
  assets,
  numColumns = 3,
  onAssetPress,
  onAssetLongPress,
  selectionMode = false,
}) => {
  const renderItem = ({item}: {item: Asset}) => (
    <View style={[styles.itemContainer, {width: `${100 / numColumns}%`}]}>
      <Thumbnail
        uri={item.uri}
        selected={selectionMode && item.selected}
        flagged={item.flagged}
        rating={item.rating}
        onPress={() => onAssetPress(item)}
        onLongPress={() => onAssetLongPress?.(item)}
      />
    </View>
  );

  return (
    <FlatList
      data={assets}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      numColumns={numColumns}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    padding: spacing.sm,
  },
  itemContainer: {
    padding: spacing.xs,
  },
});

export default AssetList;

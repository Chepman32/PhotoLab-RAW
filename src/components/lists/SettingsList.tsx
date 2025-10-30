/**
 * SettingsList Component
 * List of settings with various control types
 */

import React from 'react';
import {View, Text, Switch, Pressable, StyleSheet, ScrollView} from 'react-native';
import {lightTheme, spacing} from '@theme';

export type SettingType = 'toggle' | 'action' | 'navigation';

export interface SettingItem {
  id: string;
  label: string;
  description?: string;
  type: SettingType;
  value?: boolean | string | number;
  icon?: React.ReactNode;
  onPress?: () => void;
  onChange?: (value: boolean) => void;
}

interface SettingsListProps {
  sections: {
    title?: string;
    items: SettingItem[];
  }[];
}

export const SettingsList: React.FC<SettingsListProps> = ({sections}) => {
  const renderItem = (item: SettingItem) => {
    return (
      <Pressable
        key={item.id}
        style={styles.item}
        onPress={item.onPress}
        disabled={item.type === 'toggle'}
        accessibilityRole={item.type === 'toggle' ? 'switch' : 'button'}
        accessibilityLabel={item.label}
        accessibilityHint={item.description}>
        <View style={styles.itemLeft}>
          {item.icon && <View style={styles.icon}>{item.icon}</View>}
          <View style={styles.textContainer}>
            <Text style={styles.label}>{item.label}</Text>
            {item.description && (
              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>
            )}
          </View>
        </View>
        <View style={styles.itemRight}>
          {item.type === 'toggle' && (
            <Switch
              value={item.value as boolean}
              onValueChange={item.onChange}
              trackColor={{
                false: lightTheme.colors.border,
                true: lightTheme.colors.primary,
              }}
              thumbColor="#FFFFFF"
              accessibilityLabel={`Toggle ${item.label}`}
            />
          )}
          {item.type === 'navigation' && (
            <Text style={styles.chevron}>›</Text>
          )}
          {item.type === 'action' && typeof item.value === 'string' && (
            <Text style={styles.value}>{item.value}</Text>
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {sections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          {section.title && (
            <Text style={styles.sectionTitle}>{section.title}</Text>
          )}
          <View style={styles.sectionContent}>
            {section.items.map(renderItem)}
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionContent: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
    minHeight: 60,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: spacing.md,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
  },
  label: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.text,
    fontWeight: '400',
  },
  description: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.textSecondary,
    marginTop: spacing.xs,
  },
  itemRight: {
    marginLeft: spacing.md,
  },
  chevron: {
    ...lightTheme.typography.title2,
    color: lightTheme.colors.textDisabled,
  },
  value: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.textSecondary,
  },
});

export default SettingsList;

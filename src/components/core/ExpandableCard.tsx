/**
 * ExpandableCard Component
 * Card that expands/collapses with animation
 */

import React, {useState} from 'react';
import {Pressable, View, Text, StyleSheet, LayoutAnimation, Platform, UIManager} from 'react-native';
import {lightTheme, spacing, shadows} from '@theme';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface ExpandableCardProps {
  title: string;
  children: React.ReactNode;
  initialExpanded?: boolean;
  elevation?: 'small' | 'medium' | 'large';
  padding?: keyof typeof spacing;
  headerIcon?: React.ReactNode;
}

export const ExpandableCard: React.FC<ExpandableCardProps> = ({
  title,
  children,
  initialExpanded = false,
  elevation = 'small',
  padding = 'md',
  headerIcon,
}) => {
  const [expanded, setExpanded] = useState(initialExpanded);

  const toggleExpanded = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  return (
    <View style={[styles.container, shadows[elevation]]}>
      <Pressable
        style={[styles.header, {padding: spacing[padding]}]}
        onPress={toggleExpanded}
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityHint={expanded ? 'Double tap to collapse' : 'Double tap to expand'}
        accessibilityState={{expanded}}>
        {headerIcon}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.chevron}>{expanded ? '▼' : '▶'}</Text>
      </Pressable>
      {expanded && (
        <View style={[styles.content, {padding: spacing[padding]}]}>
          {children}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  title: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    flex: 1,
    marginLeft: spacing.sm,
  },
  chevron: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.textSecondary,
  },
  content: {
    borderTopWidth: 0,
  },
});

export default ExpandableCard;

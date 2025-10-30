/**
 * Modal Component
 * Full-screen modal with backdrop and animations
 */

import React from 'react';
import {Modal as RNModal, View, Text, StyleSheet, Pressable, ScrollView} from 'react-native';
import {lightTheme, spacing, shadows} from '@theme';
import {Button} from '../core/Button';

interface ModalProps {
  visible: boolean;
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
  primaryAction?: {
    label: string;
    onPress: () => void;
  };
  secondaryAction?: {
    label: string;
    onPress: () => void;
  };
  size?: 'small' | 'medium' | 'large';
}

export const Modal: React.FC<ModalProps> = ({
  visible,
  title,
  children,
  onClose,
  primaryAction,
  secondaryAction,
  size = 'medium',
}) => {
  const sizeStyles = {
    small: {width: '70%'},
    medium: {width: '85%'},
    large: {width: '95%'},
  };

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      accessibilityViewIsModal>
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={[styles.container, sizeStyles[size]]}>
          {title && (
            <View style={styles.header}>
              <Text style={styles.title}>{title}</Text>
              <Pressable
                style={styles.closeButton}
                onPress={onClose}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Close modal">
                <Text style={styles.closeText}>✕</Text>
              </Pressable>
            </View>
          )}
          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
          {(primaryAction || secondaryAction) && (
            <View style={styles.footer}>
              {secondaryAction && (
                <Button
                  title={secondaryAction.label}
                  onPress={secondaryAction.onPress}
                  variant="outline"
                  fullWidth
                />
              )}
              {primaryAction && (
                <Button
                  title={primaryAction.label}
                  onPress={primaryAction.onPress}
                  variant="primary"
                  fullWidth
                />
              )}
            </View>
          )}
        </View>
      </View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: lightTheme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 16,
    maxHeight: '80%',
    ...shadows.large,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  title: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    fontWeight: '700',
    flex: 1,
  },
  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: lightTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.md,
  },
  closeText: {
    fontSize: 16,
    color: lightTheme.colors.textSecondary,
    fontWeight: '600',
  },
  content: {
    maxHeight: '70%',
  },
  contentContainer: {
    padding: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: lightTheme.colors.divider,
  },
});

export default Modal;

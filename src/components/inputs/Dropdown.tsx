/**
 * Dropdown Component
 * Select dropdown with options list
 */

import React, {useState} from 'react';
import {View, Text, StyleSheet, Pressable, Modal, FlatList, ScrollView} from 'react-native';
import {lightTheme, spacing, shadows} from '@theme';

export interface DropdownOption {
  label: string;
  value: string | number;
}

interface DropdownProps {
  label?: string;
  value: string | number;
  options: DropdownOption[];
  onChange: (value: string | number) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const Dropdown: React.FC<DropdownProps> = ({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select...',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(opt => opt.value === value);

  const handleSelect = (optionValue: string | number) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Pressable
        style={[styles.trigger, disabled && styles.triggerDisabled]}
        onPress={() => !disabled && setIsOpen(true)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={label || 'Dropdown'}
        accessibilityHint="Opens dropdown menu">
        <Text style={[styles.triggerText, !selectedOption && styles.placeholderText]}>
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <Text style={styles.arrow}>▼</Text>
      </Pressable>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)}>
          <View style={styles.menuContainer}>
            <ScrollView style={styles.menu} bounces={false}>
              {options.map((option) => (
                <Pressable
                  key={option.value}
                  style={[
                    styles.option,
                    option.value === value && styles.optionSelected,
                  ]}
                  onPress={() => handleSelect(option.value)}
                  accessibilityRole="menuitem"
                  accessibilityLabel={option.label}>
                  <Text style={[
                    styles.optionText,
                    option.value === value && styles.optionTextSelected,
                  ]}>
                    {option.label}
                  </Text>
                  {option.value === value && <Text style={styles.checkmark}>✓</Text>}
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: lightTheme.colors.border,
    paddingHorizontal: spacing.md,
    minHeight: 44,
  },
  triggerDisabled: {
    opacity: 0.5,
  },
  triggerText: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.text,
    flex: 1,
  },
  placeholderText: {
    color: lightTheme.colors.textDisabled,
  },
  arrow: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.textSecondary,
    marginLeft: spacing.sm,
  },
  backdrop: {
    flex: 1,
    backgroundColor: lightTheme.colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    width: '80%',
    maxHeight: '60%',
    backgroundColor: lightTheme.colors.surface,
    borderRadius: 12,
    ...shadows.large,
  },
  menu: {
    maxHeight: 400,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  optionSelected: {
    backgroundColor: lightTheme.colors.primary + '10',
  },
  optionText: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.text,
    flex: 1,
  },
  optionTextSelected: {
    color: lightTheme.colors.primary,
    fontWeight: '600',
  },
  checkmark: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.primary,
    marginLeft: spacing.sm,
  },
});

export default Dropdown;

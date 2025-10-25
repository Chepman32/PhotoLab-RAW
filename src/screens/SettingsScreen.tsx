/**
 * Settings Screen
 * App settings and IAP management
 */

import React from 'react';
import {View, ScrollView, Text, StyleSheet, SafeAreaView, Switch} from 'react-native';
import {Card, Button} from '@components';
import {useIAPStore} from '@store';
import {lightTheme, spacing} from '@theme';

export const SettingsScreen: React.FC = () => {
  const {isPro, products} = useIAPStore();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Pro upgrade */}
        {!isPro && (
          <Card elevation="medium" padding="lg" style={styles.proCard}>
            <Text style={styles.proTitle}>Upgrade to Pro</Text>
            <Text style={styles.proDescription}>
              Unlock HSL controls, advanced lens corrections, and unlimited batch exports.
            </Text>
            <View style={styles.proFeatures}>
              <Text style={styles.proFeature}>✓ HSL Color Adjustments</Text>
              <Text style={styles.proFeature}>✓ Lens Corrections & Profiles</Text>
              <Text style={styles.proFeature}>✓ Chromatic Aberration Removal</Text>
              <Text style={styles.proFeature}>✓ Unlimited Batch Exports</Text>
              <Text style={styles.proFeature}>✓ Priority Support</Text>
            </View>
            <Button
              title="Upgrade to Pro - $9.99"
              onPress={() => {}}
              variant="primary"
              fullWidth
            />
          </Card>
        )}

        {isPro && (
          <Card elevation="small" padding="md" style={styles.statusCard}>
            <Text style={styles.statusTitle}>✓ Pro Member</Text>
            <Text style={styles.statusDescription}>Thank you for your support!</Text>
          </Card>
        )}

        {/* General settings */}
        <Card elevation="small" padding="md" style={styles.settingsCard}>
          <Text style={styles.sectionTitle}>General</Text>

          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Preview Quality</Text>
              <Text style={styles.settingDescription}>
                Higher quality uses more memory
              </Text>
            </View>
          </View>

          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Auto-save Edits</Text>
              <Text style={styles.settingDescription}>
                Automatically save changes
              </Text>
            </View>
            <Switch value={true} onValueChange={() => {}} />
          </View>

          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Show Histogram</Text>
              <Text style={styles.settingDescription}>
                Display histogram in editor
              </Text>
            </View>
            <Switch value={true} onValueChange={() => {}} />
          </View>
        </Card>

        {/* Storage */}
        <Card elevation="small" padding="md" style={styles.settingsCard}>
          <Text style={styles.sectionTitle}>Storage</Text>

          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Cache Size</Text>
              <Text style={styles.settingDescription}>245 MB used</Text>
            </View>
            <Button title="Clear" onPress={() => {}} size="small" variant="outline" />
          </View>

          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Thumbnails</Text>
              <Text style={styles.settingDescription}>128 MB used</Text>
            </View>
            <Button title="Rebuild" onPress={() => {}} size="small" variant="outline" />
          </View>
        </Card>

        {/* About */}
        <Card elevation="small" padding="md" style={styles.settingsCard}>
          <Text style={styles.sectionTitle}>About</Text>

          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Version</Text>
            <Text style={styles.settingValue}>1.0.0</Text>
          </View>

          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Build</Text>
            <Text style={styles.settingValue}>2025.10.001</Text>
          </View>

          <Button
            title="Privacy Policy"
            onPress={() => {}}
            variant="ghost"
            fullWidth
          />
          <Button
            title="Terms of Service"
            onPress={() => {}}
            variant="ghost"
            fullWidth
          />
        </Card>
      </ScrollView>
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
  content: {
    padding: spacing.md,
  },
  proCard: {
    backgroundColor: lightTheme.colors.primary,
    marginBottom: spacing.md,
  },
  proTitle: {
    ...lightTheme.typography.title1,
    color: '#FFFFFF',
    marginBottom: spacing.sm,
  },
  proDescription: {
    ...lightTheme.typography.body,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: spacing.lg,
  },
  proFeatures: {
    marginBottom: spacing.lg,
  },
  proFeature: {
    ...lightTheme.typography.body,
    color: '#FFFFFF',
    marginBottom: spacing.xs,
  },
  statusCard: {
    marginBottom: spacing.md,
    backgroundColor: lightTheme.colors.success,
  },
  statusTitle: {
    ...lightTheme.typography.title2,
    color: '#FFFFFF',
    marginBottom: spacing.xs,
  },
  statusDescription: {
    ...lightTheme.typography.body,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  settingsCard: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...lightTheme.typography.title3,
    color: lightTheme.colors.text,
    marginBottom: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.colors.divider,
  },
  settingLabel: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.text,
  },
  settingDescription: {
    ...lightTheme.typography.footnote,
    color: lightTheme.colors.textSecondary,
    marginTop: spacing.xs,
  },
  settingValue: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.textSecondary,
  },
});

export default SettingsScreen;

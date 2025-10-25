/**
 * Batch Export Screen
 * Manage export jobs and queue
 */

import React from 'react';
import {View, FlatList, Text, StyleSheet, SafeAreaView, ProgressBarAndroid} from 'react-native';
import {Card, Button} from '@components';
import {useExportsStore} from '@store';
import {lightTheme, spacing} from '@theme';
import {ExportJob} from '@types';

export const BatchScreen: React.FC = () => {
  const {jobs, createExportJob, exportSettings, setExportSettings} = useExportsStore();

  const renderJob = ({item}: {item: ExportJob}) => (
    <Card elevation="small" padding="md" style={styles.jobCard}>
      <View style={styles.jobHeader}>
        <Text style={styles.jobTitle}>
          Export {item.assetIds.length} {item.assetIds.length === 1 ? 'photo' : 'photos'}
        </Text>
        <View
          style={[
            styles.statusBadge,
            styles[`status${item.status.charAt(0).toUpperCase() + item.status.slice(1)}`],
          ]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.jobDetails}>
        <Text style={styles.jobInfo}>
          {item.format.toUpperCase()} • Quality {item.quality}
        </Text>
        <Text style={styles.jobDate}>
          {new Date(item.createdAt).toLocaleDateString()}
        </Text>
      </View>

      {item.status === 'processing' && (
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>{item.progress}%</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, {width: `${item.progress}%`}]} />
          </View>
        </View>
      )}

      {item.status === 'failed' && item.errorMessage && (
        <Text style={styles.errorText}>{item.errorMessage}</Text>
      )}
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Batch Export</Text>
      </View>

      {/* Export settings */}
      <Card elevation="small" padding="md" style={styles.settingsCard}>
        <Text style={styles.settingsTitle}>Export Settings</Text>
        <View style={styles.settingsRow}>
          <Text style={styles.settingLabel}>Format:</Text>
          <View style={styles.formatButtons}>
            {(['jpeg', 'png', 'tiff'] as const).map(format => (
              <Button
                key={format}
                title={format.toUpperCase()}
                onPress={() => setExportSettings({format})}
                size="small"
                variant={exportSettings.format === format ? 'primary' : 'outline'}
              />
            ))}
          </View>
        </View>
        <View style={styles.settingsRow}>
          <Text style={styles.settingLabel}>Quality: {exportSettings.quality}%</Text>
        </View>
      </Card>

      {/* Jobs list */}
      <View style={styles.jobsHeader}>
        <Text style={styles.jobsTitle}>Export Queue</Text>
        <Text style={styles.jobsCount}>
          {jobs.length} {jobs.length === 1 ? 'job' : 'jobs'}
        </Text>
      </View>

      <FlatList
        data={jobs}
        renderItem={renderJob}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No export jobs yet</Text>
          </View>
        }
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
  settingsCard: {
    margin: spacing.md,
  },
  settingsTitle: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    marginBottom: spacing.md,
  },
  settingsRow: {
    marginBottom: spacing.md,
  },
  settingLabel: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.text,
    marginBottom: spacing.sm,
  },
  formatButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  jobsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  jobsTitle: {
    ...lightTheme.typography.title3,
    color: lightTheme.colors.text,
  },
  jobsCount: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.textSecondary,
  },
  list: {
    padding: spacing.md,
  },
  jobCard: {
    marginBottom: spacing.md,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  jobTitle: {
    ...lightTheme.typography.headline,
    color: lightTheme.colors.text,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
  },
  statusPending: {
    backgroundColor: lightTheme.colors.surfaceVariant,
  },
  statusProcessing: {
    backgroundColor: lightTheme.colors.info,
  },
  statusCompleted: {
    backgroundColor: lightTheme.colors.success,
  },
  statusFailed: {
    backgroundColor: lightTheme.colors.error,
  },
  statusText: {
    ...lightTheme.typography.caption1,
    color: '#FFFFFF',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  jobDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  jobInfo: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.textSecondary,
  },
  jobDate: {
    ...lightTheme.typography.subheadline,
    color: lightTheme.colors.textSecondary,
  },
  progressContainer: {
    marginTop: spacing.sm,
  },
  progressText: {
    ...lightTheme.typography.caption1,
    color: lightTheme.colors.primary,
    marginBottom: spacing.xs,
  },
  progressBar: {
    height: 4,
    backgroundColor: lightTheme.colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: lightTheme.colors.primary,
  },
  errorText: {
    ...lightTheme.typography.footnote,
    color: lightTheme.colors.error,
    marginTop: spacing.sm,
  },
  emptyState: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...lightTheme.typography.body,
    color: lightTheme.colors.textSecondary,
  },
});

export default BatchScreen;

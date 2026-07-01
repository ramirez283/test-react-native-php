import { StyleSheet, Text, View } from 'react-native';

import type { Activity } from '@/types';

type ActivityItemProps = {
  activity: Activity;
};

export function ActivityItem({ activity }: ActivityItemProps) {
  const isGraded = activity.score !== null;

  return (
    <View style={styles.row}>
      <Text style={styles.title} numberOfLines={2}>
        {activity.title}
      </Text>
      <View style={styles.scoreContainer}>
        {isGraded ? (
          <>
            <Text style={styles.score}>{activity.score}</Text>
            {activity.maxScore !== null && (
              <Text style={styles.maxScore}>/{activity.maxScore}</Text>
            )}
          </>
        ) : (
          <Text style={styles.pending}>—</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  title: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    marginRight: 12,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  score: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  maxScore: {
    fontSize: 12,
    color: '#9ca3af',
    marginLeft: 1,
  },
  pending: {
    fontSize: 16,
    color: '#d1d5db',
  },
});

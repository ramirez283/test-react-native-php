import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';

import { ActivityItem } from '@/components';
import type { Activity, RootStackParamList } from '@/types';
import { ROUTES } from '@/constants';

type CourseDetailRouteProp = RouteProp<RootStackParamList, typeof ROUTES.COURSE_DETAIL>;

export function CourseDetailScreen() {
  const { params } = useRoute<CourseDetailRouteProp>();
  const { course } = params;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.courseName}>{course.name}</Text>
        <View style={styles.averageBox}>
          <Text style={styles.averageLabel}>Promedio</Text>
          <Text style={styles.averageValue}>
            {course.average !== null ? course.average.toFixed(2) : '—'}
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Actividades</Text>

      <FlatList<Activity>
        data={course.activities}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ActivityItem activity={item} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>No hay actividades registradas.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f4ef',
  },
  header: {
    backgroundColor: '#111827',
    padding: 24,
    paddingTop: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  courseName: {
    flex: 1,
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    marginRight: 16,
  },
  averageBox: {
    alignItems: 'center',
  },
  averageLabel: {
    fontSize: 11,
    color: '#9ca3af',
    marginBottom: 2,
  },
  averageValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b7280',
    letterSpacing: 0.5,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 8,
    textTransform: 'uppercase',
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    borderRadius: 12,
  },
  empty: {
    paddingVertical: 24,
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: 14,
  },
});

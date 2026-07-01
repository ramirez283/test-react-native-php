import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Course } from '@/types';

type CourseCardProps = {
  course: Course;
  onPress: () => void;
};

export function CourseCard({ course, onPress }: CourseCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Text style={styles.name}>{course.name}</Text>
      <View style={styles.row}>
        <Text style={styles.label}>
          Actividades: <Text style={styles.value}>{course.activities.length}</Text>
        </Text>
        <Text style={styles.average}>
          {course.average !== null ? course.average.toFixed(2) : '—'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 13,
    color: '#6b7280',
  },
  value: {
    color: '#1f2937',
    fontWeight: '500',
  },
  average: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
});

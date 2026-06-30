import React from 'react';
import { StyleSheet, Text } from 'react-native';

import type { Course } from '@/types';

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  void course;

  return <Text style={styles.text}>Course Card</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { COURSE_DETAIL_TITLE } from '@/constants';

export function CourseDetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{COURSE_DETAIL_TITLE}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
});

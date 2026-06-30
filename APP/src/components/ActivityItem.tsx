import React from 'react';
import { StyleSheet, Text } from 'react-native';

import type { Activity } from '@/types';

type ActivityItemProps = {
  activity: Activity;
};

export function ActivityItem({ activity }: ActivityItemProps) {
  void activity;

  return <Text style={styles.text}>Activity Item</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
  },
});

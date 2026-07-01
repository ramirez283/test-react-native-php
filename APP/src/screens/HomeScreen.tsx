import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import axios from 'axios';

import { APP_TITLE, LOAD_COURSES_LABEL, ROUTES, STUDENT_ID } from '@/constants';
import { getStudentGrades } from '@/api';
import { CourseCard } from '@/components';
import type { Course, GradeResponse, RootStackParamList } from '@/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<GradeResponse | null>(null);

  const handleLoadGrades = async () => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await getStudentGrades(STUDENT_ID);
      if (!result || !result.courses) {
        setError('Respuesta vacía del servicio. Intenta de nuevo.');
        return;
      }
      setData(result);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          setError('Error de comunicación con el servidor. Verifica tu conexión.');
        } else if (err.response.status === 404) {
          setError('El alumno no existe.');
        } else {
          setError(`Error del servidor (${err.response.status}). Intenta de nuevo.`);
        }
      } else {
        setError('Ocurrió un error inesperado. Intenta de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{APP_TITLE}</Text>

      <Pressable
        accessibilityRole="button"
        onPress={handleLoadGrades}
        style={styles.button}
        disabled={loading}
      >
        <Text style={styles.buttonText}>{LOAD_COURSES_LABEL}</Text>
      </Pressable>

      {loading && (
        <ActivityIndicator size="large" color="#111827" style={styles.loader} />
      )}

      {error !== null && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {data !== null && !loading && (
        <>
          <View style={styles.studentCard}>
            <Text style={styles.studentName}>{data.student.name}</Text>
            <Text style={styles.studentEmail}>{data.student.email}</Text>
          </View>

          {data.courses.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Este alumno no tiene cursos inscritos.</Text>
            </View>
          ) : (
            <>
              <FlatList<Course>
                data={data.courses}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                  <CourseCard
                    course={item}
                    onPress={() =>
                      navigation.navigate(ROUTES.COURSE_DETAIL, { course: item })
                    }
                  />
                )}
                scrollEnabled={false}
                style={styles.list}
              />

              <View style={styles.averageContainer}>
                <Text style={styles.averageLabel}>Promedio general</Text>
                <Text style={styles.averageValue}>
                  {data.generalAverage !== null ? data.generalAverage.toFixed(2) : '—'}
                </Text>
              </View>
            </>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 24,
    paddingTop: 48,
    backgroundColor: '#f7f4ef',
  },
  title: {
    marginBottom: 24,
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
  },
  button: {
    minWidth: 180,
    borderRadius: 12,
    backgroundColor: '#111827',
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  loader: {
    marginTop: 32,
  },
  errorContainer: {
    marginTop: 24,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#fee2e2',
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 14,
    textAlign: 'center',
  },
  emptyContainer: {
    marginTop: 32,
  },
  emptyText: {
    color: '#6b7280',
    fontSize: 16,
    textAlign: 'center',
  },
  list: {
    width: '100%',
    marginTop: 24,
  },
  averageContainer: {
    marginTop: 24,
    marginBottom: 32,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#111827',
    width: '100%',
    alignItems: 'center',
  },
  averageLabel: {
    color: '#9ca3af',
    fontSize: 14,
    marginBottom: 4,
  },
  averageValue: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
  },
  studentCard: {
    marginTop: 24,
    width: '100%',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  studentName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  studentEmail: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
});

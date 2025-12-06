import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { ExerciseContext } from '../context/ExerciseContext';

const SUCCESS_COLOR = '#28A745'; // Green for success
const BACKGROUND_COLOR = '#F5F5F5';

const CompletedScreen = ({ navigation }) => {
// ... (component code remains the same)
  const { exercises } = useContext(ExerciseContext);
  const completedExercises = exercises.filter(e => e.completed);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Details', { exercise: item })}
    >
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description} numberOfLines={1}>{item.description}</Text>
    </TouchableOpacity>
  );


  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Completed Workouts 💪</Text>
      {completedExercises.length > 0 ? (
        <FlatList
          data={completedExercises}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      ) : (
        <Text style={styles.emptyText}>
          You haven't completed any exercises yet. Go get started!
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BACKGROUND_COLOR, padding: 15 },
  header: { 
    fontSize: 24, 
    fontWeight: '800', 
    marginBottom: 20, 
    color: SUCCESS_COLOR, 
    textAlign: 'center' 
  },
  list: { paddingBottom: 20 },
  card: {
    backgroundColor: '#E9FEEB', // Very light green background
    padding: 18,
    borderRadius: 10,
    marginBottom: 12,
    borderLeftWidth: 6, // Prominent green border
    borderLeftColor: SUCCESS_COLOR,
    // Subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: '700', color: '#333' },
  description: { color: '#666', marginTop: 5, fontSize: 13 },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 50,
    color: '#888',
    fontStyle: 'italic',
  }
});

export default CompletedScreen;
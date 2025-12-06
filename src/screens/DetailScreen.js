import React, { useContext } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'; // Replaced Button with TouchableOpacity
import { ExerciseContext } from '../context/ExerciseContext';

const PRIMARY_COLOR = '#1E90FF'; // Dodger Blue
const DANGER_COLOR = '#FF6347'; // Tomato Red

const DetailScreen = ({ route }) => {
  const { toggleComplete } = useContext(ExerciseContext);
  const { exercise } = route.params;

  const handleToggle = () => {
    toggleComplete(exercise.id);
  };

  const buttonColor = exercise.completed ? DANGER_COLOR : PRIMARY_COLOR;
  const buttonTitle = exercise.completed ? 'Mark as Incomplete' : 'Mark as Completed';

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: exercise.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{exercise.title}</Text>
        <Text style={styles.description}>{exercise.description}</Text>

        <TouchableOpacity 
          style={[styles.toggleButton, { backgroundColor: buttonColor }]}
          onPress={handleToggle}
        >
          <Text style={styles.buttonText}>{buttonTitle}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  image: { width: '100%', height: 300 }, // Slightly taller image
  content: { padding: 25 },
  title: { fontSize: 30, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  description: { fontSize: 16, lineHeight: 24, color: '#555', marginBottom: 40 },
  
  // Professional Button Styling
  toggleButton: {
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    // Subtle shadow for lift
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  }
});

export default DetailScreen;
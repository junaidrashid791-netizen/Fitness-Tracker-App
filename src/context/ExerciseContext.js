import React, { createContext, useState } from 'react';

export const ExerciseContext = createContext();

export const ExerciseProvider = ({ children }) => {
  // Initial dummy data with a 'completed' status
  const [exercises, setExercises] = useState([
    {
      id: '1',
      title: 'Push Ups',
      description: 'A classic upper body exercise that works your chest, shoulders, and triceps.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=500&q=80',
      completed: false, // Added completed status
    },
    {
      id: '2',
      title: 'Running',
      description: 'Cardiovascular exercise that improves heart health and burns calories.',
      image: 'https://images.unsplash.com/photo-1502904550040-7534597429ae?auto=format&fit=crop&w=500&q=80',
      completed: false, // Added completed status
    },
  ]);

  const addExercise = (newExercise) => {
    // Ensure new exercises also have a 'completed' status
    const exerciseWithStatus = { ...newExercise, completed: false };
    setExercises((prev) => [...prev, exerciseWithStatus]);
  };

  // New function to toggle the completion status of an exercise
  const toggleComplete = (id) => {
    setExercises((prev) =>
      prev.map((exercise) =>
        exercise.id === id ? { ...exercise, completed: !exercise.completed } : exercise
      )
    );
  };

  return (
    <ExerciseContext.Provider value={{ exercises, addExercise, toggleComplete }}>
      {children}
    </ExerciseContext.Provider>
  );
};
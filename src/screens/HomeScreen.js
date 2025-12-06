import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, ImageBackground, StyleSheet } from 'react-native';
import { ExerciseContext } from '../context/ExerciseContext';
import { Feather } from '@expo/vector-icons'; 

// --- Design Constants ---
const PRIMARY_COLOR = '#5F33E1';
const TEXT_DARK = '#333333';
const TEXT_MUTED = '#888888';
const CARD_BG = '#FFFFFF';

const HomeScreen = ({ navigation }) => {
  const { exercises } = useContext(ExerciseContext);
  const completedCount = exercises.filter(e => e.completed).length;

  // Custom Tag component to match the design (e.g., Flexibility, Strength)
  const Tag = ({ text, color }) => (
    <View style={[styles.tag, { backgroundColor: color }]}>
      <Text style={styles.tagText}>{text}</Text>
    </View>
  );

  const renderItem = ({ item }) => (
    // Updated Card design to use ImageBackground
    <TouchableOpacity
      style={styles.workoutCard}
      onPress={() => navigation.navigate('Details', { exercise: item })}
    >
      <ImageBackground 
        source={{ uri: item.image }} 
        style={styles.workoutImage} 
        imageStyle={{ borderRadius: 12 }}
      >
        {/* Placeholder for a custom tag on the image */}
        <Tag text={item.title.split(' ')[0] || 'Custom'} color={'#4C5F74'} />
      </ImageBackground>

      <View style={styles.workoutInfo}>
        <Text style={styles.workoutTitle}>{item.title}</Text>
        <View style={styles.workoutDetails}>
            <Feather name="clock" size={14} color={TEXT_MUTED} />
            <Text style={styles.workoutDetailText}>15 min</Text>
            <Feather name="activity" size={14} color={TEXT_MUTED} style={{ marginLeft: 15 }} />
            <Text style={styles.workoutDetailText}>80 kcal</Text>
        </View>
      </View>
      
      {/* Visual indicator for completed exercises */}
      {item.completed && (
        <View style={styles.completedIndicator}>
          <Feather name="check" size={18} color="white" />
        </View>
      )}
    </TouchableOpacity>
  );

  // Render Header (Daily Goals Card and 'Your Workouts' header)
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.greeting}>GOOD MORNING</Text>
      <Text style={styles.appTitle}>FitTrack Pro</Text>

      {/* Daily Goals Card */}
      <View style={styles.dailyGoalsCard}>
        <Text style={styles.goalsTitle}>Daily Goals</Text>
        <Text style={styles.goalsProgress}>
          {completedCount} / 3 
          <Text style={styles.goalsUnit}> Exercises Done</Text>
        </Text>
        <Feather name="activity" size={24} color="white" style={styles.goalsIcon} />
      </View>

      {/* Navigation Buttons for the Footer/Tab Bar look */}
      <View style={styles.tabBarPlaceholder}>
         {/* These buttons are now handled by the navigation (Bottom tab bar look in the image) */}
      </View>

      <Text style={styles.sectionHeader}>Your Workouts</Text>
      
      {/* Design-matching Action Buttons (using the old functionality) */}
      <View style={styles.actionButtonRow}>
        <TouchableOpacity 
          style={styles.smallActionButton} 
          onPress={() => navigation.navigate('AddExercise')}
        >
          <Text style={styles.smallActionButtonText}>+ Add Workout</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.smallActionButton} 
          onPress={() => navigation.navigate('Completed')}
        >
          <Text style={styles.smallActionButtonText}>View Completed</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.smallActionButton} 
          onPress={() => navigation.navigate('Quotes')}
        >
          <Text style={styles.smallActionButtonText}>Motivation</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <FlatList
      data={exercises}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListHeaderComponent={renderHeader}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  // --- Global Container ---
  list: { paddingHorizontal: 20, paddingBottom: 100, backgroundColor: CARD_BG }, // Ensure background matches
  headerContainer: { paddingBottom: 10 },
  
  // --- Top Branding ---
  greeting: { fontSize: 14, color: TEXT_MUTED, marginTop: 10, fontWeight: '500' },
  appTitle: { fontSize: 28, fontWeight: '800', color: TEXT_DARK, marginBottom: 20 },
  sectionHeader: { fontSize: 20, fontWeight: '700', color: TEXT_DARK, marginTop: 10, marginBottom: 15 },

  // --- Daily Goals Card (Matches the Blue/Purple style) ---
  dailyGoalsCard: {
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 100,
  },
  goalsTitle: { fontSize: 16, color: 'white', fontWeight: '500', opacity: 0.8 },
  goalsProgress: { fontSize: 32, color: 'white', fontWeight: '800', marginTop: 5 },
  goalsUnit: { fontSize: 16, fontWeight: '500', opacity: 0.8 },
  goalsIcon: { position: 'absolute', right: 20, top: 15, opacity: 0.2 },

  // --- Workout Card List Item ---
  workoutCard: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    // Minimal shadow for lift
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, 
  },
  workoutImage: {
    width: '100%',
    height: 150,
    justifyContent: 'flex-end',
    padding: 10,
  },
  workoutInfo: { padding: 15 },
  workoutTitle: { fontSize: 18, fontWeight: '700', color: TEXT_DARK, marginBottom: 5 },
  workoutDetails: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  workoutDetailText: { fontSize: 13, color: TEXT_MUTED, marginLeft: 5 },

  // --- Tag Style (on Image) ---
  tag: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Darker background for visibility
  },
  tagText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  
  // --- Completion Indicator (New) ---
  completedIndicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'green',
    padding: 5,
    borderBottomRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  
  // --- Action Buttons (Simple, non-designed version for functionality) ---
  actionButtonRow: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 15,
  },
  smallActionButton: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#E0E0E0',
  },
  smallActionButtonText: {
    color: TEXT_DARK,
    fontWeight: '600', 
    fontSize: 12,
  }
});

export default HomeScreen;
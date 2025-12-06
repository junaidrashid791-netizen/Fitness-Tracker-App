import React, { useState, useContext } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  Alert, 
  TouchableOpacity,
  Modal, // New Import: Modal
  FlatList, // New Import: FlatList for the menu list
} from 'react-native';
import { ExerciseContext } from '../context/ExerciseContext';
import { Feather } from '@expo/vector-icons'; 

// --- Design Constants ---
const PRIMARY_COLOR = '#5F33E1';
const TEXT_DARK = '#333333';
const BORDER_COLOR = '#E0E0E0';

// --- Categories Array ---
const CATEGORIES = ['Strength', 'Cardio', 'Flexibility', 'Custom'];

const AddExerciseScreen = ({ navigation }) => {
  const { addExercise } = useContext(ExerciseContext);
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [modalVisible, setModalVisible] = useState(false); // New state for modal visibility
  const defaultImage = 'https://images.unsplash.com/photo-1549476465-9492198be128?auto=format&fit=crop&w=800&q=80';

  const handleSubmit = () => {
    if (!title || !duration) {
      Alert.alert('Error', 'Please fill in Workout Title and Duration.');
      return;
    }

    const newExercise = {
      id: Date.now().toString(),
      title,
      description: `${description || 'No description provided.'} (Category: ${category}, Duration: ${duration})`, 
      image: defaultImage,
    };

    addExercise(newExercise);
    navigation.goBack();
  };

  // Function to handle category selection from the modal
  const selectCategory = (selectedCategory) => {
    setCategory(selectedCategory);
    setModalVisible(false); // Close the modal
  };

  // Custom Category Selector Component (Now opens a modal)
  const CategorySelector = () => (
    <TouchableOpacity 
      style={styles.dropdownInput} 
      onPress={() => setModalVisible(true)} // Open modal on press
    >
      <Text style={styles.dropdownText}>{category}</Text>
      <Feather name="chevron-down" size={20} color={TEXT_DARK} /> 
    </TouchableOpacity>
  );

  // Modal Component to display the list of options
  const CategoryModal = () => (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <TouchableOpacity 
        style={styles.modalOverlay} 
        activeOpacity={1}
        onPress={() => setModalVisible(false)} // Close modal when tapping outside
      >
        <View style={styles.dropdownMenu}>
          <FlatList
            data={CATEGORIES}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.menuItem,
                  item === category && styles.menuItemSelected, // Highlight selected item
                ]}
                onPress={() => selectCategory(item)}
              >
                <Text style={styles.menuItemText}>{item}</Text>
              </TouchableOpacity>
            )}
            // Add a separator for better visual structure like the screenshot
            ItemSeparatorComponent={() => <View style={styles.separator} />} 
          />
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>GOOD MORNING</Text>
      <Text style={styles.header}>Create Workout</Text>

      {/* Workout Title */}
      <Text style={styles.label}>Workout Title</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Evening Stretch"
        placeholderTextColor="#999"
        value={title}
        onChangeText={setTitle}
      />

      {/* Category Selector */}
      <Text style={styles.label}>Category</Text>
      <CategorySelector />
      <CategoryModal /> {/* Render the modal */}

      {/* Duration */}
      <Text style={styles.label}>Duration</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 30 min"
        placeholderTextColor="#999"
        value={duration}
        onChangeText={setDuration}
        keyboardType="default"
      />

      {/* Description (Optional) */}
      <Text style={styles.label}>Description (Optional)</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Describe the routine..."
        placeholderTextColor="#999"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
        <Text style={styles.saveButtonText}>Save Workout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: 'white' },
  // ... (Header, Label, Input, and Button styles remain the same)
  greeting: { fontSize: 14, color: '#888', fontWeight: '500', marginBottom: 5 },
  header: { fontSize: 24, fontWeight: '800', color: TEXT_DARK, marginBottom: 30 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: TEXT_DARK },
  input: {
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: 'white',
  },
  textArea: { 
    height: 100, 
    textAlignVertical: 'top',
    marginBottom: 40,
  },
  saveButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },

  // --- Category Selector Style ---
  dropdownInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    backgroundColor: 'white',
    // Added shadow to match the input look
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  dropdownText: {
    fontSize: 16,
    color: TEXT_DARK,
    fontWeight: '600',
  },

  // --- Modal/Dropdown Menu Styles (New) ---
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-start', // Start from the top
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dim background
    paddingTop: 200, // Adjust this padding to position the dropdown below the input
  },
  dropdownMenu: {
    width: '85%', // Same width as the input fields
    maxHeight: 200, // Limit height so it doesn't cover the whole screen
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    // Shadow for dropdown
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  menuItem: {
    padding: 15,
  },
  menuItemSelected: {
    backgroundColor: PRIMARY_COLOR, // Highlight selected item blue
  },
  menuItemText: {
    fontSize: 16,
    color: TEXT_DARK,
  },
  separator: {
    height: 1,
    backgroundColor: BORDER_COLOR,
  }
});

export default AddExerciseScreen;
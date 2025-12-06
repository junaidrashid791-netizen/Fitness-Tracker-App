import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';

// --- Design Constants ---
const PRIMARY_COLOR = '#5F33E1';
const TEXT_DARK = '#333333';
const QUOTE_BG = '#FFFFFF';

const QuotesScreen = () => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/quotes/random');
      const data = await response.json();
      setQuote(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>GOOD MORNING</Text>
      <Text style={styles.header}>FitTrack Pro</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color={PRIMARY_COLOR} style={styles.loadingIndicator} />
      ) : (
        <View style={styles.quoteBox}>
          {/* Large, centered quote text */}
          <Text style={styles.quoteText}>“{quote?.quote}”</Text>
          <Text style={styles.author}>— {quote?.author}</Text>
        </View>
      )}

      <TouchableOpacity style={styles.newQuoteButton} onPress={fetchQuote}>
        <Text style={styles.buttonText}>New Motivation</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 25, backgroundColor: QUOTE_BG },
  
  // --- Header ---
  greeting: { fontSize: 14, color: '#888', fontWeight: '500', marginBottom: 5, marginTop: 10 },
  header: { fontSize: 28, fontWeight: '800', color: TEXT_DARK, marginBottom: 50 },

  // --- Quote Box ---
  quoteBox: { 
    flex: 1, // Allows the quote box to take up middle space
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    padding: 20,
    marginBottom: 40, 
  },
  quoteText: { 
    fontSize: 22, 
    fontStyle: 'italic', 
    textAlign: 'center', 
    lineHeight: 32,
    color: TEXT_DARK,
    maxWidth: '90%',
  },
  author: { 
    fontSize: 16, 
    fontWeight: '600', 
    textAlign: 'center', 
    color: PRIMARY_COLOR,
    marginTop: 20,
  },
  loadingIndicator: { flex: 1, justifyContent: 'center' },

  // --- Button ---
  newQuoteButton: { 
    width: '60%', // Smaller button width like the design
    backgroundColor: 'transparent', // Match the design (transparent/white background)
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 40,
  },
  buttonText: {
    color: PRIMARY_COLOR,
    fontSize: 16,
    fontWeight: '700',
  }
});

export default QuotesScreen;
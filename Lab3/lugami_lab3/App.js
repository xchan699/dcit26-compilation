import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [input, setInput] = useState('');
  const [items, setItems] = useState([]);

  function addItem() {
    const item = input.trim();

    if (item === '') return;

    setItems(currentItems => [...currentItems, item]);
    setInput('');
  }

  return (
    <View style={styles.page}>
      <Text style={styles.title}>MY LIST</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          placeholderTextColor="#00244A"
          value={input}
          onChangeText={setInput}
        />
        <View style={styles.addButton}>
          <Button title="ADD" color="#00244A" onPress={addItem} />
        </View>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled">
        {items.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.number}>{index + 1}</Text>
            <Text style={styles.item}>{item}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#CEE1E3',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    color: '#00244A',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    color: '#00244A',
    backgroundColor: '#CEE1E3',
    borderWidth: 1,
    borderColor: '#0098A6',
    borderRadius: 10,
    padding: 12,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#00244A',
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 7,
    overflow: 'hidden',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#9AD1D4',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  number: {
    backgroundColor: '#00244A',
    color: '#CEE1E3',
    fontWeight: 'bold',
    borderRadius: 14,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  item: {
    flex: 1,
    color: '#00244A',
    fontSize: 16,
  },
});
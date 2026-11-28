import { View, Text } from 'react-native';

export default function App() {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#7de2d1'
    }}>
      <Text style={{ color: '#007ea7', fontSize: 28, fontWeight: 'bold' }}>
        Hello World!
      </Text>
    </View>
  );
}
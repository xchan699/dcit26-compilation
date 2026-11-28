import { useState } from 'react';
import { View, Button } from 'react-native';
import SampleModal from './components/SampleModal';


export default function App() {
  const [visible, setVisible] = useState(false);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#CEE1E3',
      }}
    >
      <Button
        title="Beneath Philippine Waters"
        color="#00244A"
        onPress={() => setVisible(true)}
      />

      <SampleModal
        visible={visible}
        onClose={() => setVisible(false)}
      />
    </View>
  );
}
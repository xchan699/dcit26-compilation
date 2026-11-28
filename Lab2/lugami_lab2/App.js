import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  const name = "Christian John Lugami";
  const age = "20";
  const course = "Bachelor of Computer Science, 3-2";
  const aboutMe = "Im a dedicated, go-with-the-flow kind of person who takes pride in showing up and giving my all to the things I care about";
  const achievements = "- DOST-SEI Scholar (2024) \n- With High Honor (2024)";
  const skills = "- Graphic Design\n- Web Development\n- UI/UX Designer";

  return (
    <View style={styles.page}>
      <Text style={styles.title}>Student Profile</Text>

      <Text style={styles.label}>Name:</Text>
      <Text>{name}</Text>

      <Text style={styles.label}>Age:</Text>
      <Text>{age}</Text>

      <Text style={styles.label}>Course/Year/Section:</Text>
      <Text>{course}</Text>

      <Text style={styles.label}>About Me:</Text>
      <Text>{aboutMe}</Text>

      <Text style={styles.label}>Achievements:</Text>
      <Text>{achievements}</Text>

      <Text style={styles.label}>Skills:</Text>
      <Text>{skills}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#CEE1E3',
    paddingTop: 60,
    paddingHorizontal: 18,
  },
  title: {
    color: '#00244A',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  label: {
    color: '#00244A',
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 2,
  },
});
import {
  Modal,
  View,
  Image,
  ScrollView,
  Text,
  Button,
  StyleSheet,
} from 'react-native';

const description = `One night on a beach in the Philippines, a sea turtle hatchling named Tala pushed her head through the sand. The waves were close. Some of her brothers and sisters had already started crawling toward the water, but Tala could still hear movement beneath her.

She turned back. Two of her siblings were struggling to climb out of the nest, so Tala scraped at the loose sand near the opening. When the first one pulled herself free, she stayed beside Tala. Together, they cleared enough space for their little brother to climb out.

The three started toward the sea. Halfway there, Tala spotted a plastic wrapper tangled in a clump of seaweed. Her brother tried to crawl over it, but his flipper slipped. Tala took a path around the litter, and the other two followed.

At the water's edge, the first wave washed over their flippers and slid back. The next one carried them off the sand. Tala had been one of the first to leave the nest, but she was the last of the three to enter the water.

That's what turtle mentality means in this story. When you have a head start, look back and see who could use a little help.`;

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.page}>
        <Image
          source={require('../assets/turtles.jpg')}
          style={styles.image}
        />

        <Text style={styles.title}>Turtle Mentality</Text>

        <ScrollView style={styles.scroll}>
          <Text style={styles.text}>{description}</Text>
        </ScrollView>

        <Button title="Close" color="#00244A" onPress={onClose} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#CEE1E3',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  image: {
    width: 160,
    height: 120,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#0098A6',
    alignSelf: 'center',
  },
  title: {
    backgroundColor: '#63CDBB',
    color: '#00244A',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    borderRadius: 12,
    padding: 8,
    marginVertical: 12,
  },
  scroll: {
    flex: 1,
    backgroundColor: '#9AD1D4',
    borderRadius: 12,
    marginBottom: 16,
  },
  text: {
    color: '#00244A',
    fontSize: 16,
    lineHeight: 24,
    padding: 14,
  },
});
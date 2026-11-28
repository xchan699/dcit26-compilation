import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

const products = [
  {
    key: 'P01',
    title: 'Wireless Mouse',
    description: 'A compact mouse for schoolwork and everyday browsing.',
    rating: 4.5,
  },
  {
    key: 'P02',
    title: 'Mechanical Keyboard',
    description: 'A keyboard with tactile switches for typing and gaming.',
    rating: 4.7,
  },
  {
    key: 'P03',
    title: 'USB-C Hub',
    description: 'An adapter that adds extra ports to a laptop.',
    rating: 4.3,
  },
];

function HomeScreen({ onSelectProduct }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View style={styles.page}>
      <View style={styles.navBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={menuOpen ? 'Close menu' : 'Open menu'}
          accessibilityState={{ expanded: menuOpen }}
          style={styles.iconButton}
          onPress={() => setMenuOpen(open => !open)}
        >
          <Text style={styles.navIcon}>☰</Text>
        </Pressable>
        <Text style={styles.navTitle}>Home</Text>
      </View>

      {menuOpen && (
        <Pressable
          accessibilityRole="button"
          style={styles.menuItem}
          onPress={() => setMenuOpen(false)}
        >
          <Text style={styles.title}>Home</Text>
        </Pressable>
      )}

      <FlatList
        data={products}
        keyExtractor={item => item.key}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            style={styles.productRow}
            onPress={() => onSelectProduct(item)}
          >
            <Text style={styles.title}>{item.title}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

function ProductScreen({ product, onBack }) {
  return (
    <View style={styles.page}>
      <View style={styles.navBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={styles.iconButton}
          onPress={onBack}
        >
          <Text style={styles.navIcon}>←</Text>
        </Pressable>
        <Text style={styles.navTitle}>Product</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.detail}>Description: {product.description}</Text>
        <Text style={styles.detail}>Rating: {product.rating} / 5</Text>
        <Text style={styles.detail}>Key: {product.key}</Text>
      </View>
    </View>
  );
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (selectedProduct) {
    return (
      <ProductScreen
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
      />
    );
  }

  return <HomeScreen onSelectProduct={setSelectedProduct} />;
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#CEE1E3',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#63CDBB',
    borderRadius: 10,
    paddingHorizontal: 8,
    marginBottom: 14,
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  navIcon: {
    color: '#00244A',
    fontSize: 24,
  },
  navTitle: {
    color: '#00244A',
    fontSize: 22,
    fontWeight: 'bold',
  },
  menuItem: {
    backgroundColor: '#9AD1D4',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  productRow: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#0098A6',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#9AD1D4',
borderColor: '#0098A6',
    borderRadius: 10,
    padding: 12,
  },
  title: {
    color: '#00244A',
    fontSize: 18,
    fontWeight: 'bold',
  },
  detail: {
    color: '#00244A',
    fontSize: 16,
    marginTop: 8,
  },
});
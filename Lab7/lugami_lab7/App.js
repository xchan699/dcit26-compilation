import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const navy = '#00244A';

function Detail({ label, value }) {
  return (
    <Text style={styles.detail}>
      <Text style={styles.label}>{label}: </Text>
      {value ?? 'Unavailable'}
    </Text>
  );
}

function ProfileScreen({ user, onBack }) {
  const { name, location, dob, registered, login, id, picture } = user;

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to Home"
          style={styles.iconButton}
          onPress={onBack}
        >
          <Text style={styles.icon}>←</Text>
        </Pressable>
        <Text style={styles.heading}>Profile</Text>
      </View>

      <ScrollView>
        <Image source={{ uri: picture.large }} style={styles.photo} />
        <Text style={styles.name}>
          {name.title} {name.first} {name.last}
        </Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>ⓘ  About</Text>
          <Detail label="Age" value={dob.age} />
          <Detail label="Birthday" value={dob.date.slice(0, 10)} />
          <Detail label="Gender" value={user.gender} />
          <Detail label="Nationality code" value={user.nat} />
          <Detail
            label="Address"
            value={`${location.street.number} ${location.street.name}, ${location.city}, ${location.state}, ${location.country} ${location.postcode}`}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>✉  Contact</Text>
          <Detail label="Email" value={user.email} />
          <Detail label="Phone" value={user.phone} />
          <Detail label="Cell" value={user.cell} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>👤  Account</Text>
          <Detail label="Username" value={login.username} />
          <Detail label="Registered" value={registered.date.slice(0, 10)} />
          <Detail label="Years registered" value={registered.age} />
          <Detail label="ID type" value={id.name || 'Unavailable'} />
          <Detail label="ID value" value={id.value} />
        </View>
      </ScrollView>
    </View>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  async function loadUser() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://randomuser.me/api/');
      const data = await response.json();
      const nextUser = data.results?.[0];

      if (!response.ok || !nextUser) {
        throw new Error('No user received');
      }

      setUser(nextUser);
    } catch {
      setError('Could not load a user. Tap Random User to try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUser();
  }, []);

  function openProfile() {
    setMenuOpen(false);
    setShowProfile(true);
  }

  if (showProfile && user) {
    return <ProfileScreen user={user} onBack={() => setShowProfile(false)} />;
  }

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={menuOpen ? 'Close menu' : 'Open menu'}
          accessibilityState={{ expanded: menuOpen }}
          style={styles.iconButton}
          onPress={() => setMenuOpen(open => !open)}
        >
          <Text style={styles.icon}>☰</Text>
        </Pressable>
        <Text style={styles.heading}>Home</Text>
      </View>

      {menuOpen && (
        <View style={styles.card}>
          <Button title="Home" color={navy} onPress={() => setMenuOpen(false)} />
          <Button title="Profile" color={navy} disabled={!user || loading} onPress={openProfile} />
        </View>
      )}

      <View style={styles.home}>
        {user && (
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open profile"
              disabled={loading}
              onPress={openProfile}
            >
              <Image source={{ uri: user.picture.large }} style={styles.photo} />
            </Pressable>
            <Text style={styles.name}>
              {user.name.first} {user.name.last}
            </Text>
          </>
        )}

        {loading && <ActivityIndicator color={navy} />}
        {error !== '' && <Text style={styles.error}>{error}</Text>}

        <Button
          title="Random User"
          color={navy}
          disabled={loading}
          onPress={loadUser}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#CEE1E3',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#63CDBB',
    borderRadius: 10,
    paddingHorizontal: 8,
    minHeight: 48,
    marginBottom: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  icon: {
    color: navy,
    fontSize: 24,
  },
  heading: {
    color: navy,
    fontSize: 22,
    fontWeight: 'bold',
  },
  home: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#0098A6',
    alignSelf: 'center',
  },
  name: {
    color: navy,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 12,
  },
  card: {
    backgroundColor: '#9AD1D4',
    borderRadius: 10,
    padding: 14,
    marginVertical: 6,
    gap: 4,
  },
  sectionTitle: {
    color: navy,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  detail: {
    color: navy,
  },
  label: {
    fontWeight: 'bold',
  },
  error: {
    color: navy,
    textAlign: 'center',
    marginBottom: 10,
  },
});
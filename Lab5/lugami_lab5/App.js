import { Button, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const HomeStack = createStackNavigator();
const AboutStack = createStackNavigator();
const Drawer = createDrawerNavigator();

const navy = '#00244A';

function HomeScreen({ navigation }) {
  return (
    <View style={styles.page}>
      <Button
        title="Open Profile"
        color={navy}
        onPress={() => navigation.navigate('Profile')}
      />
    </View>
  );
}

function ProfileScreen({ navigation }) {
  return (
    <View style={styles.page}>
      <Text style={styles.card}>Christian</Text>
      <Button
        title="Back to Home"
        color={navy}
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

function AboutScreen({ navigation }) {
  return (
    <View style={styles.page}>
      <Text style={styles.card}>About Page</Text>
      <Button
        title="Back to Home"
        color={navy}
        onPress={() =>
          navigation.getParent().navigate('HomeMenu', { screen: 'Home' })
        }
      />
    </View>
  );
}

function HomeNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen name="Profile" component={ProfileScreen} />
    </HomeStack.Navigator>
  );
}

function AboutNavigator() {
  return (
    <AboutStack.Navigator screenOptions={{ headerShown: false }}>
      <AboutStack.Screen name="About" component={AboutScreen} />
    </AboutStack.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#9AD1D4' },
            headerTintColor: navy,
            drawerStyle: { backgroundColor: '#CEE1E3' },
            drawerActiveBackgroundColor: '#63CDBB',
            drawerActiveTintColor: navy,
            drawerInactiveTintColor: navy,
          }}
        >
          <Drawer.Screen
            name="HomeMenu"
            component={HomeNavigator}
            options={({ route }) => ({
              title: 'Home',
              headerTitle: getFocusedRouteNameFromRoute(route) ?? 'Home',
            })}
          />
          <Drawer.Screen
            name="AboutMenu"
            component={AboutNavigator}
            options={{ title: 'About' }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#CEE1E3',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#63CDBB',
    color: navy,
    fontSize: 18,
    fontWeight: 'bold',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },
});
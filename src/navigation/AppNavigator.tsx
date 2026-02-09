import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Dashboard from '../screens/Dashboard';
import CirclesDiscovery from '../screens/CirclesDiscovery';
import CircleChat from '../screens/CircleChat';
import Profile from '../screens/Profile';
import CreatePost from '../screens/CreatePost';
import CircleDashboard from '../screens/CircleDashboard';
import { CustomIcon } from '../components';
import { Colors } from '../theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={() => ({
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 25,
          left: 20,
          right: 20,
          height: 70,
          borderRadius: 35,
          backgroundColor: 'rgba(255,255,255,0.85)',
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          paddingBottom: 0,
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.slate400,
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={Dashboard}
        options={{
          tabBarIcon: ({ color }) => <CustomIcon name="dashboard" size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="Discovery"
        component={CirclesDiscovery}
        options={{
          tabBarIcon: ({ color }) => <CustomIcon name="groups" size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="FAB"
        component={CreatePost}
        options={{
          tabBarButton: (props) => (
            <TouchableOpacity
              {...props}
              style={styles.fabContainer}
              onPress={() => {}}
            >
              <View style={styles.fab}>
                <CustomIcon name="add" size={32} color="#fff" />
              </View>
            </TouchableOpacity>
          )
        }}
      />
      <Tab.Screen
        name="Insights"
        component={CircleDashboard}
        options={{
          tabBarIcon: ({ color }) => <CustomIcon name="insights" size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ color }) => <CustomIcon name="settings" size={26} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Chat" component={CircleChat} />
        <Stack.Screen name="CreatePost" component={CreatePost} options={{ presentation: 'modal' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  fabContainer: {
    top: -20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.6)',
  }
});

export default AppNavigator;

// Navigations.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

// Screens
import HomeScreen from "../screens/HomeScreen";
import ExpensesScreen from "../screens/ExpensesScreen";
import AnalyticsScreen from "../screens/AnalyticsScreen";
import AddExpensesScreen from "../screens/AddExpensesScreen"; 

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ✅ Dark theme to stop white flash
const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#121212", // ✅ Dark background everywhere
  },
};

// ✅ Stack Navigator only for Home tab
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#121212" }, // ✅ stack screens background
      }}
    >
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="AddExpenses" component={AddExpensesScreen} />
    </Stack.Navigator>
  );
}

export default function Navigations() {
  return (
    <NavigationContainer theme={MyTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: "#7ecd81ff",
          tabBarInactiveTintColor: "grey",
          tabBarStyle: {
            backgroundColor: "#0c0c0cff", // ✅ Black bottom tab
            borderTopWidth: 0,
          },
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === "Home") {
              iconName = "home";
            } else if (route.name === "Expenses") {
              iconName = "list";
            } else if (route.name === "Analytics") {
              iconName = "pie-chart";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Expenses" component={ExpensesScreen} />
        <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

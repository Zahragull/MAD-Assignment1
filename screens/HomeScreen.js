import React from "react";
import { View, Text, ImageBackground, TouchableOpacity } from "react-native";
import { globalStyles } from "../Style/globalStyle";

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={{ 
        uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSGeGkxkda-YrCwcOYGKlIbKkNW1iepNWExA&s" 
      }}
      style={{ flex: 1 }}
    >
      <View style={[
        globalStyles.container, 
        { 
          backgroundColor: "rgba(255,255,255,0.2)", // Light overlay for a cleaner look
          width: "100%", 
          height: "100%", 
          justifyContent: "center" 
        }
      ]}>
        
        <Text style={[globalStyles.title, { color: "#2c3e50", textAlign: "center", fontSize: 32 }]}>
          Student App
        </Text>

        <TouchableOpacity 
          style={[globalStyles.button, { backgroundColor: "#4a90e2" }]} 
          onPress={() => navigation.navigate("Profile")}
        >
          <Text style={globalStyles.buttonText}>Go to Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[globalStyles.button, { backgroundColor: "#4a90e2" }]} 
          onPress={() => navigation.navigate("Settings")}
        >
          <Text style={globalStyles.buttonText}>Go to Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[globalStyles.button, { backgroundColor: "#4a90e2" }]} 
          onPress={() => navigation.navigate("Contact")}
        >
          <Text style={globalStyles.buttonText}>Go to Contact</Text>
        </TouchableOpacity>
        
      </View>
    </ImageBackground>
  );
}
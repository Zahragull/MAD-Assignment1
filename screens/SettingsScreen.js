import React, { useState } from "react";
import { View, Text, Switch, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalStyles } from "../Style/globalStyle";

export default function SettingsScreen({ navigation }) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <SafeAreaView style={[globalStyles.safeArea, { backgroundColor: darkMode ? "#121212" : "#fff" }]}>
      <View style={globalStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={globalStyles.backLink}>← Back</Text>
        </TouchableOpacity>
        <Text style={[globalStyles.headerTitle, { color: darkMode ? "#fff" : "#000" }]}>Settings</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={globalStyles.container}>
        <View style={[styles.card, { backgroundColor: darkMode ? "#1e1e1e" : "#f9f9f9" }]}>
          <Text style={{ color: darkMode ? "#fff" : "#333", fontSize: 18 }}>Dark Mode</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', justifyContent: 'space-between', width: '90%', padding: 20, borderRadius: 10, alignItems: 'center' }
});
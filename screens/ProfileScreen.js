import React, { useState } from "react";
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalStyles } from "../Style/globalStyle";

export default function ProfileScreen({ navigation }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={globalStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={globalStyles.backLink}>← Back</Text>
        </TouchableOpacity>
        <Text style={globalStyles.headerTitle}>Profile</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={globalStyles.container}>
        <Image 
          source={{ uri: "https://i.pravatar.cc/150" }} 
          style={styles.profileImage} 
        />

        <View style={globalStyles.inputGroup}>
          <Text style={globalStyles.label}>Full Name</Text>
          <TextInput style={globalStyles.input} value={name} onChangeText={setName} />
        </View>

        <View style={globalStyles.inputGroup}>
          <Text style={globalStyles.label}>Age</Text>
          <TextInput style={globalStyles.input} value={age} onChangeText={setAge} keyboardType="numeric" />
        </View>

        <TouchableOpacity style={globalStyles.button} onPress={() => alert("Saved!")}>
          <Text style={globalStyles.buttonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  profileImage: { width: 120, height: 120, borderRadius: 60, marginBottom: 30, borderWidth: 2, borderColor: "#eee" }
});
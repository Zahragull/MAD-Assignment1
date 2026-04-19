import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalStyles } from "../Style/globalStyle";

export default function ContactScreen({ navigation }) {
  const [msg, setMsg] = useState("");

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={globalStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={globalStyles.backLink}>← Back</Text>
        </TouchableOpacity>
        <Text style={globalStyles.headerTitle}>Contact</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={globalStyles.container}>
        <View style={globalStyles.inputGroup}>
          <Text style={globalStyles.label}>Your Message</Text>
          <TextInput 
            style={[globalStyles.input, { height: 100 }]} 
            multiline 
            value={msg} 
            onChangeText={setMsg} 
            placeholder="How can we help?"
          />
        </View>

        <TouchableOpacity style={globalStyles.button} onPress={() => alert("Sent!")}>
          <Text style={globalStyles.buttonText}>Send Message</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
import * as NavigationBar from "expo-navigation-bar";
import { useEffect } from "react";

import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function RootLayout() {
  
  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden');
  }, []);
  
  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.topStyle} />
        <View style={styles.childStyle}>
          <Text>Hello Mobile World, Anurag is here</Text>
        </View>

        //Bottom Toolbar
        <View style={styles.bottomtoolbar}>
          
          <TouchableOpacity style={styles.toolbaritem}>
            <Text style={styles.fontItem}>⌂</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.toolbaritem}>
            <Text style={styles.fontItem}>⌕</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.toolbaritem}>
            <Text style={styles.fontItem}>♡</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toolbaritem}>
            <Text style={styles.fontItem}>☻</Text>
          </TouchableOpacity>
        </View>
      <SafeAreaView/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "maroon",  
  },

  topStyle: {
    padding:5,
    backgroundColor: "black",  
  },

  childStyle: {
    flex: 1,
    backgroundColor: "maroon",
  },

  bottomtoolbar: {
    backgroundColor: "white",
    borderRadius: 50,
    marginHorizontal: 10,
    marginBottom: 5,
    height: 50,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-around"
  },

  toolbaritem: {
    alignItems: "center",
  },

  fontItem: {
    fontSize: 25,
  }

});
import React from "react";
import { View, Text, Button } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Carousels from "./Carousel";

function Home({navigation}) {
  const onPress = () => {
    console.log("Button Pressed");
    navigation.navigate("Detail");
  }
  const Stack = createNativeStackNavigator();
  return (
    <View>
      <Button title="Go to Detail" onPress={onPress} />
      <Carousels />  
    </View>
  );
}

export default Home;

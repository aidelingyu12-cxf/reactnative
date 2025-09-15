import React from "react";
import { View, Text, Button } from "react-native";

function Home({navigation}) {
  const onPress = () => {
    console.log("Button Pressed");
    navigation.navigate("Detail", {"test": "from home"});
  }
  return (
    <View>
      <Text>Home</Text>
      <Button title="Click Me" onPress={onPress} />
    </View>
  );
}

export default Home;

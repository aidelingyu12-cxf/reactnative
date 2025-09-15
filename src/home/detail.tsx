import React from "react";
import { View, Text } from "react-native";
function Detail({route}) {
  const {test} = route.params;
  console.log(test);
  return (
    <View>
      <Text>test:{test}</Text>
    </View>
  );
}

export default Detail;

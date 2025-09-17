import React from "react";
import { View, Text, Image } from "react-native";


function Detail() {

  return (
    <View>
      <Text>Detail Screen</Text>
      <Image source={require('../assets/pics/p_cat2.png')} style={{width: '100%', height: 200}} />
      <Image source={require('../assets/pics/flink_squirrel_200_color.png')} style={{width: '100%', height: 200}} />
      <Image source={require('../assets/pics/KoalaBear200x200.jpg')} style={{width: '100%', height: 200}} />
    </View>
  );
}

export default Detail;

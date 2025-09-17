import React from "react";
import {Dimensions} from "react-native";

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

function wp( percentage: number ) {
  const value = screenWidth * percentage /100;
  return Math.round(value);
}

function hp( percentage: number ) {
  const value = screenHeight * percentage /100;
  return Math.round(value);
}

export { screenWidth, screenHeight, wp, hp };
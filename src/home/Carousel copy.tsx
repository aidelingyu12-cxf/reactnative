import React from 'react';
import { Dimensions, View, Image, StyleSheet } from 'react-native';
import ReCarousel from 'react-native-reanimated-carousel';
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const HEIGHT = Math.round(width * 0.6);

// 你之前给的本地图片（必须 require）
const DATA = [
  require('../assets/pics/p_cat2.png'),
  require('../assets/pics/flink_squirrel_200_color.png'),
  require('../assets/pics/KoalaBear200x200.jpg'),
];

function Dot({ index, progress }: { index: number; progress: Animated.SharedValue<number> }) {
  const rStyle = useAnimatedStyle(() => {
    const w = interpolate(progress.value, [index - 1, index, index + 1], [8, 24, 8], Extrapolation.CLAMP);
    const opacity = interpolate(progress.value, [index - 1, index, index + 1], [0.4, 1, 0.4], Extrapolation.CLAMP);
    return { width: w, opacity };
  });
  return <Animated.View style={[styles.dot, rStyle]} />;
}

export default function Carousels() {
  const progress = useSharedValue(0);

  return (
    <View style={{ width, height: HEIGHT }}>
      <ReCarousel
        width={width}
        height={HEIGHT}
        data={DATA}
        pagingEnabled
        loop
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item} style={styles.image} resizeMode="contain" />
          </View>
        )}
        onProgressChange={(_, absProgress) => {
          progress.value = absProgress; // 用于指示点动画
        }}
      />

      <View style={styles.dots}>
        {DATA.map((_, i) => (
          <Dot key={i} index={i} progress={progress} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%' },
  dots: { position: 'absolute', bottom: 8, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center' },
  dot: { height: 8, borderRadius: 4, backgroundColor: '#333', marginHorizontal: 4 },
});

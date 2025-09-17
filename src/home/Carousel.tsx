
import * as React from "react";
import { View, Image } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, { ICarouselInstance ,Pagination } from "react-native-reanimated-carousel";
import { Dimensions } from 'react-native';
const window = Dimensions.get('window'); //
 

const DATA = [
  require('../assets/pics/p_cat2.png'),
  require('../assets/pics/flink_squirrel_200_color.png'),
  require('../assets/pics/KoalaBear200x200.jpg'),
];
 
function Index() {
	const progress = useSharedValue<number>(0);
 	const ref = React.useRef<ICarouselInstance>(null);
	const onPressPagination = (index: number) => {
		ref.current?.scrollTo({
			/**
			 * Calculate the difference between the current index and the target index
			 * to ensure that the carousel scrolls to the nearest index
			 */
			count: index - progress.value,
			animated: true,
		});
	};

	return (
		<View
			id="carousel-component"
			dataSet={{ kind: "basic-layouts", name: "parallax" }}
		>
			<Pagination.Basic
				progress={progress}
				data={DATA}
				dotStyle={{ backgroundColor: "#262626" }}
				activeDotStyle={{ backgroundColor: "#f1f1f1" }}
				containerStyle={{ gap: 5, marginBottom: 10 }}
				onPress={onPressPagination}
			/>
			<Carousel
				autoPlayInterval={2000}
				data={DATA}
				height={258}
				loop={true}
				autoPlay={true}
				pagingEnabled={true}
				snapEnabled={true}
				width={window.width}
				style={{
					width: window.width,
				}}
				mode="parallax"
				modeConfig={{
					parallaxScrollingScale: 0.9,
					parallaxScrollingOffset: 50,
				}}
				onProgressChange={progress}
        // onProgressChange={(_, abs) => { progress.value = abs; }}
        renderItem = {({item}) => (
          <Image source={item} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
        )}

			/>

		</View>
	);
}
 
export default Index;
 
import CategoryGridTitle from "../components/CategoryGridTitle";
import { CATEGORIES } from "../data/dummy-data";

import { FlatList } from "react-native";


function CategoryScreen({navigation}) {
    function renderCategoryItem(itemData) {
    
        function PressHandler() {
            navigation.navigate('MealsOverview', {
                categoryId:itemData.item.id,
            });
}

    return <CategoryGridTitle
        title={itemData.item.title}
        color={itemData.item.color}
        onPress={PressHandler }
    />; 
}

    return <FlatList
        data={CATEGORIES} 
        keyExtractor={(item) =>item.id}
        renderItem={renderCategoryItem}  
        numColumns={2}
    />
}


export default CategoryScreen;


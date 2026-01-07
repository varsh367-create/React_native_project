import { Pressable, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons";

function IconButton({ icon, color, onPress }) {
    return (
        <Pressable onPress={onPress} style={styles.pressed}>
            <Ionicons name={icon} size={24} color={color} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    pressed: {
        opacity: 0.7,
    },
});

export default IconButton;

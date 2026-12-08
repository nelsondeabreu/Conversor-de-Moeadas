import { Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";

export function Button({variant = 'primary',text, OnPress, isSelected}) {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                isSelected && (variant === 'primary' ? styles.buttonPrimary : styles.buttonSecondary)
            ]}
            onPress={OnPress}
        >
            <Text style={styles.buttonText}>
                {text}
            </Text>
        </TouchableOpacity>
    )
}
import { Text, View } from "react-native"


export const ResultCard = ({result}) => {
    return(
        <View>
            <Text style={{color:'#ffff'}}>
                Resultado: {parseFloat(result).toFixed(2)}
            </Text>
        </View>
    )
}
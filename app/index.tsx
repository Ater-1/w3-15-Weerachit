import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function App(){

    const router = useRouter()

    return(
        <View style={styles.box} >
            <Text style= {styles.textTitle}>HOME</Text>
            <Button  title="คำนวณพื้นที่สี่เหลี่ยม" onPress={() => router.navigate('/rectangle')} />
            <Button title="คำนวณหามวล" onPress={() => router.navigate('/mass')}/>
        </View>
    )
}

const styles = StyleSheet.create({
    box:{
        flex: 1,
        backgroundColor: "lightblue",
        justifyContent: "center",
        alignItems: "center",
        gap:20
    },
    textTitle:{
        fontSize:22,
        fontWeight:"700",
        color:"white",
        
    }
})
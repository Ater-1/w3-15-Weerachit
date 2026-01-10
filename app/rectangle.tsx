import { useState } from "react";
import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";


export default function Rectangle() {

    const [area, setArea] = useState(0)
    const [width, setWide] = useState(0)
    const [length, setLength] = useState(0)
    const router = useRouter()

    function rectangleCal() {
        var result = width * length
        setArea(result)
    }

    return (
        <View style={styles.box}>

            <Text style={styles.textTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>

            <Text>ความกว้าง คือ {width} ชม.</Text>
            <Text>ความยาว คือ {length} ชม.</Text>
             <Text>พื้นที่สี่เหลี่ยม คือ {area} ตร.ชม.</Text>
             
            <TextInput style={styles.TextInput}
                placeholder="กรอกความกว้าง"
                placeholderTextColor="gray"
                value={width.toString()}
                onChangeText={(w) => setWide(Number(w))}
            />

            <TextInput style={styles.TextInput}
                placeholder="กรอกความยาว"
                placeholderTextColor="gray"
                value={length.toString()}
                onChangeText={(l) => setLength(Number(l))}
            />

           

            <View style={{ flexDirection: "row", gap: 15 }}>
                <Button title="HOME" onPress={() => router.navigate('/')} />
                <Button title="คำนวณ" onPress={() => rectangleCal()} />
                
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        flex: 1,
        backgroundColor: "lightblue",
        justifyContent: "center",
        alignItems: "center",
        gap: 20
    },
    textTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "black",
    },
    TextInput: {
        borderWidth: 1,
        borderColor: "white",
        width: "80%",
        borderRadius: 10

    }
})

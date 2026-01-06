import { useState } from "react";
import { useRouter } from "expo-router";
import { View, Button, Text, TextInput, StyleSheet } from "react-native";

export default function Mass() {

    const [density, setDensity] = useState(0)
    const [amount, setAmount] = useState(0)
    const [compute, setCompute] = useState(0)
    const router = useRouter()

    function ConstantMass() {
        var mass = density / amount
        setCompute(mass)

    }
    return (

        <View style={stylepute.box}>

            <Text style={stylepute.textTitle}>คำนวณมวล</Text>

            <Text>มวล คือ {density} kg</Text>
            <Text>ปริมาตร คือ {amount} m3</Text>

            <TextInput style={stylepute.TextInput}
                placeholder="กรอกค่ามวล"
                placeholderTextColor="black"
                value={density.toString()}
                onChangeText={(m) => setDensity(Number(m))}
            />

            <TextInput style={stylepute.TextInput}
                placeholder="กรอกค่าปริมาณ"
                placeholderTextColor="black"
                value={amount.toString()}
                onChangeText={(a) => setAmount(Number(a))}
            />

            <Text> ความหนาแน่น คือ {compute} kg/m3</Text>

            <View style={{ flexDirection: "row", gap: 15 }}>
                <Button title="HOME" onPress={() => router.navigate('/')} />
                <Button title="คำนวณ" onPress={() => ConstantMass()} />
            </View>

        </View>
    )
}

const stylepute = StyleSheet.create({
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
        color: "dlack",
    },
    TextInput: {
        borderWidth: 1,
        borderColor: "black",
        width: "80%",
        borderRadius: 10

    }
})
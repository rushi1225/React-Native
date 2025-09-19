import { View, Text, StyleSheet } from "react-native";
import React from "react";

function TextInput() {
    return (
        <View style={styles.container}>
            <Text style={styles.headerText}>Text Input Component</Text>
            <TextInput placeholder='write something' style={styles.TextInput}></TextInput>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#e0f7fa',
    },
    headerText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#00796b',
    },
    TextInput: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        paddingHorizontal: 10,
        marginVertical: 10,
    }
});


export default TextInput;
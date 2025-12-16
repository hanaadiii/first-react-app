import React from "react"
import { Text, StyleSheet, View, FlatList } from "react-native";

const students = [
    { name: "Zana", surname: "Husanović", age: "15" },
    { name: "Sanja", surname: "Hardaga", age: "45" },
    { name: "Emin", surname: "Rokša", age: "14" },
]

const ListScreen = () => {
    return (
        <View>
            <Text>List of students</Text>
            <FlatList
                data={students}
                renderItem={({ item }) => {
                    return
                    <Text>
                        {item.name} {item.surname} - {item.age}
                    </Text>
                }} />
        </View>
    );
}

const style = StyleSheet.create({});

export default ListScreen;

đ
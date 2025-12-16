import React from "react";
import { Text, StyleSheet, View, FlatList } from "react-native";

const schedule = [
    {id: "1", subject: "Likovno", time: "8:00 -- 8:45"},
    {id: "2", subject: "Engleski", time: "8:50 -- 9:35"},
    {id: "3", subject: "Matematika", time: "9:40 -- 10:25"},
    {id: "4", subject: "Tehničko", time: "10:45 -- 11:30"},
    {id: "5", subject: "Bosanski jezik", time: "11:35 -- 12:20"},
    {id: "6", subject: "Hemija", time: "12:25 -- 13:10"},
]

const ExampleScreen = () => {
    return (
        <View>
            <Text>Raspored časova</Text>
            <FlatList
            data={schedule}
            renderItem={({ item }) => {
                return
                                    <Text>
                                        {item.subject} - {item.time}
                                    </Text>
            }}/>
        </View>
    )
}

export default ScheduleScreen;
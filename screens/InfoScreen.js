import React from "react";
import {View, Text, FlatList} from "react-native";

const InfoScreen = () => {
    let firstName = "Hanadi";
    let surname = "Hardaga";
    let fullName = firstName + " " + surname;

    const studentsInfo = [
        {id:"1", label: "Students first name is ", value: firstName},
        {id:"2", label: "Students last name is ", value: surname},
        {id:"3", label: "Students full name is ", value: fullName},
        {id:"4", label: "Students date of birth is ", value: "12.02.2011."},
        {id:"5", label: "Student lives in ", value: "Sarajevo"},
        {id:"6", label: "Students school name is ", value: "Osman Nuri Hadžić"},
    ];

    const studentsHobbies = [
        {id:"1", hobby:"Playing volleyball"},
        {id:"2", hobby:"Spending time with friends"},
        {id:"3", hobby:"Watching movies"},
        {id:"4", hobby:"Listening to music"},
    ]

    return (
        <View>
            <Text>Information about a student</Text>

            <FlatList
            data={studentsInfo}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <Text>
                    {item.label}: {item.value}
                </Text>
            )}
            />

        <Text> Student's hobbies </Text>

        <FlatList 
        data={hobbies}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
                <Text>
                    {item.hobby}
                </Text>
            )}
        />
        </View>
    );
};

export default InfoScreen;

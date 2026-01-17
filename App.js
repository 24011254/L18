import React,{useState, useEffect} from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image} from 'react-native';
import styles from './Styles.js';

let originalData = [];

const App = () => {
    const [myData, setMyData] = useState([]);

    //Ex 1B
    useEffect(() => {
        //Add fetch() - Exercise 1A
        const myurl = "https://onlinefemalecustomerssizeappwebservice.onrender.com/allsizes"
        fetch(myurl)
            .then((response) => {
                return response.json();
            })
            .then((myJson) => {
                setMyData(myJson);
                originalData = myJson;
            })
    }, [])

    const FilterData = (text) => {
        if (text!='') {
            let myFilterData = originalData.filter((item) => String(item.id).includes(text));
            setMyData(myFilterData);
        } else {
            setMyData(originalData);
        }
    }

    const renderItem = ({item, index}) => {
        return (
            <View style={styles.card}>
                <Text>{item.id}</Text>
                <Text>{item.shoulders_cm}</Text>
                <Text>{item.bust_cm}</Text>
                <Text>{item.waist_cm}</Text>
                <Text>{item.hips_cm}</Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar/>
            <Text>Search:</Text>
            <TextInput style={{borderWidth:1}} onChangeText={(text) => {FilterData(text)}} />
            <FlatList data={myData} renderItem={renderItem} keyExtractor={(item) => String(item.id)}/>
        </View>
    );
}

export default App;

//OpenAI. (2026). ChatGPT (GPT-5.2) [Large language model]. https://chat.openai.com/
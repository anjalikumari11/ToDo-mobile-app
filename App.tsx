import React, { useState } from 'react'
import { View, Text, StyleSheet, TextInput, Pressable, FlatList } from 'react-native'

function App() {
  const [inputValue, setInputValue] = useState('');
  const [list, setList] = useState([]);

  const handleSubmit = () => {
    if (inputValue.trim() === "") return;
    setList([...list, inputValue]);
    setInputValue("");
  };
  const handleDelete = (index) => {
    const updatedList = list.filter((item, i) => i !== index);
    setList(updatedList);
  }

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 30, marginVertical: 10, textAlign: "center" }}>Todo List  </Text>
      <View style={styles.searchBox}>
        <TextInput
          onChangeText={text => setInputValue(text)}
          value={inputValue}
          style={styles.input}
          placeholder="Enter text here..."
        />
        <Pressable onPress={handleSubmit} style={styles.addbox}>
          <Text style={styles.addboxInput}>Add</Text>
        </Pressable>
      </View>
      <Text style={styles.menu}>Menu:</Text>
      {list.length > 0 ?

        <FlatList
          style={{ padding: 20 }}
          data={list}
          renderItem={({ item, index }) => (
            <View style={styles.menuList}>
              <Text style={styles.listText}>{item}</Text>
              <Pressable style={styles.deletebtn} onPress={() => handleDelete(index)}>
                <Text style={styles.deleteText}>Delete</Text>
              </Pressable>
            </View>
          )}
        >

        </FlatList>
        :
       <View style={{padding:20}}>
         <View style={styles.menuList}>
          <Text>No item in you todo list</Text>
        </View>
       </View>
      }

    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
  },
  searchBox: {
    flexDirection: "row",
    gap: 10
  },
  addbox: {
    paddingHorizontal: 30,
    paddingVertical: 10,

    borderRadius: 10,
    backgroundColor: "green",
  },
  addboxInput: {
    color: "white",
    fontSize: 20
  },
  input: {
    borderWidth: 1,
    borderBlockColor: "gray",
    width: 280,
    borderRadius: 10,
    marginLeft: 10
  },
  menu: {
    padding: 10,
    fontSize: 25,
    fontWeight: 500,
    marginVertical: 10,
  },
  menuList: {
    borderWidth: 1,
    borderBlockColor: "green",
    borderRadius: 5,
    flexDirection: "row",
    display: "flex",
    justifyContent: "space-between",
    padding: 10,
    marginBottom: 10
  },
  listText:{
    width:275
  },
  deletebtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    height:33,
    backgroundColor: "red"
  },
  deleteText: {
    color: "white",
    textAlign:"center",
    fontSize: 15,
    fontWeight: 400
  }

})
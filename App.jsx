import React from 'react';
import { StyleSheet, Text, View, Image, Button } from 'react-native';

function App() {
  return (
    <View style={styles.container}>
      {/* Main Title */}
      <Text style={styles.text}>Rushikesh Bhingare</Text>

      {/* 3 Box Layout */}
      <View style={styles.boxContainer}>
        <View style={styles.box1}></View>
        <View style={styles.box2}></View>
        <View style={styles.box3}></View>
      </View>

      {/* Text Component */}
      <Text style={styles.mytext}>Text component</Text>

      {/* Image Component (online) */}
      <Image
        style={styles.logo}
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
      />

      {/* Image Component (local) */}
      <Image
        style={styles.image}
        source={require('./assets/first.jpeg')} // ✅ check folder name
      />

      {/* Button Component */}
      <View style={styles.buttonContainer}>
        <Button
          title="Click Me"
          onPress={() => alert('Button Pressed!')}
          color="green"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 20,
  },
  text: {
    fontSize: 30,
    color: 'blue',
    textAlign: 'center',
    marginBottom: 20,
  },
  boxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  box1: {
    width: 100,
    height: 100,
    backgroundColor: 'red',
    borderWidth: 2,
    borderColor: 'black',
  },
  box2: {
    width: 100,
    height: 100,
    backgroundColor: 'green',
    borderWidth: 2,
    borderColor: 'black',
  },
  box3: {
    width: 100,
    height: 100,
    backgroundColor: 'yellow',
    borderWidth: 2,
    borderColor: 'black',
  },
  mytext: {
    fontSize: 20,
    color: 'red',
    marginVertical: 10,
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginTop: 10,
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginTop: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'gray',
  },
  buttonContainer: {
    marginTop: 20,
    alignSelf: 'center',
    width: 150,
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default App;

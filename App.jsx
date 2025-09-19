import { StyleSheet, View, } from 'react-native';
import Basics from './src/components/Basics';
import TextInput from './src/components/TextInput';

function App() {

  return (
    <View style={styles.container}>
      <Basics />
      <TextInput />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;

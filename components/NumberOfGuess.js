import {Text,View, StyleSheet,Dimensions } from 'react-native';

function NumberOfGuess({truns,guess}){
return (
    <View style={style.trunnsContainer}>
      <Text style={style.text}># {truns}</Text>
      <Text style={style.text}>Opponent's Guess: {guess}</Text>
    </View>
);
};

export default NumberOfGuess;
const deviceWidth = Dimensions.get('window').width;

const style=StyleSheet.create({
trunnsContainer:{
borderColor:'#505bf3ff',
borderWidth:2,
borderRadius:20,
justifyContent:'space-between',
textAlign:'center',
padding: deviceWidth < 380 ? 6 : 10,         
marginVertical: deviceWidth < 380 ? 6 : 10,
backgroundColor:'#505bf3ff',
flexDirection:'row',
},
text: {
    color: 'white',
    fontSize: deviceWidth < 380 ? 12 : 16,       // smaller font on small screens
    // fontWeight: 'bold',
  },

});
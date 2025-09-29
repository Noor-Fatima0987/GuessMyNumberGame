import {Text,View, StyleSheet } from 'react-native';

function NumberOfGuess({truns,guess}){
return (
    <View style={style.trunnsContainer}>
        <Text># {truns}</Text>
        <Text>Opponent's Guess:  {guess}</Text>
    </View>
);
};

export default NumberOfGuess;

const style=StyleSheet.create({
trunnsContainer:{
borderColor:'#505bf3ff',
borderWidth:2,
borderRadius:20,
justifyContent:'space-between',
textAlign:'center',
padding:8,
backgroundColor:'#505bf3ff',
flexDirection:'row',
marginVertical:8,
},

});
import {View, Text ,StyleSheet,Image} from 'react-native';
import { useState } from 'react';
import Tittle from '../components/Tittle';
import PrimaryButton from '../components/PrimaryButton';



function GameOverScreen({numberRandom,roundsnumber,againStart}){
  const [playAgain,setPlayAgain] = useState('false');

    return (
     <View style={style.startOverContainer}>
      <View style={{flex:0.1,marginBottom:20,}}>
        <View style={style.overContainer}>
          <Tittle>Game Over </Tittle>
        </View>
       </View>
       <View  style={style.mainImageContainer}>
         <Image 
        //  resizeMode='fill'
           source={require('../assets/final.jpg')}
           style={{flex:1,borderRadius:'50%',width:'100%'}}
         />
       </View>
       <View style={style.startAgain}>
         <Text style={style.semeryStyle}>
           You needed <Text style={{ fontWeight:'bold'}}>{roundsnumber}</Text> rounds to guess the number 
           <Text style={{ fontWeight:'bold'}}> {numberRandom}</Text>.
         </Text>
       </View>
       <View style={style.againbutton}>
         <PrimaryButton  onPress={againStart}> 
            <Text style={{fontSize:20,color:'#3c0ef0ff',}}>New Game Start! </Text>
          </PrimaryButton>
       </View>
     </View>
    )
}

export default GameOverScreen;

const style=StyleSheet.create({
    startOverContainer:{
      flex:1,
      padding:20,
      marginTop:30,
    },
    overContainer:{
      borderColor:'#85d0f9ff',
      borderWidth:2,
      justifyContent:'center',
      alignItems:'center',
      borderRadius:20,
      padding:10,
      textAlign:'center',
      alignSelf:'center',  
    },
    mainImageContainer:{
      flex:0.5,
      justifyContent:'center',
      alignItems:'center',
    },
    imageContainer:{
      flex:1,
      backgroundColor:'blue',      
    },
    startAgain:{
        flex:0.1,
        textAlign:"center",
        padding:30,
        justifyContent:'center',
    },
    semeryStyle:{
      fontSize:23,
      color:'#1c0188ff',
    },
    againbutton:{
      flex:0.2,
      justifyContent:'center',
      alignItems:'center',
      alignSelf:'center',     
    },
});

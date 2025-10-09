import {View, Text ,StyleSheet,Image,useWindowDimensions,ScrollView} from 'react-native';
import { useState } from 'react';
import Tittle from '../components/Tittle';
import PrimaryButton from '../components/PrimaryButton';



function GameOverScreen({numberRandom,roundsnumber,againStart}){
  const { width, height } = useWindowDimensions();

  let imageSize = 350;

  if (width < 200) {
    imageSize = 150;
  }
  if(height < 400){
    imageSize = 80;
  }

  const imageStyle = {
    width: imageSize,
    height: imageSize+20,
    borderRadius: imageSize/2,
  }
  console.log(width,height,imageSize);

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
     <View style={[style.startOverContainer,{marginTop:  width>380 ? 20:8,}]}>
      <View style={{flex:0.1,marginBottom:30,}}>
        <View style={style.overContainer}>
          <Tittle>Game Over </Tittle>
        </View>
      </View>
      <View  style={[style.mainImageContainer]}>
         <Image 
           source={require('../assets/final.jpg')}
           style={[style.imageStyleContainer,imageStyle]}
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
    </ScrollView>
  )
}

export default GameOverScreen;

const style=StyleSheet.create({
    startOverContainer:{
      flex:1,
      padding:20,      
      // marginTop:  width<380 ? 20:8,
      // backgroundColor:'green',
    },
    overContainer:{
      flex:1,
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
      // flex:0.,
      //  backgroundColor:'blue', 
      justifyContent:'center',
      alignItems:'center',
      overflow:'hidden',
      textAlign:'center',
      marginBottom:20,
    },
    imageStyleContainer:{
      flex:1,
      // borderRadius:300,
      width:'100%',
    },
    // imageContainer:{
    //   flex:1,
    //   // backgroundColor:'blue',      
    // },
    startAgain:{
        flex:0.2,
        textAlign:"center",
        padding:20,
        justifyContent:'flex-end',
    },
    semeryStyle:{
      fontSize:23,
      color:'#1c0188ff',
    },
    againbutton:{
      flex:0.4,
      justifyContent:'center',
      alignItems:'center',
      alignSelf:'center',     
    },
});

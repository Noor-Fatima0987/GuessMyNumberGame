import { StyleSheet, ImageBackground } from 'react-native';
import MainScreen from './screen/MainScreen';
import {LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import GamePlayingScreen from './screen/GamePlayingScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import GameOverScreen from './screen/GameOverScreen';


export default function App() {  
  const [pickedNumber,setpickedNumber] =useState();
  const [gameOver,setGameOver] = useState(false); 
  const [rounds,setrounds] = useState(0);

  

  function gameAgainstart(){
    // console.log('noor');
    setpickedNumber(null);
    setrounds(0);
    setGameOver(false);
    // screen=<MainScreen userNumber={onPickedHandler}/>
  }

  function incrementRounds(){
    setrounds(rounds+1);
  }

  function onPickedHandler(chosenumber){
    setpickedNumber(chosenumber);
  }
  function overGame(){
    setGameOver(true);
  }

  let screen=<MainScreen userNumber={onPickedHandler}/>

  if(pickedNumber){
    screen=<GamePlayingScreen userChose={pickedNumber} gameOver={overGame} updateRounds={incrementRounds}/>
  }

  if(gameOver&& pickedNumber)
  {
    screen=< GameOverScreen numberRandom={pickedNumber} roundsnumber={rounds} againStart={gameAgainstart}/>
  }


  return (
   <LinearGradient 
     colors={['#3c0ef0ff','#1574afff']}
     style={styles.mainScreenContainer}> 
     <ImageBackground 
       source={require('./assets/download.jpg')}
       resizeMode="cover"
       style={styles.mainScreenContainer}
       imageStyle={styles.screenContainer}
     >
      <SafeAreaView  style={styles.mainScreenContainer}>
        {screen}
      </SafeAreaView>
      
     </ImageBackground>
   </LinearGradient>
  );
};

const styles = StyleSheet.create({
  mainScreenContainer:{
    flex:1,
  },
  screenContainer:{
    opacity:0.25,
  },
});

import { StyleSheet ,Text,View ,Alert , FlatList,useWindowDimensions} from "react-native";
import { useState ,useEffect} from "react";
import PrimaryButton from "../components/PrimaryButton";
import Tittle from "../components/Tittle";
import {Ionicons } from '@expo/vector-icons';
import NumberOfGuess from "../components/NumberOfGuess";

let minNumber=1;
let maxNumber=100;

function generateRandomNumber(min, max, exclude) {
  const rndNum = Math.floor(Math.random() * (max - min)) + min;
  

  if (rndNum === exclude) {
      return generateRandomNumber(min, max, exclude);
  }
  return rndNum;
}

function gamePlayingScreen({userChose,gameOver,updateRounds}){
  const initalRandom=generateRandomNumber(1,100,userChose);
  const [randomGenerate,setRandomGenerate] = useState(initalRandom) ;
  const [gameRounds,setGameRounds] = useState([initalRandom]);
  const { width, height } = useWindowDimensions();
  

  useEffect(()=>{
    if(randomGenerate===userChose)
    {
      gameOver();
    }
    },[
     gameOver,randomGenerate,userChose
    ]
  )

  const nextGuessHandler = (direction) => {
    if(
    (direction==='lower'&&randomGenerate<userChose) ||
    (direction==='greater'&&randomGenerate>userChose)
    ) 
    {
      Alert.alert("Don't lie!",'you know that this is wrong',
      [{text:'Sorry',style:'cancel'},]);
      return;
    }
    if(direction==='greater'){
      minNumber=randomGenerate+1;
    }
    else{
      maxNumber=randomGenerate;
    }
    const newRandonNumber = generateRandomNumber(minNumber,maxNumber,randomGenerate);
    setRandomGenerate(newRandonNumber);
    updateRounds();
    setGameRounds(roundsNumber =>[newRandonNumber,...roundsNumber]);
    // console.log(newRandonNumber, userChose);
  };
  const trunsNumber =gameRounds.length;

  let content=(<>
    <View style={styles.numbercontainer}>
      <Text  style={styles.randomText}> 
       {randomGenerate}
      </Text>
    </View>
    <View style={styles.heigherContrainer}>
      <View style={styles.heighterText}>
        <Text  style={styles.randomText}>
          Heighter or Lower
        </Text>
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.buttonOne}>
          <PrimaryButton onPress={()=> nextGuessHandler('lower')}> 
           <Ionicons name="remove" size={23} color="black" />
             </PrimaryButton>
        </View>
        <View  style={styles.buttonOne}>
         <PrimaryButton onPress={()=> nextGuessHandler('greater')}>
            <Ionicons name="add" size={23} color="black" />
         </PrimaryButton>
       </View>
      </View>
    </View>
  </>);

  if ( width >500){
    content=(<>
     <View style={{flexDirection:'row',alignItems:'center'}}>
      <View style={styles.buttonOne}>
          <PrimaryButton onPress={()=> nextGuessHandler('lower')}> 
           <Ionicons name="remove" size={23} color="black" />
          </PrimaryButton>
       </View>
      <View style={styles.numbercontainer}>
       <Text  style={styles.randomText}> 
         {randomGenerate}
       </Text>
      </View>
      <View  style={styles.buttonOne}>
        <PrimaryButton onPress={()=> nextGuessHandler('greater')}>
          <Ionicons name="add" size={23} color="black" />
        </PrimaryButton>
      </View>
    </View>
    </>);
  }

 return(
  <View style={styles.mainContainer}>
    <View  style={styles.opponentContainer}>
      <Tittle> Opponent Guess</Tittle>
    </View>
    {content}
    <View style={styles.guessContainer}>
      <FlatList
        data={gameRounds}
        renderItem={(dataitem) => <NumberOfGuess 
          guess={dataitem.item} 
          truns={trunsNumber-dataitem.index} />}
        keyExtractor={(item) => item}
      />
    </View>
  </View>
  
 );
};

export default gamePlayingScreen;

const styles=StyleSheet.create({
  mainContainer:{
    flex:1,
    padding:30,
    marginTop:30,
  },
  opponentContainer:{
   borderColor:'#85d0f9ff',
   borderWidth:2,
   justifyContent:'center',
   alignItems:'center',
  //  backgroundColor:'#505bf3ff',
   borderRadius:20,
   marginBottom:40,
   padding:15,
   
  },
  
  numbercontainer:{
   width:'20%',
   alignSelf:'center',  
   textAlign:'center',
   borderColor:'#85d0f9ff',
   borderWidth:2,
   padding:10,
   justifyContent:'center',
   alignItems:'center',
   borderRadius:20,
   marginBottom:40,
  },
  heigherContrainer:{
   flex:0.3,
   borderColor:'#505bf3ff',
   borderWidth:2,
   justifyContent:'center',
   alignItems:'center',
   backgroundColor:'#505bf3ff',
   borderRadius:20,
   marginBottom:10,
   padding:10,
  },
  randomText:{
    fontSize:30,
    fontFamily:'bold',
    color:'#85d0f9ff',
  },
  guessContainer:{
    flex:1,
    padding:10,
  },
  buttonsContainer:{
  //  flex:0.5,
   flexDirection:'row'
  },
  heighterText:{
     marginBottom:15,
    // flex:0.5,
  },
  buttonOne:{
    flex:1,
  },
});

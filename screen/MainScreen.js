import {
   StyleSheet, View,TextInput ,Alert, useWindowDimensions,
   KeyboardAvoidingView,ScrollView
} from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { useState } from "react";
import Tittle from "../components/Tittle";


 
 function mainScreen({userNumber}){
   const [enteredNumber,setEnterNumber]=useState('');

   const { width, height } = useWindowDimensions();

   function handlerNumber(enteredtext){
      setEnterNumber(enteredtext);
   }

  function confirmHandler(){
      const number=parseInt(enteredNumber);
      if(number<=0||number>99||isNaN(number))
      {
         Alert.alert('Invalid number ',
            'Please enter a valid number .Number must be between 1 to  99, ',
            [{text:'Okay',style:'destructive', onPress:reSetHandler}]
         )
         return;
      }
      
      userNumber(number);
   }

   function reSetHandler(){
      setEnterNumber('');
   }
    
     const marginTopDevice = height < 380 ? 30 :100;
   return(
      <ScrollView>
        <KeyboardAvoidingView style={{flex:1}} behavior='position'>
          <View style={[style.startContainer, {margingTop:marginTopDevice}]}>
            <View style={style.startText}> 
              <Tittle>Guess My Number!</Tittle>
           </View>
           <View style={style.mainContainer}>
             <View>
              <Tittle>Enter your Number</Tittle>
            </View>
            <TextInput style={style.numberTextcontainer}
             value={enteredNumber}
             onChangeText={handlerNumber}
              maxLength={2} 
              keyboardType='number-pad'
              autoCapitalize="none"
              autoCorrect={false}
            />
            <View style={style.buttonContainer}>
              <View style={style.button}>
                 <PrimaryButton onPress={reSetHandler}>Reset</PrimaryButton>
                 
              </View>
              <View style={style.button}>
                 <PrimaryButton onPress={confirmHandler}>Confirm</PrimaryButton>
              </View>
            </View>
         </View>
        </View>
      </KeyboardAvoidingView>
   </ScrollView>
   
   );

};
export default mainScreen;


const style=StyleSheet.create({
   startContainer:{
    flex:1,
    padding: 20,
    marginTop:40, 
  },
   startText:{
   borderColor:'#85d0f9ff',
   borderWidth:2,
   justifyContent:'center',
   alignItems:'center',
   borderRadius:20,
   marginBottom: 50,
   padding: 20,
   textAlign:'center',
   alignSelf:'center', 
   },
    mainContainer:{
       justifyContent:'center',
       alignItems:'center',
       marginTop:20,
      //  marginHorizontal:20,
       borderRadius:18,
      padding:  20,
       backgroundColor:'#505bf3ff',
       shadowColor:'black',
       shadowOffset:{width:4, height:10},
       elevation:20,
       shadowOpacity:0.25,
       shadowRadius:8,
    },
    numberTextcontainer:{
      //  flex:0.5,
       borderBottomColor:'#85d0f9ff',
       borderBottomWidth:3,
      //  marginVertical:0,
       fontSize:30,
       color:'#85d0f9ff',
       fontWeight:'bold',
       height:60,
       width:50,
       textAlign:'center',
       marginBottom:10,
    },
    buttonContainer:{
      // flex:0.5,
      // justifyContent:'center',
      flexDirection:'row',
    },
    button:{
      flex:1,
    },
});
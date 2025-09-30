import { View,Text,StyleSheet ,Pressable} from "react-native";


function primaryButton({children,onPress}){
   
    return(
      <View style={styles.buttonOuterStyle}>
        <Pressable 
        style={({pressed}) => pressed ? [styles.buttonInnerStyle,styles.pressed]: styles.buttonInnerStyle}
        onPress={onPress}
        android_ripple={{color:'#0ca5f8ff',foreground:true}}>
        <Text style={styles.textStyle}>{children}</Text>
       {/* style={{opacity:0.75 }}  */}
        </Pressable>
      </View>
    );
}

export default primaryButton;

const styles=StyleSheet.create({
  buttonOuterStyle:{
    margin:5,
    overflow:'hidden',
  },
  buttonInnerStyle:{ 
    elevation:4, 
  },
  textStyle:{
    backgroundColor:'#4dbdfaff',
    borderRadius:20,
    textAlign:'center',
    color:'black',
    paddingVertical:5,
    paddingHorizontal:10,
  },
  pressed:{
    opacity:0.75,
  },

});
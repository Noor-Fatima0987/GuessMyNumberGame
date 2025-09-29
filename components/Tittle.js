import { StyleSheet,View,Text } from "react-native";

function Tittle({children}){
   return(
     <Text style={styles.opponentText}>
        {children}
     </Text>
   );
};

export default Tittle;

const styles = StyleSheet.create({
   opponentText:{
     fontSize:30,
     fontFamily:'bold',
     color:'#85d0f9ff',
   },

});

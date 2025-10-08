import { View, Text, StyleSheet, Pressable, Dimensions } from "react-native";

function PrimaryButton({ children, onPress }) {
  return (
    <View style={styles.buttonOuterStyle}>
      <Pressable
        style={({ pressed }) =>
          pressed
            ? [styles.buttonInnerStyle, styles.pressed]
            : styles.buttonInnerStyle
        }
        onPress={onPress}
        android_ripple={{ color: "#0ca5f8ff", foreground: true }}
      >
        <Text style={styles.textStyle}>{children}</Text>
      </Pressable>
    </View>
  );
}

export default PrimaryButton;


const deviceWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  buttonOuterStyle: {
    margin: deviceWidth < 380 ? 3 : 5,     
    overflow: "hidden",
  },
  buttonInnerStyle: {
    elevation: 4,
    borderRadius: deviceWidth < 380 ? 15 : 20, 
  },
  textStyle: {
    backgroundColor: "#4dbdfaff",
    borderRadius: deviceWidth < 380 ? 15 : 20,
    textAlign: "center",
    color: "black",
    paddingVertical: deviceWidth < 380 ? 4 : 8,  
    paddingHorizontal: deviceWidth < 380 ? 8 : 12,
    fontSize: deviceWidth < 380 ? 14 : 18,        
    // fontWeight: "600",
  },
  pressed: {
    opacity: 0.75,
  },
});

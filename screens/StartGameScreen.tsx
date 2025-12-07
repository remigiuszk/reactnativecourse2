import { StyleSheet, TextInput, View } from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";

export const StartGameScreen = () => {
  return (
    <View style={styles.inputContainer}>
      <TextInput style={styles.numberInput} maxLength={2} keyboardType="number-pad"></TextInput>
      <PrimaryButton>Reset</PrimaryButton>
      <PrimaryButton>Confirm</PrimaryButton>
    </View>
  );
};

const styles = StyleSheet.create({
    inputContainer:{
        marginTop: 100,
        padding: 16,
        backgroundColor:'#3b0520',
        borderRadius:8,
        marginHorizontal:24,
        elevation: 4, //andoid only
        shadowColor: 'black', //ios
        shadowOffset: { width: 0, height: 2}, // updown/leftright - ios
        shadowRadius: 6, //how much it expands
        shadowOpacity: 0.25 //transparency
    },
    numberInput: {
      height:50,
      width:50,
      fontSize:26,
      borderBottomColor: '#ddb52f',
      borderBottomWidth: 2,
      color: '#ddb52f',
      marginVertical: 8,
      fontWeight: "bold",
      textAlign:"center"
    }
})

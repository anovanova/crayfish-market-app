import { StyleSheet, TextInput } from "react-native";

export default function Input({ inputType, ...props }) {
  if (inputType === "text") {
    return <TextInput style={styles.textInp} {...props} />;
  }
  if (inputType === "password") {
    return (
      <TextInput secureTextEntry={true} style={styles.textInp} {...props} />
    );
  }
}

const styles = StyleSheet.create({
  textInp: {
    backgroundColor: "#E6E6E6",
    padding: 18,
    borderRadius: 6,
  },
});

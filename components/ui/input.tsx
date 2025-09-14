import { StyleSheet, TextInput } from "react-native";

export default function Input({ inputType, ...props }) {
  if (inputType === "text") {
    return <TextInput style={styles.textInp} {...props} />;
  }
}

const styles = StyleSheet.create({
  textInp: {
    backgroundColor: "#F2F2F2",
    padding: 18,
    borderRadius: 6,
  },
});

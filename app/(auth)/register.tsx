import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { StyleSheet, Text, View } from "react-native";

export default function Login() {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Input inputType="text" placeholder="Email" />
        <Input inputType="password" placeholder="Password" />
        <Input inputType="password" placeholder="Confirm Password" />
      </View>
      <Button>
        <Text style={styles.text}>Register</Text>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  inputContainer: {
    justifyContent: "center",
    flex: 1,
    gap: 10,
  },
  text: {
    fontWeight: 500,
    fontSize: 16,
  },
});

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { StyleSheet, Text, View } from "react-native";

export default function Login() {
  return (
    <View style={styles.container}>
      <Input inputType="text" placeholder="Email" />
      <Input inputType="text" placeholder="Password" />
      <Button>
        <Text style={styles.text}>Login</Text>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 12,
  },
  text: {
    fontWeight: 600,
    fontSize: 18,
  },
});

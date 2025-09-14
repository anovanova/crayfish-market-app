import Button from "@/components/ui/button";
import { StyleSheet, Text, View } from "react-native";

export default function Login() {
  return (
    <View style={styles.container}>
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

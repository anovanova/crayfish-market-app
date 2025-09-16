import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Login() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Input inputType="text" placeholder="Email" />
        <Input inputType="password" placeholder="Password" />
      </View>

      <View style={styles.loginRegisterContainer}>
        <Button>
          <Text style={styles.text}>Login</Text>
        </Button>

        <View style={styles.textContainer}>
          <Text
            style={{
              color: "#5E5E5E",
            }}
          >
            Don&apos;t have an account?{" "}
          </Text>
          <Pressable onPress={() => router.navigate("/register")}>
            <Text style={styles.registerText}>Register</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    paddingBottom: 30,
  },
  inputContainer: {
    justifyContent: "center",
    flex: 1,
    gap: 10,
  },
  loginRegisterContainer: {
    gap: 10,
  },
  textContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    flexDirection: "row",
  },
  registerText: {
    color: "#4E84C7",
    fontWeight: 700,
  },
  text: {
    fontWeight: 500,
    fontSize: 16,
  },
});

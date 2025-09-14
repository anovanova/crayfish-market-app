import Button from "@/components/ui/button";
import { Text, View } from "react-native";

export default function Login() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Button>
        <Text>Login</Text>
      </Button>
      <Text>Login screen.</Text>
    </View>
  );
}

import { Pressable, StyleSheet } from "react-native";

export default function Button({ ...props }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#5CC1E6",
    padding: 18,
    borderRadius: 6,
    marginVertical: 10,
    alignItems: "center",
  },
  pressed: {
    opacity: 0.5,
  },
});

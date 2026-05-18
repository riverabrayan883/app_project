import { useGroceryStore } from "@/store/grocery-store";
import { Pressable, Text } from "react-native";

export default function ClearCompletedButton() {

  // obtiene la función desde el store Zustand
  const { clearPurchased } = useGroceryStore();

  return (
    <Pressable
      className="rounded-2xl bg-primary py-3"
      onPress={clearPurchased}
    >
      <Text className="text-center text-base font-semibold text-primary-foreground">
        Limpiar productos completados
      </Text>
    </Pressable>
  );
}
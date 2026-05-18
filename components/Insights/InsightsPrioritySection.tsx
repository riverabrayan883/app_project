import { useGroceryStore } from "@/store/grocery-store";
import { Text, View } from "react-native";

export default function InsightsPrioritySection() {

  // obtiene los productos desde Zustand
  const { items } = useGroceryStore();

  // cuenta productos de prioridad alta
  // que aún no han sido comprados
  const highPriority = items.filter(
    (item) =>
      item.priority === "high" &&
      !item.purchased
  ).length;

  // mensaje dinámico según la cantidad
  const highPriorityTone =
    highPriority === 0
      ? "Todo lo importante está cubierto."
      : "Resuelve estos primero para una compra más rápida.";

  return (
    <View className="rounded-3xl border border-border bg-card p-4">

      
      <View className="flex-row items-center justify-between">

        <Text className="text-sm font-semibold text-foreground">
          Prioridad alta pendiente
        </Text>

        <View
          className={`rounded-full px-3 py-1 ${
            highPriority
              ? "bg-priority-high"
              : "bg-priority-low"
          }`}
        >
          <Text
            className={`text-xs font-bold uppercase ${
              highPriority
                ? "text-priority-high-foreground"
                : "text-priority-low-foreground"
            }`}
          >
            {highPriority ? "Acción" : "Completo"}
          </Text>
        </View>
      </View>

      
      <Text className="mt-1 text-3xl font-extrabold text-foreground">
        {highPriority}
      </Text>

      
      <Text className="mt-1 text-sm text-muted-foreground">
        {highPriorityTone}
      </Text>
    </View>
  );
}
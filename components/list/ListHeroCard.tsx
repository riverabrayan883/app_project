import { useGroceryStore } from "@/store/grocery-store";
import { Text, View } from "react-native";

const ListHeroCard = () => {
  const { items } = useGroceryStore();

  // cantidad de productos completados
  const completedCount = items.filter(
    (item) => item.purchased
  ).length;

  // cantidad de productos pendientes
  const pendingCount = items.length - completedCount;

  // porcentaje de progreso completado
  const completionRate = items.length
    ? Math.round(
        (completedCount / items.length) * 100
      )
    : 0;

  return (
    <View className="rounded-3xl bg-primary p-5">
      <Text className="text-sm font-semibold uppercase tracking-[1px] text-primary-foreground/70">
        Hoy
      </Text>

      <Text className="mt-1 text-3xl font-extrabold text-primary-foreground">
        Tu tablero de compras
      </Text>

      <Text className="mt-1 text-sm text-primary-foreground/80">
        {pendingCount} pendientes · {completedCount} completados
      </Text>

      <View className="mt-4 overflow-hidden rounded-full bg-white/50">
        <View
          className="h-2 rounded-full bg-secondary"
          style={{
            width: `${completionRate}%`,
          }}
        />
      </View>
    </View>
  );
};

export default ListHeroCard;
import PlannerFormCard from '@/components/planner/PlannerFormCard';
import PlannerHeroImage from '@/components/planner/PlannerHeroImage';

import TabScreenBackground from '@/components/TabScreenBackground';

import { useGroceryStore } from '@/store/grocery-store';

import { FontAwesome6 } from '@expo/vector-icons';

import { Text, View } from 'react-native';

import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

const PlannerScreen = () => {
  // store global
  const { items } = useGroceryStore();

  // productos pendientes
  const pendingCount = items.filter((item) => !item.purchased).length;

  // productos prioridad alta
  const highPriorityCount = items.filter(
    (item) => !item.purchased && item.priority === 'high'
  ).length;

  // total unidades
  const totalQuantity = items
    .filter((item) => !item.purchased)
    .reduce((sum, item) => sum + item.quantity, 0);

  // array estadísticas
  const stats = [
    {
      title: 'Pendientes',
      value: pendingCount,
    },

    {
      title: 'Alta prioridad',
      value: highPriorityCount,
    },

    {
      title: 'Unidades',
      value: totalQuantity,
    },
  ];

  // array prioridades
  const priorities = [
    {
      label: 'Alta',
      color: 'bg-priority-high',
    },

    {
      label: 'Media',
      color: 'bg-priority-medium',
    },

    {
      label: 'Baja',
      color: 'bg-priority-low',
    },
  ];

  return (
    <KeyboardAwareScrollView
      bottomOffset={80}
      contentContainerStyle={{
        padding: 20,
        gap: 14,
      }}
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-background py-4"
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled">
      <TabScreenBackground />

      <View className="gap-4 rounded-3xl border border-border bg-card/70 p-5">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-4">
            <Text className="text-xs font-semibold uppercase tracking-[1.2px] text-muted-foreground">
              Planificador de compras
            </Text>

            <Text className="mt-1 text-3xl font-bold leading-9 text-foreground">
              Planea mejor, compra más tranquilo.
            </Text>

            <Text className="mt-2 text-sm leading-5 text-muted-foreground">
              Organiza tu próxima compra con categorías, cantidades y prioridades en un solo lugar.
            </Text>
          </View>

          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primary">
            <FontAwesome6 name="wand-magic-sparkles" size={18} color="#ffffff" />
          </View>
        </View>

        <View className="flex-row gap-2">
          {stats.map((stat) => (
            <View
              key={stat.title}
              className="flex-1 rounded-2xl border border-border bg-background/80 p-3">
              <Text className="text-xs font-medium uppercase tracking-[1px] text-muted-foreground">
                {stat.title}
              </Text>

              <Text className="mt-1 text-xl font-bold text-foreground">{stat.value}</Text>
            </View>
          ))}
        </View>

        <View className="flex-row flex-wrap gap-2">
          {priorities.map((priority) => (
            <View key={priority.label} className={`rounded-full px-3 py-1 ${priority.color}`}>
              <Text className="text-xs font-bold text-white">{priority.label}</Text>
            </View>
          ))}
        </View>
      </View>
      <PlannerHeroImage />
      <View className="px-1">
        <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">
          Construye tu lista
        </Text>

        <Text className="mt-1 text-sm text-muted-foreground">
          Agrega productos con la cantidad, categoría y prioridad correctas.
        </Text>
      </View>
      <PlannerFormCard />
    </KeyboardAwareScrollView>
  );
};

export default PlannerScreen;

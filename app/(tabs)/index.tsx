import { useGroceryStore } from '@/store/grocery-store';

import { FlatList, Text, View } from 'react-native';

import CompletedItems from '@/components/list/CompletedItems';
import ListHeroCard from '@/components/list/ListHeroCard';
import PendingItemCard from '@/components/list/PendingItemCard';
import TabScreenBackground from '@/components/TabScreenBackground';

function PendingItemSkeleton() {
  return (
    <View className="animate-pulse rounded-3xl border border-border bg-card p-4">
      <View className="flex-row items-start gap-3">        
        <View className="mt-1 h-6 w-6 rounded-full bg-muted" />
        <View className="flex-1">          
          <View className="h-5 w-40 rounded-full bg-muted" />          
          <View className="mt-3 h-4 w-20 rounded-full bg-muted" />          
          <View className="mt-4 flex-row items-center gap-2">
            <View className="h-8 w-8 rounded-xl bg-muted" />
            <View className="h-5 w-10 rounded-full bg-muted" />
            <View className="h-8 w-8 rounded-xl bg-muted" />
          </View>
        </View>        
        <View className="h-9 w-9 rounded-xl bg-muted" />
      </View>
    </View>
  );
}

export default function ListScreen() {
  // store global
  const { items, isLoading } = useGroceryStore();
  
  const pendingItems = items.filter((item) => !item.purchased);

  
  if (isLoading) {
    return (
      <View className="flex-1 bg-background px-5 pt-5">
        <TabScreenBackground />      
        <View className="animate-pulse rounded-3xl bg-muted p-5">
          <View className="h-4 w-20 rounded-full bg-secondary" />
          <View className="mt-3 h-8 w-52 rounded-full bg-secondary" />
          <View className="mt-3 h-4 w-36 rounded-full bg-secondary" />
          <View className="mt-5 h-2 rounded-full bg-secondary" />
        </View>        
        <View className="mt-5 flex-row items-center justify-between">
          <View className="h-4 w-32 animate-pulse rounded-full bg-muted" />
          <View className="h-4 w-16 animate-pulse rounded-full bg-muted" />
        </View>        
        <View className="mt-4 gap-4">
          <PendingItemSkeleton />
          <PendingItemSkeleton />
          <PendingItemSkeleton />
        </View>
      </View>
    );
  }

  return (
    <FlatList
      className="flex-1 bg-background"
      data={pendingItems}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PendingItemCard item={item} />}
      contentContainerStyle={{
        padding: 20,
        gap: 14,
      }}
      contentInsetAdjustmentBehavior="automatic"      
      ListHeaderComponent={
        <View
          style={{
            gap: 14,
            paddingTop: 20,
          }}>
          <TabScreenBackground />

          <ListHeroCard />

          <View className="flex-row items-center justify-between px-1">
            <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">
              Productos de compra
            </Text>

            <Text className="text-sm text-muted-foreground">{pendingItems.length} activos</Text>
          </View>
        </View>
      }            
      ListFooterComponent={<CompletedItems />}
    />
  );
}

import ClearCompletedButton from "@/components/Insights/ClearCompletedButton";
import InsightsCategorySection from "@/components/Insights/InsightsCategorySection";
import InsightsPrioritySection from "@/components/Insights/InsightsPrioritySection";
import InsightsStatsSection from "@/components/Insights/InsightsStatsSection";
import UserProfile from "@/components/Insights/UserProfile";

import TabScreenBackground from "@/components/TabScreenBackground";
import { ScrollView } from "react-native";

const InsightsScreen = () => {
  return (
    <>
      <ScrollView
        className="flex-1 bg-background py-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 14 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        <TabScreenBackground />

        <UserProfile />
        <InsightsStatsSection />
        <InsightsCategorySection />
        <InsightsPrioritySection />
        <ClearCompletedButton />
      </ScrollView>      
    </>
  );
};

export default InsightsScreen;
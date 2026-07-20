import { Text, View } from 'react-native';

interface WidgetPreviewCardProps {
  tasksLeft: number;
}

export function WidgetPreviewCard({ tasksLeft }: WidgetPreviewCardProps) {
  return (
    <View className="min-h-[140px] flex-1 rounded-3xl bg-teal-100/80 p-4 dark:bg-teal-900/50">
      <Text className="text-sm font-semibold text-teal-900 dark:text-teal-100">Widget snapshot</Text>
      <Text className="mt-4 text-2xl font-bold text-teal-950 dark:text-teal-50">{tasksLeft}</Text>
      <Text className="mt-1 text-xs text-teal-700 dark:text-teal-200">
        tasks left for today
      </Text>
      <Text className="mt-4 text-xs text-teal-800 dark:text-teal-200">
        Use this compact card as your home screen widget baseline.
      </Text>
    </View>
  );
}

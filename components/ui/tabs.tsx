"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;
export const TabsContent = TabsPrimitive.Content;

export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List className={cn("inline-flex rounded-xl border border-[#e8e2e3] bg-[#f8f6f6] p-1", className)} {...props} />;
}

export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return <TabsPrimitive.Trigger className={cn("inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3.5 text-sm font-medium text-[#6d666a] outline-none transition focus-visible:ring-2 focus-visible:ring-[#9b3850] data-[state=active]:bg-white data-[state=active]:font-semibold data-[state=active]:text-[#80243e] data-[state=active]:shadow-sm", className)} {...props} />;
}

import useSWR from "swr";

import { Incident } from "@incident-tracker/sdk";
import client from "@/config/OSDK/client.ts";

export interface IncidentDataset {
  $count: number;
  $group: {
    status: string;
  };
}

export function useReport() {
  const {
    data: priorityData,
    error: priorityError,
    isLoading: priorityLoading,
    mutate: priorityMutate,
  } = useSWR<IncidentDataset[]>("incidents", async () => {
    try {
      const result = await client(Incident).aggregate({
        $select: { $count: "unordered" },
        $groupBy: { status: "exact" },
      });
      return result as unknown as IncidentDataset[];
    } catch (e) {
      console.error(e);
      throw e;
    }
  });

  return { priorityData, priorityError, priorityLoading, priorityMutate };
}

export default useReport;

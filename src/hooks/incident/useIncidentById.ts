import useSWR from "swr";
import type { Osdk } from "@osdk/client";
import { Incident } from "@incident-tracker/sdk";
import client from "@/config/OSDK/client.ts";

export interface IncidentData {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  userId: string;
  category: string[];
  createdAt: string;
  updatedAt: string;
  dueDate: string;
}

function useIncidentsById(id: string) {
  const { data, error, isLoading, mutate } = useSWR<IncidentData>(
    "incidents",
    async () => {
      try {
        const responseNoErrorWrapper: Osdk.Instance<Incident> =
          await client(Incident).fetchOne(id);

        return responseNoErrorWrapper as unknown as IncidentData;
      } catch (e) {
        console.error(e);
        throw e;
      }
    },
  );

  return {
    incidents: data,
    error,
    isLoading,
    mutate,
  };
}

export default useIncidentsById;

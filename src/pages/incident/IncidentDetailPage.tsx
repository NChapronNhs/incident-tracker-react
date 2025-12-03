import HeroSection from "@/components/shared/HeroSection.tsx";
import Layout from "@Layout/Layout.tsx";
import Section from "@Layout/Section.tsx";
import { useParams } from "react-router-dom";

import useIncidentsById from "@Hooks/incident/useIncidentById.ts";
import { useEffect, useState } from "react";
import IncidentDetailView, {
  IncidentDetailValues,
} from "@/components/incident/IncidentDetailView.tsx";
import { BackLink } from "nhsuk-react-components";

const IncidentDetailPage = () => {
  const [detailValues, setDetailValues] = useState<IncidentDetailValues | null>(
    null,
  );
  const { id } = useParams();

  const HeroTitle = "Incident Details";
  const HeroDescription = `Incident ID: ${id}`;

  const { incident, isLoading, error, updateIncident } = useIncidentsById(
    id || "",
  );

  useEffect(() => {
    if (!incident) return;
    setDetailValues(incident);
  }, [incident]);

  useEffect(() => {
    if (!detailValues) return;
    updateIncident(detailValues).then(() => console.log("Updated incident"));
  }, [detailValues, updateIncident]);

  const handleStatusChange = (newStatus: string) => {
    console.log(`Status changed to: ${newStatus}`);
    setDetailValues((prev) => ({
      ...prev!,
      status: newStatus,
    }));
  };

  const handlePriorityChange = (newPriority: string) => {
    console.log(`Priority changed to: ${newPriority}`);
    setDetailValues((prev) => ({
      ...prev!,
      priority: newPriority,
    }));
  };

  const handleGoBack = () => {
    window.location.href = "/";
  };

  return (
    <Layout>
      <HeroSection title={HeroTitle} description={HeroDescription} />
      <Section width={"full"}>
        <BackLink asElement="button" onClick={handleGoBack}>
          Go back
        </BackLink>
        {error && <div>Error: {error.message}</div>}
        {isLoading && <div>loading ...</div>}
        {incident && detailValues && (
          <IncidentDetailView
            values={detailValues}
            onStatusChange={handleStatusChange}
            onPriorityChange={handlePriorityChange}
          />
        )}
      </Section>
    </Layout>
  );
};
export default IncidentDetailPage;

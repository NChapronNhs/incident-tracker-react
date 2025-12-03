import HeroSection from "@/components/shared/HeroSection.tsx";
import Layout from "@Layout/Layout.tsx";
import Section from "@Layout/Section.tsx";
import { useParams } from "react-router-dom";

import useIncidentsById from "@Hooks/incident/useIncidentById.ts";
import { useEffect } from "react";
import IncidentDetailView from "@/components/incident/IncidentDetailView.tsx";

const IncidentDetailPage = () => {
  const { id } = useParams();

  const HeroTitle = "Incident Details";
  const HeroDescription = `Incident ID: ${id}`;

  const { incidents, isLoading, error } = useIncidentsById(id || "");

  useEffect(() => {
    console.log(incidents);
  }, [incidents]);

  const handleSubmit = (values: object) => {
    console.log(values);
  };

  return (
    <Layout>
      <HeroSection title={HeroTitle} description={HeroDescription} />
      <Section width={"full"}>
        {error && <div>Error: {error.message}</div>}
        {isLoading && <div>loading ...</div>}
        {incidents && (
          <IncidentDetailView
            initialValues={incidents}
            onSubmit={handleSubmit}
          />
        )}
      </Section>
    </Layout>
  );
};
export default IncidentDetailPage;

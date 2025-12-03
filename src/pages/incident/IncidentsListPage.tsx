import Layout from "@Layout/Layout.tsx";
import HeroSection from "@/components/shared/HeroSection.tsx";
import useIncidents from "@Hooks/incident/useIncidents.ts";
import Section from "@Layout/Section.tsx";
import IncidentTable from "@/components/incident/IncidentTable.tsx";

const IncidentsListPage = () => {
  const HeroTitle = "Incidents";
  const HeroDescription = "List of all incidents";

  const { incidents, isLoading, error } = useIncidents();
  return (
    <Layout>
      <HeroSection title={HeroTitle} description={HeroDescription} />
      <Section width={"full"}>
        {error && <div>Error: {error.message}</div>}
        {isLoading && <div>loading ...</div>}
        {incidents && (
          <IncidentTable
            title={`Total incidents: ${incidents.length}`}
            data={incidents}
          />
        )}
      </Section>
    </Layout>
  );
};
export default IncidentsListPage;

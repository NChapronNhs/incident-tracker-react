import HeroSection from "@/components/shared/HeroSection.tsx";
import Layout from "@Layout/Layout.tsx";
import Section from "@Layout/Section.tsx";
import IncidentForm, {
  IncidentFormValues,
} from "@/components/incident/IncidentForm.tsx";
import useIncidentCreate from "@Hooks/incident/useIncidentCreate.ts";

const IncidentCreatePage = () => {
  const { createIncident, isLoading } = useIncidentCreate();

  const HeroTitle = "Create Incident";
  const HeroDescription = "Create a new incident";

  const handleSubmit = async (values: IncidentFormValues) => {
    const now = new Date().toISOString();
    console.log(values);

    await createIncident({
      ...values,
      createdAt: now,
      updatedAt: "1",
    });
  };

  return (
    <Layout>
      <HeroSection title={HeroTitle} description={HeroDescription} />
      <Section>
        <IncidentForm onSubmit={handleSubmit} isSubmitting={isLoading} />
      </Section>
    </Layout>
  );
};
export default IncidentCreatePage;

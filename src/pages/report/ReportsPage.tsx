import HeroSection from "@/components/shared/HeroSection.tsx";
import Section from "@Layout/Section.tsx";

import Layout from "@Layout/Layout.tsx";

import { useReport } from "@/hooks";
import IncidentStatusChart from "@/components/reporting/IncidentStatusChart.tsx";

const ReportsPage = () => {
  const HeroTitle = "Reports";
  const HeroDescription = "Explore reports";

  const { priorityData, priorityError, priorityLoading } = useReport();

  console.log(priorityData);
  return (
    <Layout>
      <HeroSection title={HeroTitle} description={HeroDescription} />
      <Section width={"full"}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            {priorityError && <div>Error: {priorityError.message}</div>}
            {priorityLoading && <div>loading ...</div>}
            {priorityData && <IncidentStatusChart datasets={priorityData} />}
          </div>
        </div>
      </Section>
    </Layout>
  );
};
export default ReportsPage;

import { Hero } from "nhsuk-react-components";

interface HeroProps {
  title: string;
  description: string;
}

const HeroSection = ({ title, description }: HeroProps) => {
  return (
    <Hero imageSrc="https://assets.nhs.uk/prod/images/S_0818_homepage_hero_1_F0147446.width-1000.jpg">
      <Hero.Heading>{title}</Hero.Heading>
      <Hero.Text>{description}</Hero.Text>
    </Hero>
  );
};
export default HeroSection;

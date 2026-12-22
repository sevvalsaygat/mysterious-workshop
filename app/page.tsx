import { JsonLd } from "@app/components";
import { Home } from "@app/containers";
import { LOCAL_BUSINESS } from "@app/lib/localBusiness";

const HomePage: React.FC = () => {
  return (
    <>
      <JsonLd data={LOCAL_BUSINESS} />
      <Home.Hero />
      <Home.Intro />
      <Home.Workshops />
      <Home.Collection />
      <Home.Studio />
      <Home.Closing />
    </>
  );
};

export default HomePage;


import Banner from "@/Components/client/Home/Banner";
import TotalResumes from "@/Components/client/Home/ResumeCount";
import HowToStart from "@/Components/client/Home/HowToStart";
import ClientComment from "@/Components/client/Home/ClientComments";
import TopFeatures from "@/Components/client/Home/TopFeatures";
import FAQ from "@/Components/client/Home/FAQ";

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <TotalResumes></TotalResumes>
      <HowToStart></HowToStart>
      <ClientComment></ClientComment>
      <TopFeatures></TopFeatures>
      <FAQ></FAQ>
    </div>
  );
}

import { Header } from "@/components/header";
import { ProofStrip } from "@/components/proof-strip";
import { WhatWeAre } from "@/components/what-we-are";
import { WhatWeDo } from "@/components/what-we-do";
import { WhoWeServe } from "@/components/who-we-serve";
import { RespresentativeSystem } from "@/components/representative-system";
import { HowWeWork } from "@/components/how-we-work";
import { BookACall } from "@/components/book-a-call";
import { Footer } from "@/components/footer";
export default function Home() {
  return (
    <>
      <Header />
      <ProofStrip />
      <WhatWeAre />
      <WhoWeServe />
      <RespresentativeSystem />
      <HowWeWork/>
      <WhatWeDo />
      <BookACall />
      <Footer/>
    </>
  );
}

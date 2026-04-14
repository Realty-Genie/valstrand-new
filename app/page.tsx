import { Header } from "@/components/landing/header";
import { ProofStrip } from "@/components/landing/proof-strip";
import { WhatWeAre } from "@/components/landing/what-we-are";
import { WhatWeDo } from "@/components/landing/what-we-do";
import { WhoWeServe } from "@/components/landing/who-we-serve";
import { RespresentativeSystem } from "@/components/landing/representative-system";
import { HowWeWork } from "@/components/landing/how-we-work";
import { BookACall } from "@/components/landing/book-a-call";
import { Footer } from "@/components/landing/footer";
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

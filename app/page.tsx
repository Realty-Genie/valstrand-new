import { Header } from "@/components/header";
import { ProofStrip } from "@/components/proof-strip";
import { WhatWeAre } from "@/components/what-we-are";
import { WhatWeDo } from "@/components/what-we-do";
import { WhoWeServe } from "@/components/who-we-serve";
export default function Home() {
  return (
    <>
      <Header />
      <ProofStrip />
      <WhatWeAre />
      <WhoWeServe />
      <WhatWeDo />
    </>
  );
}

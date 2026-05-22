import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { MissionVisionValues } from "@/components/sections/MissionVisionValues";
import { Programs } from "@/components/sections/Programs";
import { Advocacy } from "@/components/sections/Advocacy";
import { NewsAndResources } from "@/components/sections/NewsAndResources";
import { GetInvolved } from "@/components/sections/GetInvolved";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Navbar />
      
      <main>
        <div id="home">
          <Hero />
        </div>
        
        <div id="about">
          <About />
        </div>
        
        <MissionVisionValues />
        
        <div id="programs">
          <Programs />
        </div>
        
        <div id="advocacy">
          <Advocacy />
        </div>
        
        <div id="news">
          <NewsAndResources />
        </div>
        
        <div id="get-involved">
          <GetInvolved />
        </div>
        
        <div id="contact">
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
}

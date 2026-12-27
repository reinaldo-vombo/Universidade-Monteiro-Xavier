import * as React from "react"
import { type HeadFC, type PageProps } from "gatsby"
import { SEO } from "../components/seo/seo"
import AboutSection from "@/feature/about"
import { HeroSection } from "@/feature/home"
import CircularTestimonials from "@/feature/testimonial"
import MembersSection from "@/feature/members"
import InstitutionSection from "@/feature/intitucion"
import AcademicFacultySection from "@/feature/academic-faculty"
import EventsSection from "@/feature/events"
import NewsSection from "@/feature/news"
import LifeInCampus from "@/feature/campus/life-in-campus"
import DescobreMore from "@/feature/campus/descobre-more"

const IndexPage: React.FC<PageProps> = () => {

  return (
    <>
      <HeroSection />
      <AboutSection />
      <InstitutionSection />
      <AcademicFacultySection />
      <MembersSection />
      <EventsSection />
      <LifeInCampus />
      <CircularTestimonials />
      <NewsSection />
      <DescobreMore />
      {/* 
      <CallToActionSection /> */}

    </>

  )
}

export default IndexPage;

export const Head: HeadFC = () => <SEO title="O Instituto Superior Politécnico Metropolitano de Angola" />

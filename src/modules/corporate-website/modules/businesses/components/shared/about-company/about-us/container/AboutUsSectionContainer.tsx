"use client";

import type { BusinessProfileAboutSection } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import { AboutUsSection } from "../components/AboutUsSection";

interface AboutUsSectionContainerProps {
  data: BusinessProfileAboutSection | null;
  onChange: (patch: Partial<BusinessProfileAboutSection>) => void;
}

export const AboutUsSectionContainer = ({ data, onChange }: AboutUsSectionContainerProps) => (
  <AboutUsSection data={data} onChange={onChange} />
);

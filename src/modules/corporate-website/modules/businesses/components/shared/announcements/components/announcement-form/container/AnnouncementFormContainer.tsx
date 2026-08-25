"use client";

import { AnnouncementForm } from "../components/AnnouncementForm";
import type { AnnouncementFormProps } from "../interfaces/AnnouncementFormProps";

export const AnnouncementFormContainer = (props: AnnouncementFormProps) => (
  <AnnouncementForm {...props} />
);

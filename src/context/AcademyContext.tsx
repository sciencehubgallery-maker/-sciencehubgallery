import React, { createContext, useContext } from 'react';
import {
  SITE_CONTENT_DATA,
  SUBJECTS_DATA,
  TESTIMONIALS_DATA,
  type SiteContent,
  type SubjectInfo,
  type TestimonialItem,
} from '../data/academyData';

interface AcademyContextValue {
  content: SiteContent;
  subjects: SubjectInfo[];
  testimonials: TestimonialItem[];
}

const AcademyContext = createContext<AcademyContextValue | undefined>(undefined);

const STATIC_VALUE: AcademyContextValue = {
  content: SITE_CONTENT_DATA,
  subjects: SUBJECTS_DATA,
  testimonials: TESTIMONIALS_DATA,
};

export const AcademyProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <AcademyContext.Provider value={STATIC_VALUE}>
      {children}
    </AcademyContext.Provider>
  );
};

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used inside AcademyProvider.');
  }
  return ctx;
}

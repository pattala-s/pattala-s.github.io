
export type CertificationCategory =
  | "Robotics"
  | "Artificial Intelligence"
  | "Cloud Computing"
  | "Software Engineering"
  | "Embedded Systems"
  | "Professional Development";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: CertificationCategory;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
  skills: string[];
  image?: string;
  logo?: string;
  featured: boolean;
}

export const certifications: Certification[] = [
  // Verified certifications will be added here.
];

export const featuredCertifications =
  certifications.filter(
    (certification) => certification.featured
  );

export const certificationCategories = [
  ...new Set(
    certifications.map(
      (certification) => certification.category
    )
  ),
];

export function getCertificationById(id: string) {
  return certifications.find(
    (certification) => certification.id === id
  );
}

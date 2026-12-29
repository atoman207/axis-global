/**
 * Facts about the company that appear on the site.
 *
 * Anything left as `null` is simply not shown. Nothing here is guessed, so
 * fill in the missing values before launch: Dutch business customers check them.
 */
export interface Company {
  name: string;
  url: string;
  /** Registered legal name, exactly as in the business register. */
  legalName: string | null;
  /** For example "KVK 12345678", or the equivalent in the country of registration. */
  registrationNumber: string | null;
  vatNumber: string | null;
  /** One entry per line of the address. */
  address: string[] | null;
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  cto: {
    name: string | null;
    /** Path under /public, for example "/team/cto.webp". Use a real portrait. */
    portrait: string | null;
    linkedin: string | null;
  };
}

export const company: Company = {
  name: "AXIS Globalworks",
  url: "https://axis-globalworks.com",
  legalName: null,
  registrationNumber: null,
  vatNumber: null,
  address: null,
  email: null,
  phone: null,
  linkedin: null,
  cto: { name: null, portrait: null, linkedin: null },
};

/** True once there is more to show than the brand name alone. */
export const hasCompanyDetails = Boolean(
  company.legalName ??
  company.registrationNumber ??
  company.vatNumber ??
  company.address ??
  company.email ??
  company.phone ??
  company.linkedin,
);

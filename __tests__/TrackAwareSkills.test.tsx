// __tests__/TrackAwareSkills.test.tsx
// The IT Ops view hides the Salesforce skill groups: it must still end with a
// reminder of the Salesforce experience and a link to the hybrid profile.

let mockTrack: "salesforce" | "itops" = "itops";

jest.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>{children}</a>
  ),
}));

jest.mock("@/app/[locale]/providers", () => ({
  useTrack: () => ({ track: mockTrack, setTrack: jest.fn() }),
}));

jest.mock("@/components/Reveal", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

import { render, screen } from "@testing-library/react";
import TrackAwareSkills from "@/components/TrackAwareSkills";

describe("TrackAwareSkills", () => {
  it("vue IT Ops : rappel Salesforce avec lien vers le profil hybride", () => {
    mockTrack = "itops";
    render(<TrackAwareSkills locale="fr" />);
    expect(screen.getByText(/skills_itopsAlso$/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "skills_itopsAlsoLink" })).toHaveAttribute("href", "/fr/hybride");
  });

  it("vue Salesforce : pas de rappel (les groupes Salesforce sont affichés)", () => {
    mockTrack = "salesforce";
    render(<TrackAwareSkills locale="fr" />);
    expect(screen.queryByRole("link", { name: "skills_itopsAlsoLink" })).toBeNull();
    expect(screen.getByText("Développement & administration Salesforce")).toBeInTheDocument();
  });
});

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { IconFolder } from "@/components/ui/icon-folder";
import { HeroScrollDemo } from "@/components/HeroScrollDemo";
import Pagination from "@/components/ui/Pagination";
import Footer from "@/components/Footer";
import sitemap from "@/app/sitemap";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("M2 Visual UI Kit & Components Live Test", () => {
  it("renders IconFolder component with accessible title and tags", () => {
    const testIcons = [
      { label: "Figma", src: "/assets/icon1.png" },
      { label: "Higgsfield", src: "/assets/icon2.png" },
    ];

    render(
      <IconFolder
        title="M2 Sovereign Workspace"
        tags={["Intelligence", "Governance"]}
        icons={testIcons}
      />
    );

    expect(screen.getByText("M2 Sovereign Workspace")).toBeDefined();
    expect(screen.getByText("Intelligence")).toBeDefined();
    expect(screen.getByText("Governance")).toBeDefined();
  });

  it("renders HeroScrollDemo with 3D title structure", () => {
    render(<HeroScrollDemo />);
    expect(screen.getByText(/Unleash the power of/i)).toBeDefined();
    expect(screen.getByText(/Scroll Animations/i)).toBeDefined();
  });

  it("renders Pagination with accessible navigation and triggers page change", () => {
    const handleChange = vi.fn();
    render(
      <Pagination
        currentPage={2}
        totalPages={4}
        totalItems={12}
        pageSize={3}
        onPageChange={handleChange}
        itemLabel="articles"
      />
    );

    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Page 2" }).getAttribute("aria-current")).toBe("page");

    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(handleChange).toHaveBeenCalledWith(3);

    fireEvent.click(screen.getByRole("button", { name: "Page 1" }));
    expect(handleChange).toHaveBeenCalledWith(1);
  });

  it("renders Footer with M2-UDIS attribution and verified links", () => {
    render(<Footer />);
    expect(screen.getByText(/Designed and developed by M2 Creative & Consulting\./i)).toBeDefined();
    expect(screen.getByText(/MMA · M2CC/i)).toBeDefined();
    expect(screen.getByRole("link", { name: "Privacy" }).getAttribute("href")).toBe("/privacy");
    expect(screen.getByRole("link", { name: "Careers" }).getAttribute("href")).toBe("/careers");
    expect(screen.getByRole("link", { name: "Search" }).getAttribute("href")).toBe("/search");
  });

  it("generates complete sitemap entries covering footer, industries, legal, and articles", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls.length).toBeGreaterThan(40);
    expect(urls).toContain("https://m2creativeconsultancy.com/insights");
    expect(urls).toContain("https://m2creativeconsultancy.com/opportunities");
    expect(urls).toContain("https://m2creativeconsultancy.com/careers");
    expect(urls).toContain("https://m2creativeconsultancy.com/privacy");
    expect(urls).toContain("https://m2creativeconsultancy.com/disclaimer");
    expect(urls).toContain("https://m2creativeconsultancy.com/industries/energy");
    expect(urls).toContain("https://m2creativeconsultancy.com/search");
    expect(urls).not.toContain("https://m2creativeconsultancy.com/admin");
  });
});

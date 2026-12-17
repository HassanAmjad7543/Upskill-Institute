import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CoursesSection } from "@/components/sections/courses/CoursesSection";
import { featuredCourses } from "@/content/courses";

describe("CoursesSection", () => {
  it("lists the five featured courses with their hours", () => {
    render(<CoursesSection />);
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(featuredCourses.length);
    for (const c of featuredCourses) {
      expect(screen.getByRole("heading", { level: 3, name: c.name })).toBeInTheDocument();
    }
    expect(screen.getAllByText(/^\d+ hrs$/)).toHaveLength(featuredCourses.length);
  });

  it("shows everything at once when motion is off", () => {
    const { container } = render(<CoursesSection />);
    expect(container.querySelector(".anim-ready")).toBeNull();
  });
});

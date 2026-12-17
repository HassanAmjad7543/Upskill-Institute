import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FinalCallSection } from "@/components/sections/final-call/FinalCallSection";
import { finalCall } from "@/content/final-call";

describe("final call (advisor chat)", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const step = (n: number) => document.querySelector(`[data-step="${n}"]`)!;

  it("walks course, batch and contact, then opens the enquiry in WhatsApp", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<FinalCallSection />);
    expect(step(1)).toHaveClass("cur");
    expect(step(2)).not.toHaveClass("on");

    fireEvent.click(screen.getByRole("button", { name: finalCall.courses[0] }));
    act(() => vi.advanceTimersByTime(2000));
    expect(step(1)).toHaveClass("done");
    expect(step(2)).toHaveClass("cur");

    fireEvent.click(screen.getByRole("button", { name: /Evening/ }));
    act(() => vi.advanceTimersByTime(2000));
    expect(step(3)).toHaveClass("cur");

    fireEvent.click(screen.getByRole("button", { name: finalCall.send }));
    expect(screen.getByRole("alert")).toHaveTextContent(finalCall.errors.name);
    expect(open).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(finalCall.fields.name.label), { target: { value: "Aisha Khan" } });
    fireEvent.change(screen.getByLabelText(finalCall.fields.phone.label), {
      target: { value: "+971 50 123 4567" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: finalCall.send }));
    act(() => vi.advanceTimersByTime(2000));

    expect(step(4)).toHaveClass("cur");
    expect(step(4)).toHaveTextContent("Thanks, Aisha!");
    expect(open).toHaveBeenCalledTimes(1);
    const url = new URL(open.mock.calls[0][0] as string);
    expect(url.host).toBe("wa.me");
    expect(url.searchParams.get("text")).toContain(`Course: ${finalCall.courses[0]}`);
    expect(url.searchParams.get("text")).toContain("Batch: Evening");

    fireEvent.click(screen.getByRole("button", { name: finalCall.reset }));
    expect(step(1)).toHaveClass("cur");
    expect(step(2)).not.toHaveClass("on");
    open.mockRestore();
  });

  it("ignores taps on a step that is not current, and Change goes back", () => {
    render(<FinalCallSection />);
    fireEvent.click(screen.getByRole("button", { name: /Weekend/ }));
    act(() => vi.advanceTimersByTime(2000));
    expect(step(1)).toHaveClass("cur");

    fireEvent.click(screen.getByRole("button", { name: finalCall.helpChoose }));
    act(() => vi.advanceTimersByTime(2000));
    expect(step(2)).toHaveClass("cur");
    fireEvent.click(screen.getAllByRole("button", { name: finalCall.change })[0]);
    expect(step(1)).toHaveClass("cur");
    expect(step(2)).not.toHaveClass("on");
  });
});

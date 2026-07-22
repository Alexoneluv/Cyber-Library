import { describe, expect, it } from "vitest";
import { resolveCommand } from "../src/data/terminalCommands";

describe("resolveCommand", () => {
  it("resolves help command", () => {
    const cmd = resolveCommand("help");

    expect(cmd).not.toBeNull();
    expect(cmd?.description).toBe("Список доступных команд");
  });

  it("resolves command aliases", () => {
    const cmd = resolveCommand("id");

    expect(cmd).not.toBeNull();
    expect(cmd?.description).toBe("Идентификация оператора");
  });

  it("returns null for unknown command", () => {
    expect(resolveCommand("nonexistent-command")).toBeNull();
  });

  it("returns null for empty input", () => {
    expect(resolveCommand("")).toBeNull();
    expect(resolveCommand("   ")).toBeNull();
  });
});

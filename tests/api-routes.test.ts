import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { POST as extractText } from "@/app/api/extract-text/route";

describe("POST /api/extract-text", () => {
  it("extracts raw text from a .txt upload", async () => {
    const fd = new FormData();
    fd.append("file", new Blob(["Synthetic meeting notes for Acme Corporation."], { type: "text/plain" }), "notes.txt");
    const req = new NextRequest("http://localhost/api/extract-text", { method: "POST", body: fd });
    const res = await extractText(req);
    const json = await res.json();
    expect(res.status).toBe(200);
    expect(json.text).toBe("Synthetic meeting notes for Acme Corporation.");
  });

  it("rejects a missing file (400) and an unsupported extension (415)", async () => {
    const emptyReq = new NextRequest("http://localhost/api/extract-text", {
      method: "POST",
      body: new FormData(),
    });
    expect((await extractText(emptyReq)).status).toBe(400);

    const fd = new FormData();
    fd.append("file", new Blob(["binary"], { type: "application/octet-stream" }), "notes.xyz");
    const unsupportedReq = new NextRequest("http://localhost/api/extract-text", { method: "POST", body: fd });
    expect((await extractText(unsupportedReq)).status).toBe(415);
  });

  it("returns 500 with an error message when a PDF fails to parse", async () => {
    const fd = new FormData();
    fd.append("file", new Blob(["not a real pdf"], { type: "application/pdf" }), "broken.pdf");
    const req = new NextRequest("http://localhost/api/extract-text", { method: "POST", body: fd });
    const res = await extractText(req);
    const json = await res.json();
    expect(res.status).toBe(500);
    expect(json.error).toBeTruthy();
  });
});

const mockCreate = vi.fn();

vi.mock("openai", () => ({
  default: class {
    chat = { completions: { create: mockCreate } };
  },
}));

describe("POST /api/generate-quattrus-ai", () => {
  afterEach(() => {
    mockCreate.mockReset();
  });

  it("returns 400 without calling OpenAI when meetingNotes is missing", async () => {
    const { POST: generateQuattrusAi } = await import("@/app/api/generate-quattrus-ai/route");
    const req = new NextRequest("http://localhost/api/generate-quattrus-ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientName: "Acme Corporation", meetingNotes: "" }),
    });
    const res = await generateQuattrusAi(req);
    expect(res.status).toBe(400);
    expect(mockCreate).not.toHaveBeenCalled();
  });

  it("builds the expected payload and parses a successful completion", async () => {
    mockCreate.mockResolvedValue({
      choices: [{ message: { content: "Synthetic AI-drafted market scenario for Acme Corporation." } }],
    });
    const { POST: generateQuattrusAi } = await import("@/app/api/generate-quattrus-ai/route");
    const req = new NextRequest("http://localhost/api/generate-quattrus-ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientName: "Acme Corporation", meetingNotes: "Client wants better reporting." }),
    });
    const res = await generateQuattrusAi(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.cenario).toBe("Synthetic AI-drafted market scenario for Acme Corporation.");

    expect(mockCreate).toHaveBeenCalledTimes(1);
    const payload = mockCreate.mock.calls[0][0];
    expect(payload.model).toBe("gpt-4o");
    expect(payload.messages[1].content).toContain("Acme Corporation");
    expect(payload.messages[1].content).toContain("Client wants better reporting.");
  });

  it("returns 500 with an error message when the provider call fails", async () => {
    mockCreate.mockRejectedValue(new Error("provider unavailable"));
    const { POST: generateQuattrusAi } = await import("@/app/api/generate-quattrus-ai/route");
    const req = new NextRequest("http://localhost/api/generate-quattrus-ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientName: "Acme Corporation", meetingNotes: "Client wants better reporting." }),
    });
    const res = await generateQuattrusAi(req);
    const json = await res.json();
    expect(res.status).toBe(500);
    expect(json.error).toContain("provider unavailable");
  });
});

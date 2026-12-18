import { describe, expect, it } from "vitest";
import type { MessageTemplate } from "@/services/master/adminMessageTemplates.service";
import {
  buildTemplateInput,
  EMPTY_TEMPLATE_FORM,
  findUnknownPlaceholders,
  hasTemplateChanges,
  normalizeTemplateType,
  toFormState,
  validateTemplateForm,
} from "./templatesShared";

const ALLOWED = ["user_name", "otp"];

const template: MessageTemplate = {
  id: "template-1",
  channel: "email",
  templateType: "OTP_VERIFICATION",
  name: "OTP Verification",
  description: null,
  regarding: "Verification code",
  content: "Hello {{user_name}}, your code is {{otp}}",
  code: "EMAIL_01_OTP_VERIFICATION",
  updatedAt: "2026-12-21T00:00:00.000Z",
};

describe("normalizeTemplateType", () => {
  it("uppercases and joins words with underscores", () => {
    expect(normalizeTemplateType("  welcome new user ")).toBe("WELCOME_NEW_USER");
  });
});

describe("toFormState", () => {
  it("turns missing optional fields into empty strings", () => {
    expect(toFormState(template)).toMatchObject({ description: "", regarding: "Verification code" });
  });
});

describe("validateTemplateForm", () => {
  it("accepts the saved template", () => {
    expect(validateTemplateForm(toFormState(template), ALLOWED)).toEqual({});
  });

  it("accepts a lower case type because it is stored in upper case", () => {
    expect(validateTemplateForm({ ...toFormState(template), templateType: "otp verification" }, ALLOWED)).toEqual({});
  });

  it("requires type, name and content", () => {
    expect(validateTemplateForm(EMPTY_TEMPLATE_FORM, ALLOWED)).toEqual({
      templateType: "Template type is required",
      name: "Template name is required",
      content: "Content is required",
    });
  });

  it("rejects a type with special characters", () => {
    expect(validateTemplateForm({ ...toFormState(template), templateType: "OTP-CODE" }, ALLOWED).templateType).toBeDefined();
  });

  it("names an unknown placeholder", () => {
    expect(validateTemplateForm({ ...toFormState(template), content: "Hi {{first_name}}" }, ALLOWED).content).toBe("Unknown placeholder: first_name");
  });

  it("rejects content over the limit", () => {
    expect(validateTemplateForm({ ...toFormState(template), content: "x".repeat(10001) }, ALLOWED).content).toBeDefined();
  });
});

describe("findUnknownPlaceholders", () => {
  it("returns each unknown token once and accepts inner spaces", () => {
    expect(findUnknownPlaceholders("{{ otp }} {{a}} {{a}} {{b}}", ALLOWED)).toEqual(["a", "b"]);
  });
});

describe("buildTemplateInput", () => {
  it("trims values and normalises the type", () => {
    expect(buildTemplateInput("email", { ...toFormState(template), templateType: " otp code ", name: " OTP " })).toMatchObject({
      channel: "email",
      templateType: "OTP_CODE",
      name: "OTP",
    });
  });
});

describe("hasTemplateChanges", () => {
  it("is false for the saved values and for whitespace only edits", () => {
    expect(hasTemplateChanges(template, toFormState(template))).toBe(false);
    expect(hasTemplateChanges(template, { ...toFormState(template), name: " OTP Verification " })).toBe(false);
  });

  it("is true when a field changes", () => {
    expect(hasTemplateChanges(template, { ...toFormState(template), content: "Changed" })).toBe(true);
    expect(hasTemplateChanges(template, { ...toFormState(template), templateType: "login otp" })).toBe(true);
  });
});

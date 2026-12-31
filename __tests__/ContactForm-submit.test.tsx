// __tests__/ContactForm-submit.test.tsx
// Sending the contact form: what is posted to /api/contact, and what the
// visitor sees on success, refusal, rate limiting and network failure.

jest.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: { time?: string }) =>
    values?.time ? `${key} ${values.time}` : key,
  useLocale: () => "fr",
}));
jest.mock("@/app/[locale]/providers", () => ({
  useTrack: () => ({ track: "salesforce", setTrack: jest.fn() }),
}));

import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactForm from "@/components/ContactForm";

const fetchMock = jest.fn();
const reply = (ok: boolean, body: unknown) => ({ ok, json: async () => body });
const field = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const MESSAGE = "Bonjour, parlons du poste.";

beforeEach(() => {
  fetchMock.mockReset();
  global.fetch = fetchMock;
});
afterEach(() => jest.useRealTimers());

async function fillAndSend(user = userEvent.setup()) {
  render(<ContactForm />);
  await user.type(field("contact-name"), "Camille Martin");
  await user.type(field("contact-email"), "camille@example.com");
  await user.type(field("contact-message"), MESSAGE);
  await user.click(screen.getByRole("button", { name: "contact.send" }));
}
const status = () => field("contact-form-status");

describe("ContactForm : envoi", () => {
  it("envoie les champs, puis confirme et vide le formulaire et son compteur", async () => {
    fetchMock.mockResolvedValue(reply(true, { ok: true }));
    await fillAndSend();

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/contact");
    expect(JSON.parse(init.body)).toEqual({
      name: "Camille Martin",
      email: "camille@example.com",
      topic: "general",
      message: MESSAGE,
      company: "",
      locale: "fr",
    });
    expect(status()).toHaveTextContent("contact.success");
    expect(field<HTMLTextAreaElement>("contact-message").value).toBe("");
    expect(screen.getByText("0/2000")).toBeInTheDocument();
  });

  it("place les informations du poste en tête du message", async () => {
    fetchMock.mockResolvedValue(reply(true, { ok: true }));
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(field("contact-name"), "Camille Martin");
    await user.type(field("contact-email"), "camille@example.com");
    await user.type(field("contact-role"), "Développeuse Salesforce");
    await user.selectOptions(field("contact-contract"), "permanent");
    await user.type(field("contact-message"), MESSAGE);
    await user.click(screen.getByRole("button", { name: "contact.send" }));

    expect(JSON.parse(fetchMock.mock.calls[0][1].body).message).toBe(
      "[contact.intake.messagePrefixHeading]\n" +
        "contact.intake.roleLabel: Développeuse Salesforce\n" +
        "contact.intake.contractLabel: contact.intake.contract.permanent\n\n" +
        MESSAGE
    );
  });

  it("explique le refus de l'API et garde le message saisi", async () => {
    fetchMock.mockResolvedValue(reply(false, { error: "too_many_links" }));
    await fillAndSend();
    expect(status()).toHaveTextContent("contact.errors.too_many_links");
    expect(field<HTMLTextAreaElement>("contact-message").value).toBe(MESSAGE);
    expect(screen.getByRole("button", { name: "contact.send" })).toBeEnabled();
  });

  it("affiche un message traduit, pas celui du navigateur, si le réseau est coupé", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    await fillAndSend();
    expect(status()).toHaveTextContent("contact.errors.generic");
    expect(status()).not.toHaveTextContent("Failed to fetch");
  });

  it("trop de messages : compte à rebours, bouton bloqué, puis réactivé", async () => {
    jest.useFakeTimers();
    fetchMock.mockResolvedValue(reply(false, { error: "rate_limited", retryAfterSeconds: 62 }));
    await fillAndSend(userEvent.setup({ advanceTimers: jest.advanceTimersByTime }));
    await screen.findByText("contact.errors.rate_limited_countdown 1m 2s");
    expect(screen.getByRole("button", { name: "contact.send" })).toBeDisabled();

    // One tick per render: each second schedules the next.
    for (let i = 0; i < 62; i++) act(() => { jest.advanceTimersByTime(1000); });
    expect(status()).toBeEmptyDOMElement();
    expect(screen.getByRole("button", { name: "contact.send" })).toBeEnabled();
  });
});

"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Globe, EnvelopeSimple, CheckCircle, Spinner } from "@phosphor-icons/react/dist/ssr";

type FormStatus = "idle" | "loading" | "success" | "error";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    building: "",
    stage: "",
    outcome: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          company: "",
          building: "",
          stage: "",
          outcome: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(result.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Failed to submit form. Please check your connection and try again.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.6945 0.1724 132.67 / 0.15), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6">
              Start the Right Technology Conversation
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-8">
              Whether you are evaluating an MVP, rethinking an internal platform,
              or planning a domain-specific AI system, we can help clarify the
              architecture, scope, and delivery path.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.valstrand.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Globe className="size-5" />
                <span className="text-sm">www.valstrand.com</span>
              </a>
              <a
                href="mailto:valstrandsolutions@gmail.com"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <EnvelopeSimple className="size-5" />
                <span className="text-sm">valstrandsolutions@gmail.com</span>
              </a>
            </div>
          </div>

          <div>
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center bg-card border border-border p-8 rounded-2xl text-center">
                <CheckCircle className="size-16 text-green-500 mb-4" weight="fill" />
                <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
                <p className="text-muted-foreground">
                  We have received your message and will get back to you soon.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="mt-6"
                  onClick={() => setStatus("idle")}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 bg-card border border-border p-8 rounded-2xl"
              >
                {status === "error" && (
                  <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
                    {errorMessage}
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="h-11 rounded-none border border-input bg-background px-4 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/50"
                    placeholder="John Doe"
                    required
                    disabled={status === "loading"}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-11 rounded-none border border-input bg-background px-4 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/50"
                    placeholder="john@example.com"
                    required
                    disabled={status === "loading"}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="company" className="text-sm font-medium">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    className="h-11 rounded-none border border-input bg-background px-4 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/50"
                    placeholder="Your company"
                    required
                    disabled={status === "loading"}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="building" className="text-sm font-medium">
                    What are you building?
                  </label>
                  <textarea
                    id="building"
                    name="building"
                    value={formData.building}
                    onChange={handleChange}
                    rows={3}
                    className="rounded-none border border-input bg-background px-4 py-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/50 resize-none"
                    placeholder="Brief description of your project"
                    required
                    disabled={status === "loading"}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="stage" className="text-sm font-medium">
                    What stage are you at?
                  </label>
                  <input
                    id="stage"
                    name="stage"
                    type="text"
                    value={formData.stage}
                    onChange={handleChange}
                    className="h-11 rounded-none border border-input bg-background px-4 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/50"
                    placeholder="Idea, prototype, production, etc."
                    required
                    disabled={status === "loading"}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="outcome" className="text-sm font-medium">
                    What outcome are you trying to achieve?
                  </label>
                  <textarea
                    id="outcome"
                    name="outcome"
                    value={formData.outcome}
                    onChange={handleChange}
                    rows={3}
                    className="rounded-none border border-input bg-background px-4 py-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/50 resize-none"
                    placeholder="Describe the expected results"
                    required
                    disabled={status === "loading"}
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  className="mt-2"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <Spinner className="size-4 animate-spin" />
                      Submitting...
                    </span>
                  ) : (
                    "Book an Intro Call"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { CheckCircle, Spinner } from "@phosphor-icons/react/dist/ssr";

type FormStatus = "idle" | "loading" | "success" | "error";

export const BookACall = () => {
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    country: "",
    email: "",
    phone: "",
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
          city: "",
          country: "",
          email: "",
          phone: "",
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Start the Right Technology Conversation
          </h1>
          <h2 className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
            Whether you are validating an MVP, modernizing an internal
            platform, or designing a new AI-enabled workflow system, we
            can help define the right architecture, scope, and delivery path.
          </h2>
        </div>

        {status === "success" ? (
          <div className="mt-10 flex flex-col items-center justify-center bg-card border border-border p-8 rounded-2xl text-center">
            <CheckCircle className="size-16 text-green-500 mb-4" weight="fill" />
            <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
            <p className="text-muted-foreground">
              We have received your information and will contact you shortly.
            </p>
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="mt-6"
              onClick={() => setStatus("idle")}
            >
              Book Another Call
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-5">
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

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="city" className="text-sm font-medium">
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  value={formData.city}
                  onChange={handleChange}
                  className="h-11 rounded-none border border-input bg-background px-4 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/50"
                  placeholder="New York"
                  required
                  disabled={status === "loading"}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="country" className="text-sm font-medium">
                  Country
                </label>
                <input
                  id="country"
                  name="country"
                  type="text"
                  value={formData.country}
                  onChange={handleChange}
                  className="h-11 rounded-none border border-input bg-background px-4 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/50"
                  placeholder="United States"
                  required
                  disabled={status === "loading"}
                />
              </div>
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
              <label htmlFor="phone" className="text-sm font-medium">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className="h-11 rounded-none border border-input bg-background px-4 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/50"
                placeholder="+1 234 567 8900"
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
                "Book a Call"
              )}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
};
"use client";

import { useState } from "react";
import { Button } from "../ui/button";

export const BookACall = () => {
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    country: "",
    email: "",
    phone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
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
        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-5">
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
            />
          </div>
          <Button type="submit" variant="default" size="lg" className="mt-2">
            Book a Call
          </Button>
        </form>
      </div>
    </section>
  );
};

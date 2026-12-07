"use client";

import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

export default function EnquiryForm() {
  const searchParams = useSearchParams();

  const [state, setState] = useState("idle");
  const hasPrefill = Boolean(
    searchParams.get("brand") || searchParams.get("interest")
  );

  useEffect(() => {
    if (hasPrefill) {
      document.getElementById("enquiry-form")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [hasPrefill]);

  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    brand: searchParams.get("brand") || "",
    interest: searchParams.get("interest") || "",
    message: "",
  });

  function update(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  }

  function submit(e: FormEvent) {
    e.preventDefault();

    trackEvent("enquiry_form_attempt", {
      interest: values.interest || "unspecified",
    });

    setState("notice");
  }

  return (
    <form id="enquiry-form" className="enquiry-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          Your name
          <input
            name="name"
            value={values.name}
            onChange={update}
            required
            minLength={2}
            placeholder="Name"
          />
        </label>

        <label>
          Phone number
          <input
            name="phone"
            value={values.phone}
            onChange={update}
            required
            pattern="[+0-9 ()-]{8,18}"
            placeholder="+91"
          />
        </label>

        <label>
          Email address
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={update}
            placeholder="you@example.com"
          />
        </label>

        <label>
          Brand
          <input
            name="brand"
            value={values.brand}
            onChange={update}
            placeholder="Enter brand name"
          />
        </label>

        <label>
          Product of interest
          <input
            name="interest"
            value={values.interest}
            onChange={update}
            required
            placeholder="Enter product or category"
          />
        </label>
      </div>

      <label>
        Tell us a little about your project
        <textarea
          name="message"
          value={values.message}
          onChange={update}
          rows={4}
          placeholder="What are you planning?"
        />
      </label>

      <button className="button" type="submit">
        Prepare enquiry <span>↗</span>
      </button>

      {state === "notice" && (
        <p className="form-notice" role="status">
          Your details have not been sent or stored. This demonstration
          form has no connected enquiry backend. Please contact the
          showroom directly by phone, WhatsApp or email.
        </p>
      )}

      <p className="form-small">
        Submitting this form does not transmit your information.
        A connected enquiry service is required before launch.
      </p>
    </form>
  );
}

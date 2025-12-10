"use client";

import { FormEvent, useMemo, useState } from "react";

type ReferralFormValues = {
  referrerName: string;
  relationship: string;
  organisation: string;
  phone: string;
  email: string;
  participantName: string;
  dob: string;
  addressStreet: string;
  addressSuburb: string;
  addressState: string;
  addressPostcode: string;
  preferredContact: string;
  ndisNumber: string;
  ndisPlanType: string;
  diagnosis: string;
  goals: string;
  preferredTimes: string;
  consent: boolean;
};

const initialValues: ReferralFormValues = {
  referrerName: "",
  relationship: "",
  organisation: "",
  phone: "",
  email: "",
  participantName: "",
  dob: "",
  addressStreet: "",
  addressSuburb: "",
  addressState: "",
  addressPostcode: "",
  preferredContact: "",
  ndisNumber: "",
  ndisPlanType: "",
  diagnosis: "",
  goals: "",
  preferredTimes: "",
  consent: false,
};

const requiredFields: Array<keyof ReferralFormValues> = [
  "referrerName",
  "relationship",
  "phone",
  "email",
  "participantName",
  "dob",
  "addressStreet",
  "addressSuburb",
  "addressState",
  "addressPostcode",
  "ndisPlanType",
  "diagnosis",
  "goals",
];

const planTypes = [
  "Self-Managed",
  "Plan-Managed",
  "NDIA-Managed",
  "Not sure",
];

export function ReferralForm() {
  const [values, setValues] = useState<ReferralFormValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    requiredFields.forEach((field) => {
      if (!values[field]) {
        const label = field
          .replace(/([A-Z])/g, " $1")
          .replace(/\b\w/g, (char) => char.toUpperCase())
          .trim();
        newErrors[field] = `${label} is required.`;
      }
    });

    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (values.phone && values.phone.replace(/\D/g, "").length < 8) {
      newErrors.phone = "Please include a contact number with at least 8 digits.";
    }

    if (!values.consent) {
      newErrors.consent = "Consent is required before submitting.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    field: keyof ReferralFormValues,
    value: string | boolean
  ) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitStatus("idle");

      const response = await fetch("/api/referral", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Failed to submit referral");
      }

      setSubmitStatus("success");
      resetForm();
    } catch (error) {
      console.error("Referral submission error", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const consentMessage = useMemo(
    () =>
      "I confirm I have consent to share these details with Everyday OT Australia for the purpose of an occupational therapy referral.",
    []
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-10"
      noValidate
      aria-describedby="referral-feedback"
    >
      <fieldset className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6">
        <legend className="text-lg font-semibold text-slate-900">
          Referrer details
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Referrer name"
            id="referrerName"
            required
            value={values.referrerName}
            onChange={(value) => handleChange("referrerName", value)}
            error={errors.referrerName}
          />
          <FormField
            label="Relationship or role"
            id="relationship"
            required
            placeholder="e.g. parent, support coordinator"
            value={values.relationship}
            onChange={(value) => handleChange("relationship", value)}
            error={errors.relationship}
          />
          <FormField
            label="Organisation (optional)"
            id="organisation"
            value={values.organisation}
            onChange={(value) => handleChange("organisation", value)}
            error={errors.organisation}
          />
          <FormField
            label="Phone number"
            id="phone"
            type="tel"
            required
            value={values.phone}
            onChange={(value) => handleChange("phone", value)}
            error={errors.phone}
          />
          <FormField
            label="Email address"
            id="email"
            type="email"
            required
            value={values.email}
            onChange={(value) => handleChange("email", value)}
            error={errors.email}
          />
        </div>
      </fieldset>

      <fieldset className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6">
        <legend className="text-lg font-semibold text-slate-900">
          Participant details
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Participant full name"
            id="participantName"
            required
            value={values.participantName}
            onChange={(value) => handleChange("participantName", value)}
            error={errors.participantName}
          />
          <FormField
            label="Date of birth"
            id="dob"
            type="date"
            required
            value={values.dob}
            onChange={(value) => handleChange("dob", value)}
            error={errors.dob}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Street address"
            id="addressStreet"
            required
            value={values.addressStreet}
            onChange={(value) => handleChange("addressStreet", value)}
            error={errors.addressStreet}
          />
          <FormField
            label="Suburb or town"
            id="addressSuburb"
            required
            value={values.addressSuburb}
            onChange={(value) => handleChange("addressSuburb", value)}
            error={errors.addressSuburb}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="State or territory"
            id="addressState"
            required
            placeholder="e.g. NSW"
            value={values.addressState}
            onChange={(value) => handleChange("addressState", value)}
            error={errors.addressState}
          />
          <FormField
            label="Postcode"
            id="addressPostcode"
            required
            value={values.addressPostcode}
            onChange={(value) => handleChange("addressPostcode", value)}
            error={errors.addressPostcode}
          />
        </div>

        <FormField
          label="Preferred contact person (if different)"
          id="preferredContact"
          placeholder="Please include phone or email if different to above"
          value={values.preferredContact}
          onChange={(value) => handleChange("preferredContact", value)}
          error={errors.preferredContact}
        />

        <FormField
          label="NDIS number (optional)"
          id="ndisNumber"
          value={values.ndisNumber}
          onChange={(value) => handleChange("ndisNumber", value)}
          error={errors.ndisNumber}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <DropdownField
            label="NDIS plan type"
            id="ndisPlanType"
            required
            options={planTypes}
            value={values.ndisPlanType}
            onChange={(value) => handleChange("ndisPlanType", value)}
            error={errors.ndisPlanType}
          />
          <FormField
            label="Primary diagnosis or main concerns"
            id="diagnosis"
            required
            multiline
            value={values.diagnosis}
            onChange={(value) => handleChange("diagnosis", value)}
            error={errors.diagnosis}
          />
        </div>

        <FormField
          label="Goals or reasons for referral"
          id="goals"
          required
          multiline
          value={values.goals}
          onChange={(value) => handleChange("goals", value)}
          error={errors.goals}
        />

        <FormField
          label="Preferred days/times for contact (optional)"
          id="preferredTimes"
          multiline
          value={values.preferredTimes}
          onChange={(value) => handleChange("preferredTimes", value)}
          error={errors.preferredTimes}
        />
      </fieldset>

      <fieldset className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6">
        <legend className="text-lg font-semibold text-slate-900">Consent & privacy</legend>
        <p className="text-sm text-slate-700">
          The information provided in this form helps Everyday OT Australia review suitability and plan services. We respect privacy and store information securely in line with Australian Privacy Principles. We will only share details with consent or when legally required. <strong>Please do not include emergency or crisis information—contact 000 or Lifeline (13 11 14) for urgent assistance.</strong>
        </p>
        <label className="flex items-start gap-3 text-sm text-slate-700">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
            checked={values.consent}
            onChange={(event) => handleChange("consent", event.target.checked)}
            required
          />
          <span>{consentMessage}</span>
        </label>
        {errors.consent && (
          <p className="text-sm text-rose-600" role="alert">
            {errors.consent}
          </p>
        )}
      </fieldset>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting referral..." : "Submit referral"}
        </button>
        <p id="referral-feedback" className="text-sm text-slate-600" aria-live="polite">
          {submitStatus === "success" &&
            "Thank you – your referral has been submitted. We will contact you as soon as possible."}
          {submitStatus === "error" &&
            "Something went wrong. Please try again or email hello@everydayot.com.au."}
        </p>
      </div>
    </form>
  );
}

type FormFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
  placeholder?: string;
  multiline?: boolean;
  error?: string;
};

function FormField({
  id,
  label,
  value,
  onChange,
  required = false,
  type = "text",
  placeholder,
  multiline = false,
  error,
}: FormFieldProps) {
  const fieldClass =
    "mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200";

  return (
    <label className="text-sm font-medium text-slate-800" htmlFor={id}>
      {label}
      {required && <span className="text-rose-600"> *</span>}
      {multiline ? (
        <textarea
          id={id}
          name={id}
          className={`${fieldClass} min-h-[120px]`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          className={fieldClass}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
        />
      )}
      {error && (
        <span className="mt-1 block text-xs text-rose-600" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

type DropdownFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  options: string[];
  error?: string;
};

function DropdownField({
  id,
  label,
  value,
  onChange,
  required = false,
  options,
  error,
}: DropdownFieldProps) {
  return (
    <label className="text-sm font-medium text-slate-800" htmlFor={id}>
      {label}
      {required && <span className="text-rose-600"> *</span>}
      <select
        id={id}
        name={id}
        className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      >
        <option value="" disabled>
          Select plan type
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <span className="mt-1 block text-xs text-rose-600" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

# contact-form Specification

## Purpose

Define the contact form shown on the home page's contact card and its server endpoint. The backend depends on Resend and hCaptcha being configured, which is pending the custom domain. Baseline spec documenting existing behavior (`Contact.tsx`, `src/app/api/contact/route.ts`).

## Requirements

### Requirement: Contact form submission
The system SHALL provide a form with name, email and message (all required) and an hCaptcha, which posts JSON to `/api/contact`. The form SHALL show a sending state (button disabled, `aria-busy`), a success message announced with `role="status"`, and error messages announced with `role="alert"`.

#### Scenario: Successful submission
- **WHEN** the visitor submits valid data with a solved captcha and the server responds OK
- **THEN** the form shows the success message

#### Scenario: Captcha not solved
- **WHEN** the visitor submits without a captcha token
- **THEN** the form asks to complete the verification and sends nothing

#### Scenario: Failed submission
- **WHEN** the request fails
- **THEN** the form shows the error and the captcha is reset so the visitor can retry

### Requirement: Contact endpoint
`POST /api/contact` SHALL require name, email, message and captcha token; trim, length-limit (100/200/2000) and HTML-escape the text fields; validate the email format; verify the token against hCaptcha; and email the message to `CONTACT_EMAIL` through Resend with the visitor's address as reply-to. It SHALL respond 400 for invalid input or failed captcha and 500 for missing configuration or internal errors.

#### Scenario: Invalid email
- **WHEN** the email does not match a valid format
- **THEN** the endpoint responds 400 "El email no tiene un formato válido."

#### Scenario: Recipient not configured
- **WHEN** `CONTACT_EMAIL` is not set
- **THEN** the endpoint logs the problem and responds 500 without exposing details

### Requirement: Secrets stay out of the repository
The system MUST read `RESEND_API_KEY`, `CONTACT_EMAIL`, `NEXT_PUBLIC_HCAPTCHA_SITE_KEY` and `HCAPTCHA_SECRET_KEY` from environment variables only.

#### Scenario: Missing captcha secret
- **WHEN** `HCAPTCHA_SECRET_KEY` is not set
- **THEN** every captcha verification fails and no email is sent

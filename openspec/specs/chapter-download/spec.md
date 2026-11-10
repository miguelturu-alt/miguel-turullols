# chapter-download Specification

## Purpose

Define how visitors obtain a book's sample chapter PDF, including the form-gated mode that is built but disabled until the email backend is live. Baseline spec documenting existing behavior (`ChapterDownloadButton.tsx`, `src/app/api/chapter-request/route.ts`).

## Requirements

### Requirement: Direct download mode
While the `REQUIRE_FORM` flag in `ChapterDownloadButton.tsx` is `false` (the current state), pressing "Descarga un capítulo gratis" SHALL download the PDF immediately, without a form or modal.

#### Scenario: Flag off
- **WHEN** the visitor presses the download button and `REQUIRE_FORM` is `false`
- **THEN** the PDF downloads with its configured filename and no form is shown

### Requirement: Form-gated download mode
While `REQUIRE_FORM` is `true`, the button SHALL open a modal asking for name, email and a reason, plus an hCaptcha. The PDF download SHALL start only after the server accepts the request.

#### Scenario: Successful request
- **WHEN** the visitor submits valid data with a solved captcha and the server responds OK
- **THEN** the PDF download starts and the modal shows a confirmation

#### Scenario: Captcha not solved
- **WHEN** the visitor submits without a captcha token
- **THEN** the form shows a message asking to complete the verification and sends nothing

#### Scenario: Server or network error
- **WHEN** the request fails
- **THEN** the form shows the error, resets the captcha and allows retrying

### Requirement: Chapter request endpoint
`POST /api/chapter-request` SHALL require name, email, message and captcha token; trim, length-limit (100/200/2000) and HTML-escape the text fields; validate the email format; verify the token against hCaptcha; and email the request to the address in `CONTACT_EMAIL` through Resend. It SHALL respond 400 for invalid input or failed captcha and 500 for missing configuration or internal errors. Secrets SHALL be read only from environment variables.

#### Scenario: Missing fields
- **WHEN** a required field or the captcha token is missing
- **THEN** the endpoint responds 400 "Faltan campos obligatorios."

#### Scenario: Captcha fails
- **WHEN** hCaptcha rejects the token or the secret is not configured
- **THEN** the endpoint responds 400 and sends no email

### Requirement: Source of the PDF
The download button SHALL appear only for books that have a chapter PDF, using the book's stored PDF URL and filename (falling back to `<title>.pdf`).

#### Scenario: Book without PDF
- **WHEN** a book has no chapter PDF
- **THEN** its detail modal shows no download button

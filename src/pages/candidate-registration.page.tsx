import * as React from "react";
import { Header } from "../components/layout/header";
import { Container } from "../components/layout/container";
import { Field } from "../components/ui/field";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Dropzone } from "../components/ui/dropzone";
import { clearMessage, setMessage } from "../lib/validation";

type Errors = Partial<Record<string, string>>;

export function CandidateRegistrationPage() {
    const formRef = React.useRef<HTMLFormElement | null>(null);
    const [errors, setErrors] = React.useState<Errors>({});
    const [formError, setFormError] = React.useState<string | null>(null);
    const [cvFiles, setCvFiles] = React.useState<File[]>([]);
    const [formSuccess, setFormSuccess] = React.useState(false);

    function validateField(el: HTMLInputElement) {
        clearMessage(el);

        if (el.name === "email") {
            if (el.validity.valueMissing)
                setMessage(el, "Please enter your email.");
            else if (el.validity.typeMismatch)
                setMessage(el, "Please enter a valid email address.");
        }

        if (el.name === "phone") {
            if (el.validity.valueMissing)
                setMessage(el, "Please enter your phone.");
        }

        if (el.name === "firstName") {
            if (el.validity.valueMissing)
                setMessage(el, "Please enter your first name.");
        }

        if (el.name === "lastName") {
            if (el.validity.valueMissing)
                setMessage(el, "Please enter your last name.");
        }

        return el.checkValidity();
    }

    function collectErrors(form: HTMLFormElement) {
        const next: Errors = {};
        const fields = Array.from(form.elements).filter(
            (e): e is HTMLInputElement => e instanceof HTMLInputElement,
        );

        for (const el of fields) {
            if (!el.name) continue;
            if (!validateField(el)) next[el.name] = el.validationMessage;
        }

        if (cvFiles.length === 0) {
            next.cvFile = "Please upload your CV file.";
        }

        return next;
    }

    function onBlur(e: React.FocusEvent<HTMLFormElement>) {
        const target = e.target;
        if (!(target instanceof HTMLInputElement)) return;
        if (!target.name) return;

        validateField(target);

        setErrors((prev) => {
            const next = { ...prev };
            if (target.checkValidity()) delete next[target.name];
            else next[target.name] = target.validationMessage;
            return next;
        });
    }

    function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;

        setFormError(null);
        setFormSuccess(false);

        const nextErrors = collectErrors(form);
        setErrors(nextErrors);

        const hasErrors = Object.keys(nextErrors).length > 0;
        if (hasErrors) {
            setFormError("Please check the highlighted fields and try again.");
            return;
        }

        // Mock de sucesso
        setFormSuccess(true);
        form.reset();
        setErrors({});
        setFormError(null);
        setCvFiles([]);
    }

    return (
        <div className="min-h-screen bg-bg text-fg pt-5 pb-5 md:pt-10">
            <Header />

            <Container>
                <h2 className="text-3xl font-light pb-2 mb-10 border-b border-secondary">
                    Candidate Registration
                </h2>

                <form
                    ref={formRef}
                    onSubmit={onSubmit}
                    onBlurCapture={onBlur}
                    noValidate
                >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:w-2/3">
                        <Field
                            label="First name"
                            htmlFor="firstName"
                            error={errors.firstName}
                        >
                            <Input
                                name="firstName"
                                required
                                invalid={!!errors.firstName}
                            />
                        </Field>

                        <Field
                            label="Last name"
                            htmlFor="lastName"
                            error={errors.lastName}
                        >
                            <Input
                                name="lastName"
                                required
                                invalid={!!errors.lastName}
                            />
                        </Field>

                        <Field
                            label="Email"
                            htmlFor="email"
                            error={errors.email}
                        >
                            <Input
                                name="email"
                                type="email"
                                required
                                invalid={!!errors.email}
                            />
                        </Field>

                        <Field
                            label="Phone"
                            htmlFor="phone"
                            error={errors.phone}
                        >
                            <Input
                                name="phone"
                                type="tel"
                                required
                                invalid={!!errors.phone}
                            />
                        </Field>

                        <Field label="Address" htmlFor="address" optional>
                            <Input name="address" />
                        </Field>

                        <div className="md:col-span-1"></div>

                        <div className="md:col-span-1">
                            <Field
                                label="CV File"
                                htmlFor="cvFile"
                                error={errors.cvFile}
                            >
                                <Dropzone
                                    id="cvFile"
                                    name="cvFile"
                                    error={errors.cvFile}
                                    hint="Allowed files: .pdf, .doc and .odt."
                                    files={cvFiles}
                                    onFileChange={(next) => {
                                        setCvFiles(next);
                                        setErrors((prev) => {
                                            const copy = { ...prev };
                                            if (next.length > 0)
                                                delete copy.cvFile;
                                            return copy;
                                        });
                                    }}
                                />
                            </Field>
                        </div>

                        <div className="md:col-span-1"></div>

                        <div className="mt-5 flex gap-6 col-span-1">
                            <Button type="submit">Send</Button>
                            <Button
                                type="reset"
                                variant="secondary"
                                onClick={() => {
                                    setErrors({});
                                    setFormError(null);
                                    setCvFiles([]);
                                    setFormSuccess(false);
                                }}
                            >
                                Clear
                            </Button>
                        </div>
                    </div>

                    {formError ? (
                        <p
                            className="absolute mt-3 text-xs text-danger"
                            role="alert"
                        >
                            → {formError}
                        </p>
                    ) : null}

                    {formSuccess ? (
                        <p
                            className="absolute mt-3 text-xs text-fg font-medium"
                            role="alert"
                        >
                            → Candidate registration successful!
                        </p>
                    ) : null}
                </form>

                <p className="mt-16 text-center text-xs text-fg-muted">
                    &copy; {new Date().getFullYear()} ACME. All rights reserved.
                </p>
            </Container>
        </div>
    );
}

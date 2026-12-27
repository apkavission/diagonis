
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { Send } from "lucide-react";

const schema = Yup.object({
    name: Yup.string().min(2).required("Please enter your name."),
    email: Yup.string().email("Enter a valid email.").required("Email is required."),
    phone: Yup.string().min(7).required("Phone number is required."),
    subject: Yup.string().required("Please select a subject."),
    message: Yup.string().min(10).required("Please enter your message.")
});

const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition focus:border-[#00b8a9]";

export function ContactForm() {
    return (
        <Formik
            initialValues={{
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: ""
            }}
            validationSchema={schema}
            onSubmit={() => {
                toast("Contact form preview only. Your message has not been sent yet.", {
                    icon: "ℹ️"
                });
            }}
        >
            {({ isSubmitting }) => (
                <Form className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="text-sm font-semibold text-[var(--foreground)]">
                                Full name
                            </label>
                            <Field name="name" className={inputClass} placeholder="Your name" />
                            <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-400" />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-[var(--foreground)]">
                                Email address
                            </label>
                            <Field name="email" type="email" className={inputClass} placeholder="you@example.com" />
                            <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-400" />
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="text-sm font-semibold text-[var(--foreground)]">
                                Phone number
                            </label>
                            <Field name="phone" className={inputClass} placeholder="Your phone number" />
                            <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-400" />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-[var(--foreground)]">
                                Subject
                            </label>
                            <Field as="select" name="subject" className={inputClass}>
                                <option value="">Choose a subject</option>
                                <option value="test-enquiry">Test enquiry</option>
                                <option value="appointment">Appointment enquiry</option>
                                <option value="report">Report enquiry</option>
                                <option value="general">General enquiry</option>
                            </Field>
                            <ErrorMessage name="subject" component="p" className="mt-1 text-xs text-red-400" />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-[var(--foreground)]">
                            Your message
                        </label>
                        <Field
                            as="textarea"
                            name="message"
                            rows={5}
                            className={inputClass}
                            placeholder="How can we help?"
                        />
                        <ErrorMessage name="message" component="p" className="mt-1 text-xs text-red-400" />
                    </div>

                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs leading-6 text-[var(--muted)]">
                        This is a frontend preview. Contact submission will be enabled after
                        the secure backend and messaging workflow are configured. Do not
                        enter confidential medical information here.
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="cta-glow inline-flex min-h-12 items-center gap-3 rounded-full bg-[#00b8a9] px-7 text-sm font-bold text-[#062333] transition hover:bg-[#43d9d0]"
                    >
                        Preview submission <Send size={16} />
                    </button>
                </Form>
            )}
        </Formik>
    );
}

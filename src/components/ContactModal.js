import React, { useState } from "react";
import { CircleCheck, Send } from "lucide-react";
import Modal from "./Modal";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkjnlnjl";

const ContactModal = ({ onClose }) => {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    if (data.get("_gotcha")) {
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <Modal title="Get in touch" subtitle="Send a message and Aspen Tree will get back to you directly." onClose={onClose}>
      {status === "success" ? (
        <p className="at-callout is-ok">
          <CircleCheck size={18} /> Thanks, your message has been sent.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input type="text" name="_gotcha" className="at-honeypot" tabIndex="-1" autoComplete="off" />
          <input type="hidden" name="_subject" value="New enquiry from Aspen Tree website" />

          <label className="at-field">
            Name
            <input className="at-input" type="text" name="name" required autoComplete="name" />
          </label>
          <label className="at-field">
            Email
            <input className="at-input" type="email" name="email" required autoComplete="email" />
          </label>
          <label className="at-field">
            Message
            <textarea className="at-input" name="message" required rows={4} />
          </label>

          {status === "error" && (
            <p className="at-callout is-error">Something went wrong sending that. Please try again in a moment.</p>
          )}

          <button type="submit" className="at-btn at-btn-primary at-btn-block" disabled={status === "submitting"}>
            <Send size={16} />
            {status === "submitting" ? "Sending…" : "Send message"}
          </button>
        </form>
      )}
    </Modal>
  );
};

export default ContactModal;

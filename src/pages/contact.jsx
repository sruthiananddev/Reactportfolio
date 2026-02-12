import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Validation function
  const validate = () => {
    const newErrors = {};

    // Name validation
    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email validation
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = "Please enter a valid email";
    }

    // Message validation
    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
      setErrors({});
    } else {
      setSuccess("");
    }
  };

  return (
    <section id="contact" className="py-20 px-4 text-center">
      <h2 className="text-3xl font-bold mb-8 text-cyan-400">Contact</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto space-y-4 text-left"
        noValidate
      >
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={`w-full p-3 rounded bg-gray-800 ${
            errors.name ? "border-2 border-red-400" : ""
          }`}
        />
        {errors.name && <p className="text-red-400">{errors.name}</p>}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={`w-full p-3 rounded bg-gray-800 ${
            errors.email ? "border-2 border-red-400" : ""
          }`}
        />
        {errors.email && <p className="text-red-400">{errors.email}</p>}

        <textarea
          placeholder="Message"
          rows="4"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`w-full p-3 rounded bg-gray-800 ${
            errors.message ? "border-2 border-red-400" : ""
          }`}
        />
        {errors.message && <p className="text-red-400">{errors.message}</p>}

        <button
          type="submit"
          className="w-full bg-cyan-500 py-3 rounded hover:bg-cyan-600"
        >
          Send Message
        </button>

        {success && <p className="text-green-400 text-center mt-2">{success}</p>}
      </form>
    </section>
  );
}

export default Contact;

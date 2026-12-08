// import { useEffect, useRef, useState } from 'react'
// import AOS from 'aos'
// import 'aos/dist/aos.css'
// import emailjs from '@emailjs/browser'
// export default function Contact() {
//   const form = useRef() // To reference the form
//   const [message, setMessage] = useState('') // State to display submission status

//   useEffect(() => {
//     AOS.init({ duration: 1000 })
//   }, [])

//   const sendEmail = (e) => {
//     e.preventDefault() // Prevent form reload

//     emailjs
//       .sendForm(
//         'service_yayotpd', // Replace with your EmailJS Service ID
//         'YOUR_TEMPLATE_ID', // Replace with your EmailJS Template ID
//         form.current,
//         'LRXFsiSuIMU4pZKv7' // Replace with your EmailJS Public Key
//       )
//       .then(
//         (result) => {
//           console.log(result.text)
//           setMessage('Email sent successfully!')
//         },
//         (error) => {
//           console.log(error.text)
//           setMessage('Failed to send email. Please try again later.')
//         }
//       )

//     e.target.reset() // Clear the form after submission
//   }

//   return (
//     <div className="py-24 sm:py-32" id="contact">
//       <div className="mx-auto max-w-7xl px-6 lg:px-8">
//         <div className="mx-auto max-w-2xl text-center">
//           <h2 className="text-xl leading-7">Get in touch</h2>
//           <p className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
//             Contact Me
//           </p>
//         </div>

//         {/* Attach form ref and submission handler */}
//         <form
//           ref={form}
//           onSubmit={sendEmail}
//           className="mx-auto mt-16 max-w-xl sm:mt-20"
//           data-aos="zoom-in"
//         >
//           <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
//             <div>
//               <label
//                 htmlFor="first-name"
//                 className="block text-sm font-semibold leading-6"
//               >
//                 First name
//               </label>
//               <div className="mt-2.5">
//                 <input
//                   type="text"
//                   required
//                   name="first_name" // Match template variable in EmailJS
//                   id="first-name"
//                   autoComplete="given-name"
//                   className="block bg-transparent w-full rounded-md border-0 px-3.5 py-2 text-current ring-1 ring-inset ring-base-content focus:ring-2 focus:ring-inset focus:ring-current sm:text-sm sm:leading-6"
//                 />
//               </div>
//             </div>
//             <div>
//               <label
//                 htmlFor="last-name"
//                 className="block text-sm font-semibold leading-6"
//               >
//                 Last name
//               </label>
//               <div className="mt-2.5">
//                 <input
//                   type="text"
//                   required
//                   name="last_name" // Match template variable in EmailJS
//                   id="last-name"
//                   autoComplete="family-name"
//                   className="block bg-transparent w-full rounded-md border-0 px-3.5 py-2 text-current ring-1 ring-inset ring-base-content focus:ring-2 focus:ring-inset focus:ring-current sm:text-sm sm:leading-6"
//                 />
//               </div>
//             </div>
//             <div className="sm:col-span-2">
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-semibold leading-6"
//               >
//                 Email
//               </label>
//               <div className="mt-2.5">
//                 <input
//                   type="email"
//                   required
//                   name="email" // Match template variable in EmailJS
//                   id="email"
//                   autoComplete="email"
//                   className="block bg-transparent w-full rounded-md border-0 px-3.5 py-2 text-current ring-1 ring-inset ring-base-content focus:ring-2 focus:ring-inset focus:ring-current sm:text-sm sm:leading-6"
//                 />
//               </div>
//             </div>
//             <div className="sm:col-span-2">
//               <label
//                 htmlFor="message"
//                 className="block text-sm font-semibold leading-6"
//               >
//                 Message
//               </label>
//               <div className="mt-2.5">
//                 <textarea
//                   name="message" // Match template variable in EmailJS
//                   required
//                   id="message"
//                   rows={4}
//                   className="block bg-transparent w-full rounded-md border-0 px-3.5 py-2 text-current ring-1 ring-inset ring-base-content focus:ring-2 focus:ring-inset focus:ring-current sm:text-sm sm:leading-6"
//                   defaultValue={''}
//                 />
//               </div>
//             </div>
//           </div>
//           <div className="mt-10">
//             <button type="submit" className="btn btn-outline text-sm w-full">
//               Send it
//             </button>
//           </div>

//           {/* Display submission status */}
//           {message && (
//             <p className="text-center mt-4 text-sm text-success">{message}</p>
//           )}
//         </form>
//       </div>
//     </div>
//   )
// }


import { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  EnvelopeIcon,
  PaperAirplaneIcon,
  UserIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

// EmailJS Configuration
const SERVICE_ID = "service_rnkbxob";
const TEMPLATE_ID = "template_j1bh5hq";
const PUBLIC_KEY = "KYG-euOQLDGRQDTNK";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    setStatus({ type: "", message: "" });

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please fill in all fields.",
      });
      return;
    }

    setIsLoading(true);

    const templateParams = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      time: new Date().toLocaleString(),
      reply_to: formData.email.trim(),
    };

    try {
      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        {
          publicKey: PUBLIC_KEY,
        }
      );

      console.log("Email sent successfully:", response);

      setStatus({
        type: "success",
        message: "Your message has been sent successfully! I'll get back to you soon.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message:
          error?.text ||
          error?.message ||
          "Unable to send your message. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-base-100 px-4 py-20 md:px-8"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold uppercase tracking-[0.25em] text-primary">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Contact <span className="text-primary">Me</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base-content/70">
            Have a question, project, or opportunity? Feel free to contact
            me. I would be happy to connect and discuss how I can help.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <div className="h-full rounded-2xl border border-base-300 bg-base-200 p-7 shadow-lg md:p-9">

              <h3 className="mb-4 text-2xl font-bold">
                Let's Connect
              </h3>

              <p className="mb-8 leading-relaxed text-base-content/70">
                I work in IT operations, system administration, network
                management, and web development. Feel free to reach out
                for professional inquiries or collaboration.
              </p>

              {/* Email */}
              <div className="mb-7 flex items-start gap-4">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <EnvelopeIcon className="h-6 w-6" />
                </div>

                <div>
                  <h4 className="font-semibold">Email Address</h4>
                  <a
                    href="mailto:waqaxhp@gmail.com"
                    className="break-all text-base-content/70 transition hover:text-primary"
                  >
                    waqaxhp@gmail.com
                  </a>
                </div>
              </div>

              {/* Availability */}
              <div className="mb-7 flex items-start gap-4">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <ClockIcon className="h-6 w-6" />
                </div>

                <div>
                  <h4 className="font-semibold">Availability</h4>
                  <p className="text-base-content/70">
                    Open to professional opportunities and collaboration.
                  </p>
                </div>
              </div>

              {/* Expertise */}
              <div className="mb-8 flex items-start gap-4">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <ChatBubbleLeftRightIcon className="h-6 w-6" />
                </div>

                <div>
                  <h4 className="font-semibold">Areas of Expertise</h4>
                  <p className="text-base-content/70">
                    IT Support, System Administration, Networking,
                    IT Infrastructure, and Frontend Development.
                  </p>
                </div>
              </div>

              <div className="divider"></div>

              <h4 className="mb-4 font-semibold">Find Me Online</h4>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/waqaxhp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-primary"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/muhammad-waqas-9806601a4/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-primary"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-base-300 bg-base-200 p-7 shadow-lg md:p-9">

              <h3 className="mb-2 text-2xl font-bold">
                Send Me a Message
              </h3>

              <p className="mb-7 text-base-content/70">
                Fill out the form below and I'll get back to you as soon
                as possible.
              </p>

              <form onSubmit={handleSubmit}>

                {/* Name and Email */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  <div className="form-control">
                    <label className="label" htmlFor="name">
                      <span className="label-text font-semibold">
                        Your Name
                      </span>
                    </label>

                    <div className="relative">
                      <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-base-content/50" />

                      <input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input input-bordered w-full pl-11"
                        autoComplete="name"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div className="form-control">
                    <label className="label" htmlFor="email">
                      <span className="label-text font-semibold">
                        Email Address
                      </span>
                    </label>

                    <div className="relative">
                      <EnvelopeIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-base-content/50" />

                      <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input input-bordered w-full pl-11"
                        autoComplete="email"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                </div>

                {/* Subject */}
                <div className="form-control mt-5">
                  <label className="label" htmlFor="subject">
                    <span className="label-text font-semibold">
                      Subject
                    </span>
                  </label>

                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="Enter message subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                    required
                    disabled={isLoading}
                  />
                </div>

                {/* Message */}
                <div className="form-control mt-5">
                  <label className="label" htmlFor="message">
                    <span className="label-text font-semibold">
                      Your Message
                    </span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    className="textarea textarea-bordered min-h-40 w-full resize-y"
                    rows={6}
                    required
                    disabled={isLoading}
                  ></textarea>
                </div>

                {/* Success / Error Message */}
                {status.message && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className={`alert mt-5 ${
                      status.type === "success"
                        ? "alert-success"
                        : "alert-error"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircleIcon className="h-6 w-6 shrink-0" />
                    ) : (
                      <ExclamationCircleIcon className="h-6 w-6 shrink-0" />
                    )}

                    <span>{status.message}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn btn-primary mt-7 w-full text-base md:w-auto"
                >
                  {isLoading ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <PaperAirplaneIcon className="h-5 w-5" />
                      Send Message
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

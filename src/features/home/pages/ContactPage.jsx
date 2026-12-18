
import { useState } from 'react'
import { Mail, MapPin, MessageSquare, Send } from 'lucide-react'

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [success, setSuccess] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    setSuccess(false)
  }

  function handleSubmit(event) {
    event.preventDefault()

    setSuccess(true)

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100'

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-teal-700 px-4 py-16 text-center text-white">
        <MessageSquare size={44} className="mx-auto mb-5" />

        <h1 className="text-4xl font-bold">Contact Us</h1>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-teal-50">
          Have a question or feedback? We'd love to hear from you.
          Get in touch with the MedicineFinder team.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-3">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Get in Touch
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Whether you are a customer or pharmacy owner,
              you can share your questions and suggestions with us.
            </p>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
            <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
              <Mail size={22} />
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">
                Email Support
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Send us your queries through the contact form.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
            <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
              <MapPin size={22} />
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">
                Our Location
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Dehradun, Uttarakhand, India
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Send Us a Message
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Fill in the details below to share your message.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Your Name *
                </label>

                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email Address *
                </label>

                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Subject *
              </label>

              <input
                required
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter message subject"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Your Message *
              </label>

              <textarea
                required
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className={inputClass}
                placeholder="Write your message here..."
              />
            </div>

            {success && (
              <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
                Thank you! Your message has been received in this demo.
                No email has been sent.
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              <Send size={17} />
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default ContactPage

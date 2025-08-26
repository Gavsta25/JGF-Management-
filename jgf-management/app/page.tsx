
export default function Home() {
  return (
    <main className="max-w-5xl mx-auto p-6 space-y-20">
      {/* Hero */}
      <section className="text-center py-20">
        <h1 className="text-4xl font-bold text-navy mb-4">Welcome to JGF Management</h1>
        <p className="text-lg text-silver max-w-2xl mx-auto">
          Professional business management, staff training, and coaching services tailored to finance, property,
          hospitality, and motor sales industries.
        </p>
      </section>

      {/* Services */}
      <section id="services">
        <h2 className="text-3xl font-semibold text-center mb-10">Our Services</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="text-xl font-bold mb-2">Business Management</h3>
            <p>Supporting businesses with strategy, operations, and sustainable growth.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="text-xl font-bold mb-2">Staff Training & Coaching</h3>
            <p>Developing your team with tailored programs and one-on-one guidance.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="text-xl font-bold mb-2">Specialist Industries</h3>
            <p>Expertise in finance, property, hospitality, and motor sales.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="text-xl font-bold mb-2">Tailored Solutions</h3>
            <p>We adapt to your business needs and provide ongoing support.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="text-center">
        <h2 className="text-3xl font-semibold mb-6">Get in Touch</h2>
        <form
          className="grid gap-4 max-w-2xl mx-auto"
          action="https://formspree.io/f/YOUR_FORM_ID"
          method="POST"
        >
          <input required name="name" type="text" placeholder="Your Name" className="p-3 border border-silver/50 rounded-xl" />
          <input required name="email" type="email" placeholder="Your Email" className="p-3 border border-silver/50 rounded-xl" />
          <input name="phone" type="tel" placeholder="Your Phone" className="p-3 border border-silver/50 rounded-xl" />
          <textarea required name="message" placeholder="Your Message" className="p-3 border border-silver/50 rounded-xl h-32" />
          <input type="hidden" name="_redirect" value="https://yourdomain.com/thank-you" />
          <button className="bg-navy text-white rounded-xl px-5 py-3 font-semibold">Send Message</button>
          <p className="text-center text-sm text-silver mt-2">
            Prefer email? <a href="mailto:info@jgfmanagement.com" className="underline">info@jgfmanagement.com</a>
          </p>
        </form>
      </section>
    </main>
  );
}

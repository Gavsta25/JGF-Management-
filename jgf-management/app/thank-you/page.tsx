
export default function ThankYou() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-lightbg text-center px-6">
      <h1 className="text-3xl font-bold text-navy mb-4">Thank You!</h1>
      <p className="text-lg">Your message has been sent. We’ll get back to you shortly.</p>
      <a href="/" className="mt-6 inline-block bg-tiffany text-navy px-6 py-3 rounded-xl font-semibold">Back to Home</a>
    </div>
  );
}

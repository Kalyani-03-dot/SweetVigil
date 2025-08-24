import React from 'react';

const ContactUs = () => {
  return (
    <div className="bg-gray-100 text-gray-900 min-h-screen">
      <header className="bg-blue-600 text-white py-6 text-center">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="mt-2 text-lg">We'd love to hear from you! Reach out for any inquiries or support.</p>
      </header>
      
      <section className="container mx-auto py-12 px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-4">Get in Touch</h2>
            <p className="text-lg leading-relaxed">
              Have questions or need support? Contact us through the form below or reach us via email. We are here to help you with anything related to Sweetvigil.
            </p>
          </div>
          <img src="https://source.unsplash.com/500x300/?contact,support" alt="Contact Us" className="rounded-lg shadow-lg" />
        </div>
      </section>
      
      <section className="bg-white py-12">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-6">Contact Information</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded-lg shadow-md">
              <h3 className="text-xl font-bold">Email Us</h3>
              <p className="mt-2">support@sweetvigil.com</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-lg shadow-md">
              <h3 className="text-xl font-bold">Call Us</h3>
              <p className="mt-2">+1 234 567 890</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-lg shadow-md">
              <h3 className="text-xl font-bold">Visit Us</h3>
              <p className="mt-2">123 Health St, Wellness City</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="container mx-auto py-12 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-6">Send Us a Message</h2>
        <form className="max-w-lg mx-auto bg-gray-100 p-6 rounded-lg shadow-md">
          <div className="mb-4">
            <label className="block text-lg font-semibold">Your Name</label>
            <input type="text" className="w-full mt-2 p-2 border rounded-lg" placeholder="Enter your name" />
          </div>
          <div className="mb-4">
            <label className="block text-lg font-semibold">Your Email</label>
            <input type="email" className="w-full mt-2 p-2 border rounded-lg" placeholder="Enter your email" />
          </div>
          <div className="mb-4">
            <label className="block text-lg font-semibold">Message</label>
            <textarea className="w-full mt-2 p-2 border rounded-lg" rows="4" placeholder="Write your message"></textarea>
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700">Send Message</button>
        </form>
      </section>
      
      <footer className="bg-gray-900 text-white text-center py-6 mt-12">
        <p>&copy; 2025 Sweetvigil. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ContactUs;

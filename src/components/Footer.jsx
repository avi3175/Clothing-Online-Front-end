import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-blue-700 text-xl py-12 px-6 sm:px-12 md:px-20 lg:px-32"
     style={{ fontFamily: "'Story Script', cursive" }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* About Section */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-blue-700">About Us</h3>
          <p className="text-sm leading-relaxed">
            We are dedicated to providing top-quality products that blend style,
            comfort, and affordability. Our mission is to make fashion accessible
            to everyone, while maintaining excellent customer service and
            sustainability.
          </p>
          <p className="mt-4 text-xs text-blue-500">
            &copy; {new Date().getFullYear()} BoyJone Clothing store. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-blue-600">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/" className="hover:text-blue-500 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="/products" className="hover:text-blue-500 transition-colors">
                Products
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-blue-500 transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-blue-500 transition-colors">
                Contact
              </a>
            </li>
            <li>
              <a href="/faq" className="hover:text-blue-500 transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-blue-500"  >Contact Us</h3>
          <p className="text-sm">
            <strong>Address:</strong> 123 Fashion Ave, Style City, USA
          </p>
          <p className="mt-2 text-sm">
            <strong>Phone:</strong>{" "}
            <a href="tel:+1234567890" className="hover:text-blue-500 transition-colors">
              +1 (234) 567-890
            </a>
          </p>
          <p className="mt-2 text-sm">
            <strong>Email:</strong>{" "}
            <a href="mailto:support@yourcompany.com" className="hover:text-blue-500 transition-colors">
              support@yourcompany.com
            </a>
          </p>
          <p className="mt-4 text-sm italic text-blue-700">
            Our customer service team is here to help you 24/7.
          </p>
        </div>

        {/* Newsletter & Social */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-blue-700">Stay Connected</h3>
          <p className="text-sm mb-4">
            Subscribe to our newsletter for the latest updates, exclusive offers,
            and style tips.
          </p>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:flex-1 px-4 py-2 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-5 py-2 border-1 border-blue-950  hover:bg-blue-700 rounded-md font-semibold text-blue-500 transition"
            >
              Subscribe
            </button>
          </form>

          {/* Social Icons */}
          <div className="flex mt-6 space-x-6 text-gray-400">
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="hover:text-blue-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="w-6 h-6 fill-current text-blue-700"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M22 12.1C22 6.5 17.5 2 12 2S2 6.5 2 12.1c0 5 3.7 9.1 8.5 9.9v-7H8v-3h2.5v-2.3c0-2.4 1.4-3.7 3.6-3.7 1 0 2 .1 2 .1v2.2H15c-1.2 0-1.6.7-1.6 1.5v1.7h2.8l-.5 3h-2.3v7c4.8-.8 8.5-4.9 8.5-9.9z" />
              </svg>
            </a>
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              className="hover:text-blue-400 transition-colors text-blue-700"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="w-6 h-6 fill-current text-blue-700"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M22.46 6c-.77.35-1.5.6-2.28.7a4.1 4.1 0 001.8-2.3c-.8.5-1.68.8-2.6 1a4.1 4.1 0 00-7 3.7 11.7 11.7 0 01-8.5-4.3 4.1 4.1 0 001.27 5.5c-.7 0-1.3-.2-1.9-.5v.05a4.1 4.1 0 003.3 4 4.2 4.2 0 01-1.9.07 4.1 4.1 0 003.8 2.9A8.2 8.2 0 012 19.54 11.57 11.57 0 007.29 21c7.55 0 11.68-6.3 11.68-11.77 0-.18 0-.35-.02-.53A8.18 8.18 0 0022.46 6z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="hover:text-pink-500 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="w-6 h-6 fill-current text-blue-700 "
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5a3.75 3.75 0 003.75-3.75v-8.5A3.75 3.75 0 0016.25 4h-8.5zm8.12 1.88a.88.88 0 11-.002 1.76.88.88 0 01.002-1.76zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              aria-label="LinkedIn"
              className="hover:text-blue-700 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="w-6 h-6 fill-current text-blue-700"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M20.45 20.45h-3.6v-5.4c0-1.3-.03-2.97-1.8-2.97-1.8 0-2.07 1.4-2.07 2.85v5.52H10V9h3.46v1.56h.05c.48-.9 1.66-1.85 3.42-1.85 3.66 0 4.33 2.4 4.33 5.53v6.8zM5.34 7.43a2.08 2.08 0 11.002-4.15 2.08 2.08 0 01-.002 4.15zM7.14 20.45H3.56V9h3.58v11.45zM22.23 0H1.77A1.77 1.77 0 000 1.77v20.46A1.77 1.77 0 001.77 24h20.46A1.77 1.77 0 0024 22.23V1.77A1.77 1.77 0 0022.23 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-xs text-gray-500">
        Designed and Developed by Shahriar Rahman &nbsp;|&nbsp; Powered by React & Tailwind CSS & swiper js
      </div>
    </footer>
  );
};

export default Footer;

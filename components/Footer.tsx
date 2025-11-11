import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-red-600">LOST PARK</span>
              <span className="text-white"> JIU JITSU</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Premier Brazilian Jiu Jitsu training facility dedicated to excellence in martial arts education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-red-600 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/programs" className="text-gray-400 hover:text-red-600 transition-colors text-sm">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/schedule" className="text-gray-400 hover:text-red-600 transition-colors text-sm">
                  Schedule
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-400 hover:text-red-600 transition-colors text-sm">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: info@lostparkjiujitsu.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Address: 123 Main Street</li>
              <li>City, State 12345</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Monday - Friday: 6am - 9pm</li>
              <li>Saturday: 8am - 4pm</li>
              <li>Sunday: 10am - 2pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} Lost Park Jiu Jitsu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

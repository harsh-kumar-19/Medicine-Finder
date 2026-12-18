
import { Link } from 'react-router-dom'
import {
  HeartPulse,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Project Information */}
          <div>
            <Link to="/" className="mb-4 inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
                <HeartPulse size={23} />
              </div>

              <span className="text-xl font-bold text-white">
                Medicine<span className="text-teal-400">Finder</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-6 text-slate-400">
              Helping people find nearby pharmacies and check
              medicine availability with ease.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="transition hover:text-teal-400">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/search" className="transition hover:text-teal-400">
                  Find Medicine
                </Link>
              </li>

              <li>
                <Link to="/about" className="transition hover:text-teal-400">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/contact" className="transition hover:text-teal-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Our Services
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/search" className="transition hover:text-teal-400">
                  Medicine Search
                </Link>
              </li>

              <li>
                <Link to="/search" className="transition hover:text-teal-400">
                  Nearby Pharmacies
                </Link>
              </li>

              <li>
                <Link to="/search" className="transition hover:text-teal-400">
                  Availability Check
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-teal-400" />
                <span>support@medicinefinder.example</span>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-teal-400" />
                <span>Find pharmacies in your local area</span>
              </li>

              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-teal-400" />
                <span>Customer support coming soon</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-slate-700 pt-6 text-center">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} MedicineFinder.
            All rights reserved.
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Built to make medicine discovery easier.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer

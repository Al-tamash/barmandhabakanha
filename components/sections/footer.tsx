"use client";

import { motion } from "motion/react";
import { Phone, MapPin, Utensils } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold">Barman Dhaba Kanha</h3>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Traditional highway dhaba serving authentic North Indian cuisine 
              near Kanha Tiger Reserve since 2005.
            </p>
          </motion.div>

          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Address</h4>
            <div className="flex items-start gap-3 text-background/70">
              <MapPin className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
              <p className="text-sm">
                Kanha Tiger Reserve,<br />
                Khatia Gate, Khatia,<br />
                Madhya Pradesh 481768
              </p>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <a
              href="tel:+918815771382"
              className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5 text-primary" />
              <span className="text-sm">+91 88157 71382</span>
            </a>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/10 pt-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <p className="text-background/50 text-sm text-center md:text-left">
              © {currentYear} Barman Dhaba Kanha. All rights reserved.
            </p>
            <p className="text-background/50 text-sm">
              Made with ❤️ for travelers
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation } from "lucide-react";

export function Location() {
  const address = "Kanha Tiger Reserve, Khatia Gate, Khatia, Madhya Pradesh 481768";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Kanha+Tiger+Reserve+Khatia+Gate+Khatia+Madhya+Pradesh+481768";
  const embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3705.123456789!2d80.6123456!3d22.3123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKanha%20Tiger%20Reserve%20Khatia%20Gate!5e0!3m2!1sen!2sin!4v1234567890";

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Find Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Our Location
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Conveniently located near Khatia Gate - the main entrance to Kanha Tiger Reserve
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              src={embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Barman Dhaba Kanha Location"
              className="absolute inset-0"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-secondary/50 rounded-2xl p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Address
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>5 minutes from Khatia Gate entrance</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>On NH-543 main highway</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Ample parking space available</span>
                </div>
              </div>

              <Button
                asChild
                size="lg"
                className="w-full mt-8 bg-primary hover:bg-primary/90 text-white rounded-full shadow-lg shadow-primary/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  Get Directions on Google Maps
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

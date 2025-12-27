"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Utensils, Heart } from "lucide-react";

export function About() {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000&q=80"
                alt="Family dining at Barman Dhaba Kanha"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Utensils className="w-5 h-5 text-primary" />
              <span className="text-primary font-medium">About Us</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Welcome to <span className="text-primary">Barman Dhaba</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                Namaste! Welcome to Barman Dhaba Kanha – your home away from home near 
                the majestic Kanha Tiger Reserve. For over 18 years, we have been serving 
                delicious, homestyle North Indian food to travelers, tourists, and families 
                from all corners of India.
              </p>
              <p className="text-lg leading-relaxed">
                Our dhaba is the perfect stop for a hearty meal after your jungle safari, 
                or a refreshing chai break during your highway journey. We take pride in 
                using fresh, locally sourced ingredients and traditional recipes passed 
                down through generations.
              </p>
              <p className="text-lg leading-relaxed flex items-start gap-2">
                <Heart className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <span>
                  <strong>Our Promise:</strong> Every guest is treated like family. 
                  Come hungry, leave happy!
                </span>
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-border">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <p className="text-3xl font-bold text-primary">18+</p>
                <p className="text-sm text-muted-foreground">Years Serving</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <p className="text-3xl font-bold text-primary">50K+</p>
                <p className="text-sm text-muted-foreground">Happy Guests</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <p className="text-3xl font-bold text-primary">4.5★</p>
                <p className="text-sm text-muted-foreground">Rating</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

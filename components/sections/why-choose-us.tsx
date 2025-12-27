"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Wallet, Maximize, Smile } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Hygienic Food",
    description: "Clean kitchen, fresh ingredients, and highest hygiene standards",
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description: "Delicious food at pocket-friendly prices for everyone",
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    icon: Maximize,
    title: "Spacious Seating",
    description: "Comfortable indoor and outdoor seating for large groups",
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
  {
    icon: Smile,
    title: "Friendly Staff",
    description: "Warm hospitality that makes you feel at home",
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            What Makes Us Special
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            More than just a dhaba - we're your trusted stop for quality food and warm hospitality
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-card hover:-translate-y-2">
                <CardContent className="p-6">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-14 h-14 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}
                  >
                    <feature.icon className={`w-7 h-7 ${feature.color}`} />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

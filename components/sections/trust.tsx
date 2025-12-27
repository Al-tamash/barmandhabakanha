"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Users, MapPin, Car } from "lucide-react";

const trustItems = [
  {
    icon: Leaf,
    title: "Fresh Food",
    description: "Made with fresh ingredients daily",
  },
  {
    icon: Users,
    title: "Family Friendly",
    description: "Perfect for families and groups",
  },
  {
    icon: MapPin,
    title: "Near Tiger Reserve",
    description: "Just minutes from Kanha entrance",
  },
  {
    icon: Car,
    title: "Highway Stop",
    description: "Convenient for all travelers",
  },
];

export function Trust() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Travelers Love Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Serving delicious homestyle food to tourists and travelers since 2005
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-card hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center"
                  >
                    <item.icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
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

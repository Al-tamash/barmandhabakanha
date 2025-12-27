"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const menuItems = [
  {
    name: "North Indian Thali",
    description: "Complete meal with dal, sabzi, roti, rice, salad & papad",
    price: "₹150",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
    badge: "Best Seller",
  },
  {
    name: "Dal Tadka",
    description: "Yellow lentils tempered with ghee, cumin & garlic",
    price: "₹80",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
    badge: null,
  },
  {
    name: "Roti / Naan",
    description: "Freshly made tandoori bread with butter",
    price: "₹15/₹40",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80",
    badge: null,
  },
  {
    name: "Tea & Snacks",
    description: "Hot masala chai with samosa or pakora",
    price: "₹30",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80",
    badge: "Traveler's Favorite",
  },
];

export function Menu() {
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
            Our Menu
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Taste of Home
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Authentic North Indian dishes made with love and fresh ingredients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group bg-card">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {item.badge && (
                    <Badge className="absolute top-3 right-3 bg-primary text-white hover:bg-primary">
                      {item.badge}
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <span className="text-primary font-bold text-lg">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-muted-foreground mt-8 text-sm"
        >
          * Prices may vary. Many more items available at our dhaba!
        </motion.p>
      </div>
    </section>
  );
}

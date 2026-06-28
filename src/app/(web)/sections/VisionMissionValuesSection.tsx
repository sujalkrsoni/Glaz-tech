"use client";

import { motion } from "framer-motion";
import { Eye, Target, Gem } from "lucide-react";

interface VMVItem {
  icon: React.ReactNode;
  title: string;
  color: "cyan" | "emerald" | "purple";
  items: Array<{
    label?: string;
    text: string;
  }>;
}

interface VisionMissionValuesSectionProps {
  title?: string;
  items?: VMVItem[];
}

const defaultItems: VMVItem[] = [
  {
    icon: <Eye size={28} strokeWidth={1.5} />,
    title: "Our Vision",
    color: "cyan",
    items: [
      {
        text: "To be the globally recognized leader in intelligent Aluminum & Glass Solutions.",
      },
      {
        text: "To set the benchmark for product innovation, installation excellence, and client partnership in the construction industry.",
      },
      {
        text: "To define the future of architectural standards where all modern buildings benefit from our seamless Automatic doors, flexible Movable partitions, and high-performance Glass sliding doors, prioritizing light, security, and accessibility.",
      },
    ],
  },
  {
    icon: <Target size={28} strokeWidth={1.5} />,
    title: "Our Mission",
    color: "emerald",
    items: [
      {
        text: "To be the trusted, indispensable partner for architects, builders, and developers.",
      },
      {
        text: "To deliver custom-engineered Aluminum & Glass Solutions that prioritize excellence and project success.",
      },
      {
        text: "To fabricate and install a comprehensive range of cutting-edge products, including:",
      },
      {
        label: "SubItems",
        text: "Automatic doors • Movable partitions • Glass sliding doors",
      },
    ],
  },
  {
    icon: <Gem size={28} strokeWidth={1.5} />,
    title: "Our Values",
    color: "purple",
    items: [
      {
        label: "Client-Centric Innovation",
        text: "your ideas inspire our solutions.",
      },
      {
        label: "Engineered Excellence",
        text: "using only premium materials.",
      },
      {
        label: "Transparency & Trust",
        text: "clear communication, no surprises.",
      },
      {
        label: "Craftsmanship & Customization",
        text: "every project is unique.",
      },
      {
        label: "After-Sales Support",
        text: "reliable service & warranty commitment.",
      },
    ],
  },
];

const colorConfig = {
  cyan: {
    bg: "bg-cyan-100",
    icon: "text-cyan-600",
    accent: "bg-cyan-500",
    bullet: "text-cyan-500",
  },
  emerald: {
    bg: "bg-emerald-100",
    icon: "text-emerald-600",
    accent: "bg-emerald-500",
    bullet: "text-emerald-500",
  },
  purple: {
    bg: "bg-purple-100",
    icon: "text-purple-600",
    accent: "bg-purple-500",
    bullet: "text-purple-500",
  },
};

export default function VisionMissionValuesSection({
  title,
  items = defaultItems,
}: VisionMissionValuesSectionProps) {
  return (
    <section className=" px-4 sm:px-6 lg:px-12 bg-white">
      <div className="max-w-9xl mx-auto">
        {/* Section Title */}
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
              {title}
            </h2>
          </motion.div>
        )}

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item, index) => {
            const colors = colorConfig[item.color];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 sm:p-8 lg:p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-2xl group"
              >
                {/* Icon */}
                <div
                  className={`w-14 sm:w-16 h-14 sm:h-16 ${colors.bg} ${colors.icon} rounded-2xl flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 transition-transform`}
                >
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-gray-900">
                  {item.title}
                </h3>

                {/* Content */}
                <div className="space-y-4 text-sm text-gray-600">
                  {item.items.map((itemContent, i) => (
                    <div key={i}>
                      {itemContent.label ? (
                        <div>
                          <p className="font-bold text-gray-900">
                            {itemContent.label}
                          </p>
                          <p className="text-gray-500">— {itemContent.text}</p>
                        </div>
                      ) : (
                        <div className="flex gap-3">
                          <span className={`${colors.bullet} font-bold`}>●</span>
                          <p>{itemContent.text}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Hover accent line */}
                <div
                  className={`mt-8 h-[2px] w-8 ${colors.accent} group-hover:w-full transition-all duration-500`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

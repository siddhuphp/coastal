"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { contactDetails } from "@/lib/data";

const WHATSAPP_MSG = encodeURIComponent(
    "Hello Vijay Sir! I'm interested in investing in your agricultural estates. Please share details on available land and pricing."
);

export default function WhatsAppButton() {
    return (
        <motion.a
            href={`https://wa.me/${contactDetails.whatsappNumber}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with Coastal Agri Developers"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2, type: "spring", stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 text-white rounded-full pr-4 pl-3 py-3"
            style={{ background: "#25D366", boxShadow: "0 4px 20px rgba(37,211,102,0.5)" }}
        >
            <MessageCircle size={22} fill="white" />
            <span className="text-sm font-semibold hidden sm:block">WhatsApp Now</span>
            <span className="absolute inset-0 rounded-full animate-ping opacity-30 pointer-events-none" style={{ background: "#25D366" }} />
        </motion.a>
    );
}

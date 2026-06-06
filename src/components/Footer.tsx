import { PrismaClient } from "@prisma/client";
import { Phone, MessageCircle, Mail } from "lucide-react";

const prisma = new PrismaClient();

export default async function Footer() {
  let settings = await prisma.settings.findUnique({
    where: { id: "default" }
  });

  // Fallback to default if somehow not initialized
  if (!settings) {
    settings = {
      id: "default",
      phone: "+91 9562258658",
      whatsapp: "+91 9562258658",
      email: "",
      updatedAt: new Date()
    };
  }

  return (
    <footer className="relative mt-24 py-12 px-6 border-t border-white/10 bg-slate-950/80 backdrop-blur-md z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10 md:gap-6 text-slate-400 text-sm">
        
        {/* Brand & Contact Info */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-indigo-500 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-purple-500/20">
              CS
            </div>
            <span className="text-lg font-bold text-white tracking-tight">COLOUR SPOT</span>
          </div>

          <div className="flex flex-col gap-2.5">
            {settings.phone && (
              <a href={`tel:${settings.phone}`} className="flex items-center gap-3 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Phone className="w-4 h-4 text-pink-400" />
                </div>
                <span className="font-medium">{settings.phone}</span>
              </a>
            )}
            {settings.whatsapp && (
              <a href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <MessageCircle className="w-4 h-4 text-green-400" />
                </div>
                <span className="font-medium">WhatsApp</span>
              </a>
            )}
            {settings.email && (
              <a href={`mailto:${settings.email}`} className="flex items-center gap-3 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Mail className="w-4 h-4 text-indigo-400" />
                </div>
                <span className="font-medium">{settings.email}</span>
              </a>
            )}
          </div>
        </div>

        {/* Copyright & Links */}
        <div className="flex flex-col items-start md:items-end gap-4">
          <div className="flex gap-6 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <p>&copy; {new Date().getFullYear()} Colour Spot Graphic Design. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}

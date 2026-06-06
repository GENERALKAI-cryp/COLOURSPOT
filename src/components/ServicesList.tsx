import { Printer, FileText, Monitor, IdCard, BookOpen, PenTool, Layout, Layers, ImageIcon, GraduationCap, Globe, ShieldCheck } from "lucide-react";

export default function ServicesList() {
  const dtpServices = [
    { name: "Wedding Card", icon: <ImageIcon className="w-5 h-5" /> },
    { name: "Notice", icon: <FileText className="w-5 h-5" /> },
    { name: "Visiting Card", icon: <IdCard className="w-5 h-5" /> },
    { name: "Invitation Card", icon: <BookOpen className="w-5 h-5" /> },
    { name: "Brochure", icon: <Layout className="w-5 h-5" /> },
    { name: "School Project", icon: <GraduationCap className="w-5 h-5" /> },
    { name: "Flex Design", icon: <PenTool className="w-5 h-5" /> },
    { name: "Laser Printing", icon: <Printer className="w-5 h-5" /> },
    { name: "Offset Printing", icon: <Layers className="w-5 h-5" /> },
    { name: "Screen Printing", icon: <Monitor className="w-5 h-5" /> },
  ];

  const onlineServices = [
    { name: "Ration Card", icon: <IdCard className="w-5 h-5" /> },
    { name: "Aadhar", icon: <ShieldCheck className="w-5 h-5" /> },
    { name: "Possession Certificate", icon: <FileText className="w-5 h-5" /> },
    { name: "Location Certificate", icon: <Globe className="w-5 h-5" /> },
    { name: "Ownership Certificate", icon: <Layout className="w-5 h-5" /> },
    { name: "E Grantz", icon: <GraduationCap className="w-5 h-5" /> },
    { name: "Pre Matric Scholarship", icon: <BookOpen className="w-5 h-5" /> },
    { name: "KNMC Registration", icon: <FileText className="w-5 h-5" /> },
    { name: "Plus One Admission", icon: <GraduationCap className="w-5 h-5" /> },
    { name: "Degree Admission", icon: <GraduationCap className="w-5 h-5" /> },
    { name: "PSC Application", icon: <Monitor className="w-5 h-5" /> },
  ];

  return (
    <section id="services" className="relative py-20 md:py-32 px-4 sm:px-6 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3 md:mb-4">Professional Services</h2>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto px-2">Discover our comprehensive range of design, printing, and online application services built to cater to your every need.</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 md:gap-10">
          {/* DTP & Printing */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
            <div className="flex items-center gap-5 mb-8 pb-8 border-b border-white/10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg shadow-pink-500/20 shrink-0">
                <Printer className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">DTP & Printing</h3>
                <p className="text-slate-400 text-sm mt-1">High-quality design and print materials</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {dtpServices.map((service, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-colors group cursor-pointer">
                  <div className="text-pink-400 group-hover:text-pink-300 transition-colors">
                    {service.icon}
                  </div>
                  <span className="text-slate-300 font-medium text-sm">{service.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Online Services */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
            <div className="flex items-center gap-5 mb-8 pb-8 border-b border-white/10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Online Services</h3>
                <p className="text-slate-400 text-sm mt-1">Quick and reliable application processing</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {onlineServices.map((service, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-colors group cursor-pointer">
                  <div className="text-indigo-400 group-hover:text-indigo-300 transition-colors">
                    {service.icon}
                  </div>
                  <span className="text-slate-300 font-medium text-sm">{service.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

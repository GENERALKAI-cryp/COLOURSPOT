"use client";

import { useState } from "react";
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react";

export default function OrderForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      customerName: formData.get("customerName"),
      phone: formData.get("phone"),
      serviceSelected: formData.get("serviceSelected"),
      details: formData.get("details")
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Failed to submit order");
      setSuccess(true);
      e.currentTarget.reset();
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="order" className="relative py-20 md:py-32 px-4 sm:px-6 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="bg-slate-900/40 backdrop-blur-2xl border border-white/10 rounded-3xl lg:rounded-[2.5rem] p-6 sm:p-8 md:p-12 lg:p-16 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 tracking-tight text-white">Place an Order</h2>
            <p className="text-slate-400 text-base md:text-lg px-2">Tell us what you need and we'll get started right away.</p>
          </div>

          {success ? (
            <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in zoom-in duration-500">
              <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-12 h-12 text-green-400" />
              </div>
              <h3 className="text-3xl font-bold mb-3 text-white">Order Received!</h3>
              <p className="text-slate-400 max-w-md mx-auto">Thank you for your business. Our team will contact you shortly to finalize the details.</p>
              <button 
                onClick={() => setSuccess(false)}
                className="mt-10 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl transition-all font-medium text-white"
              >
                Place another order
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-300 ml-1">Full Name</label>
                  <input required name="customerName" type="text" className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white placeholder:text-slate-600" placeholder="John Doe" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-300 ml-1">Phone Number</label>
                  <input required name="phone" type="tel" className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white placeholder:text-slate-600" placeholder="+91 98765 43210" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-300 ml-1">Service Needed</label>
                <select required name="serviceSelected" defaultValue="" className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white appearance-none">
                  <option value="" disabled>Select a service from the list...</option>
                  <optgroup label="Printing & Design" className="bg-slate-900 text-white">
                    <option value="Wedding Card">Wedding Card</option>
                    <option value="Notice">Notice</option>
                    <option value="Visiting Card">Visiting Card</option>
                    <option value="Brochure">Brochure</option>
                    <option value="Flex Design">Flex Design</option>
                    <option value="Other Printing">Other Printing</option>
                  </optgroup>
                  <optgroup label="Online Services" className="bg-slate-900 text-white">
                    <option value="Ration Card Application">Ration Card Application</option>
                    <option value="Aadhar Application">Aadhar Application</option>
                    <option value="PSC Application">PSC Application</option>
                    <option value="Scholarship">Scholarship</option>
                    <option value="Other Online Service">Other Online Service</option>
                  </optgroup>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-300 ml-1">Project Details (Optional)</label>
                <textarea name="details" rows={4} className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white placeholder:text-slate-600 resize-none" placeholder="Briefly describe your requirements or constraints..."></textarea>
              </div>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <p className="text-red-400 text-sm font-medium">{error}</p>
                </div>
              )}

              <button 
                disabled={loading}
                type="submit" 
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white font-bold text-lg rounded-2xl px-4 py-5 transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>Submit Request <ArrowRight className="w-5 h-5" /></>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

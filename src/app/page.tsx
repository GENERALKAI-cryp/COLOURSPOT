import Hero from "@/components/Hero";
import ServicesList from "@/components/ServicesList";
import OrderForm from "@/components/OrderForm";
import AnimatedMeshGradient from "@/components/AnimatedMeshGradient";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-transparent">
      <AnimatedMeshGradient />
      <Hero />
      <ServicesList />
      <OrderForm />
    </main>
  );
}

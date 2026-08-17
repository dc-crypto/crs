import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Registration from "@/components/Registration";
import Services from "@/components/Services";
import Groceries from "@/components/Groceries";
import Transportation from "@/components/Transportation";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import MobileCartBar from "@/components/MobileCartBar";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Registration />
        <Services />
        <Groceries />
        <Transportation />
      </main>
      <Footer />
      <CartDrawer />
      <MobileCartBar />
    </div>
  );
}

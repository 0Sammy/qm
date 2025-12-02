//Components
import HeroSection from "@/components/HeroSection";
import Suppliers from "./Suppliers";

const page = () => {
    return (
        <main>
            <HeroSection title="Supplies" backgroundImage="/supplier.jpg" description="TOO Qazaqstan Marine Fuels Supplies" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Supplies", href: "/suppliers" }]} />
            <Suppliers />
        </main>
    );
}

export default page;
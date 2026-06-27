import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer";

export default function PublicLayout({ children }) {
    return (
        <>
            <Navbar />
            {children}
            <Footer />
        </>
    );
}
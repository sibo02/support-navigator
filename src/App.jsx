import { useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import Directory from "./components/Directory";
import ServiceDetails from "./components/ServiceDetails";
import Footer from "./components/Footer";

function App() {
  const [view, setView] = useState("home");
  const [categoryId, setCategoryId] = useState("all");
  const [selectedService, setSelectedService] = useState(null);

  const openDirectory = (id = "all") => {
    setCategoryId(id);
    setView("directory");
  };

  const openDetails = (service) => {
    setSelectedService(service);
    setView("details");
    window.scrollTo(0, 0);
  };

  return (
    <div className="page">
      <Header onHome={() => setView("home")} />
      <main>
        {view === "home" && (
          <Home onStart={() => openDirectory("all")} onSelectCategory={openDirectory} />
        )}
        {view === "directory" && (
          <Directory
            categoryId={categoryId}
            onCategoryChange={setCategoryId}
            onSelectService={openDetails}
            onBack={() => setView("home")}
          />
        )}
        {view === "details" && (
          <ServiceDetails service={selectedService} onBack={() => setView("directory")} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
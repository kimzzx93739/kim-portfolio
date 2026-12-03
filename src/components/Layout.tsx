import Sidebar from "./Sidebar";
import AboutMeModal from "./AboutMeModal";
import ContactModal from "./ContactModal";
import ResumeModal from "./ResumeModal";
import ProjectsPage from "@/pages/ProjectsPage";
import CapabilityMapPage from "@/pages/CapabilityMapPage";
import PlaygroundPage from "@/pages/PlaygroundPage";
import LifePage from "@/pages/LifePage";
import SecretPage from "@/pages/SecretPage";
import { useAppStore } from "@/store/useAppStore";

export default function Layout() {
  const activePage = useAppStore((s) => s.activePage);
  const operatingMode = useAppStore((s) => s.operatingMode);
  const isLibra = operatingMode === "libra";

  const renderPage = () => {
    if (isLibra) return <SecretPage />;

    switch (activePage) {
      case "projects":
        return <ProjectsPage />;
      case "capability-map":
        return <CapabilityMapPage />;
      case "playground":
        return <PlaygroundPage />;
      case "life":
        return <LifePage />;
      default:
        return <ProjectsPage />;
    }
  };

  return (
    <div className="flex h-full w-full overflow-hidden bg-bg-primary">
      <Sidebar />
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden">
        <div className="h-full animate-fade-in" key={`${activePage}-${operatingMode}`}>
          {renderPage()}
        </div>
      </main>
      <AboutMeModal />
      <ContactModal />
      <ResumeModal />
    </div>
  );
}

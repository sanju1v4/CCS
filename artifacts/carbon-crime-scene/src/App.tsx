import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/LandingPage";
import HotspotRadar from "@/pages/HotspotRadar";
import CaseFeedPage from "@/pages/CaseFeedPage";
import FacilityDetail from "@/pages/FacilityDetail";
import AboutPage from "@/pages/AboutPage";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/radar" component={HotspotRadar} />
      <Route path="/cases" component={CaseFeedPage} />
      <Route path="/case/:facilityId" component={FacilityDetail} />
      <Route path="/about" component={AboutPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <div className="noise-overlay" />
        <div className="scanlines" />
        <div className="vignette" />
        <Toaster theme="dark" />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

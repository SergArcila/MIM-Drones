import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import ServicesPage from "@/pages/ServicesPage";
import ContactPage from "@/pages/ContactPage";
import RealEstateService from "@/pages/services/RealEstateService";
import RoofInspectionService from "@/pages/services/RoofInspectionService";
import ConstructionService from "@/pages/services/ConstructionService";
import MappingService from "@/pages/services/MappingService";
import BusinessBrandingService from "@/pages/services/BusinessBrandingService";
import BlogIndex from "@/pages/blog/BlogIndex";
import DronePhotosRealEstate from "@/pages/blog/DronePhotosRealEstate";
import DroneRoofInspections from "@/pages/blog/DroneRoofInspections";
import ConstructionProgressGuide from "@/pages/blog/ConstructionProgressGuide";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/services/drone-real-estate-photography-tallahassee" component={RealEstateService} />
      <Route path="/services/drone-roof-inspection-tallahassee" component={RoofInspectionService} />
      <Route path="/services/drone-construction-progress-tallahassee" component={ConstructionService} />
      <Route path="/services/drone-mapping-tallahassee" component={MappingService} />
      <Route path="/services/drone-business-branding-tallahassee" component={BusinessBrandingService} />
      <Route path="/blog" component={BlogIndex} />
      <Route path="/blog/how-drone-photos-help-sell-homes-faster-in-tallahassee" component={DronePhotosRealEstate} />
      <Route path="/blog/drone-roof-inspections-vs-traditional-inspections-tallahassee" component={DroneRoofInspections} />
      <Route path="/blog/guide-to-drone-construction-progress-photos-in-tallahassee" component={ConstructionProgressGuide} />
      <Route path="/contact" component={ContactPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

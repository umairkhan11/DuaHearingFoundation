// src/router.jsx
import { createBrowserRouter, Navigate } from "react-router-dom";

// --- IMPORT YOUR ALREADY-BUILT PAGES ---
import Home from "./pages/Home"; // if present
import About from "./pages/About"; // (stub ok)
import ResearchHearingRestoration from "./pages/ResearchHearingRestoration";
import BestHearingAids from "./pages/BestHearingAids";
import HearingAidFAQ from "./pages/HearingAidFAQ";
import HearingAidBrands from "./pages/HearingAidBrands";
import OTCHearingAids from "./pages/OTCHearingAids";
import Audiologist from "./pages/Audiologist";
import Services from "./pages/Services"; // Education hub
import FAQ from "./pages/FAQ"; // your general FAQ
import News from "./pages/News"; // or a Blog listing page if you have it
import NotFound from "./pages/NotFound"; // generic 404

// --- OPTIONAL tiny stubs so menu items resolve now ---
const Placeholder = ({ title, to }) => (
  <div className="container-padded py-16 text-white">
    <h1 className="text-3xl font-bold">{title}</h1>
    <p className="text-slate-300 mt-2">
      This page will be expanded. Meanwhile, see our education hub.
    </p>
    <a className="btn-brand mt-4 inline-flex" href={to || "/resources"}>
      Go to education hub
    </a>
  </div>
);

// --- ROUTE MAP (HHF-aligned) ---
export const router = createBrowserRouter([
  { path: "/", element: <Home /> },

  // ABOUT (you can add /about/mission, /about/leadership later)
  { path: "/about", element: <About /> },
  { path: "/faq", element: <FAQ /> },

  // RESEARCH
  { path: "/research", element: <Placeholder title="Research Overview" to="/research/hearing-restoration" /> },
  { path: "/research/grants", element: <Placeholder title="Emerging Research Grants (ERG)" /> },
  { path: "/research/grants/call", element: <Placeholder title="ERG: Call for Applications" /> },
  { path: "/research/hearing-restoration", element: <ResearchHearingRestoration /> },

  // HEARING (consumer)
  { path: "/hearing", element: <Services /> }, // education hub as “Hearing Overview”
  { path: "/resources/do-you-have-hearing-loss", element: <HearingLoss /> }, // if you named it HearingLoss.jsx
  { path: "/resources/hearing-tests", element: <Audiologist /> }, // find-care page works well here
  { path: "/resources/treating-hearing-loss", element: <BestHearingAids /> }, // neutral “tech guide”
  { path: "/hearing-aids", element: <BestHearingAids /> },
  { path: "/hearing-aids/faq", element: <HearingAidFAQ /> },
  { path: "/hearing-aids/brands", element: <HearingAidBrands /> },
  { path: "/hearing-aids/otc", element: <OTCHearingAids /> },

  // These taxonomy & condition pages can temporarily show the hub or a close match
  { path: "/resources/preventing-hearing-loss", element: <OTCHearingAids /> }, // or make a Safe Listening page later
  { path: "/resources/common-myths-tips", element: <Services /> },
  { path: "/resources/how-hearing-works", element: <Services /> },
  { path: "/resources/types", element: <Services /> },
  { path: "/resources/degrees", element: <Services /> },
  { path: "/resources/causes", element: <Services /> },
  { path: "/resources/apd", element: <Services /> },
  { path: "/resources/hyperacusis", element: <Services /> },
  { path: "/resources/menieres", element: <Services /> },
  { path: "/resources/tinnitus", element: <HearingAidFAQ /> }, // has tinnitus Qs now
  { path: "/resources/usher-syndrome", element: <Services /> },

  // NEWS
  { path: "/news", element: <News /> }, // or your Blog hub
  { path: "/magazine", element: <Placeholder title="Hearing Health Magazine" /> }, // add later (mag landing) [2](https://hearinghealthfoundation.org/blogs)
  { path: "/newsletter", element: <Placeholder title="Newsletter" /> },
  { path: "/webinars", element: <Placeholder title="Webinars & Events" /> },

  // KEEP LISTENING campaign (all route to education hub for now)
  { path: "/keep-listening", element: <Services /> },
  { path: "/keep-listening/are-you-at-risk", element: <Services /> },
  { path: "/keep-listening/safe-decibels", element: <Services /> },
  { path: "/keep-listening/are-your-ears-ringing", element: <Services /> },
  { path: "/keep-listening/protect-your-hearing", element: <Services /> },
  { path: "/keep-listening/hearing-overall-health", element: <Services /> },
  { path: "/keep-listening/test-your-hearing", element: <Services /> },
  { path: "/keep-listening/headphone-earbud-safety", element: <Services /> },
  { path: "/keep-listening/partners", element: <Services /> },
  { path: "/keep-listening/prevencion", element: <Services /> }, // Spanish later
  // (HHF uses this cluster to drive prevention content.) [1](https://hearinghealthfoundation.org/blogs/brain-discovery-could-revolutionize-hearing-loss-treatment)

  // HOW TO HELP
  { path: "/how-to-help", element: <Navigate to="/donate" replace /> },
  { path: "/donate", element: <Placeholder title="Donate" /> },
  { path: "/how-to-help/monthly", element: <Placeholder title="Monthly Giving" /> }, // HHF pattern [3](https://hearinghealthfoundation.org/faq)
  { path: "/how-to-help/planned", element: <Placeholder title="Planned Giving" /> },
  { path: "/how-to-help/tribute", element: <Placeholder title="Tribute Gifts" /> },
  { path: "/how-to-help/stock", element: <Placeholder title="Gift of Stock" /> },
  { path: "/how-to-help/qcd", element: <Placeholder title="Qualified Charitable Distribution" /> },
  { path: "/how-to-help/daf", element: <Placeholder title="Donor-Advised Funds (DAF)" /> },
  { path: "/how-to-help/workplace-matching", element: <Placeholder title="Workplace Giving & Matching" /> },
  { path: "/how-to-help/cfc", element: <Placeholder title="Combined Federal Campaign" /> },
  { path: "/how-to-help/partner", element: <Placeholder title="Partner" /> },
  { path: "/how-to-help/fundraise", element: <Placeholder title="Fundraise" /> },
  { path: "/how-to-help/advertise", element: <Placeholder title="Advertise With Us" /> },

  // GENERIC
  { path: "/resources", element: <Services /> }, // your education hub (great landing)
  { path: "/audiologist", element: <Audiologist /> }, // keep as find-care landing
  { path: "/contact", element: <Placeholder title="Contact" /> },
  { path: "/subscribe", element: <Placeholder title="Subscribe" /> },

  // Legacy routes that previously existed -> smooth redirects
  { path: "/appointment", element: <Navigate to="/resources" replace /> },
  { path: "/services", element: <Navigate to="/hearing" replace /> },

  // 404
  { path: "*", element: <NotFound /> },
]);
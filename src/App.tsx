import "./App.css";
import "./wide.css";
import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Navigate, Outlet, Route, Routes } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import { isBlogHost } from "./lib/blog";
import SeoManager from "./seo/SeoManager";
import ScrollReset from "./components/ScrollReset";

// Only the home page ships in the main bundle; other pages load on demand.
const AboutPage = lazy(() => import("./pages/about/AboutPage"));
const ProjectP = lazy(() => import("./pages/projectPage/ProjectP"));
const ProjectA = lazy(() => import("./pages/projectA/ProjectA"));
const StackPage = lazy(() => import("./pages/stack/StackPage"));
const ContactPage = lazy(() => import("./pages/contact/ContactPage"));
const LegalPage = lazy(() => import("./pages/legal/LegalPage"));

const Blog = lazy(() => import("./pages/blog/Blog"));
const ProjectBlog = lazy(() => import("./pages/blog/ProjectBlog"));
const DronePage = lazy(() => import("./pages/drone-blog/DronePage"));

function SiteLayout() {
  return (
    <div className="body0body">
      <Navbar />
      <main className="contentOFconter">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}

const Loading = () => <div style={{ minHeight: "100vh" }} />;

function App() {
  // blog.ayushpro1428.tech serves only the blog.
  if (isBlogHost) {
    return (
      <Router>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Blog />} />
            <Route path="/drone" element={<DronePage />} />
            <Route path="/:slug" element={<ProjectBlog />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Router>
    );
  }

  return (
    <Router>
      <SeoManager />
      <ScrollReset />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectP />} />
            <Route path="/ProjectA" element={<ProjectA />} />
            <Route path="/ProjectB" element={<Navigate to="/projects" replace />} />
            <Route path="/stack" element={<StackPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<LegalPage kind="privacy" />} />
            <Route path="/cookies" element={<LegalPage kind="cookies" />} />
          </Route>

          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/drone" element={<DronePage />} />
          <Route path="/blog/:slug" element={<ProjectBlog />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';

// Import des pages
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/admin/Dashboard';
import PendingUsers from './pages/admin/PendingUsers';
import ManageProjects from './pages/admin/ManageProjects';
import MemberDashboard from './pages/member/Dashboard';
import MyArticles from './pages/member/MyArticles';
import NewArticle from './pages/member/NewArticle';
import EditArticle from './pages/member/EditArticle';
import Contacts from './pages/admin/Contatcs';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetails from './pages/ProjectDetails';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetails from './pages/ArticleDetails';
import PresentationLab from './pages/PresentationLab';
import ResearchersPage from './pages/ResearchersPage';
import ResearcherDetails from './pages/ResearcherDetails';

// ✅ NOUVEAUX IMPORTS — Équipements
import EquipementsPage from './pages/EquipementsPage';
import AdminEquipementsPage from './pages/admin/AdminEquipementsPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>

            {/* ── Routes publiques ── */}
            <Route index element={<Home />} />
            <Route path="laboratoire/presentation" element={<PresentationLab />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />

            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:id" element={<ProjectDetails />} />

            <Route path="articles" element={<ArticlesPage />} />
            <Route path="articles/:id" element={<ArticleDetails />} />
            <Route path="articles/:id/edit" element={
              <ProtectedRoute>
                <EditArticle />
              </ProtectedRoute>
            } />

            <Route path="/researchers" element={<ResearchersPage />} />
            <Route path="/researchers/:id" element={<ResearcherDetails />} />
            <Route path="chercheurs" element={<ResearchersPage />} />

            {/* ✅ NOUVELLE ROUTE PUBLIQUE — Matériel du Labo */}
            <Route path="laboratoire/equipements" element={<EquipementsPage />} />

            {/* ── Routes Admin ── */}
            <Route path="admin" element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="admin/pending-users" element={
              <ProtectedRoute adminOnly>
                <PendingUsers />
              </ProtectedRoute>
            } />
            <Route path="/admin/contacts" element={<Contacts />} />
            <Route path="admin/projects" element={
              <ProtectedRoute adminOnly>
                <ManageProjects />
              </ProtectedRoute>
            } />

            {/* ✅ NOUVELLE ROUTE ADMIN — Gestion Équipements */}
            <Route path="admin/equipements" element={
              <ProtectedRoute adminOnly>
                <AdminEquipementsPage />
              </ProtectedRoute>
            } />

            {/* ── Routes Member ── */}
            <Route path="dashboard" element={
              <ProtectedRoute>
                <MemberDashboard />
              </ProtectedRoute>
            } />
            <Route path="my-articles" element={
              <ProtectedRoute>
                <MyArticles />
              </ProtectedRoute>
            } />
            <Route path="articles/new" element={
              <ProtectedRoute>
                <NewArticle />
              </ProtectedRoute>
            } />

          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
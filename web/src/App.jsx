// Used by the clickable prototype only. See /app for the live site's pages.
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, Providers, Shell, Private, NeedsProfile, NotFound } from './shell/Shell.jsx';
import { Acting } from './lib/acting.jsx';
import Home from './pages/Home.jsx';
import Horoscope from './pages/Horoscope.jsx';
import Profiles from './pages/Profiles.jsx';
import NewProfile from './pages/NewProfile.jsx';
import ChartPage from './pages/ChartPage.jsx';
import Match from './pages/Match.jsx';
import SignIn from './pages/SignIn.jsx';
import Today from './pages/Today.jsx';
import Ask from './pages/Ask.jsx';
import Welcome from './pages/Welcome.jsx';
import Profile from './pages/Profile.jsx';
import Me from './pages/Me.jsx';
import Discover from './pages/Discover.jsx';
import Chats from './pages/Chats.jsx';
import Person from './pages/Person.jsx';
import Invite, { InviteLink } from './pages/Invite.jsx';
import Notifications from './pages/Notifications.jsx';
import Family, { FamilyLink } from './pages/Family.jsx';
import AdminPhotos from './pages/AdminPhotos.jsx';
import Admin from './pages/Admin.jsx';
import MeetPreferences from './pages/MeetPreferences.jsx';
import About from './pages/About.jsx';
import { Terms, Privacy, Cookies } from './pages/Legal.jsx';
import { KundliMatching, BirthChart, VibeScore, CompatibilityIndex } from './pages/Guides.jsx';
import { SignPage, PairPage } from './demo/pages.jsx';
import { BlogIndex, BlogPost, BlogPreview } from './pages/Blog.jsx';

/**
 * The whole app as one table of pages, for the clickable prototype (src/demo), which keeps its place in
 * memory and adds a strip for jumping between screens. The live site is the Next.js app in /app, where
 * each of these pages is a file; keep the two lists in step.
 */
export default function App({ Router = BrowserRouter, overlay = null }) {
  return (
    <Router>
      <AuthProvider>
        <Providers>
          <Shell overlay={overlay}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/horoscope" element={<Horoscope />} />
              <Route path="/horoscope/:sign" element={<SignPage />} />
              <Route path="/kundli-matching" element={<KundliMatching />} />
              <Route path="/birth-chart" element={<BirthChart />} />
              <Route path="/vibe-score" element={<VibeScore />} />
              <Route path="/compatibility" element={<CompatibilityIndex />} />
              <Route path="/compatibility/:pair" element={<PairPage />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/about" element={<About />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="/sign-in" element={<SignIn />} />
              <Route path="/welcome" element={<Private><Welcome /></Private>} />
              <Route path="/today" element={<Private><NeedsProfile><Today /></NeedsProfile></Private>} />
              <Route path="/ask" element={<Private><NeedsProfile><Ask /></NeedsProfile></Private>} />
              <Route path="/profile" element={<Private><NeedsProfile><Profile /></NeedsProfile></Private>} />
              <Route path="/discover" element={<Private><NeedsProfile><Discover /></NeedsProfile></Private>} />
              <Route path="/invite" element={<Private><NeedsProfile><Invite /></NeedsProfile></Private>} />
              <Route path="/m/:code" element={<InviteLink />} />
              <Route path="/family" element={<Private><Family /></Private>} />
              <Route path="/f/:code" element={<Private><FamilyLink /></Private>} />
              <Route path="/family/:person/discover" element={<Private><Acting><Discover /></Acting></Private>} />
              <Route path="/family/:person/people/:id" element={<Private><Acting><Person /></Acting></Private>} />
              <Route path="/family/:person/chats/:id?" element={<Private><Acting><Chats /></Acting></Private>} />
              <Route path="/notifications" element={<Private><Notifications /></Private>} />
              <Route path="/people/:id" element={<Private><NeedsProfile><Person /></NeedsProfile></Private>} />
              <Route path="/chats/:id?" element={<Private><NeedsProfile><Chats /></NeedsProfile></Private>} />
              <Route path="/matches" element={<Navigate to="/chats" replace />} />
              <Route path="/admin" element={<Private><Admin /></Private>} />
              <Route path="/admin/photos" element={<Private><AdminPhotos /></Private>} />
              <Route path="/admin/blog/:slug" element={<Private><BlogPreview /></Private>} />
              <Route path="/me" element={<Private><NeedsProfile><Me /></NeedsProfile></Private>} />
              <Route path="/me/preferences" element={<Private><NeedsProfile><MeetPreferences /></NeedsProfile></Private>} />
              <Route path="/charts" element={<Private><Profiles /></Private>} />
              <Route path="/charts/new" element={<Private><NewProfile /></Private>} />
              <Route path="/charts/:id" element={<Private><ChartPage /></Private>} />
              <Route path="/match" element={<Private><Match /></Private>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Shell>
        </Providers>
      </AuthProvider>
    </Router>
  );
}

import { lazy, Suspense } from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
// import AdminLogin from './Components/pages/AdminLogin'
import ScrollToTop from './scrollTop'
import Seo from './Components/Seo'

const Hero = lazy(() => import('./Components/Hero'))
const Community = lazy(() => import('./Components/pages/Community'))
const Contact = lazy(() => import('./Components/pages/Contact'))
const Colleges = lazy(() => import('./Components/pages/College'))
const Profile = lazy(() => import('./Components/pages/User/userProfile'))
const AdminProfile = lazy(() => import('./Components/pages/User/userAdminProfile'))
const Login = lazy(() => import('./Components/pages/login'))
const Signup = lazy(() => import('./Components/pages/signup'))
const CollegeInfo = lazy(() => import('./Components/pages/Collegeinfo'))
const Counselling = lazy(() => import('./Components/pages/Councling'))
const ChatLive = lazy(() => import('./Components/pages/ChatLive'))
const Roadmap = lazy(() => import('./Components/pages/Roadmap'))
const Syllabus = lazy(() => import('./Components/pages/Syllabus'))
const Skills = lazy(() => import('./Components/pages/Skills'))
const WhereToStudy = lazy(() => import('./Components/pages/WhereToStudy'))


function App() {
  return (
    <>
    <ScrollToTop />
    <Seo />
     <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-white" aria-label="Loading page" />}>
      <Routes>
        <Route path='/user/login' element={<main><Login /></main>} />
        <Route path='/user/register' element={<main><Signup /></main>} />
        {/* <Route path='/admin/login' element={<AdminLogin/>} /> */}
        <Route index element={<Hero />} />
        <Route path='/college' element={<Colleges />} />
        <Route path="/college/:id" element={<main><CollegeInfo /></main>} />
        <Route path='/community' element={<main><Community /></main>} />
        <Route path="/community/:id" element={<main><ChatLive /></main>} />
        <Route path='/contact' element={<main><Contact /></main>} />
        <Route path='/counselling' element={<main><Counselling /></main>} />
        <Route path='/roadmap' element={<main><Roadmap /></main>} />
        <Route path='/skills' element={<Skills />} />
        <Route path='/syllabus' element={<Syllabus />} />
        <Route path='/chat' element={<main><ChatLive /></main>} />
        <Route path='/user/profile/:id' element={<Profile />} />
        {/* <Route path='/admin' element={<AdminProfile />} /> */}
        <Route path='/admin/profile/:id' element={<main><AdminProfile /></main>} />
        <Route path='/wheretostudy' element={<main><WhereToStudy /></main>} />
      </Routes>
      </Suspense>
      <Footer />
    </>
  )
}

export default App

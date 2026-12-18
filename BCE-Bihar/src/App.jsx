import { lazy, Suspense } from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
// import AdminLogin from './Components/pages/AdminLogin'
import ScrollToTop from './scrollTop'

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
     <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-white" aria-label="Loading page" />}>
      <Routes>
        <Route path='/user/login' element={<Login />} />
        <Route path='/user/register' element={<Signup />} />
        {/* <Route path='/admin/login' element={<AdminLogin/>} /> */}
        <Route index element={<Hero />} />
        <Route path='/college' element={<Colleges />} />
        <Route path="/college/:id" element={<CollegeInfo />} />
        <Route path='/community' element={<Community />} />
        <Route path="/community/:id" element={<ChatLive />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/counselling' element={<Counselling />} />
        <Route path='/roadmap' element={<Roadmap />} />
        <Route path='/skills' element={<Skills />} />
        <Route path='/syllabus' element={<Syllabus />} />
        <Route path='/chat' element={<ChatLive />} />
        <Route path='/user/profile/:id' element={<Profile />} />
        {/* <Route path='/admin' element={<AdminProfile />} /> */}
        <Route path='/admin/profile/:id' element={<AdminProfile />} />
        <Route path='/wheretostudy' element={<WhereToStudy />} />
      </Routes>
      </Suspense>
      <Footer />
    </>
  )
}

export default App

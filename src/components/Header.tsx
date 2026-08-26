import { Link, useNavigate } from '@tanstack/react-router'
import type { Dispatch, SetStateAction } from 'react'
import { useEffect, useState } from 'react'
import {
  BellRing,
  Briefcase,
  ChevronDown,
  ChevronRight,
  CircleUser,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  MoreVertical,
  Settings,
  ShieldUser,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react'
import { authActions, authStore } from '@/store/authStore'
import { toggleTheme } from '@/util/theme'

type HeaderProps = Readonly<{
  isOpen: boolean
  setIsOpen: Dispatch<SetStateAction<boolean>>
}>

export default function Header({ isOpen, setIsOpen }:HeaderProps) {
  const [isDown, setIsDown] = useState(false)
  const navigate = useNavigate()
  const [isVerified, setIsVerified] = useState(authStore.state.isVerified)

  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false)
  const [experienceDropdownOpen, setExperienceDropdownOpen] = useState(false)
  const [educationDropdownOpen, setEducationDropdownOpen] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (authStore.state.isVerified !== isVerified) {
        setIsVerified(authStore.state.isVerified)
      }
    }, 300)

    return () => clearInterval(interval)
  }, [isVerified])

  const handleLogout = () => {
    authActions.deleteUser()
    navigate({ to: '/login' })
  }

  return (
    <>
      <header className="p-4 flex items-center bg-gray-800 text-white shadow-lg flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Logo / Name */}
        <div className="flex items-center justify-between">
          {isVerified && (
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Toggle sidebar"
            >
              <Menu size={24} />
            </button>
          )}

          <h1 className="ml-4 text-xl font-semibold">
            <Link to="/">Mike Alwang'a</Link>
          </h1>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsDown(!isDown)}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors ml-5 md:hidden"
            aria-label="Toggle menu"
          >
            {isDown ? <X size={24} /> : <MoreVertical size={24} />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 justify-center gap-8 text-lg font-semibold">
          <Link to="/about" className="hover:text-cyan-400 transition-colors">
            About
          </Link>

          <Link to="/experience" className="hover:text-cyan-400 transition-colors">
            Experience
          </Link>

          <Link to="/education" className="hover:text-cyan-400 transition-colors">
            Education
          </Link>

          <Link to="/projects" className="hover:text-cyan-400 transition-colors">
            Projects
          </Link>
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-6 text-lg font-semibold">
          {isVerified ? (
            <>
             

              <button
                className="text-black p-2 rounded-sm flex gap-2 items-center bg-white dark:bg-white dark:text-black hover:bg-cyan-400"
                onClick={handleLogout}
              >
                <LogOut />
                Log Out
              </button>
            </>
          ) : (
            <>
             <button className="dark:bg-gray-800 dark:text-white dark:border-white" onClick={toggleTheme}>
                <Sun />
              </button>
            <button className="text-black p-2 rounded-sm flex gap-2 items-center bg-white dark:bg-white dark:text-black hover:bg-cyan-400">
              <LogIn />

              <Link to="/login" className="transition-colors">
                Login
              </Link>
            </button>
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        {isDown && (
          <div className="md:hidden w-full flex flex-col text-center py-1 space-y-6 text-lg font-semibold animate-slide-down">
            <div className="w-full border-t border-white" />

            <Link
              onClick={() => setIsDown(false)}
              to="/about"
              className="hover:text-cyan-400 transition-colors"
            >
              About
            </Link>

            <Link
              onClick={() => setIsDown(false)}
              to="/experience"
              className="hover:text-cyan-400 transition-colors"
            >
              Experience
            </Link>

            <Link
              onClick={() => setIsDown(false)}
              to="/education"
              className="hover:text-cyan-400 transition-colors"
            >
              Education
            </Link>

            <Link
              onClick={() => setIsDown(false)}
              to="/projects"
              className="hover:text-cyan-400 transition-colors"
            >
              Projects
            </Link>

            <div className="w-full border-t border-white" />

            {isVerified ? (
              <button
                className="text-black p-2 rounded-sm flex gap-2 items-center justify-center bg-white dark:bg-white dark:text-black hover:bg-cyan-400"
                onClick={() => {
                  handleLogout()
                  setIsDown(false)
                }}
              >
                <LogOut />
                Log Out
              </button>
            ) : (
              <button
                className="text-black p-2 rounded-sm flex gap-2 items-center justify-center bg-white dark:bg-white dark:text-black hover:bg-cyan-400"
                onClick={() => setIsDown(false)}
              >
                <LogIn />

                <Link to="/login" className="transition-colors">
                  Login
                </Link>
              </button>
            )}
          </div>
        )}
      </header>

      {/* Sidebar */}
      {isVerified && (
        <aside
          className={`fixed top-0 left-0 h-full w-80 bg-gray-900 text-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h2 className="text-xl font-bold">Portfolio</h2>

            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 p-4 overflow-y-auto">
            {/* Home */}
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              activeProps={{
                className:
                  'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
              }}
            >
              <Home size={20} />
              <span className="font-medium">Home</span>
            </Link>

            {/* About */}
            <div>
              <button
                onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              >
                <div className="flex items-center gap-3">
                  <User size={20} />
                  <span className="font-medium">About</span>
                </div>

                {aboutDropdownOpen ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>

              {aboutDropdownOpen && (
                <div className="ml-8 mt-1 flex flex-col space-y-1 text-sm">
                  <Link
                    to="/dashboard/profile"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <CircleUser size={20} />
                    <span className="font-medium text-base">Profile</span>
                  </Link>

                  <Link
                    to="/dashboard/contactMessage"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded flex gap-2 items-center hover:bg-gray-800 transition-colors"
                  >
                    <ShieldUser size={20} />
                    <span className="font-medium text-base">Contact</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Experience */}
            <div>
              <button
                onClick={() =>
                  setExperienceDropdownOpen(!experienceDropdownOpen)
                }
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              >
                <div className="flex items-center gap-3">
                  <Briefcase size={20} />
                  <span className="font-medium">Experience</span>
                </div>

                {experienceDropdownOpen ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>

              {experienceDropdownOpen && (
                <div className="ml-8 mt-1 flex flex-col space-y-1 text-sm">
                  <Link
                    to="/dashboard/experience"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <Briefcase size={20} />
                    <span className="font-medium text-base">
                      Work Experience
                    </span>
                  </Link>

                  <Link
                    to="/dashboard/skills"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded flex gap-2 items-center hover:bg-gray-800 transition-colors"
                  >
                    <Sparkles size={20} />
                    <span className="font-medium text-base">Skills</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Education */}
            <div>
              <button
                onClick={() => setEducationDropdownOpen(!educationDropdownOpen)}
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              >
                <div className="flex items-center gap-3">
                  <GraduationCap size={20} />
                  <span className="font-medium">Education</span>
                </div>

                {educationDropdownOpen ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>

              {educationDropdownOpen && (
                <div className="ml-8 mt-1 flex flex-col space-y-1 text-sm">
                  <Link
                    to="/dashboard/education"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <GraduationCap size={20} />
                    <span className="font-medium text-base">Education</span>
                  </Link>

                  <Link
                    to="/dashboard/certifications"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <Sparkles size={20} />
                    <span className="font-medium text-base">
                      Certifications
                    </span>
                  </Link>
                </div>
              )}
            </div>

            {/* Projects */}
            <Link
              to="/dashboard/projects"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              activeProps={{
                className:
                  'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
              }}
            >
              <LayoutDashboard size={20} />
              <span className="font-medium">Projects</span>
            </Link>
          </nav>
        </aside>
      )}
    </>
  )
}
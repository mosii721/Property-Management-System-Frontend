import { Link, useNavigate } from '@tanstack/react-router'
import type { Dispatch, SetStateAction } from 'react'
import { useEffect, useState } from 'react'
import { BellRing, Building, Building2, ChevronDown, ChevronRight, CircleUser, CircleUserRound, ClipboardType, CreditCard, FileText, Home, House, LayoutDashboard, LogIn, LogOut, Megaphone, Menu,MoreVertical, Network, Settings, ShieldUser, SquareUserRound, Sun, Trash, TriangleAlert, User, Users, Wrench, X } from 'lucide-react'
import { authActions, authStore } from '@/store/authStore'
import { useUser } from '@/hooks/useUser'

type HeaderProps = Readonly<{
  onToggleSidebar: Dispatch<SetStateAction<boolean>> // describes the full shape of setIsSidebarOpen
}>;

export default function Header({ isOpen, setIsOpen }) {
  
  const [isDown, setIsDown] = useState(false)
  const navigate = useNavigate()
  const [isVerified, setIsVerified] = useState(authStore.state.isVerified)
  const userId = authStore.state.data.user.id;
  const { data: currentUser } = useUser(userId ?? "");//If userId exists, it passes that to the hook.If userId is missing (like before a user logs in), it passes an empty string ("") instead to avoid errors.
  const role = authStore.state.data.user.role;
  const [userDropdownOpen, setUserDropdownOpen] = useState(false)
  const [propertyDropdownOpen, setPropertyDropdownOpen] = useState(false)
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false)

  useEffect(() =>{
    const interval = setInterval(() =>{
      if(authStore.state.isVerified !== isVerified)
        setIsVerified(authStore.state.isVerified)
    }, 300)//Every 0.3 seconds, it checks if authStore.state.isVerified (from your global auth store)
    return () => clearInterval(interval)
  }, [isVerified])
  

  const handleLogout = () => {
    authActions.deleteUser()
    navigate({ to: '/login' }) 
  }

  return (
    <>
      <header className="p-4 flex items-center bg-gray-800 text-white shadow-lg flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center justify-between">
          {isVerified &&(// && if is verified is true show button 
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={24} />
        </button>
        )}
        
        <h1 className="ml-4 text-xl font-semibold">
          <Link to="/">
            <img
              src="/tanstack-word-logo-white.svg"
              alt="TanStack Logo"
              className="h-10"
            />
          </Link>
        </h1>
        <button
        onClick={() => setIsDown(!isDown)}
         className="p-2 rounded-lg hover:bg-gray-700 transition-colors  ml-5 md:hidden"
          aria-label="Toggle menu"
        >
          {isDown ? <X size={24} /> : <MoreVertical size={24} />}
        </button>
        </div>

        
        <div className="hidden md:flex flex-1 justify-center gap-8 text-lg font-semibold">
          <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
          <Link to="/" className="hover:text-cyan-400 transition-colors">About</Link>
          <Link to="/" className="hover:text-cyan-400 transition-colors">Contact</Link>
          <Link to="/" className="hover:text-cyan-400 transition-colors">Houses</Link>
        </div>

        {/* Right side (Login/Logout) */}
        <div className="hidden md:flex items-center gap-6 text-lg font-semibold">
          {isVerified ?(// ? if is verified is true show logout else show login
          <>
          {currentUser &&(
            <div className="flex items-center space-x-2">
              {currentUser.profile_photo ? (
                <img src={currentUser.profile_photo} alt="Profile" className="w-8 h-8 rounded-full object-cover border" />
              ):(
                <div className="w-8 h-8 rounded-full bg-gray-200 text-black flex items-center justify-center text-sm font-bold uppercase">
                  {currentUser.name?.[0] ?? "?"}
                </div>
              )}
              <span className="text-sm font-medium">{currentUser.name}</span>
              </div>
          )}
          <button  className="dark:bg-gray-800 dark:text-white dark:border-white"><Sun/></button>
          <button className="text-black p-2 rounded-sm flex gap-2 items-center bg-white dark:bg-white dark:text-black hover:bg-cyan-400" onClick={handleLogout}><LogOut/> Log Out</button>
          </>
          ):(
          <button className="text-black p-2 rounded-sm flex gap-2 items-center bg-white dark:bg-white dark:text-black hover:bg-cyan-400" ><LogIn/>
          <Link to="/login" className="transition-colors">Login</Link>
          </button>
          )}
        </div>

       {isDown && (
        <div className="md:hidden w-full flex flex-col text-center py-1 space-y-6 text-lg font-semibold animate-slide-down">
          <div className="w-full border-t border-white"></div>
          <Link onClick={() => setIsDown(false)} to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
          <Link onClick={() => setIsDown(false)} to="/" className="hover:text-cyan-400 transition-colors">About</Link>
          <Link onClick={() => setIsDown(false)} to="/" className="hover:text-cyan-400 transition-colors">Contact</Link>
          <Link onClick={() => setIsDown(false)} to="/" className="hover:text-cyan-400 transition-colors">Houses</Link>
          <div className="w-full border-t border-white"></div>
          {isVerified ?(
            <>
            {currentUser &&(
              <div className="flex items-center justify-center space-x-2">
              {currentUser.profile_photo ? (
                <img src={currentUser.profile_photo} alt="Profile" className="w-8 h-8 rounded-full object-cover border" />
              ):(
                <div className="w-8 h-8 rounded-full bg-gray-200 text-black flex items-center justify-center text-sm font-bold uppercase">
                  {currentUser.name?.[0] ?? "?"}
                </div>
                )}
              <span className="text-sm font-medium">{currentUser.name}</span>
              </div>
          )}
          <button className="text-black p-2 rounded-sm flex gap-2 items-center justify-center bg-white dark:bg-white dark:text-black hover:bg-cyan-400" onClick={() => {
            handleLogout();
            setIsDown(false);}}>
              <LogOut/> Log Out</button>
              </>
          ):(
          <button className="text-black p-2 rounded-sm flex gap-2 items-center justify-center bg-white dark:bg-white dark:text-black hover:bg-cyan-400" onClick={() => setIsDown(false)}><LogIn/>
          <Link  to="/login" className="transition-colors">Login</Link>
          </button>
          )}
        </div>
      )}
      </header>

      
      { isVerified && role =='admin' &&(
      <aside
        className={`fixed top-0 left-0 h-full w-80 bg-gray-900 text-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">Navigation</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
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

          {/* Demo Links Start */}

          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </Link>

           {/* USERS DROPDOWN */}
            <div>
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              >
                <div className="flex items-center gap-3">
                  <Users size={20} />
                  <span className="font-medium">Users</span>
                </div>
                {userDropdownOpen ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>

              {userDropdownOpen && (
                <div className="ml-8 mt-1 flex flex-col space-y-1 text-sm">
                  <Link
                    to="/dashboard/admin/admin"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <ShieldUser size={20} />
                    <span className="font-medium text-base">Admins</span>
                  </Link>
                  <Link
                    to="/dashboard/admin/landlord"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded flex gap-2 items-center hover:bg-gray-800 transition-colors"
                  >
                    <SquareUserRound size={20} />
                    <span className="font-medium text-base">Landlords</span>
                  </Link>
                  <Link
                    to="/dashboard/admin/tenant"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded flex gap-2 items-center hover:bg-gray-800 transition-colors"
                  >
                    <CircleUserRound size={20} />
                    <span className="font-medium text-base">Tenants</span>
                  </Link>
                </div>
              )}
            </div>

              {/* Properties DROPDOWN */}
            <div>
              <button
                onClick={() => setPropertyDropdownOpen(!propertyDropdownOpen)}
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              >
                <div className="flex items-center gap-3">
                  <Building2 size={20} />
                  <span className="font-medium">Properties</span>
                </div>
                {propertyDropdownOpen ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>

              {propertyDropdownOpen && (
                <div className="ml-8 mt-1 flex flex-col space-y-1 text-sm">
                  <Link
                    to="/dashboard/admin/properties"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <Building size={20} />
                    <span className="font-medium text-base">Proprties</span>
                  </Link>
                  <Link
                    to="/users/add"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded flex gap-2 items-center hover:bg-gray-800 transition-colors"
                  >
                    <House size={20} />
                    <span className="font-medium text-base">Units</span>
                  </Link>
                </div>
              )}
            </div>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <FileText size={20} />
            <span className="font-medium">Leases</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <CreditCard size={20} />
            <span className="font-medium">Payments</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <TriangleAlert size={20} />
            <span className="font-medium">Complaints</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Wrench size={20} />
            <span className="font-medium">Maintainance</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Trash size={20} />
            <span className="font-medium">Garbage</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Megaphone size={20} />
            <span className="font-medium">Announcments</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <BellRing size={20} />
            <span className="font-medium">Notifications</span>
          </Link>

          {/* Settings DROPDOWN */}
            <div>
              <button
                onClick={() => setSettingsDropdownOpen(!settingsDropdownOpen)}
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              >
                <div className="flex items-center gap-3">
                  <Settings size={20} />
                  <span className="font-medium">Settings</span>
                </div>
                {propertyDropdownOpen ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>

              {settingsDropdownOpen && (
                <div className="ml-8 mt-1 flex flex-col space-y-1 text-sm">
                  <Link
                    to="/users/all"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <CircleUser size={20} />
                    <span className="font-medium text-base">Account</span>
                  </Link>
                </div>
              )}
            </div>


          {/* Demo Links End */}
        </nav>
      </aside>
      )}


      {isVerified && role == 'landlord' &&(
        <aside
        className={`fixed top-0 left-0 h-full w-80 bg-gray-900 text-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">Navigation</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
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

          {/* Demo Links Start */}

          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </Link>

              {/* Properties DROPDOWN */}
            <div>
              <button
                onClick={() => setPropertyDropdownOpen(!propertyDropdownOpen)}
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              >
                <div className="flex items-center gap-3">
                  <Building2 size={20} />
                  <span className="font-medium">Properties</span>
                </div>
                {propertyDropdownOpen ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>

              {propertyDropdownOpen && (
                <div className="ml-8 mt-1 flex flex-col space-y-1 text-sm">
                  <Link
                    to="/users/all"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <Building size={20} />
                    <span className="font-medium text-base">Proprties</span>
                  </Link>
                  <Link
                    to="/users/add"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded flex gap-2 items-center hover:bg-gray-800 transition-colors"
                  >
                    <House size={20} />
                    <span className="font-medium text-base">Units</span>
                  </Link>
                </div>
              )}
            </div>

            <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Users size={20} />
            <span className="font-medium">Tenants</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <FileText size={20} />
            <span className="font-medium">Leases</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <CreditCard size={20} />
            <span className="font-medium">Payments</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <TriangleAlert size={20} />
            <span className="font-medium">Complaints</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Wrench size={20} />
            <span className="font-medium">Maintainance</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Trash size={20} />
            <span className="font-medium">Garbage</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Megaphone size={20} />
            <span className="font-medium">Announcments</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <BellRing size={20} />
            <span className="font-medium">Notifications</span>
          </Link>

          {/* Settings DROPDOWN */}
            <div>
              <button
                onClick={() => setSettingsDropdownOpen(!settingsDropdownOpen)}
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              >
                <div className="flex items-center gap-3">
                  <Settings size={20} />
                  <span className="font-medium">Settings</span>
                </div>
                {propertyDropdownOpen ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>

              {settingsDropdownOpen && (
                <div className="ml-8 mt-1 flex flex-col space-y-1 text-sm">
                  <Link
                    to="/users/all"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <CircleUser size={20} />
                    <span className="font-medium text-base">Account</span>
                  </Link>
                </div>
              )}
            </div>
        </nav>
      </aside>
      )}


       {isVerified && role == 'tenant' &&(
        <aside
        className={`fixed top-0 left-0 h-full w-80 bg-gray-900 text-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">Navigation</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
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

          {/* Demo Links Start */}

          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </Link>

            <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <House size={20} />
            <span className="font-medium">My Unit</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <FileText size={20} />
            <span className="font-medium">Lease</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <CreditCard size={20} />
            <span className="font-medium">Payments</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <TriangleAlert size={20} />
            <span className="font-medium">Complaints</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Wrench size={20} />
            <span className="font-medium">Maintainance</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Trash size={20} />
            <span className="font-medium">Garbage</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <Megaphone size={20} />
            <span className="font-medium">Announcments</span>
          </Link>

          <Link
            to="/demo/form/address"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <BellRing size={20} />
            <span className="font-medium">Notifications</span>
          </Link>

          {/* Settings DROPDOWN */}
            <div>
              <button
                onClick={() => setSettingsDropdownOpen(!settingsDropdownOpen)}
                className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
              >
                <div className="flex items-center gap-3">
                  <Settings size={20} />
                  <span className="font-medium">Settings</span>
                </div>
                {propertyDropdownOpen ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>

              {settingsDropdownOpen && (
                <div className="ml-8 mt-1 flex flex-col space-y-1 text-sm">
                  <Link
                    to="/users/all"
                    onClick={() => setIsOpen(false)}
                    className="p-2 flex gap-2 items-center rounded hover:bg-gray-800 transition-colors"
                  >
                    <CircleUser size={20} />
                    <span className="font-medium text-base">Account</span>
                  </Link>
                </div>
              )}
            </div>
        </nav>
      </aside>
      )}
    
    </>
  )
}

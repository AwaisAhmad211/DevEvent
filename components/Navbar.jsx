import Link from 'next/link'
import Image from 'next/image'

const Navbar = () => {
  return (
    <header>
        <nav>
            <Link href="/home" className='logo'>
            <Image src="/icons/logo.png" alt="Logo" width={35} height={35} />
            DevEvent
            </Link>
            <ul>
                <Link href="/home">Home</Link>
                <Link href="/events">Events</Link>
               <Link href="/create-event">Create Event</Link>
            </ul>
        </nav>
    </header>
  )
}

export default Navbar

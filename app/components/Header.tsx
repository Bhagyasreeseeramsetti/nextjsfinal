import Link from "next/link";

export default function Header(){
    return (
        <header className="header">
            <div className="logo">
            <h2>{process.env.NEXT_PUBLIC_APP_NAME}</h2>
            </div>
                <nav className="nav-right">
                <Link href="/" className="nav-link">Home</Link>
                <Link href="/courses" className="nav-link">Courses</Link>
                <Link href="/profile" className="nav-link">Profile</Link>
                <Link href="/about" className="nav-link">About</Link>
            </nav>
            
        </header>
    );
}
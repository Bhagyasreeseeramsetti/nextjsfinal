import Link from "next/link"; 

export default function Footer()
{
    return(
        <footer className="footer">
            <p> © 2026 {process.env.NEXT_PUBLIC_COMPANY} .All rights reserved.</p>
            <p> Support:{" "} 
                <Link href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`}>
                    {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}</Link>
            </p>
        </footer>
    );
}
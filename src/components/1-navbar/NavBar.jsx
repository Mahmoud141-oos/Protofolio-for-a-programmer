import { Link } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import { FaBars } from "react-icons/fa"
import { MdClose } from "react-icons/md"
import { Container } from "reactstrap"
import { HashLink } from "react-router-hash-link"

// import styles
import "./NavBar.css"

// links
const Links = [
    { id: 1, page: "Latest Builds", path: "/#latestbuilds" },
    { id: 2, page: "Process", path: "/#process" },
    { id: 3, page: "Services", path: "/#services" },
    { id: 4, page: "Contact Us", path: "/#contactus" },
    { id: 5, page: "Projects", path: "/projects" },
]

const NavBar = () => {
    const [openBar, setOpenBar] = useState(false);
    const menuRef = useRef(null); //  مرجع للمنيو

    //  اغلاق المينيو عند الضغط خارجها
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpenBar(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    return (
        <nav id="navBar">
            <Container className="nav-container">
                {/* left navbar => brand name */}
                <Link to="/" className="left-nav">
                    <h1>AlAqili</h1>
                    <h2>Creative</h2>
                </Link>

                {/* right navbar => links */}
                <ul className="right-nav">
                    {
                        Links.map((item) => (
                            <li key={item.id} className="nav-item">
                                <HashLink smooth to={item.path} className="links">{item.page}</HashLink>
                            </li>
                        ))
                    }
                </ul>

                {/* mobile menu */}
                <div className={`appear-bars`} onClick={() => setOpenBar(!openBar)}>
                    <FaBars fontSize={"25px"} />
                </div>
                <div className={`${openBar ? "" : "disappear"} mobile-menu`}>
                    <div className="container-mobile-menu" ref={menuRef}>
                        <div className="top-mobile-menu">
                            <h1>Links</h1>
                            <div><MdClose fontSize={"25px"} onClick={() => setOpenBar(!openBar)} /></div>
                        </div>
                        <ul className="bottom-mobile-menu">
                            {
                                Links.map((item) => (
                                    <li key={item.id} className="mobile-menu-item">
                                        <Link to={item.path} className="mobile-menu-links">{item.page}</Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                </div>
            </Container>
        </nav>
    )
}

export default NavBar
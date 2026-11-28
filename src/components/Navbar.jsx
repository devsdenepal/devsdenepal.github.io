import logo from '/assets/logo.png';
import { NavLink } from 'react-router-dom';
import React, { useState } from 'react';
import { RiMenuFill } from 'react-icons/ri';
import { Offcanvas } from 'react-bootstrap';

function NavBar() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const NavList = [
    { name: 'Home', slug: '/' },
    { name: 'About', slug: '/about' },
    { name: 'Tech Stack', slug: '/tech-stack' },
    { name: 'Projects', slug: '/projects' },
    { name: 'Organizations', slug: '/organizations' },
    { name: 'Publications', slug: '/publications' },
    { name: 'Achievements & Events', slug: '/achievements-events' },
  ];

  return (
    <>
      <nav className="navbarWrapper" data-aos="fade-down">
        <div className="navbar">
          <div className="navbar-menu">
            <span onClick={handleShow} aria-label="Open menu" aria-expanded={show}>
              <RiMenuFill />
            </span>
          </div>
          <div className="navbar-logo">
            <NavLink to="/" className="navbar-logo-link" end>
              <img src={logo} alt="Logo" loading='lazy' />
            </NavLink>
          </div>
          <ul className="navbar-list">
            {NavList.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.slug}
                  end={item.slug === '/'}
                  className={({ isActive }) =>
                    isActive
                      ? 'navbar-list-item navbar-list-item-active'
                      : 'navbar-list-item'
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <Offcanvas show={show} onHide={handleClose}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <ul className="navbar-menu-list">
            {NavList.map((item, index) => (
              <li key={index} onClick={handleClose}>
                <NavLink
                  to={item.slug}
                  end={item.slug === '/'}
                  className={({ isActive }) =>
                    isActive
                      ? 'navbar-menu-list-item navbar-menu-list-item-active'
                      : 'navbar-menu-list-item'
                  }
                >
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default NavBar;

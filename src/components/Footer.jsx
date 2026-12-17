import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Vishal Srivastava. All rights reserved.</p>
      <p className="footer-small">Built with React</p>
    </footer>
  );
};

export default Footer;
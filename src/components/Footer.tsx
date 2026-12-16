import { ArrowUpRight } from "lucide-react";

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-inner section-wrap">
      <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">A</span><span>abi<span className="wordmark-dot">.</span></span></a>
      <p>Thoughtfully made by Abigail Afful <span>·</span> © {new Date().getFullYear()}</p>
      <a className="footer-top" href="#home">Back to top <ArrowUpRight size={15} /></a>
    </div>
  </footer>
);

export default Footer;

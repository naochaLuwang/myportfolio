import ContactSection from './ContactSection';
import './SiteFooter.css';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__stage" aria-hidden="true">
        <video
          className="footer__video"
          src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4d01c727-d9c5-47c8-a778-35a451ffd39f.mp4"
          poster="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261014_121838_c97d0940-f430-4304-8573-4f47ee44f447.png"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>

      <p className="footer__wordmark" aria-hidden="true">Luwang Tech</p>
      <div className="footer__fog" aria-hidden="true" />

      <div className="footer__content">
        <ContactSection />
      </div>
    </footer>
  );
}

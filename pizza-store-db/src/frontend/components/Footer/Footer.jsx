function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-block">

          <img src="img/icon/logo.svg" alt="logo" className="logo footer-logo" />

          <nav className="footer-nav">
            <a href="#" className="footer-link">Ресторанам</a>
            <a href="#" className="footer-link">Курьерам</a>
            <a href="#" className="footer-link">Пресс-центр</a>
            <a href="#" className="footer-link">Контакты</a>
          </nav>

          <div className="social-links">
            <a href="#" className="social-link">
              <img src="img/social/instagram.svg" />
            </a>
            <a href="#" className="social-link">
              <img src="img/social/fb.svg" />
            </a>
            <a href="#" className="social-link">
              <img src="img/social/vk.svg" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
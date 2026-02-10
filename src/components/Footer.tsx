const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-title">TechIntro</h3>
            <p className="footer-text">
              现代化 Web 开发技术解决方案
            </p>
          </div>
          <div className="footer-links">
            <div className="footer-link-group">
              <h4 className="footer-link-title">技术</h4>
              <a href="#technologies" className="footer-link">
                React
              </a>
              <a href="#technologies" className="footer-link">
                TypeScript
              </a>
              <a href="#technologies" className="footer-link">
                Vite
              </a>
            </div>
            <div className="footer-link-group">
              <h4 className="footer-link-title">资源</h4>
              <a href="#" className="footer-link">
                文档
              </a>
              <a href="#" className="footer-link">
                教程
              </a>
              <a href="#" className="footer-link">
                示例
              </a>
            </div>
            <div className="footer-link-group">
              <h4 className="footer-link-title">社区</h4>
              <a href="#" className="footer-link">
                GitHub
              </a>
              <a href="#" className="footer-link">
                Twitter
              </a>
              <a href="#" className="footer-link">
                Discord
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} TechIntro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

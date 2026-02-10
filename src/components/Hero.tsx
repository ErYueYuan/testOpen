const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            现代化 Web 开发<br />
            <span className="gradient-text">技术解决方案</span>
          </h1>
          <p className="hero-description">
            采用最新的 React + TypeScript 技术栈，构建高性能、类型安全、可维护的现代化应用
          </p>
          <div className="hero-actions">
            <a href="#technologies" className="btn btn-primary">
              了解技术栈
            </a>
            <a href="#features" className="btn btn-secondary">
              查看特性
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

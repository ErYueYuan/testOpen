const Features = () => {
  const features = [
    {
      icon: '🚀',
      title: '高性能',
      description: '优化的渲染性能和快速的加载速度，提供流畅的用户体验',
    },
    {
      icon: '🔒',
      title: '类型安全',
      description: 'TypeScript 提供静态类型检查，减少运行时错误',
    },
    {
      icon: '🎨',
      title: '现代化 UI',
      description: '采用现代化设计原则，打造美观、易用的用户界面',
    },
    {
      icon: '📱',
      title: '响应式设计',
      description: '完美适配各种设备屏幕尺寸，提供一致的用户体验',
    },
    {
      icon: '♻️',
      title: '组件化开发',
      description: '高度可复用的组件体系，提高开发效率',
    },
    {
      icon: '🛠️',
      title: '易于维护',
      description: '清晰的代码结构和完善的文档，方便团队协作',
    },
  ]

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">核心特性</h2>
          <p className="section-description">
            为什么选择我们的技术方案
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

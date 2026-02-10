const Technologies = () => {
  const technologies = [
    {
      category: '前端框架',
      items: [
        { name: 'React', icon: '⚛️', description: '构建用户界面的 JavaScript 库' },
        { name: 'TypeScript', icon: '📘', description: 'JavaScript 的超集，添加类型系统' },
      ],
    },
    {
      category: '构建工具',
      items: [
        { name: 'Vite', icon: '⚡', description: '极速的前端构建工具' },
        { name: 'Webpack', icon: '📦', description: '模块打包工具' },
      ],
    },
    {
      category: '开发工具',
      items: [
        { name: 'ESLint', icon: '🔍', description: 'JavaScript 代码检查工具' },
        { name: 'Prettier', icon: '✨', description: '代码格式化工具' },
      ],
    },
  ]

  return (
    <section id="technologies" className="technologies">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">技术栈</h2>
          <p className="section-description">
            使用业界领先的现代 Web 技术栈
          </p>
        </div>
        <div className="tech-grid">
          {technologies.map((category, index) => (
            <div key={index} className="tech-category">
              <h3 className="tech-category-title">{category.category}</h3>
              <div className="tech-items">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="tech-card">
                    <div className="tech-icon">{item.icon}</div>
                    <h4 className="tech-name">{item.name}</h4>
                    <p className="tech-description">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Technologies

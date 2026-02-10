const Stats = () => {
  const stats = [
    { value: '100+', label: '开源项目' },
    { value: '50K+', label: 'GitHub Stars' },
    { value: '10K+', label: '开发者' },
    { value: '99%', label: '满意度' },
  ]

  return (
    <section id="stats" className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats

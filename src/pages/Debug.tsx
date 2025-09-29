import React from 'react'

const DebugPage: React.FC = () => {
  return (
    <div style={{ 
      padding: '2rem', 
      background: 'white', 
      margin: '2rem', 
      borderRadius: '10px',
      border: '2px solid #667eea'
    }}>
      <h1 style={{ color: '#667eea' }}>🐛 調試頁面</h1>
      <p>如果你看到這個頁面，說明 React 組件正在正常渲染！</p>
      <div style={{ marginTop: '1rem' }}>
        <h3>當前時間：</h3>
        <p>{new Date().toLocaleString('zh-TW')}</p>
      </div>
      <div style={{ marginTop: '1rem' }}>
        <h3>React 版本：</h3>
        <p>{React.version}</p>
      </div>
    </div>
  )
}

export default DebugPage

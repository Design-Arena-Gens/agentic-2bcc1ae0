'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

const Scene3D = dynamic(() => import('./components/Scene3D'), {
  ssr: false,
  loading: () => <div style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f0f0', borderRadius: '15px' }}>लोड हो रहा है...</div>
})

export default function Home() {
  return (
    <div className="container">
      <div className="story-section">
        <h1 className="title">✨ 3D हीरो दोस्त ✨</h1>
        <h2 className="subtitle">तीन सच्चे दोस्तों की अद्भुत कहानी</h2>

        <div className="characters">
          <div className="character-card">
            <div className="emoji">🐘</div>
            <h3>मोटू हाथी</h3>
            <p>लंबी सूंड वाला मज़बूत दोस्त</p>
          </div>
          <div className="character-card">
            <div className="emoji">🐻</div>
            <h3>बबलू भालू</h3>
            <p>ताकतवर और बहादुर साथी</p>
          </div>
          <div className="character-card">
            <div className="emoji">🐕</div>
            <h3>टॉमी कुत्ता</h3>
            <p>तेज़ और चालाक दोस्त</p>
          </div>
        </div>

        <div className="canvas-container">
          <Suspense fallback={<div>लोड हो रहा है...</div>}>
            <Scene3D />
          </Suspense>
        </div>

        <p className="story-text">
          तीनों इतने अच्छे दोस्त थे कि जैसे 3D मूवी के कैरेक्टर — <strong>चमकती आँखें, प्यारे चेहरे और मज़ेदार चाल!</strong>
        </p>

        <p className="story-text">
          एक दिन जंगल में ज़ोरदार बारिश हुई। नदी उफान पर आ गई और छोटे जानवर डर गए। तभी टॉमी ने कहा,
        </p>

        <div className="dialogue">
          "दोस्तों, हमें सबकी मदद करनी चाहिए!"
        </div>

        <p className="story-text">
          <strong>मोटू हाथी</strong> ने अपनी लंबी सूंड से फंसे हुए खरगोश को बाहर निकाला।
        </p>

        <p className="story-text">
          <strong>बबलू भालू</strong> ने अपने मज़बूत हाथों से टूटी हुई लकड़ी हटाई।
        </p>

        <p className="story-text">
          <strong>टॉमी कुत्ता</strong> तेज़ दौड़कर सबको सुरक्षित जगह तक ले गया।
        </p>

        <p className="story-text">
          तीनों ने मिलकर जंगल को फिर से सुरक्षित बना दिया। सभी जानवर खुश हो गए और बोले,
        </p>

        <div className="dialogue">
          "तुम तीनों सच्चे हीरो हो!"
        </div>

        <p className="story-text">
          उस दिन के बाद से जंगल में उन्हें कहा जाने लगा —
        </p>

        <div className="hero-badge">
          ✨ 3D हीरो दोस्त ✨
        </div>

        <p className="story-text">
          और तीनों दोस्त हमेशा साथ हँसते, खेलते और एक-दूसरे की मदद करते रहे। 🌈
        </p>
      </div>
    </div>
  )
}

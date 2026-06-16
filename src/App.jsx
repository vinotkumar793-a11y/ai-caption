import { useState, useEffect } from 'react';

const TONE_OPTIONS = [
  { value: 'professional', label: '💼 Professional & Authority' },
  { value: 'witty', label: '⚡ Witty & Conversational' },
  { value: 'inspirational', label: '🌟 Inspirational & Storytelling' },
  { value: 'bold', label: '🔥 Bold & Action-Oriented' },
  { value: 'informative', label: '💡 Educational & Informative' },
];

const PLATFORMS = [
  { id: 'linkedin', name: 'LinkedIn', icon: '💼' },
  { id: 'instagram', name: 'Instagram', icon: '📸' },
  { id: 'twitter', name: 'X / Twitter', icon: '🐦' },
  { id: 'facebook', name: 'Facebook', icon: '👥' },
  { id: 'tiktok', name: 'TikTok', icon: '🎵' },
];

const CTA_OPTIONS = [
  { value: 'none', label: 'No Call to Action' },
  { value: 'bio', label: '🔗 Link in Bio' },
  { value: 'comment', label: '💬 Let me know in the comments!' },
  { value: 'website', label: '🌐 Visit our website to learn more' },
  { value: 'share', label: '📢 Share this post if you agree!' },
  { value: 'custom', label: '✏️ Custom CTA...' },
];

const EMOJI_LEVELS = [
  { value: 'none', label: 'No Emojis' },
  { value: 'low', label: 'Low (1-2)' },
  { value: 'medium', label: 'Medium (3-5)' },
  { value: 'high', label: 'High (Expressive)' },
];

const LOADING_STEPS = [
  'Connecting to Gemini AI Engine...',
  'Analyzing parameters and target platform guidelines...',
  'Tailoring vocabulary & voice match...',
  'Formatting lines and generating hashtag suggestions...',
  'Finalizing post elements...',
];

// Local fallback engine to generate beautiful template-based captions instantly if no API key is set
function generateMockCaption(platform, topic, keywordsStr, tone, length, emojiDensity, cta, customCta) {
  const keywords = keywordsStr ? keywordsStr.split(',').map(k => k.trim()).filter(k => k.length > 0) : [];
  const primaryTopic = topic || 'making progress in our creative work';
  
  // Choose emojis
  let emojis = {
    start: '🚀',
    accent: '✨',
    bullet: '•',
    conclusion: '💡',
    cta: '🔗'
  };
  
  if (emojiDensity === 'none') {
    emojis = { start: '', accent: '', bullet: '-', conclusion: '', cta: '' };
  } else if (emojiDensity === 'low') {
    emojis = { start: '✨', accent: '', bullet: '•', conclusion: '💡', cta: '👉' };
  } else if (emojiDensity === 'high') {
    emojis = { start: '🚀🔥', accent: '✨🎉', bullet: '✅', conclusion: '🧠💡', cta: '👇🔗' };
  }

  // Choose Call to Action
  let ctaText = '';
  if (cta === 'bio') ctaText = `${emojis.cta} Link in bio to find out more!`;
  else if (cta === 'comment') ctaText = `${emojis.cta} What are your thoughts on this? Let me know in the comments below!`;
  else if (cta === 'website') ctaText = `${emojis.cta} Visit our website to explore the full details!`;
  else if (cta === 'share') ctaText = `${emojis.cta} Spread the word! Share this post with someone who needs to see it.`;
  else if (cta === 'custom') ctaText = customCta ? `${emojis.cta} ${customCta}` : '';

  // Tone descriptions
  const toneAdjs = {
    professional: 'structured approach to',
    witty: 'refreshing spin on',
    inspirational: 'transformative perspective around',
    bold: 'uncompromising commitment to',
    informative: 'key insights regarding'
  };

  const selectedAdj = toneAdjs[tone] || 'fresh approach to';
  const kwList = keywords.length > 0 ? keywords.join(', ') : 'innovation';

  let caption = '';
  let tags = [];

  switch (platform) {
    case 'linkedin':
      caption = `${emojis.start} Elevating the standard: why a ${selectedAdj} ${primaryTopic} matters today.

In professional environments, progress is rarely a straight line. It is driven by consistent action and alignment around ${kwList}. 

Here is what we have noticed works best:
${emojis.bullet} Focus on high-leverage actions first
${emojis.bullet} Integrate feedback loops to pivot early
${emojis.bullet} Emphasize quality and documentation over speed

As we look towards the next quarter, how are you optimizing your workflows?

${ctaText}`;
      tags = ['productivity', 'futureofwork', 'innovation', 'leadership', ...keywords];
      break;

    case 'instagram':
      caption = `${emojis.start} Finding the perfect balance while focusing on ${primaryTopic}. ${emojis.accent}

Sometimes you just need to zoom out, simplify, and refine the core message. Incorporating elements of ${kwList} has completely shifted how we approach this workflow.

Swipe left to see our full design breakdown! 

${ctaText}`;
      tags = ['creators', 'growthmindset', 'aesthetic', 'studio', ...keywords];
      break;

    case 'twitter':
      caption = `${emojis.start} Let's talk about ${primaryTopic}.

Most creators focus on outcomes, but the real leverage lies in ${kwList}. When you optimize for system scalability over raw speed, the outcomes take care of themselves. 

Agree or disagree? ${ctaText}`;
      tags = ['threads', 'buildinpublic', ...keywords];
      break;

    case 'facebook':
      caption = `Hey everyone! ${emojis.start} We've been thinking a lot about ${primaryTopic} lately, and wanted to share a quick update.

When exploring workflows centered on ${kwList}, we realized that the biggest hurdle is usually just getting started with the right structure. Once you clear that hurdle, everything falls into place.

We'd love to hear how you handle this in your own projects!

${ctaText}`;
      tags = ['community', 'family', 'networking', ...keywords];
      break;

    case 'tiktok':
      caption = `This is your sign to stop ignoring ${primaryTopic}! ${emojis.start} ${emojis.accent} 

Watch until the end to see the absolute game-changer. Key takeaway: always prioritize ${kwList} for maximum returns. 

${ctaText}`;
      tags = ['fyp', 'trending', 'foryou', 'diy', ...keywords];
      break;

    default:
      caption = `Exploring a ${selectedAdj} ${primaryTopic}. Tailored with ${kwList}. ${ctaText}`;
      tags = ['growth', ...keywords];
  }

  // Trim length adjustments
  if (length === 'short') {
    caption = caption.split('\n\n')[0] + '\n\n' + ctaText;
  } else if (length === 'long' && platform !== 'twitter') {
    caption += `\n\nAdditionally, focusing on these systems helps prevent burnout. Taking deliberate steps creates an environment where everyone can flourish.`;
  }

  // Format hashtags
  const formattedTags = tags
    .slice(0, length === 'short' ? 3 : 6)
    .map(t => t.toLowerCase().replace(/[^a-zA-Z0-9]/g, ''))
    .filter(t => t.length > 0);

  return {
    caption: caption.trim(),
    hashtags: formattedTags
  };
}

const DEFAULT_GEMINI_KEY = '';

export default function App() {
  // App parameters state
  const [platform, setPlatform] = useState('linkedin');
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [tone, setTone] = useState('professional');
  const [length, setLength] = useState('medium');
  const [emojiDensity, setEmojiDensity] = useState('medium');
  const [cta, setCta] = useState('none');
  const [customCta, setCustomCta] = useState('');
  
  // API Key state
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [isApiKeyStored, setIsApiKeyStored] = useState(false);

  // Profile mockup settings state
  const [profileName, setProfileName] = useState('Brand Architect');
  const [profileHandle, setProfileHandle] = useState('brand_creator');

  // Outputs & tab logic
  const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'editor'
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  
  const [generatedCaption, setGeneratedCaption] = useState('');
  const [generatedHashtags, setGeneratedHashtags] = useState([]);
  
  // History & Bookmarks
  const [history, setHistory] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);

  // Copied alerts
  const [copySuccess, setCopySuccess] = useState(false);
  const [copyAllSuccess, setCopyAllSuccess] = useState(false);
  
  // Platform-specific visual mock interactions
  const [isLiked, setIsLiked] = useState(false);
  const [showFullText, setShowFullText] = useState(false);

  // Load configuration from local storage or environment or default key
  useEffect(() => {
    const storedKey = localStorage.getItem('gemini_api_key');
    const envKey = import.meta.env.VITE_GEMINI_API_KEY;
    const defaultKey = DEFAULT_GEMINI_KEY;
    if (storedKey) {
      setApiKey(storedKey);
      setIsApiKeyStored(true);
    } else if (envKey) {
      setApiKey(envKey);
      setIsApiKeyStored(true);
    } else if (defaultKey) {
      setApiKey(defaultKey);
      setIsApiKeyStored(true);
    }

    const storedHistory = localStorage.getItem('caption_creator_history');
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }

    const storedBookmarks = localStorage.getItem('caption_creator_bookmarks');
    if (storedBookmarks) {
      setBookmarks(JSON.parse(storedBookmarks));
    }
  }, []);

  // Save history to local storage
  const saveHistoryList = (newList) => {
    setHistory(newList);
    localStorage.setItem('caption_creator_history', JSON.stringify(newList));
  };

  // Save bookmarks to local storage
  const saveBookmarksList = (newList) => {
    setBookmarks(newList);
    localStorage.setItem('caption_creator_bookmarks', JSON.stringify(newList));
  };

  // API Key Manager
  const handleSaveApiKey = (e) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem('gemini_api_key', apiKey.trim());
      setIsApiKeyStored(true);
      setShowApiKeyInput(false);
    } else {
      localStorage.removeItem('gemini_api_key');
      setIsApiKeyStored(false);
    }
  };

  const handleClearApiKey = () => {
    localStorage.removeItem('gemini_api_key');
    setApiKey('');
    setIsApiKeyStored(false);
  };

  // AI Generation Handler
  const handleGenerate = async () => {
    setLoading(true);
    setIsLiked(false);
    setShowFullText(false);

    // Simulated multi-step UI loading
    let currentStepIndex = 0;
    setLoadingStep(LOADING_STEPS[0]);
    const stepInterval = setInterval(() => {
      currentStepIndex++;
      if (currentStepIndex < LOADING_STEPS.length) {
        setLoadingStep(LOADING_STEPS[currentStepIndex]);
      }
    }, 600);

    try {
      if (!isApiKeyStored || !apiKey) {
        // Fallback to local mockup system
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulating AI thinking delay
        const result = generateMockCaption(platform, topic, keywords, tone, length, emojiDensity, cta, customCta);
        setGeneratedCaption(result.caption);
        setGeneratedHashtags(result.hashtags);
        
        // Add to history
        const newHistoryItem = {
          id: Date.now(),
          platform,
          topic: topic || 'Untitled Topic',
          tone,
          caption: result.caption,
          hashtags: result.hashtags,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        saveHistoryList([newHistoryItem, ...history]);
      } else {
        // Direct Client-Side Gemini API Call
        const formattedPrompt = `You are a world-class social media copywriter. Write a platform-optimized social media caption and a list of related hashtags based on the parameters.
Target Platform: ${platform}
Core Topic/Description: ${topic || 'making progress in our creative work'}
Keywords/Phrases to Include: ${keywords || 'innovation'}
Selected Tone/Style: ${tone}
Requested Length: ${length}
Emoji Density: ${emojiDensity} (none = no emojis, low = 1-2, medium = 3-5, high = expressive)
Call to Action: ${cta === 'custom' ? customCta : cta}

Follow these strict platform rules:
- LinkedIn: Professional tone, clear line breaks, bullet points if helpful, authoritative CTA.
- Instagram: Highly visual hooks, clean formatting, group hashtags at the bottom.
- X/Twitter: Extremely punchy, must be under 280 characters.
- Facebook: Friendly, conversational, community-centered.
- TikTok: Hook in first line, brief, high emoji usage, video flow ideas optional.

Format your output exactly like this (use these exact separator lines: ---CAPTION--- and ---HASHTAGS---):
---CAPTION---
[Write the caption copy here, with formatting, line breaks, and emojis]
---HASHTAGS---
[Write a list of hashtags, separated by commas, do not include the # symbol]`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: formattedPrompt }] }],
              generationConfig: {
                temperature: 0.75,
                maxOutputTokens: 600
              }
            })
          }
        );

        if (!response.ok) {
          throw new Error(`Gemini API Error: Code ${response.status}`);
        }

        const data = await response.json();
        const responseText = data.candidates[0].content.parts[0].text.trim();
        
        let caption = '';
        let hashtags = [];

        if (responseText.includes('---CAPTION---') && responseText.includes('---HASHTAGS---')) {
          const parts = responseText.split('---HASHTAGS---');
          caption = parts[0].replace('---CAPTION---', '').trim();
          const tagLine = parts[1] ? parts[1].trim() : '';
          hashtags = tagLine ? tagLine.split(',').map(t => t.trim().replace(/^#/, '')).filter(t => t.length > 0) : [];
        } else {
          // Robust split fallback if tags are slightly different
          const parts = responseText.split(/---HASHTAGS---|Hashtags:|HASHTAGS:/i);
          caption = parts[0].replace(/---CAPTION---|Caption:/i, '').trim();
          const tagLine = parts[1] ? parts[1].trim() : '';
          hashtags = tagLine ? tagLine.split(/,|\s+/).map(t => t.trim().replace(/^#/, '')).filter(t => t.length > 0) : [];
        }

        setGeneratedCaption(caption);
        setGeneratedHashtags(hashtags);

        const newHistoryItem = {
          id: Date.now(),
          platform,
          topic: topic || 'Untitled Topic',
          tone,
          caption: caption,
          hashtags: hashtags,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        saveHistoryList([newHistoryItem, ...history]);
      }
    } catch (error) {
      console.error(error);
      alert(`Error generating caption: ${error.message}. Falling back to preview engine.`);
      
      // Automatic backup recovery
      const result = generateMockCaption(platform, topic, keywords, tone, length, emojiDensity, cta, customCta);
      setGeneratedCaption(result.caption);
      setGeneratedHashtags(result.hashtags);
    } finally {
      clearInterval(stepInterval);
      setLoading(false);
    }
  };

  // Copy Features
  const handleCopyText = async () => {
    const fullPost = `${generatedCaption}\n\n${generatedHashtags.map(t => `#${t}`).join(' ')}`;
    await navigator.clipboard.writeText(fullPost);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleCopyAllPlatform = async (text, tags) => {
    const full = `${text}\n\n${tags.map(t => `#${t}`).join(' ')}`;
    await navigator.clipboard.writeText(full);
    setCopyAllSuccess(true);
    setTimeout(() => setCopyAllSuccess(false), 2000);
  };

  // Add / Remove Bookmarks
  const toggleBookmark = (captionText, platformType) => {
    const exists = bookmarks.find(b => b.caption === captionText);
    if (exists) {
      const updated = bookmarks.filter(b => b.caption !== captionText);
      saveBookmarksList(updated);
    } else {
      const newBookmark = {
        id: Date.now(),
        platform: platformType,
        caption: captionText,
        hashtags: generatedHashtags,
        timestamp: new Date().toLocaleDateString()
      };
      saveBookmarksList([...bookmarks, newBookmark]);
    }
  };

  // Clear History
  const clearHistory = () => {
    if (confirm('Are you sure you want to clear your generation history?')) {
      saveHistoryList([]);
    }
  };

  const loadFromHistory = (item) => {
    setPlatform(item.platform);
    setGeneratedCaption(item.caption);
    setGeneratedHashtags(item.hashtags || []);
    setActiveTab('preview');
  };

  const deleteHistoryItem = (id, e) => {
    e.stopPropagation();
    const filtered = history.filter(item => item.id !== id);
    saveHistoryList(filtered);
  };

  // Live native previews helper formatting
  const renderFormattedCaption = (text, tagStyleClass) => {
    if (!text) return '';
    
    // Group hashtag regex to style them nicely
    const parts = text.split(/(\s#\w+|\n#\w+)/g);
    return parts.map((part, idx) => {
      if (part.startsWith(' #') || part.startsWith('\n#')) {
        return <span key={idx} className={tagStyleClass}>{part}</span>;
      }
      return part;
    });
  };

  return (
    <div className="container">
      <header className="app-header">
        <div className="badge">
          <span className="badge-dot"></span>
          AI branding studio
        </div>
        <h1 className="app-title">AI Social Media Caption Creator</h1>
        <p className="app-subtitle">
          Craft gorgeous, platform-perfect captions, hashtags, and CTAs in seconds.
        </p>
      </header>

      <div className="workspace">
        {/* LEFT COLUMN: Input parameters */}
        <section className="glass-panel">
          <h2 className="form-title">
            <span>⚙️</span> Generation Dashboard
          </h2>

          {/* Gemini API Key Toggle */}
          <div className="apikey-container">
            <div 
              className="apikey-header" 
              onClick={() => setShowApiKeyInput(!showApiKeyInput)}
            >
              <div className="apikey-title">
                <span>🔑</span> API Configuration
              </div>
              <span className={`apikey-status-badge ${isApiKeyStored ? 'active' : 'inactive'}`}>
                {isApiKeyStored ? 'Gemini Active' : 'Fallback Engine'}
              </span>
            </div>
            
            {(showApiKeyInput || !isApiKeyStored) && (
              <form onSubmit={handleSaveApiKey} className="apikey-body">
                <p style={{fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8}}>
                  Enter your Gemini API key to activate real AI generation. Key is stored locally in your browser.
                </p>
                <div style={{display: 'flex', gap: 8}}>
                  <input
                    type="password"
                    placeholder="AIzaSy..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="input-text"
                    style={{flexGrow: 1, padding: '8px 12px', fontSize: 13}}
                  />
                  <button type="submit" className="icon-btn" style={{whiteSpace: 'nowrap'}}>
                    Save Key
                  </button>
                  {isApiKeyStored && (
                    <button type="button" onClick={handleClearApiKey} className="icon-btn" style={{color: '#ef4444'}}>
                      Clear
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* Platform Choice */}
          <div className="form-group">
            <label className="form-label">Target Platform</label>
            <div className="platform-grid">
              {PLATFORMS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlatform(p.id)}
                  className={`platform-tab ${platform === p.id ? 'active ' + p.id : ''}`}
                >
                  <span className="platform-icon">{p.icon}</span>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Core Description Input */}
          <div className="form-group">
            <label className="form-label">
              <span>What is your post about?</span>
              <span className="label-hint">Required</span>
            </label>
            <textarea
              placeholder="e.g. launching our developer portfolio builder, sharing tips on grid layouts, showing off a travel photo..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="input-textarea"
            />
          </div>

          {/* Tone Selector & Length */}
          <div className="form-group row-split">
            <div>
              <label className="form-label">Tone & Style</label>
              <select value={tone} onChange={(e) => setTone(e.target.value)} className="select-input">
                {TONE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Post Length</label>
              <select value={length} onChange={(e) => setLength(e.target.value)} className="select-input">
                <option value="short">Short & Punchy</option>
                <option value="medium">Medium Standard</option>
                <option value="long">Long Form</option>
              </select>
            </div>
          </div>

          {/* Keywords & Emojis */}
          <div className="form-group row-split">
            <div>
              <label className="form-label">Keywords <span className="label-hint">Comma separated</span></label>
              <input
                type="text"
                placeholder="productivity, coding, ux"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                className="input-text"
              />
            </div>
            <div>
              <label className="form-label">Emoji Level</label>
              <select value={emojiDensity} onChange={(e) => setEmojiDensity(e.target.value)} className="select-input">
                {EMOJI_LEVELS.map(el => (
                  <option key={el.value} value={el.value}>{el.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* CTA Selector */}
          <div className="form-group">
            <label className="form-label">Call to Action (CTA)</label>
            <select value={cta} onChange={(e) => setCta(e.target.value)} className="select-input">
              {CTA_OPTIONS.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            {cta === 'custom' && (
              <input
                type="text"
                placeholder="Enter custom Call to Action text..."
                value={customCta}
                onChange={(e) => setCustomCta(e.target.value)}
                className="input-text"
                style={{marginTop: 10}}
              />
            )}
          </div>

          {/* Mock Profile Customizer */}
          <div className="form-group" style={{borderTop: '1px dashed var(--panel-border)', paddingTop: 16, marginTop: 24}}>
            <label className="form-label" style={{color: 'var(--text-muted)'}}>Preview Identity Customizer</label>
            <div style={{display: 'flex', gap: 12}}>
              <input
                type="text"
                placeholder="Display Name"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="input-text"
                style={{fontSize: 12, padding: '8px 12px'}}
              />
              <input
                type="text"
                placeholder="@handle"
                value={profileHandle}
                onChange={(e) => setProfileHandle(e.target.value)}
                className="input-text"
                style={{fontSize: 12, padding: '8px 12px'}}
              />
            </div>
          </div>

          {/* Trigger button */}
          <button
            onClick={handleGenerate}
            disabled={loading || !topic.trim()}
            className="btn-generate"
          >
            {loading ? (
              <>
                <span className="spin">⏳</span>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <span>✦</span>
                <span>Create Post Caption</span>
              </>
            )}
          </button>
        </section>


        {/* RIGHT COLUMN: Output display & live previews */}
        <section className="glass-panel" style={{display: 'flex', flexDirection: 'column'}}>
          <div className="preview-tabs">
            <button
              onClick={() => setActiveTab('preview')}
              className={`preview-tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
            >
              📱 Interactive Preview
            </button>
            <button
              onClick={() => setActiveTab('editor')}
              className={`preview-tab-btn ${activeTab === 'editor' ? 'active' : ''}`}
              disabled={!generatedCaption}
            >
              ✍️ Custom Editor
            </button>
          </div>

          {/* Empty state */}
          {!generatedCaption && !loading && (
            <div className="empty-output-state">
              <div className="empty-icon">✨</div>
              <p className="empty-text">
                Your high-impact platform posts will appear here. Fill out the dashboard on the left and hit generate!
              </p>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="loading-block">
              <div className="progress-orbit">
                <div className="orbit-ring"></div>
                <div className="orbit-dot"></div>
              </div>
              <p style={{fontSize: 14, fontWeight: 600, color: 'var(--text-primary)'}}>
                Drafting Caption Copy
              </p>
              <div className="loading-steps">
                <span className="loading-step-text">{loadingStep}</span>
              </div>
            </div>
          )}

          {/* Output Display */}
          {generatedCaption && !loading && (
            <div className="results-wrapper">
              
              {/* Tab 1: Live Interactive Mockups */}
              {activeTab === 'preview' && (
                <div className="mockup-container">
                  
                  {/* LinkedIn Live Mockup */}
                  {platform === 'linkedin' && (
                    <div className="mock-card linkedin">
                      <div className="linkedin-header">
                        <div className="linkedin-avatar">
                          {profileName ? profileName.charAt(0) : 'L'}
                        </div>
                        <div className="linkedin-meta">
                          <div className="linkedin-name-row">
                            <span className="linkedin-name">{profileName}</span>
                            <span className="linkedin-deg">• 2nd</span>
                          </div>
                          <span className="linkedin-title">Content Specialist | Builder</span>
                          <span className="linkedin-time-row">1h • 🌐</span>
                        </div>
                      </div>

                      <div className="linkedin-body">
                        {showFullText || generatedCaption.length < 160 ? (
                          <>
                            {renderFormattedCaption(generatedCaption, 'linkedin-hashtag')}
                            {generatedHashtags.length > 0 && (
                              <div style={{marginTop: 10}}>
                                {generatedHashtags.map(t => (
                                  <span key={t} className="linkedin-hashtag">#{t} </span>
                                ))}
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            {renderFormattedCaption(generatedCaption.substring(0, 150), 'linkedin-hashtag')}...
                            <button className="linkedin-see-more" onClick={() => setShowFullText(true)}>
                              see more
                            </button>
                          </>
                        )}
                      </div>

                      <div className="linkedin-footer">
                        <button className={`linkedin-action ${isLiked ? 'linkedin-hashtag' : ''}`} onClick={() => setIsLiked(!isLiked)}>
                          👍 {isLiked ? 'Liked' : 'Like'}
                        </button>
                        <button className="linkedin-action">💬 Comment</button>
                        <button className="linkedin-action">🔁 Repost</button>
                        <button className="linkedin-action">✉️ Send</button>
                      </div>
                    </div>
                  )}

                  {/* Instagram Live Mockup */}
                  {platform === 'instagram' && (
                    <div className="mock-card instagram">
                      <div className="instagram-header">
                        <div className="instagram-avatar">
                          <div className="instagram-avatar-inner">
                            {profileName ? profileName.slice(0, 2).toUpperCase() : 'IG'}
                          </div>
                        </div>
                        <div className="instagram-meta">
                          <span className="instagram-username">{profileHandle ? profileHandle.toLowerCase() : 'creator'}</span>
                          <span className="instagram-location">Creative Studio</span>
                        </div>
                      </div>

                      <div className="instagram-photo-container">
                        <div className="instagram-photo-glow"></div>
                        <div className="instagram-photo-text">
                          {topic ? topic.substring(0, 25) + '...' : 'Interactive Focus'}
                        </div>
                      </div>

                      <div className="instagram-toolbar">
                        <div className="instagram-toolbar-left">
                          <button className={`instagram-icon-btn ${isLiked ? 'liked' : ''}`} onClick={() => setIsLiked(!isLiked)}>
                            {isLiked ? '❤️' : '🤍'}
                          </button>
                          <span className="instagram-icon-btn">💬</span>
                          <span className="instagram-icon-btn">✈️</span>
                        </div>
                        <span className="instagram-icon-btn">📥</span>
                      </div>

                      <div className="instagram-likes">
                        {isLiked ? '129 likes' : '128 likes'}
                      </div>

                      <div className="instagram-body">
                        <span className="instagram-caption-user">{profileHandle ? profileHandle.toLowerCase() : 'creator'}</span>
                        {renderFormattedCaption(generatedCaption, 'instagram-hashtag')}
                        {generatedHashtags.length > 0 && (
                          <div style={{marginTop: 8}}>
                            {generatedHashtags.map(t => (
                              <span key={t} className="instagram-hashtag">#{t} </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="instagram-time">1 hour ago</div>
                    </div>
                  )}

                  {/* Twitter / X Live Mockup */}
                  {platform === 'twitter' && (
                    <div className="mock-card twitter">
                      <div className="twitter-header">
                        <div className="twitter-avatar">
                          {profileName ? profileName.charAt(0) : 'X'}
                        </div>
                        <div className="twitter-meta-block">
                          <div className="twitter-user-info">
                            <span className="twitter-display-name">{profileName}</span>
                            <span className="twitter-verified-badge">☑️</span>
                            <span className="twitter-handle">@{profileHandle ? profileHandle.toLowerCase() : 'brand'}</span>
                          </div>
                        </div>
                        <span style={{color: '#71767b'}}>•••</span>
                      </div>

                      <div className="twitter-body">
                        {renderFormattedCaption(generatedCaption, 'twitter-hashtag')}
                        {generatedHashtags.length > 0 && (
                          <div style={{marginTop: 8}}>
                            {generatedHashtags.map(t => (
                              <span key={t} className="twitter-hashtag">#{t} </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="twitter-border-line"></div>

                      <div className="twitter-metrics">
                        <span><span className="twitter-metric-val">12</span> Retweets</span>
                        <span><span className="twitter-metric-val">44</span> Likes</span>
                      </div>

                      <div className="twitter-border-line"></div>

                      <div className="twitter-actions-tray">
                        <button className="twitter-action-btn reply">💬</button>
                        <button className="twitter-action-btn retweet">🔁</button>
                        <button className={`twitter-action-btn like ${isLiked ? 'like-active' : ''}`} onClick={() => setIsLiked(!isLiked)}>
                          {isLiked ? '❤️' : '🤍'}
                        </button>
                        <button className="twitter-action-btn share">📥</button>
                      </div>
                    </div>
                  )}

                  {/* Facebook Live Mockup */}
                  {platform === 'facebook' && (
                    <div className="mock-card facebook">
                      <div className="facebook-header">
                        <div className="facebook-avatar">
                          {profileName ? profileName.charAt(0) : 'F'}
                        </div>
                        <div className="facebook-meta">
                          <span className="facebook-name">{profileName}</span>
                          <span className="facebook-time-row">1h • 👥</span>
                        </div>
                      </div>

                      <div className="facebook-body">
                        {renderFormattedCaption(generatedCaption, 'facebook-hashtag')}
                        {generatedHashtags.length > 0 && (
                          <div style={{marginTop: 8}}>
                            {generatedHashtags.map(t => (
                              <span key={t} className="facebook-hashtag">#{t} </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="facebook-engagement">
                        <div className="facebook-likes-pill">
                          <span className="facebook-like-badge">👍</span>
                          <span>{isLiked ? '23' : '22'} likes</span>
                        </div>
                        <div>4 comments</div>
                      </div>

                      <div className="facebook-actions">
                        <button className={`facebook-action-btn ${isLiked ? 'liked' : ''}`} onClick={() => setIsLiked(!isLiked)}>
                          👍 {isLiked ? 'Liked' : 'Like'}
                        </button>
                        <button className="facebook-action-btn">💬 Comment</button>
                        <button className="facebook-action-btn">📢 Share</button>
                      </div>
                    </div>
                  )}

                  {/* TikTok Mobile Live Mockup */}
                  {platform === 'tiktok' && (
                    <div className="mock-card tiktok">
                      <div className="tiktok-video-bg">
                        <div className="tiktok-glow-box"></div>
                        <div className="tiktok-center-tag">Music Overlay</div>
                      </div>

                      <div className="tiktok-sidebar">
                        <div className="tiktok-side-item">
                          <button className={`tiktok-side-btn ${isLiked ? 'liked' : ''}`} onClick={() => setIsLiked(!isLiked)}>
                            ❤️
                          </button>
                          <span className="tiktok-side-label">{isLiked ? '2.4k' : '2.3k'}</span>
                        </div>
                        <div className="tiktok-side-item">
                          <button className="tiktok-side-btn">💬</button>
                          <span className="tiktok-side-label">48</span>
                        </div>
                        <div className="tiktok-side-item">
                          <button className="tiktok-side-btn">⭐</button>
                          <span className="tiktok-side-label">120</span>
                        </div>
                        <div className="tiktok-side-item">
                          <button className="tiktok-side-btn">✈️</button>
                          <span className="tiktok-side-label">Share</span>
                        </div>
                      </div>

                      <div className="tiktok-overlay-bottom">
                        <div className="tiktok-username">
                          @{profileHandle ? profileHandle.toLowerCase() : 'creator'} • 1h
                        </div>
                        <div className="tiktok-caption-text">
                          {generatedCaption}
                          {generatedHashtags.length > 0 && (
                            <span style={{display: 'block', marginTop: 4}}>
                              {generatedHashtags.map(t => (
                                <span key={t} className="tiktok-hashtag">#{t} </span>
                              ))}
                            </span>
                          )}
                        </div>
                        <div className="tiktok-music">
                          <span className="tiktok-music-icon">🎵</span>
                          <span className="tiktok-music-title">Original Sound - @{profileHandle}</span>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* Tab 2: Custom Text Editor */}
              {activeTab === 'editor' && (
                <div>
                  <div className="results-actions-top">
                    <span className="text-editable-indicator">✍️ Realtime Editor Mode</span>
                    <button onClick={handleCopyText} className="copy-all-btn">
                      {copySuccess ? '✓ Copied Full Post' : '⧉ Copy Full Post'}
                    </button>
                  </div>
                  
                  <textarea
                    value={generatedCaption}
                    onChange={(e) => setGeneratedCaption(e.target.value)}
                    className="caption-editor-textarea"
                  />

                  <div className="editor-footer">
                    <span className={`char-counter ${platform === 'twitter' && generatedCaption.length > 280 ? 'warning' : ''}`}>
                      Character Count: {generatedCaption.length} {platform === 'twitter' ? '/ 280' : ''}
                    </span>
                    
                    <div className="editor-bottom-actions">
                      <button 
                        onClick={() => toggleBookmark(generatedCaption, platform)} 
                        className="icon-btn"
                      >
                        {bookmarks.find(b => b.caption === generatedCaption) ? '★ Bookmarked' : '☆ Bookmark'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Actions (Copy & Bookmark Toolbar always visible on results) */}
              <div style={{display: 'flex', gap: 12, marginTop: 24, borderTop: '1px solid var(--panel-border)', paddingTop: 16}}>
                <button
                  onClick={handleCopyText}
                  className={`icon-btn ${copySuccess ? 'copied-state' : ''}`}
                  style={{flexGrow: 1, justifyContent: 'center'}}
                >
                  {copySuccess ? '✓ Copied Text' : '⧉ Copy Post + Hashtags'}
                </button>
                <button
                  onClick={() => toggleBookmark(generatedCaption, platform)}
                  className="icon-btn"
                  style={{padding: '8px 16px'}}
                >
                  {bookmarks.find(b => b.caption === generatedCaption) ? '★' : '☆'}
                </button>
              </div>

              {/* Suggestions/Hashtags Cloud (rendered separate) */}
              {generatedHashtags.length > 0 && (
                <div className="hashtag-cloud-box">
                  <div className="hashtag-box-header">
                    <span>Generated Tags</span>
                    <span style={{fontSize: 10, fontFamily: 'var(--font-mono)'}}>
                      {generatedHashtags.length} tags
                    </span>
                  </div>
                  <div className="hashtag-flex">
                    {generatedHashtags.map(tag => (
                      <span 
                        key={tag} 
                        className="hashtag-item"
                        onClick={() => {
                          if (!generatedCaption.includes(`#${tag}`)) {
                            setGeneratedCaption(prev => `${prev} #${tag}`);
                          }
                        }}
                        title="Click to insert into editor"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </section>
      </div>

      {/* BOTTOM SECTION: Generation History & Bookmarks */}
      <section className="glass-panel history-section">
        <div className="history-header-bar">
          <h2 className="history-title">
            <span>📚</span> Creative Archive ({history.length + bookmarks.length})
          </h2>
          {history.length > 0 && (
            <button onClick={clearHistory} className="clear-btn">
              Clear History
            </button>
          )}
        </div>

        {/* Bookmarks list (High priority saved items) */}
        {bookmarks.length > 0 && (
          <div style={{marginBottom: 20}}>
            <h3 style={{fontSize: 13, textTransform: 'uppercase', color: '#f59e0b', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6}}>
              ⭐ Bookmarked Posts ({bookmarks.length})
            </h3>
            <div className="history-list">
              {bookmarks.map((bm) => (
                <div key={bm.id} className="history-item" style={{borderLeft: '3px solid #f59e0b'}}>
                  <div className="history-content" onClick={() => loadFromHistory(bm)} style={{cursor: 'pointer'}}>
                    <div className="history-meta-row">
                      <span className={`history-badge platform-${bm.platform}`}>{bm.platform}</span>
                      <span className="history-time">{bm.timestamp}</span>
                    </div>
                    <p className="history-text">{bm.caption}</p>
                  </div>
                  <div className="history-actions">
                    <button 
                      onClick={() => handleCopyAllPlatform(bm.caption, bm.hashtags || [])} 
                      className="history-action-btn"
                      title="Copy full post"
                    >
                      ⧉
                    </button>
                    <button 
                      onClick={() => toggleBookmark(bm.caption, bm.platform)} 
                      className="history-action-btn active-favorite"
                      title="Remove bookmark"
                    >
                      ★
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* History List */}
        <div>
          <h3 style={{fontSize: 13, textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 10}}>
            Recent Runs ({history.length})
          </h3>
          
          {history.length === 0 ? (
            <p className="empty-history-text">No recent generations. Get started by drafting a caption!</p>
          ) : (
            <div className="history-list">
              {history.map((item) => (
                <div key={item.id} className="history-item">
                  <div className="history-content" onClick={() => loadFromHistory(item)} style={{cursor: 'pointer'}}>
                    <div className="history-meta-row">
                      <span className={`history-badge platform-${item.platform}`}>{item.platform}</span>
                      <span className="history-badge tone">{item.tone}</span>
                      <span className="history-time">{item.timestamp}</span>
                    </div>
                    <p style={{fontSize: 12, color: 'var(--text-primary)', fontWeight: 600, marginBottom: 4}}>
                      Topic: {item.topic}
                    </p>
                    <p className="history-text">{item.caption}</p>
                  </div>
                  <div className="history-actions">
                    <button 
                      onClick={() => handleCopyAllPlatform(item.caption, item.hashtags || [])} 
                      className="history-action-btn"
                      title="Copy full post"
                    >
                      ⧉
                    </button>
                    <button 
                      onClick={() => toggleBookmark(item.caption, item.platform)} 
                      className={`history-action-btn ${bookmarks.find(b => b.caption === item.caption) ? 'active-favorite' : ''}`}
                      title="Add to Bookmarks"
                    >
                      ★
                    </button>
                    <button 
                      onClick={(e) => deleteHistoryItem(item.id, e)} 
                      className="history-action-btn delete"
                      title="Delete from history"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="app-footer">
        Created for <span>AI Social Media Caption Creator</span> · Open Workspace branding suite.
      </footer>
    </div>
  );
}

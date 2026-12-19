import React, { useState, useRef } from 'react';
import {
  Upload,
  Play,
  ArrowRight,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Flame,
  Eye,
  Volume2,
  MessageSquare,
  X,
  FileVideo,
  RotateCcw,
} from 'lucide-react';
import MainLayout from './components/layout/MainLayout';
import RecipeDetails from './components/recipes/RecipeDetails';
import heroKitchen from './assets/hero-kitchen.jpg';
import './App.css';

const SAMPLE_RECIPES = [
  {
    id: 'gajar-halwa',
    title: "Dadi's Gajar ka Halwa",
    author: 'Kamla Devi · Old Delhi',
    season: 'Winter Heirloom',
    duration: '55 mins',
    cuesPreserved: 6,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1200&q=85',
    excerpt: 'Slow-reduced red Delhi carrots cooked in iron kadhai until the edges turn glossy and the kitchen smells of toasted cardamom.',
    rawNote: '“Gajar jab naram aur chamakdaar dikhne lage, tab doodh daalna—jaldi mat karna.”',
    steps: [
      {
        title: 'Warm the kadhai & ghee',
        instruction: 'Place a heavy-bottomed iron kadhai on medium-low heat and melt the ghee gently until it glides cleanly across the base.',
        decoded: 'Approx. 2 tbsp ghee for 500g grated red carrots',
        cue: 'Ghee should shimmer lightly—never smoke—before the carrots hit the pan.',
        timestamp: '00:18',
      },
      {
        title: 'Slow-roast the carrots',
        instruction: 'Fold in the grated carrots and stir patiently without rushing the flame. Let the raw moisture release and evaporate.',
        decoded: 'About 12–15 minutes on medium-low heat',
        cue: 'Carrots look soft, glossy, and deepen from bright orange to a rich brick hue.',
        timestamp: '01:42',
      },
      {
        title: 'Reduce with full-cream milk',
        instruction: 'Pour in warm full-cream milk and simmer uncovered, scraping the milky solids from the sides back into the halwa.',
        decoded: 'Approx. 500ml full-cream milk (1:1 with carrots by weight)',
        cue: 'Milk disappears completely; a faint sizzle returns when you drag the spatula.',
        timestamp: '03:10',
      },
      {
        title: 'Finish with sugar & cardamom',
        instruction: 'Add sugar only after the milk reduces. Once the mixture loosens and thickens again, fold in crushed green cardamom and toasted nuts.',
        decoded: 'Approx. 4–5 tbsp sugar (taste after 2 minutes of melting)',
        cue: 'The halwa leaves the sides cleanly and catches light with a soft ghee sheen.',
        timestamp: '04:25',
      },
    ],
  },
  {
    id: 'tadka-dal',
    title: "Nani's Smoked Tadka Dal",
    author: 'Shanti Sharma · Jaipur',
    season: 'Everyday Comfort',
    duration: '35 mins',
    cuesPreserved: 4,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=85',
    excerpt: 'Yellow toor and moong lentils simmered quietly until creamy, crowned with blistered red chillies and crackling cumin.',
    rawNote: '“Jeera jab halka gaadha bhoora ho jaaye aur khushboo aaye, usi second gas band kar dena.”',
    steps: [
      {
        title: 'Soak & simmer gently',
        instruction: 'Rinse lentils until the water runs mostly clear, soak briefly, then simmer with turmeric and salt until velvety.',
        decoded: '1 cup mixed dal to 3 cups water, 20 min soak',
        cue: 'A single lentil mashes effortlessly between thumb and forefinger with no chalky core.',
        timestamp: '00:32',
      },
      {
        title: 'Bloom the tadka',
        instruction: 'Heat ghee in a small tadka pan. Drop in cumin seeds, hing, and whole dry red chillies.',
        decoded: '1.5 tbsp ghee, 1 tsp jeera, 1 generous pinch hing',
        cue: 'Listen for rapid crackling and stop the moment cumin shifts to warm amber.',
        timestamp: '02:05',
      },
      {
        title: 'Trap the aroma',
        instruction: 'Pour the sizzling tadka straight over the hot dal and immediately close the lid for a full minute.',
        decoded: 'Rest covered for 60 seconds before stirring',
        cue: 'The sharp sizzle subsides into a faint steam hiss beneath the lid.',
        timestamp: '02:58',
      },
    ],
  },
  {
    id: 'masala-chai',
    title: "Maa's Winter Adrak Chai",
    author: 'Meenakshi Verma · Lucknow',
    season: 'Morning Ritual',
    duration: '12 mins',
    cuesPreserved: 5,
    image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=1200&q=85',
    excerpt: 'Crushed fresh ginger and green cardamom boiled with brisk patience before meeting full milk at the exact first rise.',
    rawNote: '“Adrak ka paani jab halka peela aur tez khushboodaar ho jaaye, tab chai patti daalna.”',
    steps: [
      {
        title: 'Pound ginger & spices',
        instruction: 'Crush fresh ginger and green cardamom in a mortar and pestle rather than grating so the essential oils release cleanly.',
        decoded: '1-inch ginger piece + 2 green cardamom pods for 2 cups',
        cue: 'The kitchen immediately smells sharp and floral as the juices pool.',
        timestamp: '00:14',
      },
      {
        title: 'Steep before adding milk',
        instruction: 'Boil the crushed aromatics in water first, then add Assam tea leaves and simmer until deep amber.',
        decoded: '1 cup water, 2 tsp loose CTC tea leaves',
        cue: 'Water turns translucent copper with a brisk, steady bubble.',
        timestamp: '01:08',
      },
      {
        title: 'Bring to two rises',
        instruction: 'Add milk and sugar, let the chai swell to the rim, lower the flame to settle, and repeat once more.',
        decoded: '1 cup milk, 2 tsp sugar (adjust to taste)',
        cue: 'Color lands at warm biscuit-caramel and clings lightly to the spoon.',
        timestamp: '02:19',
      },
    ],
  },
];

const INITIAL_TIMELINE = [
  {
    id: 1,
    date: 'Dec 17, 2026',
    title: "Dadi's Gajar ka Halwa",
    detail: '6 visual & aroma cues preserved from a 4m 38s recording',
    status: 'Sample Archive',
  },
  {
    id: 2,
    date: 'Dec 15, 2026',
    title: "Nani's Smoked Tadka Dal",
    detail: '4 timing & sound cues extracted for beginners',
    status: 'Sample Archive',
  },
  {
    id: 3,
    date: 'Dec 12, 2026',
    title: "Maa's Winter Adrak Chai",
    detail: '5 approximate measurements translated to kitchen spoons',
    status: 'Sample Archive',
  },
];

const COMPANION_SAMPLE_QA = [
  {
    q: 'What does “thoda sa ghee” mean for 500g carrots?',
    a: 'In Dadi’s winter halwa recordings, “thoda sa ghee” typically equals 1.5 to 2 tablespoons—just enough to coat every strand of grated carrot so it turns glossy without pooling at the bottom.',
  },
  {
    q: 'How do I know the carrots are ready before adding milk?',
    a: 'Stop relying only on the timer. Look for three cues: the raw earthy smell fades, the shreds soften and cling slightly, and their color shifts from bright orange to a deeper, glossy brick tone.',
  },
  {
    q: 'Can I pause before adding sugar?',
    a: 'Yes. Sugar releases moisture and darkens the mixture—always wait until the milk has completely reduced and a gentle sizzle returns when you drag the spatula across the kadhai.',
  },
];

const API_UPLOAD_URL = 'http://localhost:5000/api/recipes/upload';

const API_YOUTUBE_URL = 'http://localhost:5000/api/recipes/youtube';

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [selectedRecipe, setSelectedRecipe] = useState(SAMPLE_RECIPES[0]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState(null);
  const [recipeTitle, setRecipeTitle] = useState('');
  const [familyMember, setFamilyMember] = useState('');
  const [uploadStatus, setUploadStatus] = useState('idle');
  const [uploadMessage, setUploadMessage] = useState('');
  const [uploadResponse, setUploadResponse] = useState(null);
  const [timeline, setTimeline] = useState(INITIAL_TIMELINE);
  const [activeQaIndex, setActiveQaIndex] = useState(0);
  const [customQuestion, setCustomQuestion] = useState('');
  const [companionNotice, setCompanionNotice] = useState('');
  const [activeNav, setActiveNav] = useState('home');
  const [searchValue, setSearchValue] = useState('');
  const uploadSectionRef = useRef(null);
  const kitchensSectionRef = useRef(null);
  const companionSectionRef = useRef(null);
  const timelineSectionRef = useRef(null);
  const fileInputRef = useRef(null);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [youtubeStatus, setYoutubeStatus] = useState('idle');
  const [youtubeMessage, setYoutubeMessage] = useState('');

  const scrollToSection = (ref) => {
    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth' }), 60);
    } else {
      ref.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSidebarNavigate = (item) => {
    setActiveNav(item);

    const sectionMap = {
      recipes: kitchensSectionRef,
      kitchen: kitchensSectionRef,
      preserve: uploadSectionRef,
      companion: companionSectionRef,
      history: timelineSectionRef,
    };
    if (item === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (item === 'settings') {
      setCompanionNotice('Settings will be available in a future update.');
      return;
    }

    const target = sectionMap[item];
    if (target) {
      scrollToSection(target);
    }
  };

  const handleOpenCookingMode = (recipe) => {
    setSelectedRecipe(recipe);
    setCurrentStepIndex(0);
    setActiveView('cook');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartDynamicCooking = (recipe) => {
    const formattedRecipe = {
      title: recipe.title,
      author: recipe.storyteller || 'Family Cook',
      season: 'AI Preserved Recipe',
      rawNote: recipe.familyNotes?.[0] || recipe.description || '',
      steps: (recipe.steps || []).map((step, index) => ({
        title: `Step ${step.stepNumber || index + 1}`,
        instruction: step.instruction,
        decoded: step.originalPhrase || 'Follow the cooking cues.',
        cue: [step.visualCue, step.sensoryCue].filter(Boolean).join(' · '),
        timestamp: step.timestamp || '--:--',
      })),
    };

    handleOpenCookingMode(formattedRecipe);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (videoPreviewUrl) URL.revokeObjectURL(videoPreviewUrl);
    setVideoFile(file);
    setVideoPreviewUrl(URL.createObjectURL(file));
    setUploadStatus('idle');
    setUploadMessage('');
    setUploadResponse(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('video/')) {
      if (videoPreviewUrl) URL.revokeObjectURL(videoPreviewUrl);
      setVideoFile(file);
      setVideoPreviewUrl(URL.createObjectURL(file));
      setUploadStatus('idle');
      setUploadMessage('');
      setUploadResponse(null);
    }
  };

  const handleResetUpload = () => {
    if (videoPreviewUrl) URL.revokeObjectURL(videoPreviewUrl);
    setVideoFile(null);
    setVideoPreviewUrl(null);
    setRecipeTitle('');
    setFamilyMember('');
    setUploadStatus('idle');
    setUploadMessage('');
    setUploadResponse(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };


  const handleUploadSubmit = async (e) => {
    e.preventDefault();

    if (!videoFile) {
      setUploadStatus('error');
      setUploadMessage('Please select a cooking video before uploading.');
      return;
    }

    setUploadStatus('uploading');
    setUploadMessage('Uploading video and analyzing your family recipe with AI. This may take a few minutes...');

    const formData = new FormData();
    formData.append('video', videoFile);

    if (recipeTitle.trim()) {
      formData.append('title', recipeTitle.trim());
    }

    if (familyMember.trim()) {
      formData.append('author', familyMember.trim());
    }

    try {
      const response = await fetch(API_UPLOAD_URL, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || data.message || `Server responded with ${response.status}`
        );
      }

      if (!data.success || !data.recipe) {
        throw new Error(data.message || 'AI could not generate a recipe.');
      }

      setUploadStatus('success');
      setUploadResponse(data);
      setUploadMessage('Your family recipe has been analyzed successfully by SwaadSutra AI!');
      setActiveView('recipe');

      setTimeline((prev) => [
        {
          id: Date.now(),
          date: 'Just now',
          title: data.recipe.title || recipeTitle.trim() || videoFile.name,
          detail: 'AI recipe generated from your cooking video.',
          status: 'AI Analyzed',
        },
        ...prev,
      ]);
    } catch (err) {
      setUploadStatus('error');
      setUploadMessage(
        `Recipe analysis failed: ${err.message}. Check that your backend is running and your Gemini API key is configured.`
      );
    }
  };


  const handleYoutubeSubmit = async (e) => {
    e.preventDefault();

    if (!youtubeUrl.trim()) {
      setYoutubeStatus('error');
      setYoutubeMessage('Please paste a YouTube video URL.');
      return;
    }

    console.log('Sending YouTube video to Gemini AI for analysis...');
setYoutubeMessage('');
    try {
      const response = await fetch(API_YOUTUBE_URL,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            youtubeUrl: youtubeUrl.trim(),
            title: recipeTitle.trim(),
            author: familyMember.trim(),
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || 'Could not analyze this YouTube video.'
        );
      }

      if (!data.recipe) {
        throw new Error('AI did not return a recipe.');
      }

      setYoutubeStatus('success');
      setYoutubeMessage(data.message || 'Recipe analyzed successfully!');
      setUploadResponse(data);
      setActiveView('recipe');

      setTimeline((prev) => [
        {
          id: Date.now(),
          date: 'Just now',
          title: data.recipe.title || recipeTitle.trim() || 'YouTube Recipe',
          detail: 'Recipe generated from a YouTube cooking video using AI.',
          status: 'AI Analyzed',
        },
        ...prev,
      ]);

    } catch (error) {
      setYoutubeStatus('error');
      setYoutubeMessage(error.message);
    }
  };



  const handleCompanionSubmit = (e) => {
    e.preventDefault();
    if (!customQuestion.trim()) return;

    setCompanionNotice(
      'No live AI chat endpoint is connected yet. Showing preserved sample answers above so we never fabricate AI responses.'
    );
    setCustomQuestion('');
  };

  if (activeView === 'recipe') {
    return (
      <MainLayout
        activeItem={activeNav}
        onNavigate={handleSidebarNavigate}
        title="Recipe Details"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      >
        <RecipeDetails
          recipe={uploadResponse?.recipe}
          onBack={() => setActiveView('home')}
          onStartCooking={handleStartDynamicCooking}
        />
      </MainLayout>
    );
  }

  if (activeView === 'cook') {
    const step = selectedRecipe.steps[currentStepIndex];
    const progressPercent = ((currentStepIndex + 1) / selectedRecipe.steps.length) * 100;

    return (
      <div className="app-shell">
        <header className="nav-bar cook-nav">
          <button className="text-link back-link" onClick={() => setActiveView('home')}>
            <ArrowLeft size={16} />
            Back to Cookbook
          </button>
          <div className="brand-mark-small">SwaadSutra</div>
          <div className="step-counter">
            Step {currentStepIndex + 1} of {selectedRecipe.steps.length}
          </div>
        </header>

        <div className="cook-progress-track">
          <div className="cook-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        <main className="cook-stage">
          <div className="cook-meta">
            <span className="eyebrow">{selectedRecipe.season}</span>
            <h1 className="cook-title">{selectedRecipe.title}</h1>
            <p className="cook-author">{selectedRecipe.author}</p>
          </div>

          <section className="cook-sheet">
            <div className="cook-step-header">
              <span className="step-badge">Step 0{currentStepIndex + 1}</span>
              <span className="timestamp-chip">
                <Volume2 size={14} />
                Video cue · {step.timestamp}
              </span>
            </div>

            <h2 className="step-heading">{step.title}</h2>
            <p className="step-instruction">{step.instruction}</p>

            <div className="cue-grid">
              <div className="cue-block cue-visual">
                <div className="cue-label">
                  <Eye size={15} />
                  Preserved Visual & Sensory Cue
                </div>
                <p>{step.cue}</p>
              </div>

              <div className="cue-block cue-measure">
                <div className="cue-label">
                  <Flame size={15} />
                  Decoded Approximate Measure
                </div>
                <p>{step.decoded}</p>
              </div>
            </div>

            <div className="cook-controls">
              <button
                className="btn-secondary"
                disabled={currentStepIndex === 0}
                onClick={() => setCurrentStepIndex((i) => Math.max(0, i - 1))}
              >
                <ArrowLeft size={16} />
                Previous
              </button>

              {currentStepIndex < selectedRecipe.steps.length - 1 ? (
                <button className="btn-primary" onClick={() => setCurrentStepIndex((i) => i + 1)}>
                  Next Step
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  className="btn-primary"
                  onClick={() => {
                    setActiveView('home');
                    setActiveNav('home');
                  }}
                >
                  <CheckCircle2 size={16} />
                  Finish Cooking
                </button>
              )}
            </div>
          </section>

          <aside className="cook-quote-strip">
            <span className="quote-label">Spoken heirloom note</span>
            <blockquote>{selectedRecipe.rawNote}</blockquote>
          </aside>
        </main>
      </div>
    );
  }

  return (
    <MainLayout
      activeItem={activeNav}
      onNavigate={handleSidebarNavigate}
      title="Your Kitchen"
      searchValue={searchValue}
      onSearchChange={setSearchValue}
    >
      <div className="app-shell">
        <main id="top">
          <section className="hero-section">
            <div className="hero-copy">
              <span className="eyebrow">Digital Family Cookbook · Winter 2026</span>
              <h1 className="hero-title">
                Every pinch, every pause, <em>preserved.</em>
              </h1>
              <p className="hero-lead">
                Indian family recipes live in instinct—the sheen of softened carrots,
                the crackle of cumin, a grandmother’s “thoda sa.” SwaadSutra turns
                spoken kitchen videos into enduring, step-by-step heirloom recipes.
              </p>
              <div className="hero-actions">
                <button className="btn-primary" onClick={() => scrollToSection(uploadSectionRef)}>
                  <Upload size={17} />
                  Preserve a Family Recipe
                </button>
                <button className="btn-ghost" onClick={() => handleOpenCookingMode(SAMPLE_RECIPES[0])}>
                  <Play size={16} />
                  Try Guided Mode
                </button>
              </div>
              <div className="hero-footnote">
                <span>{SAMPLE_RECIPES.length} sample heirlooms</span>
                <span className="dot" />
                <span>Real video upload enabled</span>
              </div>
            </div>

            <figure className="hero-media">
              <img
                src={heroKitchen}
                alt="Traditional Indian home kitchen"
                className="hero-image"
              />
              <figcaption className="image-caption">
                Recorded wisdom stays alive longer than handwritten scraps.
              </figcaption>
            </figure>
          </section>

          <section className="section-band upload-section" ref={uploadSectionRef}>
            <div className="section-header">
              <span className="eyebrow">01 · Record & Upload</span>
              <h2 className="section-title">Preserve a Family Recipe</h2>
              <p className="section-desc">
                Upload a cooking video and let Gemini AI decode its ingredients,
                cooking steps, visual cues, and family cooking instincts. Add a title and
                family storyteller so it enters your cookbook ledger properly.
              </p>
            </div>

            <form className="upload-editorial-grid" onSubmit={handleUploadSubmit}>
              <div
                className={`drop-surface ${videoFile ? 'has-file' : ''}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => !videoFile && fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileChange}
                  className="hidden-input"
                  aria-label="Upload cooking video"
                />

                {videoPreviewUrl ? (
                  <div className="video-preview-wrap">
                    <video src={videoPreviewUrl} controls className="video-preview" />
                    <div className="video-meta-bar">
                      <span className="file-pill">
                        <FileVideo size={14} />
                        {videoFile.name}
                      </span>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleResetUpload();
                        }}
                        title="Remove video"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="drop-empty">
                    <div className="drop-icon-circle">
                      <Upload size={22} />
                    </div>
                    <p className="drop-title">Drop a cooking video here</p>
                    <p className="drop-hint">
                      MP4, MOV, or WebM · Click to browse your device
                    </p>
                  </div>
                )}
              </div>

              <div className="upload-details">
                <label className="field-group">
                  <span className="field-label">Dish Name</span>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="e.g., Dadi's Gajar ka Halwa"
                    value={recipeTitle}
                    onChange={(e) => setRecipeTitle(e.target.value)}
                  />
                </label>

                <label className="field-group">
                  <span className="field-label">Family Cook / Origin</span>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="e.g., Kamla Devi · Old Delhi"
                    value={familyMember}
                    onChange={(e) => setFamilyMember(e.target.value)}
                  />
                </label>

                <label className="field-group">
                  <span className="field-label">
                    YouTube Cooking Video Link
                  </span>

                  <input
                    type="url"
                    className="text-input"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={youtubeUrl}
                    onChange={(e) => {
                      setYoutubeUrl(e.target.value);
                      setYoutubeStatus('idle');
                      setYoutubeMessage('');
                    }}
                  />
                </label>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleYoutubeSubmit}
                  disabled={youtubeStatus === 'uploading'}
                >
                  {youtubeStatus === 'uploading' ? (
                    <>
                      <RotateCcw size={16} className="spin" />
                      Analyzing YouTube Video...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      Analyze YouTube Recipe
                    </>
                  )}
                </button>

                {youtubeStatus !== 'idle' && (
                  <div
                    className={`status-banner ${youtubeStatus === 'success'
                        ? 'status-success'
                        : youtubeStatus === 'error'
                          ? 'status-error'
                          : 'status-info'
                      }`}
                    role="status"
                  >
                    {youtubeStatus === 'success' ? (
                      <CheckCircle2 size={17} />
                    ) : youtubeStatus === 'error' ? (
                      <AlertCircle size={17} />
                    ) : (
                      <Clock size={17} />
                    )}

                    <p>{youtubeMessage}</p>
                  </div>
                )}


                <div className="upload-action-row">
                  <button type="submit" className="btn-primary" disabled={uploadStatus === 'uploading'}>
                    {uploadStatus === 'uploading' ? (
                      <>
                        <RotateCcw size={16} className="spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Upload size={16} />
                        Upload to SwaadSutra
                      </>
                    )}
                  </button>

                  {videoFile && (
                    <button type="button" className="btn-ghost" onClick={handleResetUpload}>
                      Clear
                    </button>
                  )}
                </div>

                {uploadStatus !== 'idle' && (
                  <div
                    className={`status-banner ${uploadStatus === 'success'
                        ? 'status-success'
                        : uploadStatus === 'error'
                          ? 'status-error'
                          : 'status-info'
                      }`}
                    role="status"
                  >
                    {uploadStatus === 'success' ? (
                      <CheckCircle2 size={17} />
                    ) : uploadStatus === 'error' ? (
                      <AlertCircle size={17} />
                    ) : (
                      <Clock size={17} />
                    )}
                    <div>
                      <p>{uploadMessage}</p>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </section>

          <section className="section-band" ref={kitchensSectionRef}>
            <div className="section-header row-header">
              <div>
                <span className="eyebrow">02 · Heirloom Archive</span>
                <h2 className="section-title">From Our Kitchens</h2>
              </div>
              <p className="section-desc small-desc">
                Sample preserved entries illustrating how spoken cues and visual
                instincts appear inside SwaadSutra.
              </p>
            </div>

            <div className="editorial-recipe-list">
              {SAMPLE_RECIPES.map((recipe, idx) => (
                <article
                  key={recipe.id}
                  className={`recipe-feature ${idx % 2 === 1 ? 'reverse' : ''}`}
                >
                  <div className="recipe-photo-wrap">
                    <img src={recipe.image} alt={recipe.title} className="recipe-photo" />
                  </div>
                  <div className="recipe-editorial-copy">
                    <span className="recipe-season">{recipe.season}</span>
                    <h3 className="recipe-title">{recipe.title}</h3>
                    <p className="recipe-author">{recipe.author}</p>
                    <p className="recipe-excerpt">{recipe.excerpt}</p>
                    <blockquote className="recipe-note">{recipe.rawNote}</blockquote>

                    <div className="recipe-meta-row">
                      <span>
                        <Clock size={14} /> {recipe.duration}
                      </span>
                      <span>
                        <Eye size={14} /> {recipe.cuesPreserved} sensory cues
                      </span>
                    </div>

                    <button className="text-cta" onClick={() => handleOpenCookingMode(recipe)}>
                      <BookOpen size={16} />
                      Open Guided Cooking Mode
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section-band split-closing" ref={companionSectionRef}>
            <div className="companion-column">
              <div className="section-header">
                <span className="eyebrow">03 · Companion Preview</span>
                <h2 className="section-title">Ask the Kitchen Companion</h2>
                <p className="section-desc">
                  Preview how SwaadSutra decodes approximate phrases and texture
                  cues. <em>Currently showing sample Q&A (no live AI chat API connected).</em>
                </p>
              </div>

              <div className="qa-tabs">
                {COMPANION_SAMPLE_QA.map((item, i) => (
                  <button
                    key={item.q}
                    className={`qa-chip ${activeQaIndex === i ? 'active' : ''}`}
                    onClick={() => {
                      setActiveQaIndex(i);
                      setCompanionNotice('');
                    }}
                  >
                    {item.q}
                  </button>
                ))}
              </div>

              <div className="companion-margin-note">
                <div className="companion-badge">
                  <Sparkles size={14} />
                  Sample Heirloom Note
                </div>
                <p className="companion-answer">{COMPANION_SAMPLE_QA[activeQaIndex].a}</p>
              </div>

              <form className="companion-input-row" onSubmit={handleCompanionSubmit}>
                <MessageSquare size={16} className="input-icon" />
                <input
                  type="text"
                  placeholder="Ask about a cue (live AI endpoint not yet connected)..."
                  value={customQuestion}
                  onChange={(e) => setCustomQuestion(e.target.value)}
                />
                <button type="submit" className="btn-secondary btn-compact">
                  Ask
                </button>
              </form>

              {companionNotice && <p className="companion-notice">{companionNotice}</p>}
            </div>

            <aside className="timeline-column" ref={timelineSectionRef}>
              <span className="eyebrow">04 · Ledger</span>
              <h2 className="section-title small-title">Recent Preservations</h2>
              <ol className="timeline-list">
                {timeline.map((entry) => (
                  <li key={entry.id} className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                      <div className="timeline-top">
                        <span className="timeline-date">{entry.date}</span>
                        <span className="timeline-status">{entry.status}</span>
                      </div>
                      <h4>{entry.title}</h4>
                      <p>{entry.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </aside>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-brand">SwaadSutra</div>
          <p className="footer-tagline">
            Preserving spoken Indian family recipes, sensory cues, and kitchen
            instincts for the next generation.
          </p>
        </footer>
      </div>
    </MainLayout>
  );
}

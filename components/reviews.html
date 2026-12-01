<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AgencyReading — Independent Magazines, Delivered</title>

  <!-- Google Fonts: Playfair Display (Editorial Serif), Inter (UI Sans), JetBrains Mono (Metadata) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />

  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            newsprint: '#FAF8F5',
            paper: '#F3EFE8',
            ink: '#141414',
            muted: '#5C5852',
            hairline: '#E2DDD5',
            vermilion: {
              DEFAULT: '#C84B31',
              dark: '#A33A24',
              light: '#F9ECE9'
            }
          },
          fontFamily: {
            serif: ['"Playfair Display"', 'Georgia', 'serif'],
            sans: ['"Inter"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace']
          }
        }
      }
    };
  </script>

  <style>
    /* Subtle editorial polish & print-inspired details */
    body {
      background-color: #FAF8F5;
      color: #141414;
      -webkit-font-smoothing: antialiased;
    }

    /* Magazine spine and physical paper shadow */
    .mag-cover-shadow {
      box-shadow:
        -4px 0 12px rgba(20, 20, 20, 0.08),
        12px 18px 32px rgba(20, 20, 20, 0.14),
        0 2px 6px rgba(20, 20, 20, 0.06);
    }

    .mag-spine {
      background: linear-gradient(90deg, rgba(255,255,255,0.22) 0%, rgba(0,0,0,0.12) 4%, rgba(255,255,255,0.14) 8%, rgba(0,0,0,0) 14%);
    }

    /* Custom scrollbar for modal */
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: #FAF8F5;
    }
    ::-webkit-scrollbar-thumb {
      background: #D5CFC5;
      border-radius: 3px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #B8B0A4;
    }
  </style>
</head>
<body class="font-sans text-ink bg-newsprint min-h-screen flex flex-col selection:bg-vermilion selection:text-white">

  <!-- ==================== HEADER NAVIGATION ==================== -->
  <header class="sticky top-0 z-40 bg-newsprint/95 backdrop-blur-md border-b border-hairline">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-20">
        <!-- Brand Wordmark & Tagline -->
        <a href="#" class="flex flex-col group">
          <span class="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ink group-hover:text-vermilion transition-colors">
            AGENCYREADING
          </span>
          <span class="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-muted">
            Independent magazines, delivered.
          </span>
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="hidden md:flex items-center space-x-8 text-sm font-medium text-muted">
          <a href="#issue-selector" class="hover:text-ink transition-colors">Newsstand</a>
          <a href="#issue-hero" class="hover:text-ink transition-colors">Categories</a>
          <a href="#reviews-section" class="text-ink border-b-2 border-vermilion pb-1">Reviews</a>
        </nav>

        <!-- Right Controls: Bag Counter -->
        <div class="flex items-center space-x-3">
          <button
            id="cart-btn"
            type="button"
            class="relative inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg border border-hairline bg-white hover:border-ink transition-colors text-sm font-medium"
            aria-label="Reading Bag"
          >
            <svg class="w-4 h-4 text-ink" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span class="hidden sm:inline">Bag</span>
            <span id="cart-count" class="font-mono text-xs bg-vermilion text-white px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
              0
            </span>
          </button>
        </div>
      </div>
    </div>
  </header>

  <!-- ==================== MAIN CONTENT ==================== -->
  <main class="flex-grow max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

    <!-- 1. MAGAZINE SELECTOR TABS -->
    <section id="issue-selector" class="mb-8 sm:mb-10">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-hairline pb-4">
        <div>
          <p class="font-mono text-xs uppercase tracking-widest text-vermilion mb-1">Curated Newsstand</p>
          <h1 class="font-serif text-2xl sm:text-3xl font-semibold text-ink">Select an Issue to Inspect Reviews</h1>
        </div>
        <div id="magazine-tabs" class="flex flex-wrap gap-2" role="tablist" aria-label="Magazine Issues">
          <!-- Populated dynamically by JS -->
        </div>
      </div>
    </section>

    <!-- 2. PRODUCT HERO SECTION -->
    <section id="issue-hero" class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-12 border-b border-hairline">
      <!-- Left: Stylized Magazine Cover Mockup -->
      <div class="lg:col-span-5 flex justify-center">
        <div id="magazine-cover-container" class="w-full max-w-[340px] aspect-[3/4] rounded-md overflow-hidden relative mag-cover-shadow transition-all duration-300">
          <!-- Dynamic SVG/CSS Cover Art rendered by JS -->
        </div>
      </div>

      <!-- Right: Issue Details, Metadata & Actions -->
      <div class="lg:col-span-7 flex flex-col justify-between h-full">
        <div>
          <div class="flex flex-wrap items-center gap-3 mb-3">
            <span id="hero-category" class="font-mono text-xs uppercase tracking-wider px-2.5 py-1 rounded bg-paper border border-hairline text-ink">
              Category
            </span>
            <span id="hero-issue-num" class="font-mono text-xs text-muted">
              ISSUE 00
            </span>
          </div>

          <h2 id="hero-title" class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight mb-3">
            Magazine Title
          </h2>

          <p id="hero-subtitle" class="text-base sm:text-lg text-muted leading-relaxed mb-6">
            Magazine editorial description goes here.
          </p>

          <!-- Quick Rating Summary -->
          <div class="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b border-hairline">
            <div class="flex items-center space-x-2">
              <div id="hero-stars" class="flex items-center text-vermilion"></div>
              <span id="hero-rating-score" class="font-mono font-medium text-base text-ink">0.0</span>
            </div>
            <span class="text-hairline">|</span>
            <a href="#reviews-section" id="hero-review-count" class="text-sm text-muted hover:text-vermilion underline underline-offset-4 transition-colors">
              0 Reader Reviews
            </a>
            <span class="text-hairline hidden sm:inline">|</span>
            <span id="hero-recommend-badge" class="font-mono text-xs text-ink bg-vermilion-light text-vermilion px-2.5 py-1 rounded-full">
              0% Recommend
            </span>
          </div>

          <!-- Issue Metadata Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div class="p-3 rounded-lg bg-white border border-hairline">
              <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1">Pages</span>
              <span id="meta-pages" class="font-mono text-sm font-medium text-ink">—</span>
            </div>
            <div class="p-3 rounded-lg bg-white border border-hairline">
              <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1">Paper Stock</span>
              <span id="meta-paper" class="font-mono text-xs font-medium text-ink leading-snug block">—</span>
            </div>
            <div class="p-3 rounded-lg bg-white border border-hairline">
              <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1">Print Origin</span>
              <span id="meta-origin" class="font-mono text-sm font-medium text-ink">—</span>
            </div>
            <div class="p-3 rounded-lg bg-white border border-hairline">
              <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1">Single Issue</span>
              <span id="meta-price" class="font-mono text-sm font-semibold text-vermilion">—</span>
            </div>
          </div>
        </div>

        <!-- Primary Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-3">
          <button
            id="add-to-bag-btn"
            type="
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            
          </button>

          <button
            id="hero-write-review-btn"
            type="button"
            class="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-lg border border-ink text-ink hover:bg-paper font-medium text-sm transition-colors"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Write a Review</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 3. REVIEW OVERVIEW & EDITORIAL RATINGS BREAKDOWN -->
    <section id="reviews-section" class="py-12 border-b border-hairline">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p class="font-mono text-xs uppercase tracking-widest text-vermilion mb-1">Reader Critique</p>
          <h2 class="font-serif text-2xl sm:text-3xl font-bold text-ink">Editorial & Print Ratings</h2>
        </div>
        <button
          id="overview-write-review-btn"
          type="button"
          class="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-lg bg-vermilion hover:bg-vermilion-dark text-white text-sm font-medium transition-colors shadow-sm"
        >
          <span>Write a Review</span>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white border border-hairline rounded-xl p-6 sm:p-8">
        <!-- Left: Overall Score -->
        <div class="md:col-span-4 flex flex-col justify-center items-start md:border-r border-hairline md:pr-8">
          <div class="flex items-baseline space-x-2">
            <span id="overview-score" class="font-serif text-5xl sm:text-6xl font-bold text-ink">0.0</span>
            <span class="font-mono text-sm text-muted">/ 5.0</span>
          </div>
          <div id="overview-stars" class="flex items-center text-vermilion my-2"></div>
          <p id="overview-total-text" class="text-sm text-muted mb-4">Based on 0 verified & reader reviews</p>
          <div class="w-full pt-4 border-t border-hairline">
            <div class="flex items-center justify-between text-sm">
              <span class="font-medium text-ink" id="overview-recommend-pct">0%</span>
              <span class="text-muted text-xs">of readers recommend this issue</span>
            </div>
          </div>
        </div>

        <!-- Middle: Interactive 5-Star Distribution Bars -->
        <div class="md:col-span-4 flex flex-col justify-center md:border-r border-hairline md:pr-8">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-mono text-xs uppercase tracking-wider text-muted">Rating Distribution</h3>
            <span class="text-[11px] text-muted">Click bar to filter</span>
          </div>
          <div id="star-distribution" class="space-y-2">
            <!-- Dynamically rendered 5 to 1 star bars -->
          </div>
        </div>

        <!-- Right: Print-Specific Sub-Rating Meters -->
        <div class="md:col-span-4 flex flex-col justify-center">
          <h3 class="font-mono text-xs uppercase tracking-wider text-muted mb-4">Print & Editorial Craft</h3>
          <div id="sub-ratings-container" class="space-y-4">
            <!-- Dynamically rendered sub-rating meters -->
          </div>
        </div>
      </div>
    </section>

    <!-- 4. FILTER, SEARCH & SORT TOOLBAR -->
    <section class="py-6 border-b border-hairline">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <!-- Search Input -->
        <div class="relative flex-1 max-w-md">
          <svg class="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            id="review-search"
            type="text"
            placeholder="Search reviews (e.g. paper, binding, essays)..."
            class="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-hairline text-sm text-ink placeholder:text-muted focus:outline-none focus:border-ink transition-colors"
          />
        </div>

        <!-- Quick Filter Pills & Sort -->
        <div class="flex flex-wrap items-center gap-2">
          <div id="filter-pills" class="flex flex-wrap items-center gap-2">
            <button data-filter="all" class="filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors bg-ink text-white border-ink">
              All Reviews
            </button>
            <button data-filter="verified" class="filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors bg-white text-muted border-hairline hover:border-ink hover:text-ink">
              Verified Readers
            </button>
            <button data-filter="Print Quality" class="filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors bg-white text-muted border-hairline hover:border-ink hover:text-ink">
              Print Quality
            </button>
            <button data-filter="Packaging & Delivery" class="filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors bg-white text-muted border-hairline hover:border-ink hover:text-ink">
              Packaging & Delivery
            </button>
          </div>

          <!-- Sort Dropdown -->
          <div class="flex items-center space-x-2 ml-auto lg:ml-2">
            <label for="review-sort" class="font-mono text-xs text-muted uppercase">Sort:</label>
            <select
              id="review-sort"
              class="px-3 py-1.5 rounded-lg bg-white border border-hairline text-xs font-medium text-ink focus:outline-none focus:border-ink cursor-pointer"
            >
              <option value="recent">Most Recent</option>
              <option value="helpful">Most Helpful</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Active Star Filter Indicator (Hidden by default) -->
      <div id="active-filter-banner" class="hidden mt-4 flex items-center justify-between bg-vermilion-light border border-vermilion/20 rounded-lg px-4 py-2 text-xs text-vermilion">
        <span id="active-filter-text" class="font-medium">Filtering by 5-star reviews</span>
        <button id="clear-star-filter-btn" type="button" class="font-mono underline hover:text-vermilion-dark">
          Clear star filter
        </button>
      </div>
    </section>

    <!-- 5. REVIEWS FEED -->
    <section class="py-8">
      <div class="flex items-center justify-between mb-6">
        <p id="showing-count" class="font-mono text-xs text-muted uppercase tracking-wider">Showing 0 reviews</p>
      </div>

      <div id="reviews-feed" class="space-y-5">
        <!-- Review cards dynamically rendered here -->
      </div>
    </section>

  </main>

  <!-- ==================== FOOTER ==================== -->
  <footer class="border-t border-hairline bg-paper py-10 mt-auto">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <span class="font-serif text-lg font-bold text-ink">AGENCYREADING</span>
        <p class="font-mono text-xs text-muted mt-1">Independent magazines, delivered worldwide in archival-grade mailers.</p>
      </div>
      <p class="font-mono text-xs text-muted">&copy; 2026 AgencyReading.com</p>
    </div>
  </footer>

  <!-- ==================== WRITE A REVIEW MODAL ==================== -->
  <div
    id="review-modal"
    class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-ink/60 backdrop-blur-xs overflow-y-auto"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
  >
    <div class="bg-newsprint border border-hairline rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-2xl my-8 relative">
      <!-- Close Button -->
      <button
        id="close-modal-btn"
        type="button"
        class="absolute top-5 right-5 p-2 rounded-lg text-muted hover:text-ink hover:bg-paper transition-colors"
        aria-label="Close modal"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div class="mb-6">
        <p class="font-mono text-xs uppercase tracking-widest text-vermilion mb-1">Submit Reader Critique</p>
        <h3 id="modal-title" class="font-serif text-2xl font-bold text-ink">Reviewing Issue</h3>
      </div>

      <form id="review-form" class="space-y-5" novalidate>
        <!-- Overall Star Selector -->
        <div>
          <label class="block font-mono text-xs uppercase tracking-wider text-muted mb-2">Overall Rating *</label>
          <div class="flex items-center space-x-2">
            <div id="modal-star-picker" class="flex items-center space-x-1">
              <!-- 5 Interactive star buttons rendered by JS -->
            </div>
            <span id="modal-star-label" class="font-mono text-xs text-muted ml-2">Select a rating</span>
          </div>
          <p id="err-rating" class="hidden text-xs text-vermilion mt-1">Please select an overall star rating.</p>
        </div>

        <!-- Print-Specific Sub-Ratings (1-5 Pill Selectors) -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-lg bg-white border border-hairline">
          <div>
            <label class="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">Editorial Depth</label>
            <div class="flex space-x-1 sub-rating-group" data-metric="editorial"></div>
          </div>
          <div>
            <label class="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">Paper Quality</label>
            <div class="flex space-x-1 sub-rating-group" data-metric="paper"></div>
          </div>
          <div>
            <label class="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">Art Direction</label>
            <div class="flex space-x-1 sub-rating-group" data-metric="art"></div>
          </div>
        </div>

        <!-- Name & Location -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="input-name" class="block font-mono text-xs uppercase tracking-wider text-muted mb-1.5">Your Name *</label>
            <input
              id="input-name"
              type="text"
              placeholder="e.g. Clara Vance"
              class="w-full px-3.5 py-2.5 rounded-lg bg-white border border-hairline text-sm text-ink focus:outline-none focus:border-ink"
              required
            />
            <p id="err-name" class="hidden text-xs text-vermilion mt-1">Please enter your name.</p>
          </div>
          <div>
            <label for="input-location" class="block font-mono text-xs uppercase tracking-wider text-muted mb-1.5">City (Optional)</label>
            <input
              id="input-location"
              type="text"
              placeholder="e.g. Brooklyn, NY"
              class="w-full px-3.5 py-2.5 rounded-lg bg-white border border-hairline text-sm text-ink focus:outline-none focus:border-ink"
            />
          </div>
        </div>

        <!-- Review Title -->
        <div>
          <label for="input-title" class="block font-mono text-xs uppercase tracking-wider text-muted mb-1.5">Review Headline *</label>
          <input
            id="input-title"
            type="text"
            placeholder="Summarize your impression of this issue..."
            class="w-full px-3.5 py-2.5 rounded-lg bg-white border border-hairline text-sm text-ink focus:outline-none focus:border-ink"
            required
          />
          <p id="err-title" class="hidden text-xs text-vermilion mt-1">Please add a short headline.</p>
        </div>

        <!-- Review Body -->
        <div>
          <label for="input-body" class="block font-mono text-xs uppercase tracking-wider text-muted mb-1.5">Your Review *</label>
          <textarea
            id="input-body"
            rows="4"
            placeholder="Share your thoughts on the essays, photography, paper stock, or packaging..."
            class="w-full px-3.5 py-2.5 rounded-lg bg-white border border-hairline text-sm text-ink focus:outline-none focus:border-ink resize-none"
            required
          ></textarea>
          <p id="err-body" class="hidden text-xs text-vermilion mt-1">Please write at least 15 characters for your review.</p>
        </div>

        <!-- Optional Tags -->
        <div>
          <label class="block font-mono text-xs uppercase tracking-wider text-muted mb-2">Highlight Tags (Optional)</label>
          <div id="modal-tag-picker" class="flex flex-wrap gap-2">
            <!-- Rendered by JS -->
          </div>
        </div>

        <!-- Recommend Checkbox -->
        <div class="flex items-center space-x-2.5 pt-1">
          <input id="input-recommend" type="checkbox" checked class="w-4 h-4 accent-vermilion rounded cursor-pointer" />
          <label for="input-recommend" class="text-sm text-ink cursor-pointer">I recommend this issue to other readers</label>
        </div>

        <!-- Submit Actions -->
        <div class="flex items-center justify-end space-x-3 pt-4 border-t border-hairline">
          <button
            id="cancel-modal-btn"
            type="button"
            class="px-5 py-2.5 rounded-lg border border-hairline text-sm font-medium text-muted hover:text-ink hover:border-ink transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="px-6 py-2.5 rounded-lg bg-vermilion hover:bg-vermilion-dark text-white text-sm font-medium transition-colors shadow-sm"
          >
            Publish Review
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==================== TOAST NOTIFICATION ==================== -->
  <div
    id="toast"
    class="fixed bottom-5 right-5 z-50 transform translate-y-20 opacity-0 transition-all duration-300 pointer-events-none"
  >
    <div class="bg-ink text-white px-5 py-3 rounded-lg shadow-xl flex items-center space-x-3 border border-white/10">
      <span class="w-2 h-2 rounded-full bg-vermilion"></span>
      <span id="toast-message" class="text-sm font-medium">Notification</span>
    </div>
  </div>

  <!-- ==================== APPLICATION LOGIC ==================== -->
  <script>
    /**
     * AgencyReading.com — Product Review Application State & Data
     */
    const AVAILABLE_TAGS = ['Print Quality', 'Packaging & Delivery', 'Great Essays', 'Art Direction', 'Collector\'s Item'];
    const STAR_LABELS = ['', 'Disappointing', 'Fair', 'Good', 'Very Good', 'Exceptional'];

    const magazinesData = [
      {
        id: 'Excellent Place',
        shortName: 'Excellent Place Magaine',
        title: 'The Excellent Place ',
        issueNum: 'ISSUE 03',
        category: 'Design & Furniture',
        subtitle: 'An architectural exploration of quiet concrete, adaptive reuse in Kyoto, and tactile domestic spaces across Northern Europe.',
        pages: '25 pp',
        paper: '130gsm Munken Polar',
        origin: 'Los Angeles, US',
        price: 24.00,
        coverTheme: 'monograph',
        reviews: [
          {
            id: 'r-m1',
            author: 'Elena Rostova',
            location: 'Portland, OR',
            verified: true,
            date: '2026-11-18',
            rating: 5,
            subRatings: { editorial: 5, paper: 5, art: 5 },
            recommend: true,
            title: 'Unmatched Swiss-bound print quality',
            body: 'The tactile weight of the uncoated Munken Polar stock makes every architectural photograph breathe. The 28-page essay on Kyoto machiya renovations alone justifies the cover price. Arrived in a rigid AgencyReading mailer with zero corner dings.',
            tags: ['Print Quality', 'Packaging & Delivery', 'Great Essays'],
            helpful: 19,
            upvoted: false
          },
          {
            id: 'r-m2',
            author: 'Marcus Chen',
            location: 'San Francisco, CA',
            verified: true,
            date: '2026-11-10',
            rating: 5,
            subRatings: { editorial: 5, paper: 5, art: 5 },
            recommend: true,
            title: 'A true collector’s object for design studios',
            body: 'We keep Monograph on our studio table and Issue 14 is easily their strongest art direction to date. Generous whitespace, razor-sharp typography, and zero intrusive full-page ads.',
            tags: ['Art Direction', 'Collector\'s Item'],
            helpful: 14,
            upvoted: false
          },
          {
            id: 'r-m3',
            author: 'Hannah Lindqvist',
            location: 'Chicago, IL',
            verified: true,
            date: '2026-10-29',
            rating: 4,
            subRatings: { editorial: 4, paper: 5, art: 5 },
            recommend: true,
            title: 'Gorgeous layouts, slightly dense interviews',
            body: 'Visually this is a 10/10 publication. A couple of the translated interviews felt a bit academic, but the photography and floorplan gatefolds are extraordinary. Packaging was spotless.',
            tags: ['Print Quality', 'Packaging & Delivery'],
            helpful: 8,
            upvoted: false
          },
          {
            id: 'r-m4',
            author: 'Devon Brooks',
            location: 'Austin, TX',
            verified: false,
            date: '2026-10-14',
            rating: 5,
            subRatings: { editorial: 5, paper: 4, art: 5 },
            recommend: true,
            title: 'Slow reading at its absolute finest',
            body: 'Put my phone in another room and read this cover-to-cover over a Sunday morning. The color reproduction on the concrete textures is subtle and museum-grade.',
            tags: ['Great Essays', 'Art Direction'],
            helpful: 6,
            upvoted: false
          }
        ]
      },
      {
        id: 'terror',
        shortName: '',
        title: 'TERROIR Vol. 08',
        issueNum: 'VOL. 08 — HARVEST EDITION',
        category: 'Food & Culture',
        subtitle: 'Field notes on wild fermentation, heirloom grain revival in Oaxaca, and the quiet resilience of coastal salt harvesters.',
        pages: '164 pp',
        paper: '120gsm Recycled Offset',
        origin: 'Copenhagen, DK',
        price: 22.00,
        coverTheme: 'terroir',
        reviews: [
          {
            id: 'r-t1',
            author: 'Sofia Morales',
            location: 'Los Angeles, CA',
            verified: true,
            date: '2026-11-22',
            rating: 5,
            subRatings: { editorial: 5, paper: 5, art: 5 },
            recommend: true,
            title: 'Deeply reported food journalism, not just recipes',
            body: 'Terroir treats food as anthropology. The long-form piece on Oaxacan heirloom corn farmers brought me to tears, and the earthy matte paper stock feels warm in the hands.',
            tags: ['Great Essays', 'Print Quality'],
            helpful: 23,
            upvoted: false
          },
          {
            id: 'r-t2',
            author: 'Julian Park',
            location: 'New York, NY',
            verified: true,
            date: '2026-11-05',
            rating: 4,
            subRatings: { editorial: 5, paper: 4, art: 4 },
            recommend: true,
            title: 'Wonderful writing, arrived fast',
            body: 'AgencyReading shipped this out the same afternoon I ordered. The editorial depth is top-tier—though I wish the spine lay slightly flatter when reading at the kitchen table.',
            tags: ['Packaging & Delivery', 'Great Essays'],
            helpful: 11,
            upvoted: false
          },
          {
            id: 'r-t3',
            author: 'Amara Okafor',
            location: 'Seattle, WA',
            verified: true,
            date: '2026-10-19',
            rating: 5,
            subRatings: { editorial: 5, paper: 5, art: 5 },
            recommend: true,
            title: 'Photography that makes you hungry',
            body: 'The natural-light 35mm film photography throughout Volume 08 is stunning. Every spread feels intentional and unhurried.',
            tags: ['Art Direction', 'Print Quality'],
            helpful: 9,
            upvoted: false
          },
          {
            id: 'r-t4',
            author: 'Liam O’Connor',
            location: 'Boston, MA',
            verified: false,
            date: '2026-10-02',
            rating: 3,
            subRatings: { editorial: 4, paper: 3, art: 4 },
            recommend: false,
            title: 'Great essays, expected a few more recipes',
            body: 'If you are looking for a cookbook-style magazine, this is much more literary. Still beautifully printed, just not quite what I expected.',
            tags: ['Great Essays'],
            helpful: 4,
            upvoted: false
          }
        ]
      },
      {
        id: 'signal-05',
        shortName: 'SIGNAL Issue 05',
        title: 'SIGNAL Issue 05',
        issueNum: 'ISSUE 05 — THE HARDWARE ISSUE',
        category: 'Tech & Future',
        subtitle: 'Critical essays on open-source silicon, calm computing interfaces, and the physical infrastructure powering the modern internet.',
        pages: '148 pp',
        paper: '115gsm Silk Matte',
        origin: 'London, UK',
        price: 26.00,
        coverTheme: 'signal',
        reviews: [
          {
            id: 'r-s1',
            author: 'Nikhil Rao',
            location: 'San Jose, CA',
            verified: true,
            date: '2026-11-25',
            rating: 5,
            subRatings: { editorial: 5, paper: 5, art: 5 },
            recommend: true,
            title: 'The antidote to shallow tech blogs',
            body: 'Finally a technology publication that respects the reader’s intelligence. The diagrams of subsea fiber-optic cables printed on fold-out vellum sheets are jaw-dropping.',
            tags: ['Great Essays', 'Print Quality', 'Collector\'s Item'],
            helpful: 31,
            upvoted: false
          },
          {
            id: 'r-s2',
            author: 'Tessa Van Der Berg',
            location: 'Denver, CO',
            verified: true,
            date: '2026-11-12',
            rating: 5,
            subRatings: { editorial: 5, paper: 4, art: 5 },
            recommend: true,
            title: 'Bold Swiss-grid typography',
            body: 'As a product designer, the monospace data tables and restrained two-color risograph inserts are pure inspiration. Delivered in mint condition.',
            tags: ['Art Direction', 'Packaging & Delivery'],
            helpful: 15,
            upvoted: false
          },
          {
            id: 'r-s3',
            author: 'Owen Gallagher',
            location: 'Minneapolis, MN',
            verified: true,
            date: '2026-10-27',
            rating: 4,
            subRatings: { editorial: 5, paper: 4, art: 4 },
            recommend: true,
            title: 'Dense, rewarding weekend read',
            body: 'Every article feels like it was researched for six months. Pricey for 148 pages, but completely ad-free and worth supporting independent print.',
            tags: ['Great Essays'],
            helpful: 7,
            upvoted: false
          },
          {
            id: 'r-s4',
            author: 'Chloe Bennett',
            location: 'New Orleans, LA',
            verified: true,
            date: '2026-10-11',
            rating: 5,
            subRatings: { editorial: 5, paper: 5, art: 5 },
            recommend: true,
            title: 'Spotless packaging from AgencyReading',
            body: 'Ordered three issues and Signal #05 arrived wrapped in kraft paper inside a double-walled mailer. Zero bent corners.',
            tags: ['Packaging & Delivery', 'Print Quality'],
            helpful: 5,
            upvoted: false
          }
        ]
      }
    ];

    // Application UI State
    const state = {
      activeMagId: magazinesData[0].id,
      cartCount: 0,
      searchQuery: '',
      activeFilter: 'all', // 'all', 'verified', or tag name
      starFilter: null,    // null or 1..5
      sortBy: 'recent',    // 'recent', 'helpful', 'highest', 'lowest'
      modalRating: 0,
      modalSubRatings: { editorial: 5, paper: 5, art: 5 },
      modalTags: new Set()
    };

    // ==================== HELPER FUNCTIONS ====================

    function getActiveMag() {
      return magazinesData.find(m => m.id === state.activeMagId);
    }

    function renderStarsSVG(rating, sizeClass = 'w-4 h-4') {
      const fullStars = Math.round(rating);
      let html = '';
      for (let i = 1; i <= 5; i++) {
        const filled = i <= fullStars;
        html += `
          <svg class="${sizeClass} ${filled ? 'text-vermilion fill-vermilion' : 'text-hairline fill-hairline'}" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        `;
      }
      return html;
    }

    function formatDate(dateStr) {
      const date = new Date(dateStr + 'T12:00:00');
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    function escapeHTML(str) {
      return str.replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      })[m]);
    }

    let toastTimer = null;
    function showToast(message) {
      const toast = document.getElementById('toast');
      const msgEl = document.getElementById('toast-message');
      msgEl.textContent = message;
      toast.classList.remove('translate-y-20', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        toast.classList.remove('translate-y-0', 'opacity-100');
      }, 3000);
    }

    // ==================== COVER ART GENERATOR (PURE CSS/SVG) ====================

    function renderMagazineCover(mag) {
      const container = document.getElementById('magazine-cover-container');
      let coverHTML = '';

      if (mag.coverTheme === 'monograph') {
        coverHTML = `
          <div class="w-full h-full bg-[#ECE7DF] p-6 flex flex-col justify-between relative text-ink">
            <div class="absolute inset-0 mag-spine pointer-events-none"></div>
            <div class="flex justify-between items-start border-b border-ink/20 pb-3">
              <span class="font-mono text-[10px] tracking-widest uppercase">No. 14 / Autumn</span>
              <span class="font-mono text-[10px] tracking-widest uppercase">Zurich</span>
            </div>
            <div class="my-auto py-4">
              <h3 class="font-serif text-4xl font-bold tracking-tight leading-none mb-4">MONO<br/>GRAPH</h3>
              <!-- Minimalist Architectural SVG -->
              <svg viewBox="0 0 240 160" class="w-full h-auto border border-ink/15 bg-[#FAF8F5]">
                <rect x="20" y="30" width="90" height="130" fill="#141414" />
                <rect x="110" y="65" width="75" height="95" fill="#C84B31" />
                <circle cx="185" cy="42" r="22" fill="none" stroke="#141414" stroke-width="1.5" />
                <line x1="0" y1="115" x2="240" y2="115" stroke="#FAF8F5" stroke-width="1.5" />
                <rect x="40" y="55" width="18" height="32" fill="#FAF8F5" />
                <rect x="72" y="55" width="18" height="32" fill="#FAF8F5" />
              </svg>
            </div>
            <div class="flex justify-between items-end pt-3 border-t border-ink/20">
              <span class="font-sans text-[11px] font-medium uppercase tracking-wider">Quiet Concrete &amp; Kyoto</span>
              <span class="font-mono text-xs font-semibold">$24</span>
            </div>
          </div>
        `;
      } else if (mag.coverTheme === 'terroir') {
        coverHTML = `
          <div class="w-full h-full bg-[#243028] p-6 flex flex-col justify-between relative text-[#FAF8F5]">
            <div class="absolute inset-0 mag-spine pointer-events-none"></div>
            <div class="flex justify-between items-center border-b border-white/20 pb-3">
              <span class="font-mono text-[10px] tracking-widest uppercase text-[#E6B89C]">Vol. 08</span>
              <span class="font-mono text-[10px] tracking-widest uppercase text-white/70">Food &amp; Culture</span>
            </div>
            <div class="my-auto text-center py-4">
              <h3 class="font-serif italic text-5xl font-normal tracking-wide mb-5 text-[#FAF8F5]">Terroir</h3>
              <!-- Botanical / Harvest SVG -->
              <svg viewBox="0 0 220 150" class="w-4/5 mx-auto">
                <circle cx="110" cy="75" r="58" fill="#C84B31" opacity="0.9" />
                <circle cx="110" cy="75" r="44" fill="none" stroke="#FAF8F5" stroke-width="1" stroke-dasharray="3 3" />
                <path d="M110 25 C128 55, 128 95, 110 125 C92 95, 92 55, 110 25 Z" fill="#FAF8F5" opacity="0.92" />
                <line x1="110" y1="20" x2="110" y2="132" stroke="#243028" stroke-width="1.5" />
              </svg>
            </div>
            <div class="flex justify-between items-end pt-3 border-t border-white/20">
              <span class="font-sans text-[11px] tracking-wider text-white/80">WILD FERMENTATION &amp; GRAIN</span>
              <span class="font-mono text-xs text-[#E6B89C]">$22</span>
            </div>
          </div>
        `;
      } else {
        coverHTML = `
          <div class="w-full h-full bg-[#141414] p-6 flex flex-col justify-between relative text-[#FAF8F5]">
            <div class="absolute inset-0 mag-spine pointer-events-none"></div>
            <div class="flex justify-between items-center border-b border-white/15 pb-3">
              <span class="font-mono text-[10px] tracking-widest uppercase text-vermilion">ISSUE_05</span>
              <span class="font-mono text-[10px] tracking-widest uppercase text-white/60">LONDON / PRINT</span>
            </div>
            <div class="my-auto py-4">
              <h3 class="font-mono text-4xl font-bold tracking-tighter mb-4">SIGNAL<span class="text-vermilion">.</span></h3>
              <!-- Technical Grid / Waveform SVG -->
              <svg viewBox="0 0 240 150" class="w-full h-auto border border-white/15 bg-[#1C1C1C]">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
                  </pattern>
                </defs>
                <rect width="240" height="150" fill="url(#grid)" />
                <path d="M 0 95 Q 30 35, 60 85 T 120 75 T 180 55 T 240 90" fill="none" stroke="#C84B31" stroke-width="2.5" />
                <path d="M 0 110 Q 40 60, 80 100 T 160 85 T 240 105" fill="none" stroke="#FAF8F5" stroke-width="1" opacity="0.5" />
                <circle cx="120" cy="75" r="4" fill="#FAF8F5" />
                <circle cx="180" cy="55" r="4" fill="#C84B31" />
              </svg>
            </div>
            <div class="flex justify-between items-end pt-3 border-t border-white/15">
              <span class="font-mono text-[10px] uppercase tracking-wider text-white/75">OPEN SILICON &amp; CALM TECH</span>
              <span class="font-mono text-xs text-vermilion">$26</span>
            </div>
          </div>
        `;
      }

      container.innerHTML = coverHTML;
    }

    // ==================== STATS CALCULATION ====================

    function calculateStats(reviews) {
      const total = reviews.length;
      if (total === 0) {
        return {
          avg: 0,
          total: 0,
          recommendPct: 0,
          counts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
          sub: { editorial: 0, paper: 0, art: 0 }
        };
      }

      const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
      let sum = 0;
      let recCount = 0;
      let sumEd = 0, sumPaper = 0, sumArt = 0;

      reviews.forEach(r => {
        sum += r.rating;
        counts[r.rating] = (counts[r.rating] || 0) + 1;
        if (r.recommend) recCount++;
        sumEd += r.subRatings.editorial;
        sumPaper += r.subRatings.paper;
        sumArt += r.subRatings.art;
      });

      return {
        avg: sum / total,
        total,
        recommendPct: Math.round((recCount / total) * 100),
        counts,
        sub: {
          editorial: sumEd / total,
          paper: sumPaper / total,
          art: sumArt / total
        }
      };
    }

    // ==================== RENDER FUNCTIONS ====================

    function renderTabs() {
      const container = document.getElementById('magazine-tabs');
      container.innerHTML = magazinesData.map(mag => {
        const isActive = mag.id === state.activeMagId;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            data-mag-id="${mag.id}"
            class="mag-tab-btn px-4 py-2 rounded-lg font-mono text-xs tracking-wider uppercase transition-all border ${
              isActive
                ? 'bg-ink text-white border-ink shadow-xs'
                : 'bg-white text-muted border-hairline hover:border-ink hover:text-ink'
            }"
          >
            ${mag.shortName}
          </button>
        `;
      }).join('');

      container.querySelectorAll('.mag-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeMagId = btn.dataset.magId;
          state.starFilter = null;
          state.activeFilter = 'all';
          state.searchQuery = '';
          document.getElementById('review-search').value = '';
          updateFilterPillStyles();
          renderAll();
        });
      });
    }

    function renderHeroAndOverview() {
      const mag = getActiveMag();
      const stats = calculateStats(mag.reviews);

      // Cover Art
      renderMagazineCover(mag);

      // Hero Text & Meta
      document.getElementById('hero-category').textContent = mag.category;
      document.getElementById('hero-issue-num').textContent = mag.issueNum;
      document.getElementById('hero-title').textContent = mag.title;
      document.getElementById('hero-subtitle').textContent = mag.subtitle;
      document.getElementById('meta-pages').textContent = mag.pages;
      document.getElementById('meta-paper').textContent = mag.paper;
      document.getElementById('meta-origin').textContent = mag.origin;
      document.getElementById('meta-price').textContent = `$${mag.price.toFixed(2)}`;
      document.getElementById('btn-price').textContent = `— $${mag.price.toFixed(2)}`;

      // Hero Quick Rating
      document.getElementById('hero-stars').innerHTML = renderStarsSVG(stats.avg, 'w-4 h-4');
      document.getElementById('hero-rating-score').textContent = stats.avg.toFixed(1);
      document.getElementById('hero-review-count').textContent = `${stats.total} Reader ${stats.total === 1 ? 'Review' : 'Reviews'}`;
      document.getElementById('hero-recommend-badge').textContent = `${stats.recommendPct}% Recommend`;

      // Overview Score
      document.getElementById('overview-score').textContent = stats.avg.toFixed(1);
      document.getElementById('overview-stars').innerHTML = renderStarsSVG(stats.avg, 'w-5 h-5');
      document.getElementById('overview-total-text').textContent = `Based on ${stats.total} reader ${stats.total === 1 ? 'review' : 'reviews'}`;
      document.getElementById('overview-recommend-pct').textContent = `${stats.recommendPct}%`;

      // Interactive 5-Star Distribution Bars
      const distContainer = document.getElementById('star-distribution');
      distContainer.innerHTML = [5, 4, 3, 2, 1].map(star => {
        const count = stats.counts[star] || 0;
        const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
        const isSelected = state.starFilter === star;
        return `
          <button
            type="button"
            data-star="${star}"
            class="star-bar-btn w-full flex items-center space-x-3 group py-1 px-2 -mx-2 rounded-md transition-colors ${
              isSelected ? 'bg-vermilion-light ring-1 ring-vermilion/30' : 'hover:bg-paper'
            }"
          >
            <span class="font-mono text-xs w-8 text-left ${isSelected ? 'text-vermilion font-semibold' : 'text-ink'}">${star} ★</span>
            <div class="flex-1 h-2 bg-paper rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-500 ${isSelected ? 'bg-vermilion' : 'bg-ink group-hover:bg-vermilion'}" style="width: ${pct}%"></div>
            </div>
            <span class="font-mono text-xs text-muted w-7 text-right">${count}</span>
          </button>
        `;
      }).join('');

      distContainer.querySelectorAll('.star-bar-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const star = parseInt(btn.dataset.star, 10);
          state.starFilter = state.starFilter === star ? null : star;
          renderHeroAndOverview();
          renderReviewsFeed();
        });
      });

      // Print-Specific Sub-Rating Meters
      const subMetrics = [
        { label: 'Editorial Depth', value: stats.sub.editorial },
        { label: 'Print & Paper Quality', value: stats.sub.paper },
        { label: 'Art Direction & Layout', value: stats.sub.art }
      ];

      document.getElementById('sub-ratings-container').innerHTML = subMetrics.map(m => {
        const pct = (m.value / 5) * 100;
        return `
          <div>
            <div class="flex items-center justify-between text-xs mb-1.5">
              <span class="font-medium text-ink">${m.label}</span>
              <span class="font-mono text-muted">${m.value.toFixed(1)} / 5.0</span>
            </div>
            <div class="w-full h-1.5 bg-paper rounded-full overflow-hidden">
              <div class="h-full bg-vermilion rounded-full transition-all duration-500" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderReviewsFeed() {
      const mag = getActiveMag();
      let filtered = [...mag.reviews];

      // 1. Star Filter
      const banner = document.getElementById('active-filter-banner');
      if (state.starFilter !== null) {
        filtered = filtered.filter(r => r.rating === state.starFilter);
        banner.classList.remove('hidden');
        document.getElementById('active-filter-text').textContent = `Showing ${state.starFilter}-star reviews only`;
      } else {
        banner.classList.add('hidden');
      }

      // 2. Quick Pill Filter
      if (state.activeFilter === 'verified') {
        filtered = filtered.filter(r => r.verified);
      } else if (state.activeFilter !== 'all') {
        filtered = filtered.filter(r => r.tags.includes(state.activeFilter));
      }

      // 3. Keyword Search
      if (state.searchQuery.trim() !== '') {
        const q = state.searchQuery.toLowerCase().trim();
        filtered = filtered.filter(r =>
          r.title.toLowerCase().includes(q) ||
          r.body.toLowerCase().includes(q) ||
          r.author.toLowerCase().includes(q) ||
          r.tags.some(t => t.toLowerCase().includes(q))
        );
      }

      // 4. Sorting
      if (state.sortBy === 'recent') {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
      } else if (state.sortBy === 'helpful') {
        filtered.sort((a, b) => b.helpful - a.helpful);
      } else if (state.sortBy === 'highest') {
        filtered.sort((a, b) => b.rating - a.rating);
      } else if (state.sortBy === 'lowest') {
        filtered.sort((a, b) => a.rating - b.rating);
      }

      // Update count label
      document.getElementById('showing-count').textContent = `Showing ${filtered.length} of ${mag.reviews.length} reviews`;

      const feed = document.getElementById('reviews-feed');

      if (filtered.length === 0) {
        feed.innerHTML = `
          <div class="bg-white border border-hairline rounded-xl p-10 text-center">
            <p class="font-serif text-xl text-ink mb-2">No matching reviews found</p>
            <p class="text-sm text-muted mb-5">Try adjusting your search keywords or clearing active filters.</p>
            <button id="reset-all-filters-btn" type="button" class="px-4 py-2 rounded-lg border border-ink text-xs font-medium text-ink hover:bg-paper transition-colors">
              Reset All Filters
            </button>
          </div>
        `;
        document.getElementById('reset-all-filters-btn').addEventListener('click', () => {
          state.starFilter = null;
          state.activeFilter = 'all';
          state.searchQuery = '';
          document.getElementById('review-search').value = '';
          updateFilterPillStyles();
          renderHeroAndOverview();
          renderReviewsFeed();
        });
        return;
      }

      feed.innerHTML = filtered.map(r => `
        <article class="bg-white border border-hairline rounded-xl p-6 sm:p-7 transition-shadow hover:shadow-sm">
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
            <div>
              <div class="flex items-center space-x-2 mb-1.5">
                <div class="flex items-center">${renderStarsSVG(r.rating, 'w-4 h-4')}</div>
                <span class="font-mono text-xs text-muted">${r.rating}.0</span>
              </div>
              <h3 class="font-serif text-xl font-semibold text-ink">${escapeHTML(r.title)}</h3>
            </div>
            <time class="font-mono text-xs text-muted shrink-0">${formatDate(r.date)}</time>
          </div>

          <!-- Reviewer Meta -->
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted mb-4">
            <span class="font-medium text-ink">${escapeHTML(r.author)}</span>
            ${r.location ? `<span>&bull; ${escapeHTML(r.location)}</span>` : ''}
            ${r.verified ? `
              <span class="inline-flex items-center space-x-1 font-mono text-[11px] text-vermilion bg-vermilion-light px-2 py-0.5 rounded-full">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                <span>Verified Buyer</span>
              </span>
            ` : ''}
          </div>

          <!-- Review Body -->
          <p class="text-sm sm:text-[15px] text-ink/90 leading-relaxed mb-5">
            ${escapeHTML(r.body)}
          </p>

          <!-- Footer: Tags & Helpful Button -->
          <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-hairline">
            <div class="flex flex-wrap gap-1.5">
              ${r.tags.map(tag => `
                <span class="font-mono text-[11px] px-2.5 py-1 rounded bg-paper text-muted border border-hairline">
                  ${escapeHTML(tag)}
                </span>
              `).join('')}
            </div>

            <button
              type="button"
              data-review-id="${r.id}"
              class="helpful-btn inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                r.upvoted
                  ? 'bg-ink text-white border-ink'
                  : 'bg-newsprint text-muted border-hairline hover:border-ink hover:text-ink'
              }"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              <span>Helpful (${r.helpful})</span>
            </button>
          </div>
        </article>
      `).join('');

      // Attach Helpful button listeners
      feed.querySelectorAll('.helpful-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const rev = mag.reviews.find(r => r.id === btn.dataset.reviewId);
          if (!rev) return;
          rev.upvoted = !rev.upvoted;
          rev.helpful += rev.upvoted ? 1 : -1;
          renderReviewsFeed();
        });
      });
    }

    function updateFilterPillStyles() {
      document.querySelectorAll('.filter-pill').forEach(pill => {
        const isActive = pill.dataset.filter === state.activeFilter;
        pill.className = `filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
          isActive
            ? 'bg-ink text-white border-ink'
            : 'bg-white text-muted border-hairline hover:border-ink hover:text-ink'
        }`;
      });
    }

    function renderAll() {
      renderTabs();
      renderHeroAndOverview();
      renderReviewsFeed();
    }

    // ==================== MODAL LOGIC ====================

    function openModal() {
      const mag = getActiveMag();
      document.getElementById('modal-title').textContent = `Reviewing ${mag.title}`;

      // Reset form state
      state.modalRating = 0;
      state.modalSubRatings = { editorial: 5, paper: 5, art: 5 };
      state.modalTags.clear();
      document.getElementById('review-form').reset();
      document.querySelectorAll('[id^="err-"]').forEach(el => el.classList.add('hidden'));

      renderModalStars(0);
      renderModalSubRatings();
      renderModalTags();

      const modal = document.getElementById('review-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.classList.add('overflow-hidden');
    }

    function closeModal() {
      const modal = document.getElementById('review-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    }

    function renderModalStars(hoverVal = 0) {
      const displayVal = hoverVal || state.modalRating;
      const container = document.getElementById('modal-star-picker');
      container.innerHTML = [1, 2, 3, 4, 5].map(n => `
        <button type="button" data-val="${n}" class="modal-star-btn p-1 focus:outline-none transition-transform hover:scale-110">
          <svg class="w-7 h-7 ${n <= displayVal ? 'text-vermilion fill-vermilion' : 'text-hairline fill-hairline'}" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      `).join('');

      document.getElementById('modal-star-label').textContent = displayVal ? `${displayVal}/5 — ${STAR_LABELS[displayVal]}` : 'Select a rating';

      container.querySelectorAll('.modal-star-btn').forEach(btn => {
        const val = parseInt(btn.dataset.val, 10);
        btn.addEventListener('mouseenter', () => renderModalStars(val));
        btn.addEventListener('mouseleave', () => renderModalStars(0));
        btn.addEventListener('click', () => {
          state.modalRating = val;
          document.getElementById('err-rating').classList.add('hidden');
          renderModalStars(0);
        });
      });
    }

    function renderModalSubRatings() {
      document.querySelectorAll('.sub-rating-group').forEach(group => {
        const metric = group.dataset.metric;
        const current = state.modalSubRatings[metric];
        group.innerHTML = [1, 2, 3, 4, 5].map(n => `
          <button
            type="button"
            data-val="${n}"
            class="flex-1 py-1 rounded font-mono text-xs border transition-colors ${
              n === current
                ? 'bg-ink text-white border-ink'
                : 'bg-newsprint text-muted border-hairline hover:border-ink'
            }"
          >
            ${n}
          </button>
        `).join('');

        group.querySelectorAll('button').forEach(btn => {
          btn.addEventListener('click', () => {
            state.modalSubRatings[metric] = parseInt(btn.dataset.val, 10);
            renderModalSubRatings();
          });
        });
      });
    }

    function renderModalTags() {
      const container = document.getElementById('modal-tag-picker');
      container.innerHTML = AVAILABLE_TAGS.map(tag => {
        const active = state.modalTags.has(tag);
        return `
          <button
            type="button"
            data-tag="${tag}"
            class="px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              active
                ? 'bg-vermilion text-white border-vermilion'
                : 'bg-white text-muted border-hairline hover:border-ink hover:text-ink'
            }"
          >
            ${tag}
          </button>
        `;
      }).join('');

      container.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          const tag = btn.dataset.tag;
          if (state.modalTags.has(tag)) state.modalTags.delete(tag);
          else state.modalTags.add(tag);
          renderModalTags();
        });
      });
    }

    // ==================== EVENT LISTENERS ====================

    function initEvents() {
      // Add to Bag
      document.getElementById('add-to-bag-btn').addEventListener('click', () => {
        const mag = getActiveMag();
        state.cartCount++;
        document.getElementById('cart-count').textContent = state.cartCount;
        showToast(`Added ${mag.shortName} to your reading bag`);
      });

      document.getElementById('cart-btn').addEventListener('click', () => {
        showToast(state.cartCount === 0
          ? 'Your reading bag is currently empty'
          : `You have ${state.cartCount} ${state.cartCount === 1 ? 'issue' : 'issues'} in your reading bag`
        );
      });

      // Open & Close Modal
      document.getElementById('hero-write-review-btn').addEventListener('click', openModal);
      document.getElementById('overview-write-review-btn').addEventListener('click', openModal);
      document.getElementById('close-modal-btn').addEventListener('click', closeModal);
      document.getElementById('cancel-modal-btn').addEventListener('click', closeModal);

      document.getElementById('review-modal').addEventListener('click', (e) => {
        if (e.target.id === 'review-modal') closeModal();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
      });

      // Filter Pills
      document.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          state.activeFilter = pill.dataset.filter;
          updateFilterPillStyles();
          renderReviewsFeed();
        });
      });

      // Clear Star Filter
      document.getElementById('clear-star-filter-btn').addEventListener('click', () => {
        state.starFilter = null;
        renderHeroAndOverview();
        renderReviewsFeed();
      });

      // Search Input
      document.getElementById('review-search').addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderReviewsFeed();
      });

      // Sort Dropdown
      document.getElementById('review-sort').addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderReviewsFeed();
      });

      // Review Form Submission
      document.getElementById('review-form').addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('input-name').value.trim();
        const location = document.getElementById('input-location').value.trim();
        const title = document.getElementById('input-title').value.trim();
        const body = document.getElementById('input-body').value.trim();
        const recommend = document.getElementById('input-recommend').checked;

        let valid = true;
        if (state.modalRating === 0) {
          document.getElementById('err-rating').classList.remove('hidden');
          valid = false;
        }
        if (!name) {
          document.getElementById('err-name').classList.remove('hidden');
          valid = false;
        } else {
          document.getElementById('err-name').classList.add('hidden');
        }
        if (!title) {
          document.getElementById('err-title').classList.remove('hidden');
          valid = false;
        } else {
          document.getElementById('err-title').classList.add('hidden');
        }
        if (body.length < 15) {
          document.getElementById('err-body').classList.remove('hidden');
          valid = false;
        } else {
          document.getElementById('err-body').classList.add('hidden');
        }

        if (!valid) return;

        const mag = getActiveMag();
        const today = new Date().toISOString().split('T')[0];

        const newReview = {
          id: 'r-' + Date.now(),
          author: name,
          location: location || 'Reader',
          verified: true,
          date: today,
          rating: state.modalRating,
          subRatings: { ...state.modalSubRatings },
          recommend,
          title,
          body,
          tags: Array.from(state.modalTags),
          helpful: 0,
          upvoted: false
        };

        // Prepend new review & reset star filter so user sees it immediately
        mag.reviews.unshift(newReview);
        state.starFilter = null;
        state.activeFilter = 'all';
        updateFilterPillStyles();

        closeModal();
        renderAll();
        showToast('Thank you! Your review has been published.');
      });
    }

    // Boot Application
    window.addEventListener('DOMContentLoaded', () => {
      initEvents();
      renderAll();
    });
  </script>
</body>
</html>

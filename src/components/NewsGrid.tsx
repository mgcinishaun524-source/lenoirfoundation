import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useDragControls, type PanInfo } from 'motion/react';
import { X, Clock } from 'lucide-react';
import { newsPosts, type NewsCategory, type NewsPost } from '../data/newsPosts';
import { photos } from '../data/photos';

const FILTERS: (NewsCategory | 'All')[] = ['All', 'Field story', 'Press', 'Project update', 'Opinion'];
const FILTER_LABEL: Record<NewsCategory | 'All', string> = {
  All: 'All',
  'Field story': 'Field stories',
  Press: 'Press',
  'Project update': 'Project updates',
  Opinion: 'Opinion',
};

const badge = (c: NewsCategory) =>
  c === 'Project update' ? 'bg-terracotta/10 text-terracotta-deep'
  : c === 'Press' ? 'bg-gold-pale/50 text-brown'
  : c === 'Field story' ? 'bg-brown/10 text-brown-mid'
  : 'bg-cream-deep text-brown-soft';

// Turns bare URLs into links
function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return (
    <>
      {parts.map((p, i) =>
        /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="text-terracotta underline underline-offset-2 break-all">
            {p.replace(/^https?:\/\/(www\.)?/, '').replace(/\?.*$/, '')}
          </a>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        ),
      )}
    </>
  );
}

function PostBody({ content }: { content: string }) {
  const blocks = content.split('\n\n');
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: string) => {
    if (list.length) {
      out.push(
        <ul key={key} className="list-disc pl-6 space-y-2">
          {list.map((li, i) => <li key={i}><Linkify text={li} /></li>)}
        </ul>,
      );
      list = [];
    }
  };
  blocks.forEach((b, i) => {
    if (b.startsWith('- ')) { list.push(b.slice(2)); return; }
    flush('ul' + i);
    if (b.startsWith('## ')) out.push(<h3 key={i} className="font-display text-2xl text-brown pt-2">{b.slice(3)}</h3>);
    else out.push(<p key={i}><Linkify text={b} /></p>);
  });
  flush('ul-end');
  return <div className="space-y-5 text-brown-mid text-base sm:text-lg leading-relaxed">{out}</div>;
}

const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (img.src !== photos.libraryCrowd) img.src = photos.libraryCrowd;
};

// Apple's momentum projection: where a flick would come to rest
const project = (velocity: number, decelerationRate = 0.998) =>
  ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);

const SPRING = { type: 'spring', bounce: 0, duration: 0.4 } as const;

function StorySheet({ post, onClose }: { post: NewsPost; onClose: () => void }) {
  const drag = useDragControls();

  // Swipe down to close: close if the flick would carry the sheet past a third of the screen
  const onDragEnd = (_: unknown, info: PanInfo) => {
    const rest = info.offset.y + project(info.velocity.y);
    if (rest > window.innerHeight / 3) onClose();
  };

  return (
    <motion.div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-6">
      <motion.div
        className="absolute inset-0 bg-brown/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={SPRING}
        onClick={onClose}
      />
      <motion.article
        role="dialog"
        aria-modal="true"
        aria-labelledby="news-post-title"
        drag="y"
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.05, bottom: 0.9 }}
        onDragEnd={onDragEnd}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={SPRING}
        className="relative bg-cream w-full max-w-3xl max-h-[92svh] sm:max-h-[90svh] overflow-y-auto overscroll-contain rounded-t-[1.75rem] sm:rounded-[2rem] shadow-2xl"
      >
        {/* Grabber: drag the sheet down to dismiss (phones) */}
        <div
          onPointerDown={(e) => drag.start(e)}
          className="sm:hidden sticky top-0 z-20 flex justify-center pt-3 pb-2 bg-cream/90 backdrop-blur touch-none cursor-grab"
          aria-hidden="true"
        >
          <span className="block w-10 h-1.5 rounded-full bg-brown/25" />
        </div>
        <button
          onClick={onClose}
          aria-label="Close story"
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-cream/90 text-brown flex items-center justify-center hover:bg-cream-deep cursor-pointer"
        >
          <X size={18} aria-hidden="true" />
        </button>
        <motion.div layoutId={`story-image-${post.id}`} className="overflow-hidden bg-brown">
          <img src={post.image} alt="" onError={onImgError} className="w-full aspect-[16/9] object-cover" referrerPolicy="no-referrer" />
        </motion.div>
        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-brown-soft">
            <span className={`px-3 py-1 font-semibold rounded-lg ${badge(post.category)}`}>{post.category}</span>
            <span>{post.date}</span>
            <span className="inline-flex items-center gap-1"><Clock size={12} aria-hidden="true" />{post.readTime}</span>
          </div>
          <h2 id="news-post-title" className="mt-5 text-3xl sm:text-4xl text-brown leading-tight">{post.title}</h2>
          <p className="mt-3 text-sm text-brown-mid">By <span className="font-semibold text-brown">{post.author}</span></p>
          <div className="h-px bg-brown/10 my-8" />
          <PostBody content={post.content} />
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function NewsGrid() {
  const [filter, setFilter] = useState<NewsCategory | 'All'>('All');
  const [selected, setSelectedState] = useState<NewsPost | null>(() => {
    const id = new URLSearchParams(window.location.search).get('story');
    return newsPosts.find((p) => p.id === id) ?? null;
  });

  // Each open story gets its own shareable address
  const setSelected = (post: NewsPost | null) => {
    setSelectedState(post);
    const url = post ? `/news?story=${encodeURIComponent(post.id)}` : '/news';
    window.history.replaceState({ page: 'news' }, '', url);
  };

  const posts = useMemo(
    () => (filter === 'All' ? newsPosts : newsPosts.filter((p) => p.category === filter)),
    [filter],
  );

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section className="py-16 sm:py-20 bg-cream-deep min-h-svh">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter stories">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                filter === f ? 'bg-brown text-cream' : 'bg-cream text-brown-mid hover:text-brown border border-brown/10'
              }`}
            >
              {FILTER_LABEL[f]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.button
              key={post.id}
              type="button"
              onClick={() => setSelected(post)}
              className="text-left bg-cream rounded-[1.75rem] border border-brown/10 hover:shadow-lg transition-shadow duration-300 flex flex-col h-full cursor-pointer group overflow-hidden"
            >
              <motion.div layoutId={`story-image-${post.id}`} className="relative aspect-[16/10] overflow-hidden bg-brown">
                <img
                  src={post.image}
                  alt=""
                  onError={onImgError}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </motion.div>
              <div className="p-6 sm:p-7 flex flex-col flex-grow">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-lg ${badge(post.category)}`}>{post.category}</span>
                  <span className="text-xs text-brown-soft">{post.date}</span>
                </div>
                <h3 className="mt-4 font-display text-xl text-brown leading-snug group-hover:text-terracotta transition-colors">
                  {post.title}
                </h3>
                <p className="mt-3 text-brown-soft text-sm leading-relaxed flex-grow line-clamp-3">{post.excerpt}</p>
                <div className="h-px bg-brown/10 my-5" />
                <p className="text-xs text-brown-mid">
                  <span className="font-semibold text-brown">{post.author}</span>
                  <span className="text-brown-soft">, {post.readTime}</span>
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <StorySheet post={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}

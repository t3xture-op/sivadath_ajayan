import React, { useState, useEffect } from 'react';
import { ExternalLink, BookOpen, Calendar, Rss } from 'lucide-react';

const MEDIUM_PROFILE_URL = 'https://medium.com/@sivadathvaliyavila';
const MEDIUM_RSS_API =
  'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@sivadathvaliyavila';

const FALLBACK_POSTS = [
  {
    title: 'TryHackMe: Infinity Pool — Command Injection to Root via an Internal Automation Service',
    link: 'https://medium.com/@sivadathvaliyavila/tryhackme-infinity-pool-command-injection-to-root-via-an-internal-automation-service-0f33c714114c',
    pubDate: '2026-08-07',
    categories: ['TryHackMe', 'Command Injection', 'Privilege Escalation'],
  },
  {
    title: 'The Hollow Shell — Writeup',
    link: 'https://medium.com/@sivadathvaliyavila/the-hollow-shell-writeup-1e39382107b8',
    pubDate: '2026-08-06',
    categories: ['TryHackMe', 'CTF Writeup', 'Cybersecurity'],
  },
  {
    title: 'CryptoCabana — TryHackMe Room Writeup (Hacker Holidays 2026, Day 9)',
    link: 'https://medium.com/@sivadathvaliyavila/cryptocabana-tryhackme-room-writeup-hacker-holidays-2026-day-9-65f818b2b99b',
    pubDate: '2026-08-05',
    categories: ['TryHackMe', 'Cryptography', 'Hacker Holidays'],
  },
  {
    title: 'TryHackMe Hacker Holidays 2026 — Day 8: Towel on the Sunbed (Race Condition Exploitation)',
    link: 'https://medium.com/@sivadathvaliyavila/tryhackme-hacker-holidays-2026-day-8-towel-on-the-sunbed-race-condition-exploitation-4c608ac1d495',
    pubDate: '2026-08-04',
    categories: ['TryHackMe', 'Race Condition', 'Web Security'],
  },
  {
    title: 'Do Not Disturb | TryHackMe Room Writeup',
    link: 'https://medium.com/@sivadathvaliyavila/do-not-disturb-tryhackme-room-writeup-9dc003a41fda',
    pubDate: '2026-08-03',
    categories: ['TryHackMe', 'CTF Writeup', 'Offensive Security'],
  },
  {
    title: 'Overheard at Breakfast | TryHackMe Room Writeup',
    link: 'https://medium.com/@sivadathvaliyavila/overheard-at-breakfast-tryhackme-room-writeup-3947f21b8f07',
    pubDate: '2026-08-03',
    categories: ['TryHackMe', 'CTF Writeup', 'Penetration Testing'],
  },
  {
    title: 'TryHackMe | Hacker Holidays — Room: Beach Bar',
    link: 'https://medium.com/@sivadathvaliyavila/tryhackme-hacker-holidays-room-beach-bar-a402f6cbef7d',
    pubDate: '2026-08-01',
    categories: ['TryHackMe', 'Hacker Holidays', 'Web Exploitation'],
  },
  {
    title: 'Packed Light — TryHackMe Hacker Holidays 2026 (Day 4) Writeup',
    link: 'https://medium.com/@sivadathvaliyavila/packed-light-tryhackme-hacker-holidays-2026-day-4-writeup-2d7c63969652',
    pubDate: '2026-08-01',
    categories: ['TryHackMe', 'Hacker Holidays', 'CTF Writeup'],
  },
];

const formatDate = (dateStr) => {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const stripHtml = (html) => {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
};

const Blogs = () => {
  const [posts, setPosts] = useState(FALLBACK_POSTS);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchMediumPosts = async () => {
      try {
        const res = await fetch(MEDIUM_RSS_API);
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled || data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
          return;
        }

        const mapped = data.items.map((item) => ({
          title: item.title,
          link: item.link ? item.link.split('?')[0] : MEDIUM_PROFILE_URL,
          pubDate: item.pubDate,
          categories:
            Array.isArray(item.categories) && item.categories.length > 0
              ? item.categories.slice(0, 3)
              : ['Medium', 'Cybersecurity'],
          excerpt: stripHtml(item.description).slice(0, 140),
        }));

        setPosts(mapped);
        setIsLiveSynced(true);
      } catch {
        // Keep fallback posts silently if offline or rate-limited
      }
    };

    fetchMediumPosts();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('.blog-card');
    cards.forEach((el) => observer.observe(el));

    return () => {
      cards.forEach((el) => observer.unobserve(el));
    };
  }, [posts]);

  return (
    <section id="blogs" className="blogs-section">
      <div className="container">
        <h2 className="section-title">Blogs &amp; Writeups</h2>

        <div className="blogs-header-bar">
          <div className="blogs-sync-pill badge">
            <Rss size={14} />
            <span>{isLiveSynced ? 'Live synced from Medium RSS' : 'Medium RSS Feed'}</span>
          </div>
          <a
            href={MEDIUM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary blogs-profile-btn"
          >
            <BookOpen size={16} />
            <span>Follow on Medium</span>
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="blogs-grid grid-2">
          {posts.map((post, idx) => (
            <a
              key={post.link || idx}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-card glass reveal active"
            >
              <div className="blog-card-top">
                <span className="blog-date">
                  <Calendar size={14} />
                  <span>{formatDate(post.pubDate)}</span>
                </span>
                <span className="blog-read-arrow">
                  <ExternalLink size={16} />
                </span>
              </div>

              <h3 className="blog-title">{post.title}</h3>

              {post.excerpt && <p className="blog-excerpt">{post.excerpt}...</p>}

              <div className="blog-tags">
                {post.categories.map((cat, cIdx) => (
                  <span key={cIdx} className="badge">
                    {cat}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .blogs-section {
          position: relative;
        }

        .blogs-header-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 32px;
        }

        .blogs-sync-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--accent-1);
          border-color: rgba(var(--accent-rgb), 0.3);
          background: rgba(var(--accent-rgb), 0.08);
          padding: 8px 14px;
        }

        .blogs-profile-btn {
          padding: 10px 20px;
          font-size: 0.9rem;
        }

        .blog-card {
          display: flex;
          flex-direction: column;
          padding: 24px;
          text-align: left;
          transition: all 0.25s ease;
          color: inherit;
          text-decoration: none;
        }

        .blog-card:hover {
          border-color: var(--accent-color);
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
        }

        .blog-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .blog-date {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .blog-read-arrow {
          color: var(--text-secondary);
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .blog-card:hover .blog-read-arrow {
          color: var(--accent-1);
          transform: translate(2px, -2px);
        }

        .blog-title {
          font-size: 1.15rem;
          line-height: 1.4;
          color: var(--text-primary);
          margin-bottom: 12px;
          font-weight: 600;
        }

        .blog-excerpt {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin-bottom: 16px;
        }

        .blog-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: auto;
        }

        @media (max-width: 768px) {
          .blogs-header-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .blogs-profile-btn {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default Blogs;

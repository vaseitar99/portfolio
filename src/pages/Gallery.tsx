import { useEffect, useState } from 'react';
import './Gallery.css';

interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'Running' | 'Outdoors' | 'Travel';
  location: string;
  date: string;
}

const PHOTOS: GalleryPhoto[] = [
  {
    id: 'hartford-marathon',
    src: `${process.env.PUBLIC_URL}/images/gallery/hartford-marathon.jpg`,
    title: 'Hartford Marathon',
    category: 'Running',
    location: 'Hartford, Connecticut',
    date: '2021-10-09',
  },
  {
    id: 'sono-half',
    src: `${process.env.PUBLIC_URL}/images/gallery/sono-half.jpg`,
    title: 'SoNo Half Marathon',
    category: 'Running',
    location: 'Norwalk, Connecticut',
    date: '2024-10-06',
  },
  {
    id: 'swiss-lake',
    src: `${process.env.PUBLIC_URL}/images/gallery/swiss-lake.jpg`,
    title: 'Swiss Alps',
    category: 'Outdoors',
    location: 'Wengen, Switzerland',
    date: '2026-10-04',
  },
  {
    id: 'via-ferrata',
    src: `${process.env.PUBLIC_URL}/images/gallery/via-ferrata.jpg`,
    title: 'Via Ferrata Mürren',
    category: 'Outdoors',
    location: 'Lauterbrunnen, Switzerland',
    date: '2026-10-03',
  },
  {
    id: 'narrows',
    src: `${process.env.PUBLIC_URL}/images/gallery/narrows.jpg`,
    title: 'The Narrows',
    category: 'Outdoors',
    location: 'Zion National Park, Utah',
    date: '2025-11-13',
  },
  {
    id: 'nevada-falls',
    src: `${process.env.PUBLIC_URL}/images/gallery/nevada-falls.jpg`,
    title: 'Nevada Falls',
    category: 'Outdoors',
    location: 'Yosemite National Park, California',
    date: '2023-06-04',
  },
  {
    id: 'san-francisco',
    src: `${process.env.PUBLIC_URL}/images/gallery/san-francisco.jpeg`,
    title: 'Golden Gate Bridge',
    category: 'Travel',
    location: 'San Francisco, California',
    date: '2023-06-03',
  },
  {
    id: 'greece',
    src: `${process.env.PUBLIC_URL}/images/gallery/greece.jpg`,
    title: 'Koufonisia Beach',
    category: 'Travel',
    location: 'Koufonisia, Greece',
    date: '2022-08-05',
  },
  {
    id: 'acadia',
    src: `${process.env.PUBLIC_URL}/images/gallery/acadia.jpg`,
    title: 'Acadia National Park',
    category: 'Outdoors',
    location: 'Mount Desert, Maine',
    date: '2026-07-13',
  },
  {
    id: 'berlin-marathon',
    src: `${process.env.PUBLIC_URL}/images/gallery/berlin-marathon.jpg`,
    title: 'Berlin Marathon',
    category: 'Running',
    location: 'Berlin, Germany',
    date: '2026-09-27',
  },
];

const CATEGORIES = ['All', 'Running', 'Outdoors', 'Travel'] as const;

// Convert ISO date to "Month Year"
function formatDisplayDate(isoDate: string): string {
  const [year, month] = isoDate.split('-');
  if (!month) return year;
  const dateObj = new Date(Number(year), Number(month) - 1, 1);
  return dateObj.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Sort all photos newest to oldest first
  const sortedPhotos = [...PHOTOS].sort((a, b) => b.date.localeCompare(a.date));

  // Filter by selected category
  const filteredPhotos =
    activeCategory === 'All'
      ? sortedPhotos
      : sortedPhotos.filter((photo) => photo.category === activeCategory);

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  // Allow photo browsing using keys
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev + 1) % filteredPhotos.length : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null
            ? (prev - 1 + filteredPhotos.length) % filteredPhotos.length
            : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredPhotos.length]);

  return (
    <section className="gallery-page">
      <div className="gallery-header">
        <div>
          <h1>Gallery</h1>
          <p className="gallery-subtitle">
            Snapshots from races, mountain trails, and travel.
          </p>
        </div>

        {/* Allow photos to be filtered by category */}
        <div className="filter-pills" role="group" aria-label="Filter gallery by category">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`filter-pill ${isActive ? 'active' : ''}`}
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Display photos in a grid based on filter */}
      <div className="gallery-grid">
        {filteredPhotos.map((photo, index) => (
          <figure
            key={photo.id}
            className="gallery-card"
            onClick={() => setSelectedIndex(index)}
            role="button"
            tabIndex={0}
            aria-label={`View ${photo.title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedIndex(index);
              }
            }}
          >
            <div className="gallery-thumb-wrapper">
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="gallery-thumb"
              />
              <span className="gallery-badge">{photo.category}</span>
            </div>

            <figcaption className="gallery-caption">
              <h3>{photo.title}</h3>
              <p>
                {[photo.location, formatDisplayDate(photo.date)]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Display selected photo in a lightbox dialog */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          className="lightbox-backdrop"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo viewer"
            >
              X
            </button>

            <img src={selectedPhoto.src} alt={selectedPhoto.title} className="lightbox-img"/>

            <div className="lightbox-footer">
              {/* Display photo information */}
              <div>
                <h2>{selectedPhoto.title}</h2>
                <p>
                  {[selectedPhoto.location, formatDisplayDate(selectedPhoto.date)]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>

              {/* Allow for the navigation between photos */}
              {filteredPhotos.length > 1 && (
                <div className="lightbox-nav">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                  >
                    &larr; Prev
                  </button>
                  <span>
                    {selectedIndex + 1} / {filteredPhotos.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredPhotos.length)
                    }
                  >
                    Next &rarr;
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { SITE_CONFIG, type InstagramVideoItem } from '../config/siteConfig';
import { BrandIcon } from './BrandAssets';

export const SocialProofSection: React.FC = () => {
  const { socialProof, doctor } = SITE_CONFIG;
  const [reviewIdx, setReviewIdx] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<InstagramVideoItem | null>(null);

  const reviews = socialProof.googleReviews;

  useEffect(() => {
    if (!selectedVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedVideo(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedVideo]);

  return (
    <section
      id="pacientes"
      className="social-section"
      aria-labelledby="pacientes-heading"
    >
      <div className="wrap">
        <p className="eyebrow">{socialProof.eyebrow}</p>
        <h2 id="pacientes-heading" className="section-h2">
          {socialProof.heading}
        </h2>

        <div className="social-grid">
          <div className="google-card">
            <div>
              <div className="google-card__score-row">
                <span className="google-card__rating">{socialProof.googleRating}</span>
                <span
                  className="google-card__stars"
                  role="img"
                  aria-label="Avaliação 5,0 de 5 estrelas no Google"
                >
                  ★★★★★
                </span>
              </div>

              <div style={{ marginTop: 22 }}>
                <p className="google-card__label">{socialProof.googleLabel}</p>
                {reviews.length > 0 ? (
                  <>
                    <p className="google-card__text">“{reviews[reviewIdx].text}”</p>
                    <p
                      style={{
                        marginTop: 10,
                        fontSize: 13,
                        color: 'var(--texto-secundario)',
                      }}
                    >
                      {reviews[reviewIdx].author} · {reviews[reviewIdx].dateLabel}
                    </p>
                    {reviews.length > 1 && (
                      <div className="google-review-controls">
                        <div className="google-review-dots" role="tablist" aria-label="Selecionar avaliação">
                          {reviews.map((rev, i) => (
                            <button
                              key={rev.author}
                              type="button"
                              role="tab"
                              aria-selected={reviewIdx === i}
                              aria-label={`Ver avaliação ${i + 1}`}
                              className="google-review-dot"
                              onClick={() => setReviewIdx(i)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="google-card__text">{socialProof.googleNote}</p>
                )}
              </div>
            </div>

            <a
              href={doctor.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              <span>Ver no Google</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div>
            <div className="insta-block__head">
              <p className="insta-block__label">{socialProof.instagramEyebrow}</p>
              <a
                href={doctor.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <BrandIcon name="instagram" size={16} />
                <span>{doctor.instagramHandle}</span>
              </a>
            </div>

            <div className="insta-videos-grid">
              {socialProof.videos.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  className="video-card"
                  onClick={() => setSelectedVideo(video)}
                  aria-label={`Abrir conteúdo educativo: ${video.title}`}
                >
                  <img
                    src={video.image}
                    alt={video.imageAlt}
                    width={video.imageWidth}
                    height={video.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="video-card__img"
                  />
                  <span className="video-card__play" aria-hidden="true">
                    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor">
                      <path d="M2 1.5L14.5 9L2 16.5V1.5Z" />
                    </svg>
                  </span>
                  <div className="video-card__overlay">
                    <span className="video-card__topic">{video.topic}</span>
                    <h3 className="video-card__title">{video.title}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selectedVideo && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedVideo(null);
          }}
        >
          <div className="modal-card">
            <div className="modal-header">
              <div>
                <p className="eyebrow" style={{ marginBottom: 8 }}>
                  {selectedVideo.topic}
                </p>
                <h3 id="video-modal-title" className="modal-title">
                  {selectedVideo.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Fechar prévia do vídeo"
                onClick={() => setSelectedVideo(null)}
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              <img
                src={selectedVideo.image}
                alt={selectedVideo.imageAlt}
                width={selectedVideo.imageWidth}
                height={selectedVideo.imageHeight}
                className="modal-video-poster"
              />
              <p>{selectedVideo.caption}</p>
              <a
                href={selectedVideo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn"
              >
                <BrandIcon name="instagram" size={18} />
                <span>Assistir no Instagram {doctor.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

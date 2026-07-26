/**
 * Testimonial Widget - Embeddable testimonials for any website
 *
 * Usage:
 * <script src="widget.js"
 *   data-api-url="https://your-api.com"
 *   data-accent-color="#3b82f6"
 *   data-layout="grid"
 *   data-max-items="6">
 * </script>
 */

interface WidgetConfig {
  apiUrl: string;
  accentColor: string;
  layout: "grid" | "carousel" | "list";
  maxItems: number;
}

interface PublicTestimonial {
  id: string;
  name: string;
  company: string | null;
  text: string;
  rating: number;
  photoUrl: string | null;
  createdAt: string;
}

class TestimonialWidget {
  private config: WidgetConfig;
  private container: HTMLElement;
  private shadow: ShadowRoot;

  constructor(scriptElement: HTMLScriptElement) {
    this.config = this.parseConfig(scriptElement);
    this.container = document.createElement("div");
    this.container.className = "testimonial-widget-root";

    scriptElement.parentNode?.insertBefore(
      this.container,
      scriptElement.nextSibling,
    );

    this.shadow = this.container.attachShadow({ mode: "open" });

    this.init();
  }

  private parseConfig(scriptElement: HTMLScriptElement): WidgetConfig {
    return {
      apiUrl: scriptElement.dataset.apiUrl || "",
      accentColor: scriptElement.dataset.accentColor || "#3b82f6",
      layout:
        (scriptElement.dataset.layout as "grid" | "carousel" | "list") ||
        "grid",
      maxItems: parseInt(scriptElement.dataset.maxItems || "6", 10),
    };
  }

  private async init() {
    this.renderLoading();

    try {
      const testimonials = await this.fetchTestimonials();
      this.render(testimonials);
    } catch (error) {
      this.renderError(
        error instanceof Error ? error.message : "Failed to load testimonials",
      );
    }
  }

  private async fetchTestimonials(): Promise<PublicTestimonial[]> {
    if (!this.config.apiUrl) {
      throw new Error(
        "API URL is required. Add data-api-url attribute to the script tag.",
      );
    }

    const url = `${this.config.apiUrl}/api/testimonials/public?limit=${this.config.maxItems}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.data.testimonials;
  }

  private renderLoading() {
    this.shadow.innerHTML = `
      ${this.getStyles()}
      <div class="widget-container">
        <div class="loading">Loading testimonials...</div>
      </div>
    `;
  }

  private renderError(message: string) {
    this.shadow.innerHTML = `
      ${this.getStyles()}
      <div class="widget-container">
        <div class="error">⚠️ ${message}</div>
      </div>
    `;
  }

  private render(testimonials: PublicTestimonial[]) {
    const layoutClass = `layout-${this.config.layout}`;

    this.shadow.innerHTML = `
      ${this.getStyles()}
      <div class="widget-container">
        <div class="testimonials ${layoutClass}">
          ${testimonials.map((t) => this.renderTestimonial(t)).join("")}
        </div>
      </div>
    `;

    this.attachImageFallbacks();
  }

  private renderTestimonial(testimonial: PublicTestimonial): string {
    const stars = this.renderStars(testimonial.rating);
    const initials = this.getInitials(testimonial.name);
    const gradient = this.getNameGradient(testimonial.name);
    const trimmedPhotoUrl = testimonial.photoUrl?.trim();

    const photoHtml = `
      <div class="testimonial-photo-wrapper">
        <img
          src="${trimmedPhotoUrl || ""}"
          alt="${this.escapeHtml(testimonial.name)}"
          class="testimonial-photo"
          style="display: ${trimmedPhotoUrl ? "block" : "none"};"
        />
        <div class="testimonial-photo-placeholder" style="display: ${trimmedPhotoUrl ? "none" : "flex"}; background: ${gradient};">
          ${initials}
        </div>
      </div>
    `;

    const company = testimonial.company
      ? `<span class="testimonial-company">${this.escapeHtml(testimonial.company)}</span>`
      : "";

    return `
      <div class="testimonial-card">
        <div class="testimonial-header">
          ${photoHtml}
          <div class="testimonial-info">
            <h4 class="testimonial-name">${this.escapeHtml(testimonial.name)}</h4>
            ${company}
          </div>
        </div>
        <div class="testimonial-rating">${stars}</div>
        <p class="testimonial-text">${this.escapeHtml(testimonial.text)}</p>
      </div>
    `;
  }

  private attachImageFallbacks() {
    const images = Array.from(
      this.shadow.querySelectorAll<HTMLImageElement>(".testimonial-photo"),
    );
    images.forEach((img) => {
      img.addEventListener("error", () => {
        img.style.display = "none";
        const placeholder = img.parentElement?.querySelector<HTMLElement>(
          ".testimonial-photo-placeholder",
        );
        if (placeholder) {
          placeholder.style.display = "flex";
        }
      });
    });
  }

  private getInitials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join("");
  }

  private getNameGradient(name: string): string {
    const gradients = [
      "linear-gradient(135deg, #3b82f6, #8b5cf6)",
      "linear-gradient(135deg, #10b981, #14b8a6)",
      "linear-gradient(135deg, #eab308, #f97316)",
      "linear-gradient(135deg, #ec4899, #f43f5e)",
      "linear-gradient(135deg, #6366f1, #3b82f6)",
      "linear-gradient(135deg, #a855f7, #ec4899)",
      "linear-gradient(135deg, #14b8a6, #06b6d4)",
      "linear-gradient(135deg, #f97316, #ef4444)",
    ];

    const hash = name
      .trim()
      .split("")
      .reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);

    return gradients[Math.abs(hash) % gradients.length];
  }

  private renderStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;

    return "★".repeat(fullStars) + "☆".repeat(emptyStars);
  }

  private escapeHtml(text: string): string {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  private getStyles(): string {
    const accentColor = this.config.accentColor;

    return `
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .widget-container {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          padding: 20px 0;
          max-width: 100%;
        }

        .loading, .error {
          text-align: center;
          padding: 40px 20px;
          font-size: 16px;
          color: #666;
        }

        .error {
          color: #dc2626;
          background-color: #fee;
          border-radius: 8px;
          border: 1px solid #fcc;
        }

        .testimonials {
          display: grid;
          gap: 24px;
        }

        .testimonials.layout-grid {
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        }

        .testimonials.layout-list {
          grid-template-columns: 1fr;
          max-width: 800px;
          margin: 0 auto;
        }

        .testimonials.layout-carousel {
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
          scrollbar-color: ${accentColor} #f0f0f0;
        }

        .testimonials.layout-carousel::-webkit-scrollbar {
          height: 8px;
        }

        .testimonials.layout-carousel::-webkit-scrollbar-track {
          background: #f0f0f0;
          border-radius: 4px;
        }

        .testimonials.layout-carousel::-webkit-scrollbar-thumb {
          background: ${accentColor};
          border-radius: 4px;
        }

        .testimonial-card {
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s, box-shadow 0.2s;
          scroll-snap-align: start;
        }

        .testimonial-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .testimonial-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .testimonial-photo-wrapper {
          position: relative;
          width: 48px;
          height: 48px;
          min-width: 48px;
        }

        .testimonial-photo {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid ${accentColor};
          display: block;
        }

        .testimonial-photo-placeholder {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          font-weight: 600;
          text-transform: uppercase;
          border: 2px solid ${accentColor};
        }

        .testimonial-info {
          flex: 1;
          min-width: 0;
        }

        .testimonial-name {
          font-size: 16px;
          font-weight: 600;
          color: #111;
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .testimonial-company {
          font-size: 14px;
          color: #666;
          display: block;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .testimonial-rating {
          color: ${accentColor};
          font-size: 18px;
          margin-bottom: 12px;
          letter-spacing: 2px;
        }

        .testimonial-text {
          font-size: 14px;
          line-height: 1.6;
          color: #374151;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .widget-container {
            padding: 16px 0;
          }

          .testimonials {
            gap: 16px;
          }

          .testimonials.layout-grid {
            grid-template-columns: 1fr;
          }

          .testimonial-card {
            padding: 20px;
          }
        }
      </style>
    `;
  }
}

(function () {
  const scripts = document.querySelectorAll("script[data-api-url]");
  const currentScript = scripts[scripts.length - 1] as HTMLScriptElement;

  if (currentScript) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        new TestimonialWidget(currentScript);
      });
    } else {
      new TestimonialWidget(currentScript);
    }
  }
})();

(window as any).TestimonialWidget = TestimonialWidget;

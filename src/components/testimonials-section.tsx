import { Quote } from "lucide-react";
import { testimonials as sampleTestimonials } from "@/content/testimonials";
import { getPublicTestimonials } from "@/lib/public-content";

export async function TestimonialsSection() {
  const liveTestimonials = await getPublicTestimonials();
  const testimonials =
    liveTestimonials.length > 0 ? liveTestimonials : sampleTestimonials;

  return (
    <section className="testimonials-section" aria-labelledby="feedback-title">
      <div className="container">
        <div className="testimonials-heading">
          <p className="section-kicker">Feedback</p>
          <h2 className="section-title" id="feedback-title">
            What Our Partners Say
          </h2>
          <p className="section-intro">
            Feedback from healthcare professionals and organisations who have
            worked with Locum GNC.
          </p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <figure className="testimonial-card" key={testimonial.quote}>
              <Quote className="quote-mark" aria-hidden="true" size={34} />
              <blockquote>{testimonial.quote}</blockquote>
              <figcaption className="testimonial-author">
                <strong>{testimonial.role}</strong>
                <span>{testimonial.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

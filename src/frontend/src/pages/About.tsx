export default function About() {
  return (
    <div className="container mx-auto px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-16">
        {/* Header */}
        <div className="text-center">
          <h1 className="mb-6 font-serif text-4xl font-light tracking-wide md:text-5xl">
            About Èlan She
          </h1>
          <p className="text-lg text-muted-foreground">
            Where timeless elegance meets modern sophistication
          </p>
        </div>

        {/* Brand Story */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-light tracking-wide">Our Story</h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Èlan She was born from a passion for creating clothing that transcends fleeting trends.
              We believe that true style is timeless, and every piece we design reflects this philosophy.
            </p>
            <p>
              Our journey began with a simple vision: to craft garments that empower individuals to
              express their unique identity while embracing classic elegance. Each collection is
              thoughtfully curated to offer pieces that seamlessly blend sophistication with
              contemporary sensibility.
            </p>
          </div>
        </section>

        {/* CEO Section */}
        <section className="space-y-4 rounded-lg border border-primary/20 bg-primary/5 p-8">
          <h2 className="font-serif text-2xl font-light tracking-wide text-primary">
            Meet Our Founder
          </h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              <span className="font-serif text-lg font-medium text-foreground">
                Vaishnavi Srivastava
              </span>
              , the visionary CEO and founder of Èlan She, brings a unique blend of academic excellence
              and artistic passion to the fashion industry. With a Master's degree in History, MBA in Marketing, and NET
              qualification, she combines scholarly depth with business acumen and creative innovation.
            </p>
            <p>
              An accomplished artist and designer, Vaishnavi has crafted distinctive designer logos
              for various firms, establishing herself as a creative force in the branding world. Her
              enthusiasm for the fashion industry is matched only by her dedication to creating
              meaningful, elegant designs that tell a story.
            </p>
            <p>
              Èlan She represents Vaishnavi's new journey—a culmination of her artistic vision,
              historical appreciation for timeless aesthetics, and passion for empowering individuals
              through fashion. Her unique perspective shapes every aspect of the brand, from design
              philosophy to the carefully curated collections that define Èlan She.
            </p>
          </div>
        </section>

        {/* Philosophy */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-light tracking-wide">Design Philosophy</h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              At Èlan She, we approach design with intention and care. Every silhouette, fabric
              choice, and detail is considered to create pieces that not only look beautiful but
              feel exceptional to wear.
            </p>
            <p>
              We draw inspiration from the intersection of art, architecture, and nature, translating
              these influences into wearable designs that celebrate the feminine form. Our commitment
              to quality means we work exclusively with premium materials and skilled artisans who
              share our dedication to excellence.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-light tracking-wide">Our Mission</h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              We are committed to creating fashion that stands the test of time—both in style and
              substance. Our mission is to provide discerning individuals with clothing that enhances
              their wardrobe and elevates their everyday experiences.
            </p>
            <p>
              Beyond creating beautiful garments, we strive to build a community of individuals who
              appreciate craftsmanship, value quality, and embrace personal style as a form of
              self-expression.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="grid gap-8 md:grid-cols-3">
          <div className="text-center">
            <h3 className="mb-3 font-serif text-lg font-medium tracking-wide">CRAFTSMANSHIP</h3>
            <p className="text-sm text-muted-foreground">
              Meticulous attention to detail in every stitch and seam
            </p>
          </div>
          <div className="text-center">
            <h3 className="mb-3 font-serif text-lg font-medium tracking-wide">AUTHENTICITY</h3>
            <p className="text-sm text-muted-foreground">
              Designs that honor individuality and personal expression
            </p>
          </div>
          <div className="text-center">
            <h3 className="mb-3 font-serif text-lg font-medium tracking-wide">TIMELESSNESS</h3>
            <p className="text-sm text-muted-foreground">
              Creating pieces that transcend seasonal trends
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

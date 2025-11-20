import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Docs = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-brand bg-clip-text text-transparent">
            Documentation
          </h1>
          
          <div className="space-y-8">
            <section className="glass-card p-6 rounded-2xl">
              <h2 className="text-2xl font-semibold mb-4">Getting Started</h2>
              <p className="text-muted-foreground">
                Welcome to DigiBazaar documentation. Learn how to make the most of our platform.
              </p>
            </section>
            
            <section className="glass-card p-6 rounded-2xl">
              <h2 className="text-2xl font-semibold mb-4">Features</h2>
              <p className="text-muted-foreground">
                Explore all the features and capabilities available in our platform.
              </p>
            </section>
            
            <section className="glass-card p-6 rounded-2xl">
              <h2 className="text-2xl font-semibold mb-4">API Reference</h2>
              <p className="text-muted-foreground">
                Complete API documentation for developers and integrations.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Docs;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          ...(process.env.NODE_ENV === "production"
            ? [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=31536000",
                },
              ]
            : []),
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Keep inbound links to the old PHP site working after the migration.
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/about.php", destination: "/about", permanent: true },
      { source: "/about-us.php", destination: "/about", permanent: true },
      { source: "/services.php", destination: "/services", permanent: true },
      { source: "/client.php", destination: "/organisations", permanent: true },
      { source: "/clients.php", destination: "/organisations", permanent: true },
      { source: "/candidate.php", destination: "/professionals", permanent: true },
      {
        source: "/register.php",
        destination: "/professionals#register",
        permanent: true,
      },
      { source: "/apply_now.php", destination: "/vacancies", permanent: true },
      { source: "/refer_friend.php", destination: "/professionals", permanent: true },
      { source: "/Vacancies.php", destination: "/vacancies", permanent: true },
      { source: "/vacancies.php", destination: "/vacancies", permanent: true },
      { source: "/list.php", destination: "/vacancies", permanent: true },
      { source: "/job_info.php", destination: "/vacancies", permanent: true },
      { source: "/post_job.php", destination: "/contact", permanent: true },
      { source: "/contact.php", destination: "/contact", permanent: true },
      {
        source: "/modern-slavery.php",
        destination: "/modern-slavery",
        permanent: true,
      },
      {
        source: "/privacy-policy.php",
        destination: "/contact#privacy",
        permanent: true,
      },
      { source: "/t&cs.php", destination: "/contact#privacy", permanent: true },
      {
        source: "/Candidate_terms.php",
        destination: "/contact#privacy",
        permanent: true,
      },
      {
        source: "/Candidate_T&Cs.php",
        destination: "/contact#privacy",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

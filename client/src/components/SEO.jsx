import { Helmet } from "react-helmet-async";

const SEO = ({ title, description, name = "InterviewForge", type = "website" }) => {
  const fullTitle = title ? `${title} | ${name}` : name;
  const defaultDescription = "Ace your next interview with AI-powered resume analysis and personalized interview preparation.";

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />

      {/* Open Graph / Facebook tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      {/* <meta property="og:image" content="link-to-your-og-image.png" /> */}

      {/* Twitter tags */}
      <meta name="twitter:creator" content={name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
    </Helmet>
  );
};

export default SEO;

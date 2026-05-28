import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  url?: string;
  type?: string;
  image?: string;
}

export function SEO({
  title,
  description = "Evergreen Academy is a world class institution dedicated to academic excellence, global perspectives and developing the leaders of tomorrow. Admissions open for 2024.",
  keywords = [
    "Evergreen Academy",
    "best school",
    "international school",
    "STEM education",
    "liberal arts school",
    "top ranked school",
    "school admissions",
    "quality education",
    "academic excellence"
  ],
  url = "https://www.evergreenacademy.edu",
  type = "website",
  image = "/og-image.jpg"
}: SEOProps) {
  useEffect(() => {
    // 1. Title
    const formattedTitle = title 
      ? (title.includes("Evergreen Academy") ? title : `${title} | Evergreen Academy`)
      : "Evergreen Academy | Where Excellence Begins";
    document.title = formattedTitle;

    // 2. Meta tags helper
    const getOrCreateMeta = (attributeName: string, attributeValue: string) => {
      let element = document.querySelector(`meta[${attributeName}='${attributeValue}']`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      return element;
    };

    // Description
    const metaDesc = getOrCreateMeta("name", "description");
    metaDesc.setAttribute("content", description);

    // Keywords
    const metaKeywords = getOrCreateMeta("name", "keywords");
    metaKeywords.setAttribute("content", keywords.join(", "));

    // Author
    const metaAuthor = getOrCreateMeta("name", "author");
    metaAuthor.setAttribute("content", "Evergreen Academy");

    // Creator (twitter:creator)
    const metaTwitterCreator = getOrCreateMeta("name", "twitter:creator");
    metaTwitterCreator.setAttribute("content", "@Evergreen_Acad");

    // Robots
    const metaRobots = getOrCreateMeta("name", "robots");
    metaRobots.setAttribute("content", "index, follow");

    // Open Graph
    const ogType = getOrCreateMeta("property", "og:type");
    ogType.setAttribute("content", type);

    const ogLocale = getOrCreateMeta("property", "og:locale");
    ogLocale.setAttribute("content", "en_US");

    const ogSiteName = getOrCreateMeta("property", "og:site_name");
    ogSiteName.setAttribute("content", "Evergreen Academy");

    const ogUrl = getOrCreateMeta("property", "og:url");
    ogUrl.setAttribute("content", url);

    const ogTitle = getOrCreateMeta("property", "og:title");
    ogTitle.setAttribute("content", formattedTitle);

    const ogDesc = getOrCreateMeta("property", "og:description");
    ogDesc.setAttribute("content", description);

    const ogImage = getOrCreateMeta("property", "og:image");
    ogImage.setAttribute("content", image);

    // Twitter Card
    const twitterCard = getOrCreateMeta("name", "twitter:card");
    twitterCard.setAttribute("content", "summary_large_image");

    const twitterTitle = getOrCreateMeta("name", "twitter:title");
    twitterTitle.setAttribute("content", formattedTitle);

    const twitterDesc = getOrCreateMeta("name", "twitter:description");
    twitterDesc.setAttribute("content", description);

    const twitterImg = getOrCreateMeta("name", "twitter:image");
    twitterImg.setAttribute("content", image);

    // Set canonical link
    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

  }, [title, description, keywords, url, type, image]);

  return null;
}

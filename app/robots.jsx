export default function robots() {
  const baseUrl = 'https://quroixlabs.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/mirrors/'],
        disallow: ['/private/', '/_next/', '/api/'],
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'Google-Extended',
          'PerplexityBot',
          'Perplexity-User',
          'ClaudeBot',
          'Claude-Web',
          'Applebot-Extended',
          'CCBot',
        ],
        allow: ['/', '/llms.txt', '/mirrors/'],
        disallow: ['/private/', '/_next/', '/api/'],
      },
      {
        userAgent: 'AdsBot-Google',
        allow: '/',
      },
      {
        userAgent: ['AhrefsBot', 'SemrushBot', 'MJ12bot'],
        allow: '/',
        crawlDelay: 10,
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}